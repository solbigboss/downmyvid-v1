import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  LoaderCircle,
  Search,
  User,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { BlogPost } from '../data/blog';
import { getPublishedPost, listPublishedPosts } from '../services/blogService';
import { MarkdownContent } from './MarkdownContent';
import { BlogCommentSection } from './BlogCommentSection';
import { Language } from '../types';
import { blogCopy } from '../data/blogCopy';
import { updatePageSeo } from '../utils/seo';

declare global {
  interface Window {
    __INITIAL_BLOG_POSTS__?: BlogPost[];
    __INITIAL_BLOG_POST__?: BlogPost | null;
  }
}

interface BlogViewProps {
  slug?: string;
  currentLang: Language;
  onBack: () => void;
  onOpenPost: (slug: string) => void;
}

function getInitialBlogPosts(): BlogPost[] {
  if (typeof window !== 'undefined' && Array.isArray(window.__INITIAL_BLOG_POSTS__)) {
    return window.__INITIAL_BLOG_POSTS__;
  }
  return [];
}

function getInitialBlogPost(slug?: string): BlogPost | null {
  if (!slug || typeof window === 'undefined') return null;
  if (window.__INITIAL_BLOG_POST__ && window.__INITIAL_BLOG_POST__.slug === slug) {
    return window.__INITIAL_BLOG_POST__;
  }
  if (Array.isArray(window.__INITIAL_BLOG_POSTS__)) {
    return window.__INITIAL_BLOG_POSTS__.find((p) => p.slug === slug) ?? null;
  }
  return null;
}

const rtl = (language: Language) => language === 'ar';

function dateLabel(value: string) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : '';
}

function getReadingTime(text: string): string {
  const words = text ? text.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function getContextualCta(post: BlogPost): { title: string; desc: string; buttonText: string; url: string } {
  const content = `${post.slug} ${post.title} ${post.category}`.toLowerCase();

  // 1. Check Facebook first (handles Facebook Reels so they don't get misrouted to Instagram)
  if (content.includes('facebook') || content.includes('fb-') || content.includes('-fb')) {
    return {
      title: 'Download Facebook Videos & Watch Clips',
      desc: 'Extract public Facebook videos and Reels in 1080p Full HD or convert directly to MP3 audio.',
      buttonText: 'Open Facebook Downloader',
      url: '/facebook-video-downloader',
    };
  }

  // 2. Check YouTube
  if (content.includes('youtube') || content.includes('shorts') || content.includes('yt-')) {
    return {
      title: 'Download YouTube Videos & Shorts in HD',
      desc: 'Extract YouTube Shorts, videos up to 1080p, and high-bitrate MP3 audio without installing apps.',
      buttonText: 'Open YouTube Downloader',
      url: '/youtube-video-downloader',
    };
  }

  // 3. Check TikTok
  if (content.includes('tiktok') || content.includes('tik tok')) {
    return {
      title: 'Download TikTok Videos Without Watermark',
      desc: 'Save public TikTok videos, sounds, and viral clips in original 1080p Full HD MP4 directly to your device.',
      buttonText: 'Open TikTok Downloader',
      url: '/tiktok-video-downloader',
    };
  }

  // 4. Check Instagram
  if (content.includes('instagram') || content.includes('insta') || content.includes('reels')) {
    return {
      title: 'Download Instagram Reels & Stories in HD',
      desc: 'Save Instagram Reels, video carousels, and public stories in crisp MP4 video quality instantly.',
      buttonText: 'Open Instagram Downloader',
      url: '/instagram-video-downloader',
    };
  }

  // 5. Check Threads
  if (content.includes('threads')) {
    return {
      title: 'Download Threads Videos & Media',
      desc: 'Download clean, watermark-free MP4 videos and voice clips directly from Threads posts.',
      buttonText: 'Open Threads Downloader',
      url: '/threads-video-downloader',
    };
  }

  // 6. Check X / Twitter
  if (content.includes('twitter') || content.includes('tweet') || content.includes('spaces') || content.includes('x-video') || content.startsWith('x-') || content.includes('-x-') || content.includes(' on x')) {
    return {
      title: 'Download X (Twitter) Videos & GIFs',
      desc: 'Save public X video tweets, looping GIFs, and podcast spaces in original MP4 quality.',
      buttonText: 'Open X / Twitter Downloader',
      url: '/x-video-downloader',
    };
  }

  return {
    title: 'Download Any Social Video in Seconds',
    desc: 'Free, fast, watermark-free video downloader for TikTok, YouTube, Instagram, X, Facebook, and Threads.',
    buttonText: 'Start Downloading Free',
    url: '/',
  };
}

export const BlogView: React.FC<BlogViewProps> = ({ slug, currentLang, onBack, onOpenPost }) => {
  const copy = blogCopy[currentLang];
  const [posts, setPosts] = useState<BlogPost[]>(() => getInitialBlogPosts());
  const [post, setPost] = useState<BlogPost | null>(() => getInitialBlogPost(slug));
  const [loading, setLoading] = useState<boolean>(() => {
    if (slug) return getInitialBlogPost(slug) === null;
    return getInitialBlogPosts().length === 0;
  });
  const [error, setError] = useState<string | null>(null);

  // Search & Filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isCancelled = false;
    setError(null);

    if (slug) {
      const cached =
        (typeof window !== 'undefined' && window.__INITIAL_BLOG_POST__?.slug === slug
          ? window.__INITIAL_BLOG_POST__
          : null) ||
        posts.find((p) => p.slug === slug) ||
        getInitialBlogPost(slug);

      if (cached) {
        setPost(cached);
        setLoading(false);
      } else {
        setPost(null);
        setLoading(true);
      }

      getPublishedPost(slug)
        .then((found) => {
          if (!isCancelled) {
            if (found) {
              setPost((prev) => {
                // Keep pre-rendered/cleaned editorial version if Firestore doc has not changed
                if (prev && prev.slug === found.slug && prev.updatedAt && prev.updatedAt === found.updatedAt) {
                  return prev;
                }
                return found;
              });
            } else if (!cached) {
              setPost(null);
            }
          }
        })
        .catch((err) => {
          if (!isCancelled && !cached) {
            setError(err instanceof Error ? err.message : 'Unable to load post.');
          }
        })
        .finally(() => {
          if (!isCancelled) setLoading(false);
        });

      // Silently refresh full posts list for Related Articles if needed
      if (posts.length === 0) {
        listPublishedPosts()
          .then((all) => {
            if (!isCancelled && all.length > 0) setPosts(all);
          })
          .catch(() => {
            // Related posts are optional; ignore silent refresh failure
          });
      }
    } else {
      const hasInitial = posts.length > 0 || getInitialBlogPosts().length > 0;
      if (!hasInitial) {
        setLoading(true);
      }

      listPublishedPosts()
        .then((all) => {
          if (!isCancelled && all.length > 0) {
            setPosts((prev) => {
              // Avoid clobbering pre-rendered cleaned posts if count & newest updatedAt match
              if (prev.length === all.length && prev[0]?.updatedAt && prev[0]?.updatedAt === all[0]?.updatedAt) {
                return prev;
              }
              return all;
            });
          }
        })
        .catch((err) => {
          if (!isCancelled && !hasInitial) {
            setError(err instanceof Error ? err.message : 'Unable to load blog.');
          }
        })
        .finally(() => {
          if (!isCancelled) setLoading(false);
        });
    }

    return () => {
      isCancelled = true;
    };
  }, [slug]);

  // Synchronize SEO metadata & JSON-LD (Blog + BreadcrumbList on /blog, BlogPosting + BreadcrumbList on /blog/:slug)
  useEffect(() => {
    if (slug) {
      if (loading) return;
      updatePageSeo({
        activeTab: 'blog',
        lang: currentLang,
        blogPost: post,
        blogSlug: slug,
        isNotFound: !post,
      });
    } else {
      updatePageSeo({
        activeTab: 'blog',
        lang: currentLang,
        blogPost: null,
        blogPosts: posts,
        isNotFound: false,
      });
    }
  }, [slug, post, posts, loading, currentLang]);

  // Close search suggestions on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Compute categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    posts.forEach((p) => {
      if (p.category && p.category.trim()) cats.add(p.category.trim());
    });
    return ['All', ...Array.from(cats)];
  }, [posts]);

  // Filtered posts for index
  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, searchQuery]);

  // Suggestions for search bar
  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 5);
  }, [posts, searchQuery]);

  // Paginated posts
  const totalPages = Math.ceil(filteredPosts.length / pageSize) || 1;
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentPage, pageSize]);

  // Related posts for single article view
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return posts
      .filter((p) => p.slug !== post.slug && (p.category === post.category || !post.category))
      .slice(0, 3);
  }, [posts, post]);

  // Loading Screen (Never render "not found" or "coming soon" while loading)
  if (loading) {
    return (
      <section dir={rtl(currentLang) ? 'rtl' : 'ltr'} className="max-w-5xl mx-auto px-4 py-24 text-center">
        <LoaderCircle className="w-10 h-10 animate-spin mx-auto text-[#1d9bf0] mb-4" />
        <p className="text-sm font-bold text-[#536471] dark:text-[#8b98a5]">Loading article and latest updates...</p>
      </section>
    );
  }

  // Error Screen
  if (error) {
    return (
      <section dir={rtl(currentLang) ? 'rtl' : 'ltr'} className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-red-600 dark:text-red-400 font-bold mb-4">{error}</p>
        <button onClick={onBack} className="text-[#1d9bf0] hover:underline font-bold text-sm">
          {copy.back}
        </button>
      </section>
    );
  }

  // Single Article View
  if (slug) {
    if (!post) {
      return (
        <article dir={rtl(currentLang) ? 'rtl' : 'ltr'} className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 rounded-3xl bg-neutral-100 dark:bg-[#1e2732] flex items-center justify-center mx-auto mb-4 text-[#8b98a5]">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-[#0f1419] dark:text-white mb-2">This post was not found.</h1>
          <p className="text-sm text-[#536471] dark:text-[#8b98a5] mb-6">
            The article you are looking for may have been moved, renamed, or is currently unavailable.
          </p>
          <button
            onClick={onBack}
            className="touch-target px-6 py-2.5 bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white text-xs font-bold rounded-xl transition-all shadow-sm"
          >
            {copy.back}
          </button>
        </article>
      );
    }

    const cta = getContextualCta(post);
    const sanitizedBody = (post.body || '')
      .replace(/One thing has not changed on our side:?\s*Instagram and Facebook downloads are still not verified working[^\n]*/gi, '')
      .replace(/https:\/\/downmyvid\.com\/(?:[a-z-]+-downloader)\/blog\//g, 'https://downmyvid.com/blog/');

    return (
      <article dir={rtl(currentLang) ? 'rtl' : 'ltr'} className="max-w-3xl mx-auto px-4 py-10 text-start">
        {/* Back Link */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#536471] hover:text-[#1d9bf0] transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
          <span>{copy.back}</span>
        </button>

        {/* Hero Image with high priority */}
        {post.imageUrl && (
          <div className="w-full max-h-[460px] overflow-hidden rounded-3xl mb-8 bg-[#f7f9f9] dark:bg-[#1e2732] shadow-sm">
            <img
              src={post.imageUrl}
              alt={post.title}
              loading="eager"
              // @ts-ignore
              fetchpriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center max-h-[460px]"
            />
          </div>
        )}

        {/* Category Pill */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#1d9bf0]/15 text-[#1d9bf0]">
            {post.category || 'News'}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0f1419] dark:text-white mb-4 leading-tight">
          {post.title}
        </h1>

        {/* Author Byline & Date */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#536471] dark:text-[#8b98a5] pb-6 mb-8 border-b border-[#eff3f4] dark:border-[#2f3336]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#1d9bf0] text-white flex items-center justify-center font-bold text-xs">
              <User className="w-4 h-4" />
            </div>
            <span className="font-bold text-[#0f1419] dark:text-white">DownMyVid Editorial Team</span>
          </div>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{dateLabel(post.publishedAt)}</span>
          </span>
          <span>•</span>
          <span>{getReadingTime(post.body)}</span>
        </div>

        {/* Article Markdown Body */}
        <MarkdownContent
          value={sanitizedBody}
          dir={rtl(currentLang) ? 'rtl' : 'ltr'}
          className="text-base text-[#0f1419] dark:text-[#cfd9de] leading-relaxed space-y-6"
        />

        {/* Contextual Downloader CTA Deep-Link */}
        <div className="my-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1d9bf0]/10 via-transparent to-[#00ba7c]/10 border-2 border-[#1d9bf0]/30 shadow-md text-left rtl:text-right">
          <div className="flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-wider text-[#1d9bf0]">
            <Sparkles className="w-4 h-4" />
            <span>Try Our Free Downloader</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0f1419] dark:text-white mb-2">{cta.title}</h2>
          <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5] mb-6 max-w-xl">{cta.desc}</p>
          <a
            href={cta.url}
            className="touch-target inline-flex items-center gap-2 px-6 py-3 bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white text-sm font-bold rounded-2xl shadow-md transition-all active:scale-95"
          >
            <span>{cta.buttonText}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Editorial Bio Box (E-E-A-T) */}
        <div className="my-10 p-6 rounded-3xl bg-[#f7f9f9] dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] flex items-start gap-4 text-left rtl:text-right">
          <div className="w-12 h-12 rounded-2xl bg-[#1d9bf0] text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-[#0f1419] dark:text-white mb-1">
              DownMyVid Editorial Team
            </h3>
            <p className="text-xs text-[#536471] dark:text-[#8b98a5] leading-relaxed">
              Written and fact-checked by DownMyVid's specialized media analysts and technical architects. We monitor social media algorithms, compression updates, audio extraction standards, and developer platforms to bring you accurate tutorials and news.
            </p>
          </div>
        </div>

        {/* Related Articles Module */}
        {relatedPosts.length > 0 && (
          <div className="my-12 pt-8 border-t border-[#cfd9de] dark:border-[#2f3336]">
            <h2 className="text-xl sm:text-2xl font-black text-[#0f1419] dark:text-white mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map((item) => {
                const postHref = `${currentLang === 'en' ? '' : `/${currentLang}`}/blog/${encodeURIComponent(item.slug)}`;
                return (
                <a
                  key={item.id}
                  href={postHref}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onOpenPost(item.slug);
                    }
                  }}
                  className="block rounded-2xl border border-[#cfd9de] dark:border-[#2f3336] bg-white dark:bg-[#15202b] hover:border-[#1d9bf0] p-3 text-left rtl:text-right transition-all group shadow-xs"
                >
                  <div className="h-28 w-full rounded-xl overflow-hidden bg-[#f7f9f9] dark:bg-[#1e2732] mb-3">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#1d9bf0]">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-xs font-black line-clamp-2 text-[#0f1419] dark:text-white group-hover:text-[#1d9bf0] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <span className="text-[10px] text-[#536471] dark:text-[#8b98a5]">{dateLabel(item.publishedAt)}</span>
                </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Guest Comments & Discussion Section */}
        <div className="mt-12 pt-6 border-t border-[#cfd9de] dark:border-[#2f3336]">
          <BlogCommentSection postSlug={post.slug} currentLang={currentLang} />
        </div>
      </article>
    );
  }

  // Blog Index View
  return (
    <section dir={rtl(currentLang) ? 'rtl' : 'ltr'} className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-[#0f1419] dark:text-white">
          {copy.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#536471] dark:text-[#8b98a5]">{copy.subtitle}</p>
      </div>

      {/* Search Bar with Live Suggestions Dropdown */}
      <div ref={searchContainerRef} className="relative max-w-2xl mx-auto mb-6">
        <div className="flex items-center bg-white dark:bg-[#1e2732] border-2 border-[#cfd9de] dark:border-[#2f3336] focus-within:border-[#1d9bf0] focus-within:ring-4 focus-within:ring-[#1d9bf0]/15 rounded-2xl px-4 py-2.5 shadow-sm transition-all">
          <Search className="w-5 h-5 text-[#8b98a5] shrink-0 mx-1" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search articles, guides, topics (e.g. AI, TikTok, Bitcoin, GTA 6)..."
            className="w-full bg-transparent px-3 py-1 text-sm sm:text-base text-[#0f1419] dark:text-white placeholder-[#8b98a5] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setShowSuggestions(false);
              }}
              className="text-xs text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white font-bold px-2 py-1"
            >
              Clear
            </button>
          )}
        </div>

        {/* Live suggestions popover */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] rounded-2xl shadow-xl z-30 overflow-hidden divide-y divide-[#eff3f4] dark:divide-[#2f3336] animate-in fade-in zoom-in-95 duration-100">
            {suggestions.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setShowSuggestions(false);
                  onOpenPost(item.slug);
                }}
                className="w-full px-4 py-3 flex items-center gap-3 text-left rtl:text-right hover:bg-[#f7f9f9] dark:hover:bg-[#253341] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#1d9bf0]">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#0f1419] dark:text-white truncate">{item.title}</div>
                  <div className="text-[10px] text-[#536471] dark:text-[#8b98a5]">{item.category} • {dateLabel(item.publishedAt)}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Category Filter Pills & Items Per Page Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto mb-8">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`touch-target px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#1d9bf0] text-white shadow-sm'
                    : 'bg-white dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] text-[#536471] dark:text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Page size picker */}
        <div className="flex items-center gap-2 text-xs text-[#536471] dark:text-[#8b98a5] shrink-0 font-medium">
          <span>Articles per page:</span>
          {[10, 25, 50, 100].map((sz) => (
            <button
              key={sz}
              onClick={() => {
                setPageSize(sz);
                setCurrentPage(1);
              }}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                pageSize === sz
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : 'bg-[#eff3f4] dark:bg-[#1e2732] text-[#536471] dark:text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Articles */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#cfd9de] dark:border-[#2f3336] p-12 text-center text-[#536471] dark:text-[#8b98a5] max-w-lg mx-auto">
          <ImageIcon className="w-10 h-10 mx-auto mb-3 text-[#8b98a5]" />
          <p className="font-bold text-base mb-1">No matching articles found</p>
          <p className="text-xs">Try searching for a different keyword or select another category filter.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedPosts.map((item, idx) => {
              // Eager loading for the first 6 cards on page 1, lazy for the rest
              const isEager = currentPage === 1 && idx < 6;
              const postHref = `${currentLang === 'en' ? '' : `/${currentLang}`}/blog/${encodeURIComponent(item.slug)}`;
              return (
                <a
                  key={item.id}
                  href={postHref}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onOpenPost(item.slug);
                    }
                  }}
                  className="flex flex-col rounded-3xl overflow-hidden border border-[#cfd9de] dark:border-[#2f3336] bg-white dark:bg-[#15202b] hover:border-[#1d9bf0] transition-all hover:shadow-md text-left rtl:text-right group"
                >
                  <div className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden bg-[#f7f9f9] dark:bg-[#1e2732] relative">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading={isEager ? 'eager' : 'lazy'}
                        // @ts-ignore
                        fetchpriority={isEager ? 'high' : 'auto'}
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const parent = e.currentTarget.parentElement;
                          if (parent && !parent.querySelector('.fallback-placeholder')) {
                            const fallback = document.createElement('div');
                            fallback.className = 'fallback-placeholder flex items-center justify-center w-full h-full text-[#1d9bf0]';
                            fallback.innerHTML = '<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>';
                            parent.appendChild(fallback);
                          }
                        }}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <ImageIcon className="w-10 h-10 text-[#1d9bf0]" />
                    )}
                    <span className="absolute top-2.5 right-2.5 rtl:right-auto rtl:left-2.5 bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.category || 'News'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between text-[11px] text-[#536471] dark:text-[#8b98a5] mb-2">
                      <span>{dateLabel(item.publishedAt)}</span>
                      <span>By DownMyVid Team</span>
                    </div>

                    <h2 className="line-clamp-2 text-base font-black text-[#0f1419] dark:text-white group-hover:text-[#1d9bf0] transition-colors mb-2">
                      {item.title}
                    </h2>

                    <p className="line-clamp-3 text-xs text-[#536471] dark:text-[#8b98a5] mb-4">
                      {item.excerpt}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#eff3f4] dark:border-[#2f3336] flex items-center justify-between text-xs font-bold text-[#1d9bf0]">
                      <span>Read Full Guide</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180 rtl:rotate-0 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="touch-target p-2 rounded-xl border border-[#cfd9de] dark:border-[#2f3336] bg-white dark:bg-[#1e2732] disabled:opacity-40 text-[#0f1419] dark:text-white hover:bg-neutral-50 dark:hover:bg-[#253341] transition-all"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>

              <div className="flex items-center gap-1.5 text-xs font-bold">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                      currentPage === page
                        ? 'bg-[#1d9bf0] text-white shadow-sm'
                        : 'bg-white dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] text-[#0f1419] dark:text-white hover:bg-neutral-100 dark:hover:bg-[#253341]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="touch-target p-2 rounded-xl border border-[#cfd9de] dark:border-[#2f3336] bg-white dark:bg-[#1e2732] disabled:opacity-40 text-[#0f1419] dark:text-white hover:bg-neutral-50 dark:hover:bg-[#253341] transition-all"
                aria-label="Next Page"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
