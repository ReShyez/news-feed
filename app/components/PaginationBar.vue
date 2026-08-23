<template>
  <ul v-if="total > 1" class="pagination-list">
    <li v-for="(item, index) in visiblePages" :key="`${item}-${index}`">
      <span v-if="item === '...'" class="pagination-list__dots"> ... </span>

      <NuxtLink v-else
                :to="{ path: `/news/${item}`, query: route.query}"
                class="pagination-list__link"
                :class="item === current ? 'pagination-list__link-active' : ''"
      >

        {{ item }}

      </NuxtLink>

    </li>
  </ul>

</template>

<script setup lang="ts">
const props = defineProps<{
  current: number;

  total: number;

  source?: string;
}>();

const route = useRoute();

const totalPages = computed(() => {
  return Array.from({ length: props.total }, (_, i) => i + 1);
})

const visiblePages = computed(() => {
  const pages = totalPages.value;

  if (pages.length <= 5) {
    return pages;
  }

  const start = Math.min(
      Math.max(props.current - 2, 0),
      pages.length - 5
  );

  const visible = pages.slice(start, start + 4);
  const last = pages[pages.length - 1];

  // если дошли почти до конца — многоточие уже не нужно
  if (visible[visible.length - 1] === last - 1) {
    return [...visible, last];
  }

  return [...visible, '...', last];
});
</script>



<style lang="postcss">
.pagination-list {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 24px;

  &__link {
    font-size: 18px;
    font-weight: 700;

    &-active {
      color: #0029FF;
    }
  }

  &__dots {
    font-size: 18px;
    font-weight: 700;
  }
}
</style>