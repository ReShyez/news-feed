<template>
  <div class="default-layout">
    <div class="default-layout__container">
      <slot />
    </div>
  </div>
</template>

<style lang="postcss">
.default-layout {
  min-height: 100dvh;
  padding: 40px clamp(20px, calc(14.778vw - 42.808px), 170px);

  &__container {
    width: 100%;
    max-width: 1400px;
    margin-inline: auto;
  }

}
</style>