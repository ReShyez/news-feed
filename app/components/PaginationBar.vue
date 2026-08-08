<template>
  <ul v-if="total" class="pagination-list">
    <li v-for="item in totalPages" class="pagination-list__item">
      <NuxtLink :to="`/news/${item}`" class="pagination-list__link" :class="item == current ? 'pagination-list__link-active' : ''">
        {{ item }}
      </NuxtLink>

    </li>
  </ul>

</template>

<script setup lang="ts">

const props = defineProps<{
  current: number;
  total: number;
}>();

const totalPages = computed(() => {
  return Array.from({ length: props.total }, (_, i) => i + 1);
})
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
      color: #0029FF                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    ;
    }
  }
}
</style>