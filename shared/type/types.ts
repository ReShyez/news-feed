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