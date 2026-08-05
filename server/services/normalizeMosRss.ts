import type { NewsItem } from "#shared/type/types";
import { normalizeDate } from '#server/utils/normalizeData'

type Image = {
    url: string;
    type: string;
}

export interface mosNewsRss {
    title: string;
    link: string;
    description?: string;
    pubDate?: string;
    enclosure?: Image[] | undefined;
}

export function normalizeMosNews (items: mosNewsRss[] ) : NewsItem[] {
    return items.map((item) => {
        return {
            id: item.link,
            title: item.title,
            description: item.description || '',
            imageUrl:  item.enclosure?.[0]?.url || '',
            link: item.link,
            source: 'mos',
            publishedAt: normalizeDate(item.pubDate),
        }
    })

}