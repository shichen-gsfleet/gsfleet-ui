<script lang="ts">
export type BadgeVariant = "elevated" | "flat";
export type BadgeSize = "md" | "sm";
</script>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: BadgeVariant;
    size?: BadgeSize;
    dot?: boolean;
    count?: number;
    max?: number;
    overlay?: boolean;
  }>(),
  {
    variant: "elevated",
    size: "md",
    dot: false,
    max: 99,
    overlay: false,
  },
);

const label = computed(() => {
  if (props.dot || props.count == null) return "";
  return props.count > props.max ? `${props.max}+` : `${props.count}`;
});

const classes = computed(() => [
  "gs-badge",
  `gs-badge-${props.variant}`,
  `gs-badge-${props.size}`,
  { "gs-badge-dot": props.dot },
  { "gs-badge-overlay": props.overlay },
]);
</script>

<template>
  <span :class="classes" role="status">
    <span v-if="!dot" class="gs-badge-label">
      <slot>{{ label }}</slot>
    </span>
  </span>
</template>

<style scoped lang="scss">
.gs-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  min-width: 24px;
  height: 24px;
  padding: 0 5px;
  border-radius: 12px;
  font-family: $gs-font-family-base;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  box-sizing: border-box;

  // Variants
  &.gs-badge-elevated {
    background-color: $gs-color-blue-20;
    color: $gs-color-grey-90;
  }

  &.gs-badge-flat {
    background-color: $gs-color-grey-100;
    color: $gs-color-light;
  }

  // Sizes
  &.gs-badge-sm {
    min-width: 20px;
    height: 20px;
    padding: 0 4px;
    border-radius: 10px;
    font-size: 11px;
    font-weight: 700;
  }

  // Dot state
  &.gs-badge-dot {
    min-width: 8px;
    width: 8px;
    height: 8px;
    padding: 0;
    border-radius: 50%;
  }

  // Overlay positioning, for placing on top of icons/avatars
  &.gs-badge-overlay {
    position: absolute;
    top: -8px;
    right: -10px;

    &.gs-badge-dot {
      top: -2px;
      right: -2px;
    }
  }
}
</style>
