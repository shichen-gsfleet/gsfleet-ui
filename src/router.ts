import { createRouter, createWebHistory } from "vue-router";
import ColorsDoc from "./docs/ColorsDoc.vue";
import IconsDoc from "./docs/IconsDoc.vue";
import ButtonsDoc from "./docs/ButtonsDoc.vue";
import TagsDoc from "./docs/TagsDoc.vue";
import CheckboxDoc from "./docs/CheckboxDoc.vue";
import RadioButtonDoc from "./docs/RadioButtonDoc.vue";
import ToggleDoc from "./docs/ToggleDoc.vue";
import NotificationBubbleDoc from "./docs/NotificationBubbleDoc.vue";
import FormElementsDoc from "./docs/FormElementsDoc.vue";
import TypographyDoc from "./docs/TypographyDoc.vue";

const routes = [
  { path: "/", redirect: "/colors" },
  { path: "/colors", component: ColorsDoc },
  { path: "/typography", component: TypographyDoc },
  { path: "/icons", component: IconsDoc },
  { path: "/buttons", component: ButtonsDoc },
  { path: "/tags", component: TagsDoc },
  { path: "/checkbox", component: CheckboxDoc },
  { path: "/radio-button", component: RadioButtonDoc },
  { path: "/toggle", component: ToggleDoc },
  { path: "/notification-bubble", component: NotificationBubbleDoc },
  { path: "/form-elements", component: FormElementsDoc },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
