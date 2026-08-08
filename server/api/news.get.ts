import { XMLParser } from 'fast-xml-parser'
import { normalizeLentaNews } from "#server/services/normalizeLentaRss";
import { normalizeMosNews } from "#server/services/normalizeMosRss";
import type { NewsResponse } from "#shared/type/types";

export default defineEventHandler(async (event) :Promise<NewsResponse>   => {
    const options = {
        ignoreAttributes: false,
        attributeNamePrefix: "",
        parseTagValue: true,
        trimValues: true
    };

    const parser = new XMLParser(options);
    const query = getQuery(event);
    const parsedPage = Number(query.page);
    const parsedSource = String(query.source);

    const isValidSource =
        parsedSource === 'mos' || parsedSource === 'lenta'

    try {
        const [lentaNewsRss, mosNewsRss] = await Promise.all([
            $fetch<string>('https://lenta.ru/rss/news/', {
                responseType: 'text',
            }),

            $fetch<string>('https://www.mos.ru/rss/', {
                responseType: 'text',
            }),
        ]);

        const feedLenta = parser.parse(lentaNewsRss);
        const feedMos = parser.parse(mosNewsRss);


        const mosNews = normalizeMosNews(feedMos.rss.channel.item);
        const lentaNews = normalizeLentaNews(feedLenta.rss.channel.item);

        const news = [...lentaNews, ...mosNews ].sort((firstNews, secondNews) =>
            Date.parse(secondNews.publishedAt) -
            Date.parse(firstNews.publishedAt)
        );


        const filteredItems = isValidSource ? news.filter((item) => {
            return item.source === parsedSource;
        }) : news;


        //высчитываем пагинацию
        const pageSize = 10;

        const requestedPage = (Number.isInteger(parsedPage) && parsedPage > 0) ? parsedPage : 1;
        const totalItems = filteredItems.length;
        const totalPages = Math.ceil(totalItems / pageSize);
        const currentPage = Math.min(requestedPage, totalPages);
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = startIndex + pageSize
        const currentItems = filteredItems.slice(startIndex, endIndex)


        return {
            items: currentItems,

            pagination: {
                page: currentPage,
                pageSize,
                totalItems,
                totalPages,
            },
        }

    }
    catch (error) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Не удалось получить новостные RSS-ленты'
        })
    }

});
