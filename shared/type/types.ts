export type NewsSource = 'mos' | 'lenta';

export interface NewsItem {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    link: string;
    source: NewsSource;
    publishedAt: string;
}

export interface NewsPagination {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
}

export interface NewsResponse {
    items: NewsItem[];
    pagination: NewsPagination;
}

export type ViewMode = 'grid' | 'list';