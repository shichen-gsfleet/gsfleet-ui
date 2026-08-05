<script lang="ts">
import type { IconName } from "./icons";

export type TabsVariant = "line" | "pill";
export type TabsSize = "sm" | "md";

export interface TabItem {
  label: string;
  value: string;
  icon?: IconName;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    items: TabItem[];
    variant?: TabsVariant;
    size?: TabsSize;
    fullWidth?: boolean;
    ariaLabel?: string;
  }>(),
  {
    variant: "pill",
    size: "md",
    fullWidth: false,
    ariaLabel: "Tabs",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const listRef = ref<HTMLElement | null>(null);
const tabRefs = ref<Record<string, HTMLElement | null>>({});

function setTabRef(value: string, el: unknown) {
  tabRefs.value[value] = (el as HTMLElement) ?? null;
}

const indicatorStyle = ref({ transform: "translateX(0px)", width: "0px" });

function updateIndicator() {
  const list = listRef.value;
  const el = tabRefs.value[props.modelValue];
  if (!list || !el) return;
  const listRect = list.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  indicatorStyle.value = {
    transform: `translateX(${elRect.left - listRect.left}px)`,
    width: `${elRect.width}px`,
  };
}

function selectTab(item: TabItem) {
  if (item.disabled || item.value === props.modelValue) return;
  emit("update:modelValue", item.value);
}

function nextEnabledIndex(from: number, direction: 1 | -1) {
  const count = props.items.length;
  for (let i = 1; i <= count; i++) {
    const index = (from + direction * i + count) % count;
    if (!props.items[index].disabled) return index;
  }
  return from;
}

function onKeydown(event: KeyboardEvent, index: number) {
  let targetIndex: number | null = null;

  if (event.key === "ArrowRight") targetIndex = nextEnabledIndex(index, 1);
  else if (event.key === "ArrowLeft") targetIndex = nextEnabledIndex(index, -1);
  else if (event.key === "Home") targetIndex = props.items[0].disabled ? nextEnabledIndex(0, 1) : 0;
  else if (event.key === "End") {
    const last = props.items.length - 1;
    targetIndex = props.items[last].disabled ? nextEnabledIndex(last, -1) : last;
  } else return;

  event.preventDefault();
  const target = props.items[targetIndex];
  if (!target) return;
  tabRefs.value[target.value]?.focus();
  selectTab(target);
}

watch(
  () => [props.modelValue, props.items],
  () => nextTick(updateIndicator),
  { deep: true },
);

onMounted(() => {
  nextTick(updateIndicator);
  window.addEventListener("resize", updateIndicator);
});
onUnmounted(() => {
  window.removeEventListener("resize", updateIndicator);
});
</script>

<template>
  <div
    ref="listRef"
    role="tablist"
    :aria-label="ariaLabel"
    :class="[
      'gs-tabs',
      `gs-tabs-${variant}`,
      `gs-tabs-${size}`,
      { 'gs-tabs-full-width': fullWidth },
    ]"
  >
    <button
      v-for="(item, index) in items"
      :key="item.value"
      :ref="(el) => setTabRef(item.value, el)"
      type="button"
      role="tab"
      :aria-selected="item.value === modelValue"
      :aria-disabled="item.disabled || undefined"
      :disabled="item.disabled"
      :tabindex="item.value === modelValue ? 0 : -1"
      :class="[
        'gs-tabs-tab',
        { 'gs-tabs-tab-active': item.value === modelValue, 'gs-tabs-tab-disabled': item.disabled },
      ]"
      @click="selectTab(item)"
      @keydown="onKeydown($event, index)"
    >
      <Icon v-if="item.icon" :name="item.icon" size="16" />
      <span>{{ item.label }}</span>
    </button>

    <span
      v-if="variant === 'line'"
      class="gs-tabs-indicator"
      :style="indicatorStyle"
      aria-hidden="true"
    />
  </div>
</template>

<style scoped lang="scss">
.gs-tabs {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: $gs-font-family-base;

  &.gs-tabs-full-width {
    display: flex;
    width: 100%;

    .gs-tabs-tab {
      flex: 1;
    }
  }
}

.gs-tabs-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: inherit;
  font-weight: $gs-font-weight-medium;
  color: $gs-color-grey-60;
  background: none;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition:
    color 140ms ease,
    background-color 140ms ease;

  &:hover:not(.gs-tabs-tab-disabled):not(.gs-tabs-tab-active) {
    color: $gs-color-grey-90;
  }

  &:focus-visible {
    outline: 2px solid $gs-color-blue-60;
    outline-offset: -2px;
    border-radius: 4px;
  }

  &.gs-tabs-tab-disabled {
    color: $gs-color-grey-40;
    cursor: not-allowed;
  }
}

/* ── Size: line ───────────────────────────────────────────────── */
.gs-tabs-line {
  border-bottom: 1px solid $gs-color-grey-20;
  gap: 8px;

  .gs-tabs-tab {
    padding: 0 4px 12px;

    &.gs-tabs-tab-active {
      color: $gs-color-grey-100;
    }
  }
}

.gs-tabs-line.gs-tabs-sm .gs-tabs-tab {
  padding: 0 2px 8px;
  font-size: $gs-font-size-sm;
}

.gs-tabs-line.gs-tabs-md .gs-tabs-tab {
  font-size: $gs-font-size-md;
}

.gs-tabs-indicator {
  position: absolute;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: $gs-color-purple-100;
  border-radius: 2px 2px 0 0;
  transition:
    transform 180ms ease,
    width 180ms ease;
}

/* ── Variant: pill ────────────────────────────────────────────── */
.gs-tabs-pill {
  background: $gs-color-grey-05;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 3px;

  .gs-tabs-tab {
    border-radius: 6px;

    &.gs-tabs-tab-active {
      color: $gs-color-grey-100;
      background: $gs-color-grey-00;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }

    &:hover:not(.gs-tabs-tab-disabled):not(.gs-tabs-tab-active) {
      background: rgba(0, 0, 0, 0.03);
    }
  }
}

.gs-tabs-pill.gs-tabs-sm .gs-tabs-tab {
  padding: 5px 10px;
  font-size: $gs-font-size-sm;
}

.gs-tabs-pill.gs-tabs-md .gs-tabs-tab {
  padding: 7px 14px;
  font-size: $gs-font-size-md;
}
</style>
