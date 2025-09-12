import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const views = {
  MainLayout: () => import('@/app/layouts/MainLayout.vue'),
  HomePage: () => import('@/app/views/HomePage.vue'),
  CatalogPage: () => import('@/catalog/views/CatalogPage.vue'),
  CategoryPage: () => import('@/catalog/views/CategoryPage.vue'),
  ContactsPage: () => import('@/app/views/ContactsPage.vue'),
  DeliveryPage: () => import('@/app/views/DeliveryPage.vue'),
  PaymentPage: () => import('@/app/views/PaymentPage.vue'),
} as const

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'MainLayout',
    component: views.MainLayout,
    children: [
      { path: '', name: 'HomePage', component: views.HomePage },
      {
        path: 'catalog',
        name: 'CatalogPage',
        component: views.CatalogPage,
      },
      {
        path: 'catalog/:category',
        name: 'CategoryPage',
        component: views.CategoryPage,
        props: true,
      },
      {
        path: 'contacts',
        name: 'ContactsPage',
        component: views.ContactsPage,
      },
      {
        path: 'delivery',
        name: 'DeliveryPage',
        component: views.DeliveryPage,
      },
      {
        path: 'payment',
        name: 'PaymentPage',
        component: views.PaymentPage,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

export type RouteNames = keyof typeof views
