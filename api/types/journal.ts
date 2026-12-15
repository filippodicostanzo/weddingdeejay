// api/types/journal.ts
export interface JournalCategoryRef {
    id: number;
    identifier: string;
    name: string;
}

export interface JournalCategory extends JournalCategoryRef {
    description: string | null;
    posts_count: number;
}

export interface JournalTag extends JournalCategoryRef {
    posts_count?: number;
}

export interface JournalPost {
    id: number;
    /** Stable slug used in URLs. */
    identifier: string;
    locale: 'it' | 'en';
    title: string;
    excerpt: string | null;
    cover: string | null;
    cover_alt: string | null;
    category: JournalCategoryRef | null;
    tags: JournalCategoryRef[];
    author: string | null;
    featured: boolean;
    /** Minutes. */
    reading_time: number;
    /** Times the article was opened on the website. */
    views: number;
    published_at: string;
    updated_at: string;
}

/** Single article: adds the full HTML body, SEO fields and related articles. */
export interface JournalPostDetail extends JournalPost {
    content: string | null;
    meta_title: string;
    meta_description: string | null;
    related: JournalPost[];
}

export interface JournalPage {
    data: JournalPost[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}
