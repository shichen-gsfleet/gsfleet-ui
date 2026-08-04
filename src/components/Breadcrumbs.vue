<script lang="ts">
import type { RouteLocationNormalizedLoaded, RouteRecordNormalized } from "vue-router";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Controls whether/how a matched route contributes to the auto-generated trail:
 *  - string             -> static label
 *  - (route) => string  -> label derived from the route (params, query, etc.)
 *  - true               -> falls back to the route's `name`
 *  - false / omitted    -> record is skipped (e.g. layout-only routes)
 *
 * Declare this on your app's routes via meta: { breadcrumb: "Users" }. For type
 * safety, augment vue-router's RouteMeta in your app:
 *   declare module "vue-router" {
 *     interface RouteMeta { breadcrumb?: BreadcrumbMeta }
 *   }
 */
export type BreadcrumbMeta = string | boolean | ((route: RouteLocationNormalizedLoaded) => string);
</script>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import Icon from "./Icon.vue";
import { breadcrumbOverrides } from "./useBreadcrumb";

const props = withDefaults(
  defineProps<{
    /** Manual trail. When omitted, the trail is auto-generated from the current vue-router route. */
    items?: BreadcrumbItem[];
    /** Prepended ahead of the auto-generated trail. Ignored when `items` is set. */
    homeItem?: BreadcrumbItem;
    ariaLabel?: string;
  }>(),
  {
    ariaLabel: "Breadcrumb",
  },
);

const emit = defineEmits<{
  navigate: [item: BreadcrumbItem, index: number];
}>();

/* ── Auto-generation from vue-router ─────────────────────────
 * useRoute()/useRouter() resolve to undefined when no router is installed —
 * they only get called into when `items` isn't provided, so apps that always
 * pass `items` manually work fine without vue-router.
 */
const route = useRoute();
const router = useRouter();

function resolveLabel(
  record: RouteRecordNormalized,
  current: RouteLocationNormalizedLoaded,
): string | null {
  const breadcrumb = record.meta?.breadcrumb as BreadcrumbMeta | undefined;
  if (breadcrumb === false || breadcrumb === undefined) return null;
  if (typeof breadcrumb === "function") return breadcrumb(current);
  if (typeof breadcrumb === "string") return breadcrumb;
  return record.name ? String(record.name) : null;
}

function resolveHref(record: RouteRecordNormalized, current: RouteLocationNormalizedLoaded): string | undefined {
  if (!record.name || !router) return undefined;
  try {
    return router.resolve({ name: record.name, params: current.params }).href;
  } catch {
    return undefined;
  }
}

const autoItems = computed<BreadcrumbItem[]>(() => {
  if (!route) return props.homeItem ? [props.homeItem] : [];

  const matched: BreadcrumbItem[] = [];
  for (const record of route.matched) {
    const key = record.name != null ? String(record.name) : null;
    const override = key ? breadcrumbOverrides.get(key) : undefined;

    if (override != null) {
      if (typeof override === "string") {
        matched.push({ label: override, href: resolveHref(record, route) });
      } else if (Array.isArray(override)) {
        matched.push(...override);
      } else {
        matched.push(override);
      }
      continue;
    }

    const label = resolveLabel(record, route);
    if (label !== null) matched.push({ label, href: resolveHref(record, route) });
  }

  return props.homeItem ? [props.homeItem, ...matched] : matched;
});

const resolvedItems = computed(() => props.items ?? autoItems.value);

function onClick(item: BreadcrumbItem, index: number, event: MouseEvent) {
  if (!item.href) event.preventDefault();
  emit("navigate", item, index);
}
</script>

<template>
  <nav class="gs-breadcrumbs" :aria-label="ariaLabel">
    <ol class="gs-breadcrumbs-list">
      <template v-for="(item, i) in resolvedItems" :key="i">
        <li class="gs-breadcrumbs-item">
          <a
            v-if="i < resolvedItems.length - 1"
            :href="item.href ?? '#'"
            class="gs-breadcrumbs-link"
            @click="onClick(item, i, $event)"
          >
            {{ item.label }}
          </a>
          <span v-else class="gs-breadcrumbs-current" aria-current="page">{{ item.label }}</span>
        </li>
        <li v-if="i < resolvedItems.length - 1" class="gs-breadcrumbs-sep" aria-hidden="true">
          <Icon name="chevron-right" size="16" />
        </li>
      </template>
    </ol>
  </nav>
</template>

<style scoped lang="scss">
.gs-breadcrumbs {
  display: inline-block;
  font-family: $gs-font-family-base;
}

.gs-breadcrumbs-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 0;
  flex-wrap: wrap;
}

.gs-breadcrumbs-item {
  display: flex;
  align-items: center;
}

.gs-breadcrumbs-sep {
  display: flex;
  align-items: center;
  color: $gs-color-grey-40;
  flex-shrink: 0;
}

.gs-breadcrumbs-link {
  font-size: 14px;
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-60;
  text-decoration: none;
  padding: 2px 0;
  border-radius: 2px;
  transition: color 0.1s ease;

  &:hover {
    color: $gs-color-grey-90;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $gs-color-blue-60;
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.gs-breadcrumbs-current {
  font-size: 14px;
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-90;
}
</style>
