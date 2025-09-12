<template>
  <AppButton variant="text" class="cart__btn">
    <AppBadge :value="countItemsCart" bordered>
      <AppIcon class="cart__icon">
        <material-symbols-shopping-cart-rounded />
      </AppIcon>
    </AppBadge>
    <span class="cart__total">{{ totalSumCart }} ₽</span>
  </AppButton>
</template>

<script setup lang="ts">
import MaterialSymbolsShoppingCartRounded from '~icons/material-symbols/shopping-cart-rounded?width=20px&height=20px'

const countItemsCart = ref(5)
const totalSumCart = ref(0)
</script>

<style scoped>
.cart__btn {
  padding: 0;
}
.cart__icon {
  font-size: 1.875rem;
}
.cart__total {
  color: var(--cart-header-btn-color);
  font-size: 0.875rem;
  line-height: 1;
  font-weight: 500;
}
</style>
