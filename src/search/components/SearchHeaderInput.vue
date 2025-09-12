<template>
  <div class="search">
    <AppInput
      v-model="search"
      placeholder="Искать товары"
      variant="filled"
      clearable
      class="search__input"
    >
      <template #prefix>
        <AppIcon class="search__input-icon">
          <component :is="MonoIconsSearch"></component>
        </AppIcon>
      </template>
    </AppInput>
    <AppButton severity="primary" variant="filled">Найти</AppButton>
  </div>
</template>

<script setup lang="ts">
import MonoIconsSearch from '~icons/mono-icons/search?width=20px&height=20px'

const search = ref('')
</script>

<style scoped lang="scss">
.search {
  flex-grow: 1;
  display: flex;
  gap: 10px;
  height: 100%;
}

.search__input-icon {
  color: var(--search-input-icon-color);
  font-size: 1.5rem;
}
</style>
