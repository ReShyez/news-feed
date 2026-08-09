<template>
  <div class="search">
    <label for="search" class="search__label">Тут будет лупазалупа</label>
    <input v-model="searchData" type="text" id="search" class="search__input" @input="goSearch"/>
  </div>
</template>

<script setup lang="ts">
import { debounce } from '~/utils/helpers/debounce/debounce'

const route = useRoute()

const searchData = ref(
    typeof route.query.q === 'string'
        ? route.query.q
        : ''
)

const goSearch = debounce(() => {
  const nextQuery = { ...route.query }

  const search = searchData.value.trim()

  if (search) {
    nextQuery.q = search
  } else {
    delete nextQuery.q
  }

  navigateTo({
    path: '/news/1',
    query: nextQuery,
  })
}, 600)
</script>