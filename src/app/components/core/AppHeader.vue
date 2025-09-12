<template>
  <header :class="['header', { 'is--scrolled': y > scrollTop }]">
    <div class="container">
      <div class="header__inner">
        <AppLogo />
        <CatalogHeaderButton />
        <SearchHeaderInput class="header__search" />
        <UserLoginButton />

        <div class="header__products">
          <FavoriteHeaderButton />
          <CartHeaderButton />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useWindowScroll } from '@/app/composables'

const { y } = useWindowScroll()

withDefaults(
  defineProps<{
    scrollTop?: number
  }>(),
  {
    scrollTop: 0,
  },
)
</script>

<style scoped lang="scss">
.header {
  position: sticky;
  top: -1px;
  background-color: var(--ground-back);
  transition: border-color 0.3s;
  border-bottom: 1px solid var(--ground-back);
  z-index: var(--z-index-1100);

  &.is--scrolled {
    border-color: var(--bar-border-color);
  }
}

.header__inner {
  height: 4.25rem;
  padding: 0.625rem 0;
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.header__products {
  display: flex;
  gap: 0.9375rem;
}
</style>
