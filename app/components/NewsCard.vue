<template>
  <a :href="news.link" target="_blank">
    <article class="news-card" :class="`news-card__mode_${viewMode}`">
      <div class="news-card__content" :class="`news-card__content_${viewMode}`">
        <div class="news-card__image">
          <img v-if="news.imageUrl && viewMode=== 'list'" :src="news.imageUrl"
               :alt="news.title" class="news-card__image-url"/>
        </div>


        <div class="news-card__info">
          <h2 class="news-card__title">
            {{ news.title }}
          </h2>

          <p v-if="news.description" class="news-card__description">
            {{ news.description }}

          </p>
        </div>

      </div>

      <span class="news-card__action">
        Подробнее
      </span>

      <div class="news-card__footer">
        <span class="news-card__source">{{ source }}</span>
        <span class="news-card__date">{{ formatDate }}</span>
      </div>

    </article>
  </a>
</template>

<script setup lang="ts">
import type { NewsItem, ViewMode } from "#shared/type/types"

const props = defineProps<{
  news: NewsItem;
  viewMode: ViewMode;
}>();

const source = computed(() => {
  switch (props.news.source) {
    case "lenta":
      return 'www.lenta.ru'
    case "mos":
      return 'www.mos.ru'
  }
});

const formatDate = computed(() => {
  return new Date(props.news.publishedAt).toLocaleDateString('ru-RU');
})
</script>

<style lang="postcss">
  .news-card {
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 30px 30px 0 30px;
    background-color: #FFFFFF;
    box-shadow: 0 1px 4px rgb(0 0 0 / 5%),
    0 2px 4px rgb(0 0 0 / 5%);

    &__mode {
      &_list {
        padding-bottom: 4px;
      }

      &_grid {
        padding-bottom: 16px;
      }
    }

    &__content {
      display: flex;
      flex-direction: row;
      gap: 30px;

      @media ( max-width: 768px) {
        flex-direction: column;
        gap: 20px;
      }

    }

    &__info {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    &__image {
      width: 200px;
      height: 100px;
      flex-shrink: 0;

      @media ( max-width: 768px) {
        width: 100%;
        height: 100%;
        aspect-ratio: 2 / 1;
      }
    }

    &__image-url {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &__title {
      font-size: 18px;
      line-height: 22px;
      color: #0029ff;
    }

    &__description {
      font-size: 14px;
      line-height: 20px;
    }

    &__source {
      text-decoration: underline;
    }

    &__action {
      margin-block: 20px;
      font-size: 14px;
      color: #0029ff;
      text-decoration: underline;
    }

    &__footer {
      margin-top: auto;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      color: #dcdcdc;
    }
  }
    @media (min-width: 768px) {
      .news-card__mode_list .news-card__action {
        display: none;
      }

      .news-card__mode_list .news-card__footer {
        margin-top: 35px;
      }
    }

</style>