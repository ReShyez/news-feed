import { XMLParser } from 'fast-xml-parser'
import { normalizeLentaNews } from "#server/services/normalizeLentaRss.ts";
import {normalizeMosNews} from "#server/services/normalizeMosRss.ts";

export default defineEventHandler(async () => {
    const options = {
        ignoreAttributes: false,
        attributeNamePrefix: "",
        parseTagValue: true,
        trimValues: true
    };

    const parser = new XMLParser(options);


        try {
            const lentaNewsRss  = await $fetch<string>('https://lenta.ru/rss/news/', {
                responseType: 'text'
            })

            const mosNewsRss  = await $fetch<string>('https://www.mos.ru/rss/', {
                responseType: 'text'
            })

            const feedLenta = parser.parse(lentaNewsRss);
            const feedMos = parser.parse(mosNewsRss);


            const mosNews = normalizeMosNews(feedMos.rss.channel.item)
            const lentaNews = normalizeLentaNews(feedLenta.rss.channel.item)

            const news = [ ...mosNews, ...lentaNews ].sort((firstNews, secondNews) =>
                Date.parse(secondNews.publishedAt) -
                Date.parse(firstNews.publishedAt)
            );

            return {
                itemsCount: news.length,
                items: news
            }

        }
        catch (error) {
            throw createError({
                statusCode: 500,
                statusMessage: 'Не удалось получить новостные RSS-ленты'
            })
        }

    });
