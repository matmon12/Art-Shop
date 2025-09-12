<template>
  <AppButton variant="text" class="favorite__btn">
    <AppBadge :value="countItemsFavorite" bordered>
      <AppIcon class="favorite__icon">
        <material-symbols-favorite-rounded />
      </AppIcon>
    </AppBadge>
  </AppButton>
</template>

<script setup lang="ts">
import MaterialSymbolsFavoriteRounded from '~icons/material-symbols/favorite-rounded?width=20px&height=20px'

const countItemsFavorite = ref(0)
</script>

<style scoped>
.favorite__btn {
  padding: 0;
}

.favorite__icon {
  font-size: 1.875rem;
}
</style>
