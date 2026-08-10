<template>
  <div class="toggle-source">
    <button class="toggle-source__button" @click="changeSource('all')" :class="{ 'toggle-source__button_active': currentSource === 'all' }">Все</button>
    <button class="toggle-source__button" @click="changeSource('mos')" :class="{ 'toggle-source__button_active': currentSource === 'mos' }">Mos.ru</button>
    <button class="toggle-source__button" @click="changeSource('lenta')" :class="{ 'toggle-source__button_active': currentSource === 'lenta' }">Lenta.ru</button>
  </div>

</template>

<script setup lang="ts">
const route = useRoute();

const currentSource = computed(() => {
  if (route.query.source === 'mos' || route.query.source === 'lenta') return route.query.source;
  else return 'all';
});

function changeSource(source: string) {
  if(source === 'all') {
    navigateTo({
      path: '/news/1',
    })
  } else {
    navigateTo({
      path: '/news/1',
      query: {
        ...route.query,
        source: source,
      }
    })
  }
}
</script>

<style lang="postcss">
.toggle-source {
  display: flex;
  flex-direction: row;
  gap: 15px;

  &__button {
    font-size: 16px;
    font-weight: 700;
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    color: #0029ff;

    &_active {
      color: #000000;
    }
  }
}
</style>