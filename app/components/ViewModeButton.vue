<template>
  <div class="view-switcher">
  <button
      class="view-switcher__button"
      :class="{ 'view-switcher__button_active': modelValue === 'list' }"
      aria-label="Отображать списком"
      @click="changeView('list')"
  >
    <svg width="18" height="18" viewBox="0 0 18 18" >
      <rect width="18" height="8" fill="currentColor"/>
      <rect y="10" width="18" height="8" fill="currentColor"/>
    </svg>
  </button>

<button
    class="view-switcher__button"
    :class="{ 'view-switcher__button_active': modelValue === 'grid' }"
    aria-label="Отображать сеткой"
    @click="changeView('grid')"
>
  <svg width="18" height="18" viewBox="0 0 18 18" >
    <rect width="8" height="8" fill="currentColor" />
    <rect y="10" width="8" height="8" fill="currentColor"/>
    <rect x="10" width="8" height="8" fill="currentColor"/>
    <rect x="10" y="10" width="8" height="8" fill="currentColor"/>
  </svg>
</button>
</div>
</template>
<script setup lang="ts">
  import type { ViewMode } from "#shared/type/types"

  defineProps<{
    modelValue: ViewMode;
  }>()

  const emit = defineEmits(['changeMode']);

  function changeView(mode: ViewMode) {
    emit('changeMode', mode)
  }
</script>
<style lang="postcss">
  .view-switcher {
    display: flex;
    gap: 16px;

    &__button {
      padding: 0;
      border: 0;
      background: transparent;
      color: #c4c4c4;
      cursor: pointer;

      svg {
        display: block;
        width: 18px;
        height: 18px;
      }

      &_active {
        color: #0029ff;
      }
    }
  }
</style>