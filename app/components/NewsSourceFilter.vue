<template>
  <div class="toggle-container">
    <button class="toggle-button" @click="changeSource('all')" :class="{ active: currentSource === 'all' }">Все</button>
    <button class="toggle-button" @click="changeSource('mos')" :class="{ active: currentSource === 'mos' }">Mos.ru</button>
    <button class="toggle-button" @click="changeSource('lenta')" :class="{ active: currentSource === 'lenta' }">Lenta.ru</button>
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