import { Article, Author, Category } from '@/types'

export const mockCategories: Record<string, Category> = {
  politics: { id: 'cat-1', name: 'Politics', slug: 'politics' },
  global: { id: 'cat-2', name: 'Global Affairs', slug: 'global' },
  defense: { id: 'cat-3', name: 'Defense & Security', slug: 'defense' },
  economy: { id: 'cat-4', name: 'Economy', slug: 'economy' },
  tech: { id: 'cat-5', name: 'Tech Policy', slug: 'tech' },
  opinion: { id: 'cat-6', name: 'Opinion', slug: 'opinion' },
}

export const mockAuthors: Author[] = [
  {
    "id": "author-1",
    "name": "The National Feed Newsroom",
    "slug": "thenationalfeed-newsroom",
    "role": "International News Network",
    "bio": "Latest news and analysis from The National Feed.",
    "avatar": {
      "id": "media-a1",
      "filename": "avatar.jpg",
      "url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      "alt": "The National Feed Newsroom"
    },
    "twitter": "thenationalfeed",
    "email": "news@aljazeera.net"
  },
  {
    "id": "author-2",
    "name": "The National Feed Editorial Desk",
    "slug": "thenationalfeed-editorial",
    "role": "Senior Newsroom Desk",
    "bio": "Latest breaking political and international reporting from The National Feed news team.",
    "avatar": {
      "id": "media-a2",
      "filename": "avatar.jpg",
      "url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      "alt": "The National Feed Editorial Desk"
    },
    "twitter": "thenationalfeed",
    "email": "news@thenationalfeed.com"
  }
]

// Sample articles removed: the site shows only real, published articles.
export const mockArticles: Article[] = []

export const mockLiveUpdates: { id: string; timestamp: string; headline: string; body: string; isBreaking: boolean }[] = []
