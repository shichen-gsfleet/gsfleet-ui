import { onBeforeUnmount, reactive, toValue, watchEffect, type MaybeRefOrGetter } from "vue";
import { useRoute, type RouteRecordNameGeneric } from "vue-router";
import type { BreadcrumbItem } from "./Breadcrumbs.vue";

export type BreadcrumbOverrideValue = string | BreadcrumbItem | BreadcrumbItem[] | null | undefined;

/**
 * Shared across every `<Breadcrumbs />` instance in the app — a view and the
 * breadcrumb trail it customizes usually live in different branches of the
 * component tree (e.g. a routed page vs. a header rendered alongside
 * `<RouterView />`), so a module-level store is used instead of provide/inject.
 */
export const breadcrumbOverrides = reactive(new Map<string, BreadcrumbOverrideValue>());

function keyFor(name: RouteRecordNameGeneric | null | undefined): string | null {
  return name == null ? null : String(name);
}

/**
 * Lets the currently active view customize its own crumb in an auto-generated
 * breadcrumb trail — e.g. show a fetched entity's name instead of the route's
 * static `meta.breadcrumb` label, or splice in several virtual crumbs at that
 * position. Combines with (doesn't replace) the vue-router-driven backbone:
 * every other crumb still comes from `meta.breadcrumb` as usual.
 *
 *   useBreadcrumb(() => driver.value?.name ?? "Loading…");
 *
 * Pass a string to override just the label (href is still auto-resolved from
 * the route), a `BreadcrumbItem` to override the href too, an array to expand
 * this route into several crumbs, or `null`/`undefined` to clear the override.
 * The override is automatically removed when the calling component unmounts.
 */
export function useBreadcrumb(
  source: MaybeRefOrGetter<BreadcrumbOverrideValue>,
  routeName?: RouteRecordNameGeneric,
) {
  const route = useRoute();
  const key = keyFor(routeName ?? route?.name);
  if (!key) return;

  watchEffect(() => {
    const value = toValue(source);
    if (value == null) breadcrumbOverrides.delete(key);
    else breadcrumbOverrides.set(key, value);
  });

  onBeforeUnmount(() => {
    breadcrumbOverrides.delete(key);
  });
}
