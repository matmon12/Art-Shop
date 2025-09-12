<template>
  <AppTabs :value="activeRoute" class="menu">
    <AppTabList>
      <AppTab
        v-for="tab in menuItems"
        v-slot="{ tabClasses, a11yAttrs }"
        :key="tab.label"
        :value="tab.route"
        as-child
      >
        <router-link :to="{ name: tab.route }" v-bind="a11yAttrs" :class="tabClasses">
          {{ tab.label }}
        </router-link>
      </AppTab>
    </AppTabList>
  </AppTabs>
</template>

<script setup lang="ts">
import { RouteNames } from '@/app/router'

const route = useRoute()

interface MenuItem {
  label: string
  route: RouteNames
}

const menuItems = ref<MenuItem[]>([
  { label: 'Главная', route: 'HomePage' },
  { label: 'Каталог', route: 'CatalogPage' },
  { label: 'Контакты', route: 'ContactsPage' },
  { label: 'Доставка', route: 'DeliveryPage' },
  { label: 'Оплата', route: 'PaymentPage' },
])

const activeRoute = computed<RouteNames>(() => route.matched[1].name as RouteNames)
</script>

<style scoped lang="scss">
.menu {
  height: 100%;
}
:deep(.tab) {
  color: var(--bar-menu-color);
  border-bottom: 2px solid transparent;
  padding-inline: 0.7rem;
  transition:
    border-color 0.3s,
    background-color 0.3s,
    color 0.3s;

  &:not(.is--disabled, .is--active):hover {
    border-color: var(--bar-menu-hover-border-color);
  }
}
:deep(.tablist__tabs) {
  &::after {
    border-width: 0;
  }
}
</style>
