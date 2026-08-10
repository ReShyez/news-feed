<template>
  <div class="search">
    <label for="search" class="search__label" aria-label="Поиск"/>
    <input v-model="searchData" type="search" id="search" class="search__input" @input="goSearch"/>
    <svg width="20" height="20" viewBox="0 0 20 20" class="search__icon">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M8.48485 1.81818C4.80295 1.81818 1.81818 4.80295 1.81818 8.48485C1.81818 12.1667 4.80295 15.1515 8.48485 15.1515C10.2942 15.1515 11.9352 14.4307 13.1363 13.2606C13.1548 13.2382 13.1745 13.2165 13.1955 13.1956C13.2165 13.1746 13.2382 13.1549 13.2606 13.1364C14.4307 11.9352 15.1515 10.2942 15.1515 8.48485C15.1515 4.80295 12.1667 1.81818 8.48485 1.81818ZM15.093 13.8074C16.2669 12.3518 16.9697 10.5004 16.9697 8.48485C16.9697 3.7988 13.1709 0 8.48485 0C3.7988 0 0 3.7988 0 8.48485C0 13.1709 3.7988 16.9697 8.48485 16.9697C10.5004 16.9697 12.3518 16.2669 13.8074 15.0931L18.448 19.7337C18.803 20.0888 19.3786 20.0888 19.7337 19.7337C20.0887 19.3787 20.0887 18.8031 19.7337 18.4481L15.093 13.8074Z" fill="currentColor"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { debounce } from '~/utils/helpers/debounce/debounce'

const route = useRoute();

const searchData = ref(
    typeof route.query.q === 'string'
        ? route.query.q
        : ''
);

const goSearch = debounce(() => {
  const nextQuery = { ...route.query };

  const search = searchData.value.trim();

  if (search) {
    nextQuery.q = search;
  } else {
    delete nextQuery.q;
  }

  navigateTo({
    path: '/news/1',
    query: nextQuery,
  })
}, 600);
</script>

<style lang="postcss">
.search {
  position: relative;
  display: block;
  width: 321px;

  @media (max-width: 768px) {
    width: 100%;

  }

  &__input {
    padding: 10px;
    width: 100%;
    height: 40px;
    border: none;
    box-shadow:
        0 1px 4px rgb(0 0 0 / 5%),
        0 2px 4px rgb(0 0 0 / 5%);

    &:focus-visible {
      border: none;
      outline: none;
      box-shadow:
          0 2px 4px rgb(0 0 0 / 5%),
          0 4px 4px rgb(0 41 255 / 5%);
    }

    &::-webkit-search-cancel-button {
      appearance: none;
    }
  }

  &__icon {
    position: absolute;
    top: 50%;
    right: 10px;
    width: 20px;
    height: 20px;
    color: #dcdcdc;
    transform: translateY(-50%);
    pointer-events: none;


  }

  &:focus-within .search__icon {
     color: #0029ff;
   }
}
</style>