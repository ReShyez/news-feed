import type { NewsItem } from "#shared/type/types";
import { normalizeDate } from '#server/utils/normalizeData'

type Image = {
    url: string;
    type: string;
    length: string;
}

export interface lentaNewsRss {
    guid: string;
    title: string;
    link: string;
    description?: string;
    pubDate?: string;
    enclosure?: Image ;
    category: string;
}

export function normalizeLentaNews (items: lentaNewsRss[] ) : NewsItem[] {
    return items.map((item) => {
        return {
            id: item.guid || item.link,
            title: item.title,
            description: item.description || '',
            imageUrl:  item.enclosure?.url || '',
            link: item.link,
            source: 'lenta',
            publishedAt: normalizeDate(item.pubDate),
        }
    });

}