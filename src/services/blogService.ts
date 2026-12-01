import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, getCurrentAuthUser, storage } from '../firebase';
import { BlogPost, BLOG_ADMIN_EMAIL } from '../data/blog';

const postsCollection = collection(db, 'blogPosts');

function requireAdmin() {
  const user = getCurrentAuthUser();
  if (!user || user.email?.toLowerCase() !== BLOG_ADMIN_EMAIL) {
    throw new Error('Sign in with the blog administrator Google account to manage posts.');
  }
  return user;
}

function dateString(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as any).toDate === 'function') {
    return (value as any).toDate().toISOString();
  }
  return '';
}

function toPost(id: string, data: Record<string, unknown>): BlogPost {
  return {
    id,
    slug: String(data.slug || ''),
    title: String(data.title || ''),
    excerpt: String(data.excerpt || ''),
    body: String(data.body || ''),
    imageUrl: String(data.imageUrl || ''),
    category: String(data.category || 'News'),
    authorEmail: String(data.authorEmail || ''),
    published: data.published === true,
    publishedAt: dateString(data.publishedAt),
    updatedAt: dateString(data.updatedAt),
  };
}

export async function listPublishedPosts(): Promise<BlogPost[]> {
  try {
    const snapshot = await getDocs(query(postsCollection, where('published', '==', true)));
    if (!snapshot.empty) {
      return snapshot.docs
        .map(post => toPost(post.id, post.data()))
        .filter(p => p.slug !== 'tiktok-likeness-detection-ai-clones-flagged')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
  } catch (err) {
    console.warn('Firestore fetch failed, checking static fallback...', err);
  }

  try {
    const res = await fetch('/data/blog-posts.json');
    if (res.ok) {
      const data: BlogPost[] = await res.json();
      return data
        .filter(p => p.published && p.slug !== 'tiktok-likeness-detection-ai-clones-flagged')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
  } catch (err) {
    console.warn('Static blog posts fallback failed', err);
  }
  return [];
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  if (slug === 'tiktok-likeness-detection-ai-clones-flagged') return null;
  try {
    const snapshot = await getDocs(query(postsCollection, where('published', '==', true)));
    const found = snapshot.docs.find(item => item.data().slug === slug);
    if (found) {
      return toPost(found.id, found.data());
    }
  } catch (err) {
    console.warn('Firestore getPublishedPost failed, checking static fallback...', err);
  }

  try {
    const res = await fetch('/data/blog-posts.json');
    if (res.ok) {
      const data: BlogPost[] = await res.json();
      const found = data.find(p => p.slug === slug);
      if (found) return found;
    }
  } catch (err) {
    console.warn('Static getPublishedPost fallback failed', err);
  }
  return null;
}

export async function listAdminPosts(): Promise<BlogPost[]> {
  requireAdmin();
  const snapshot = await getDocs(postsCollection);
  return snapshot.docs.map(post => toPost(post.id, post.data())).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function savePost(input: Omit<BlogPost, 'id' | 'authorEmail' | 'publishedAt' | 'updatedAt'> & { id?: string }): Promise<void> {
  const user = requireAdmin();
  const slug = input.slug.trim().toLowerCase();
  const existing = await getDocs(postsCollection);
  const duplicate = existing.docs.find(item => item.data().slug === slug && item.id !== input.id);
  if (duplicate) {
    throw new Error('That URL slug is already taken. Please choose another.');
  }

  const payload = {
    slug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    body: input.body.trim(),
    imageUrl: input.imageUrl.trim(),
    category: input.category.trim() || 'News',
    published: input.published,
    authorEmail: user.email || BLOG_ADMIN_EMAIL,
    updatedAt: serverTimestamp(),
  };

  if (input.id) {
    const refDoc = doc(db, 'blogPosts', input.id);
    const prev = await getDoc(refDoc);
    const prevData = prev.data();
    await updateDoc(refDoc, {
      ...payload,
      publishedAt: prevData?.publishedAt || (input.published ? serverTimestamp() : null),
    });
    return;
  }

  await addDoc(postsCollection, {
    ...payload,
    publishedAt: input.published ? serverTimestamp() : null,
  });
}

export async function deletePost(idOrPost: string | { id: string }): Promise<void> {
  requireAdmin();
  const id = typeof idOrPost === 'string' ? idOrPost : idOrPost.id;
  await deleteDoc(doc(db, 'blogPosts', id));
}

export const removePost = deletePost;

export async function uploadBlogImage(file: File): Promise<string> {
  requireAdmin();
  const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const path = `blog-images/${Date.now()}-${safeName}`;
  const fileRef = ref(storage, path);
  await uploadBytes(fileRef, file);
  return getDownloadURL(fileRef);
}

export async function deleteBlogImageByUrl(url: string): Promise<void> {
  requireAdmin();
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch (err) {
    console.warn('Image deletion skipped:', err);
  }
}
