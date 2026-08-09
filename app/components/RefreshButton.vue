<template>
  <button class="refresh-button" @click="refreshPage">
    <img src="../assets/icons/refresh.svg" alt="Обновить">
  </button>
  
</template>

<script setup lang="ts">
const refreshPage = () => {
  navigateTo({
    path: '/news/1'
  })
}
</script>

<style>
.refresh-button {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 1px 1px 1px 1px rgba(0, 0, 0, 0.5);
}
</style>