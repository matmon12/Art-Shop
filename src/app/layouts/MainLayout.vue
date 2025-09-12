<template>
  <AppBar ref="bar" />
  <AppHeader class="section" :scroll-top="barHeight" />
  <main>
    <div class="container">
      <router-view></router-view>
    </div>
  </main>
  <AppFooter />
</template>

<script setup lang="ts">
const bar = useTemplateRef('bar')
const barHeight = ref(0)

onMounted(() => {
  barHeight.value = bar.value?.$el?.offsetHeight
})
</script>

<style scoped lang="scss"></style>
