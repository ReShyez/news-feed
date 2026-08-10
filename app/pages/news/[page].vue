<template>

    <p v-if="status === 'pending' || !newsStore.init">
      Загрузка...
    </p>

    <p v-else-if="error">
      Не удалось загрузить новости
    </p>

    <template v-else-if="newsData && newsStore.init">
      <section class="news-page">

        <header class="news-page__header">
          <div class="news-page__header-content">
            <h1 class="news-page__title">
              Список новостей
            </h1>
            <RefreshButton/>
          </div>
          <SearchBar/>
        </header>

        <hr class="news-page__header-divider"/>

        <article class="news-page__content">
          <div class="news-page__content-control">
            <NewsSourceFilter class="news-page__source-filter"/>
            <ViewModeButton
                class="news-page__view-mode-button"
                :model-value="newsStore.viewMode"
                @change-mode="changeViewMode"
            />
          </div>

          <ul class="news-page__news-list" :class="`news-page__news-list_${newsStore.viewMode}`">

            <li v-for="item in newsData?.items"
                :key="item.id"
                class="news-page__news-item"
            >
              <NewsCard :news="item" :viewMode="newsStore.viewMode"/>
            </li>

          </ul>

        </article>


      </section>

      <footer class="news-page__footer">
        <PaginationBar :total="newsData.pagination.totalPages" :current="newsData.pagination.page" :source="source"/>

      </footer>

    </template>



</template>

<script setup lang="ts">
import { NewsResponse } from '#shared/type/types'
import PaginationBar from "~/components/PaginationBar.vue";
import SearchBar from "~/components/SearchBar.vue";
import type { ViewMode } from "#shared/type/types"
const route = useRoute();
const page = computed(() => route.params.page);

const newsStore = useNewsStore()

function changeViewMode(mode: ViewMode) {
  newsStore.setViewMode(mode)
}

const source = computed(() => {
  if (route.query.source === 'mos' || route.query.source === 'lenta') return route.query.source;
  else return undefined;
});

const searchQuery = computed(() => {
  return typeof route.query.q === 'string'
      ? route.query.q
      : ''
});

const asyncDataKey = computed(() => `news-page-${page.value}-${source.value ?? 'all'}-${searchQuery.value}`);



const { data, error, status } = await useAsyncData(
    asyncDataKey,
    (_nuxtApp, { signal }) =>
        $fetch('/api/news', {
          query: {
            page: page.value,
            source: source.value,
            q: searchQuery.value,
          },
          signal,
        }),
);

const newsData = computed<NewsResponse>(() => data.value);

onMounted(() => {
  newsStore.initialize();
})
</script>

<style lang="postcss">
.news-page {
  &__header {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 20px;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: start;
    }
  }

  &__header-content {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 30px;
  }

  &__title {
    font-size: 36px;
    width: fit-content;

    @media (min-width: 768px) and (max-width: 1060px) {
      width: min-content;
    }

    @media (max-width: 768px) {
      font-size: 26px;
      width: fit-content;
    }
  }

  &__header-divider {
    margin-top: 36px;
    border: none;
    background-color: #E5E5E5;
    height: 1px;
  }

  &__content {
    margin-top: 26px;
  }

  &__content-control {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  &__news-list {
    margin-top: 28px;

    &_grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 1fr;
      gap: 20px;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }

    &_list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  }

  &__footer {
    margin-top: 50px;
  }
}
</style>