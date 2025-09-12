<template>
  <div class="bar">
    <div class="container">
      <div class="bar__inner">
        <AppBarMenu class="bar__menu" />

        <div class="bar__right">
          <a href="tel:89536109075" class="bar-tel">+7(953) 610-90-75</a>
          <AddressBarButton />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.bar {
  position: relative;
  border-bottom: 1px solid var(--bar-border-color);
}

.bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: calc(3.125rem);
}

.bar__right {
  display: flex;
  align-items: center;
  gap: 0.9375rem;
}

.bar-tel {
  color: var(--secondary-text-color);
  transition: color 0.3s;

  &:hover {
    color: var(--prime-color);
    text-decoration: underline;
  }
}
</style>
