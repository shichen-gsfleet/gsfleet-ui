import { createRouter, createWebHistory } from 'vue-router';
import ColorsDoc from './docs/ColorsDoc.vue';
import IconsDoc from './docs/IconsDoc.vue';
import ButtonsDoc from './docs/ButtonsDoc.vue';

const routes = [
  { path: '/', redirect: '/colors' },
  { path: '/colors', component: ColorsDoc },
  { path: '/icons', component: IconsDoc },
  { path: '/buttons', component: ButtonsDoc },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
