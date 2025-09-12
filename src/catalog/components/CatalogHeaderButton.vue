<template>
  <AppButton severity="primary" variant="filled" class="catalog-btn" label="Каталог">
    <template #icon>
      <AppIcon class="catalog__icon">
        <component :is="HugeiconsMenuSquare" />
      </AppIcon>
    </template>
  </AppButton>
</template>

<script setup lang="ts">
import HugeiconsMenuSquare from '~icons/hugeicons/menu-square'
</script>

<style scoped>
.catalog-btn {
  padding-inline: 1rem;
  height: 100%;
}

.catalog__icon {
  font-size: 1.5rem;
}
</style>
