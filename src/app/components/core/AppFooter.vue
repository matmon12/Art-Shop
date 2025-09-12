<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <div class="footer__left">
          <AppLogo class="footer-logo" />
          <p class="footer__left-text">Интернет-магазин живописи</p>
          <p class="footer__left-subtext">© 2025 ArtGallery</p>
        </div>
        <div class="footer__info">
          <h1 class="footer__info-title">Компания</h1>
          <ul class="footer__list">
            <li class="footer__list-item"><a href="#" class="footer__list-link">Новости</a></li>
            <li class="footer__list-item">
              <a href="#" class="footer__list-link">Оплата и доставка</a>
            </li>
            <li class="footer__list-item"><a href="#" class="footer__list-link">Контакты</a></li>
          </ul>
        </div>
        <div class="footer__info">
          <h1 class="footer__info-title">Магазин</h1>
          <ul class="footer__list">
            <li class="footer__list-item"><a href="#" class="footer__list-link">Каталог</a></li>
            <li class="footer__list-item"><a href="#" class="footer__list-link">Скидки</a></li>
            <li class="footer__list-item">
              <a href="#" class="footer__list-link">Список желаний</a>
            </li>
          </ul>
        </div>
        <div class="footer__right">
          <a href="tel:89536109075" class="footer-tel">+7(953) 610-90-75</a>
          <a href="mailto:matveym151@gmail.com" class="footer-email">
            <span><i-clarity:email-line /></span>
            matveym151@gmail.com
          </a>
          <ul class="footer__contacts">
            <li class="footer__contacts-item">
              <a href="#" class="footer__contacts-link"><i-mingcute:telegram-fill /></a>
            </li>
            <li class="footer__contacts-item">
              <a href="#" class="footer__contacts-link"><i-fontisto:vk /></a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.footer {
  margin-top: 3.125rem;
  padding: 1.875rem 0 1.25rem;
  border-top: 1px solid var(--bar-border-color);

  &__inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  &__left {
    font-size: 0.8125rem;
  }

  &__left-text {
    margin-bottom: 0.3125rem;
  }

  &__left-subtext {
    color: var(--secondary-text-color);
  }

  &__info-title {
    text-transform: uppercase;
    font-size: 1.125rem;
    color: var(--prime-color);
    margin-bottom: 0.9375rem;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  &__list-link {
    &:hover {
      border-bottom: 1px solid var(--prime-color);
    }
  }

  &__right {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__contacts {
    display: flex;
    gap: 0.625rem;
    margin-top: 0.9375rem;
  }

  &__contacts-item {
    border: 1px solid var(--prime-color);
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-lg);
    transition:
      background-color 0.3s,
      color 0.3s;

    &:hover {
      background-color: var(--prime-color);
      a {
        color: var(--prime-color-dark);
      }
    }
  }

  &__contacts-link {
    width: 100%;
    height: 100%;
    font-size: 1.125rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.footer-logo {
  display: block;
  width: 140px;
  margin-top: -10px;
  margin-bottom: 10px;
}
.footer-tel {
  font-size: 1.625rem;
  margin-bottom: 0.3125rem;
  font-weight: 500;
}
.footer-email {
  display: flex;
  align-items: center;
  gap: 0.3125rem;

  span {
    color: var(--prime-color);
    font-size: 1.25rem;
    display: flex;
  }
}
</style>
