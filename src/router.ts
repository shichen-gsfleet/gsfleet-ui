import { createRouter, createWebHistory } from "vue-router";
import ColorsDoc from "./docs/ColorsDoc.vue";
import IconsDoc from "./docs/IconsDoc.vue";
import ButtonsDoc from "./docs/ButtonsDoc.vue";
import TagsDoc from "./docs/TagsDoc.vue";
import CheckboxDoc from "./docs/CheckboxDoc.vue";
import RadioButtonDoc from "./docs/RadioButtonDoc.vue";
import ToggleDoc from "./docs/ToggleDoc.vue";
import BadgeDoc from "./docs/BadgeDoc.vue";
import BreadcrumbsDoc from "./docs/BreadcrumbsDoc.vue";
import TooltipDoc from "./docs/TooltipDoc.vue";
import TabsDoc from "./docs/TabsDoc.vue";
import InputDoc from "./docs/InputDoc.vue";
import SelectDoc from "./docs/SelectDoc.vue";
import MenuDoc from "./docs/MenuDoc.vue";
import TypographyDoc from "./docs/TypographyDoc.vue";

const routes = [
  { path: "/", redirect: "/colors" },
  { path: "/colors", name: "colors", component: ColorsDoc, meta: { breadcrumb: "Colors" } },
  { path: "/typography", name: "typography", component: TypographyDoc, meta: { breadcrumb: "Typography" } },
  { path: "/icons", name: "icons", component: IconsDoc, meta: { breadcrumb: "Icons" } },
  { path: "/buttons", name: "buttons", component: ButtonsDoc, meta: { breadcrumb: "Button" } },
  { path: "/tags", name: "tags", component: TagsDoc, meta: { breadcrumb: "Tag" } },
  { path: "/checkbox", name: "checkbox", component: CheckboxDoc, meta: { breadcrumb: "Checkbox" } },
  { path: "/radio-button", name: "radio-button", component: RadioButtonDoc, meta: { breadcrumb: "Radio Button" } },
  { path: "/toggle", name: "toggle", component: ToggleDoc, meta: { breadcrumb: "Toggle" } },
  {
    path: "/badge",
    name: "badge",
    component: BadgeDoc,
    meta: { breadcrumb: "Badge" },
  },
  { path: "/breadcrumbs", name: "breadcrumbs", component: BreadcrumbsDoc, meta: { breadcrumb: "Breadcrumbs" } },
  { path: "/tooltip", name: "tooltip", component: TooltipDoc, meta: { breadcrumb: "Tooltip" } },
  { path: "/tabs", name: "tabs", component: TabsDoc, meta: { breadcrumb: "Tabs" } },
  { path: "/input", name: "input", component: InputDoc, meta: { breadcrumb: "Input" } },
  { path: "/select", name: "select", component: SelectDoc, meta: { breadcrumb: "Select" } },
  { path: "/menu", name: "menu", component: MenuDoc, meta: { breadcrumb: "Menu" } },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
