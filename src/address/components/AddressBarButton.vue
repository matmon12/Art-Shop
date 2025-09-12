<template>
  <AppButton class="button" severity="secondary">
    <AppIcon class="button__icon-left">
      <i-ph-map-pin-fill />
    </AppIcon>
    <span class="button__label">Уточните адрес доставки</span>
    <AppIcon class="button__icon-right">
      <i-material-symbols-arrow-forward-ios-rounded />
    </AppIcon>
  </AppButton>
</template>

<script setup lang="ts"></script>

<style scoped>
.button {
  padding: 0.625rem;
}

.button__icon-left {
  color: var(--prime-color);
  font-size: 1.125rem;
}

.button__label {
  line-height: 1;
}

.button__icon-right {
  color: var(--secondary-text-color);
  font-size: 0.75rem;
  margin: 0 0.3125rem;
}
</style>
