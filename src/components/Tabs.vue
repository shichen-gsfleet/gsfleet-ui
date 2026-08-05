<script lang="ts">
import type { IconName } from "./icons";

export type TabsVariant = "contained" | "borderless";

export interface TabItem {
  label: string;
  value: string;
  icon?: IconName;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { ref } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    items: TabItem[];
    variant?: TabsVariant;
    fullWidth?: boolean;
    ariaLabel?: string;
  }>(),
  {
    variant: "contained",
    fullWidth: false,
    ariaLabel: "Tabs",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const tabRefs = ref<Record<string, HTMLElement | null>>({});

function setTabRef(value: string, el: unknown) {
  tabRefs.value[value] = (el as HTMLElement) ?? null;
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
</script>

<template>
  <div
    role="tablist"
    :aria-label="ariaLabel"
    :class="['gs-tabs', `gs-tabs-${variant}`, { 'gs-tabs-full-width': fullWidth }]"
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
  </div>
</template>

<style scoped lang="scss">
.gs-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  width: 100%;
  font-family: $gs-font-family-base;

  &.gs-tabs-full-width .gs-tabs-tab {
    flex: 1;
  }
}

.gs-tabs-contained {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 4px;
}

.gs-tabs-borderless {
  background: $gs-color-grey-05;
  padding: 0;
  gap: 0;
}

.gs-tabs-tab {
  height: 36px;
  padding: 0 16px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-family: inherit;
  font-size: $gs-font-size-md;
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-70;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color 120ms ease,
    color 120ms ease;

  .gs-tabs-borderless & {
    height: 40px;
    border-radius: 4px;
  }

  &:hover:not(:disabled):not(.gs-tabs-tab-active) {
    background: $gs-color-grey-10;
    color: $gs-color-grey-90;
  }

  &:focus-visible {
    outline: none;
    background: $gs-color-grey-10;
    box-shadow: inset 0 0 0 2px $gs-color-blue-50;
    color: $gs-color-grey-90;
  }

  &.gs-tabs-tab-active {
    background: $gs-color-grey-10;
    color: $gs-color-grey-100;
    font-weight: 600;

    .gs-tabs-borderless & {
      background: $gs-color-grey-20;
      color: $gs-color-grey-90;
    }
  }

  &.gs-tabs-tab-disabled {
    color: $gs-color-grey-30;
    cursor: not-allowed;
  }
}
</style>
