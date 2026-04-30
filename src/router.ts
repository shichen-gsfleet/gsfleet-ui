import { createRouter, createWebHistory } from "vue-router";
import ColorsDoc from "./docs/ColorsDoc.vue";
import IconsDoc from "./docs/IconsDoc.vue";
import ButtonsDoc from "./docs/ButtonsDoc.vue";
import TypographyDoc from "./docs/TypographyDoc.vue";

const routes = [
  { path: "/", redirect: "/colors" },
  { path: "/colors", component: ColorsDoc },
  { path: "/typography", component: TypographyDoc },
  { path: "/icons", component: IconsDoc },
  { path: "/buttons", component: ButtonsDoc },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
