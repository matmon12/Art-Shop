<template>
  <AppButton variant="outlined" :icon="MiLogIn" label="Войти" class="login" />
</template>

<script setup lang="ts">
import MiLogIn from '~icons/mi/log-in?width=20px&height=20px'
</script>

<style scoped>
.login {
  padding-inline: 1rem;
  height: 100%;
}
</style>
