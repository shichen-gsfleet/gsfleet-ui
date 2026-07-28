<script lang="ts">
export type NotificationBubbleVariant = "elevated" | "flat";
export type NotificationBubbleSize = "md" | "sm";
</script>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: NotificationBubbleVariant;
    size?: NotificationBubbleSize;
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
  "gs-notification-bubble",
  `gs-notification-bubble-${props.variant}`,
  `gs-notification-bubble-${props.size}`,
  { "gs-notification-bubble-dot": props.dot },
  { "gs-notification-bubble-overlay": props.overlay },
]);
</script>

<template>
  <span :class="classes" role="status">
    <span v-if="!dot" class="gs-notification-bubble-label">
      <slot>{{ label }}</slot>
    </span>
  </span>
</template>

<style scoped lang="scss">
.gs-notification-bubble {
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
  &.gs-notification-bubble-elevated {
    background-color: $gs-color-blue-20;
    color: $gs-color-grey-90;
  }

  &.gs-notification-bubble-flat {
    background-color: $gs-color-grey-100;
    color: $gs-color-light;
  }

  // Sizes
  &.gs-notification-bubble-sm {
    min-width: 20px;
    height: 20px;
    padding: 0 4px;
    border-radius: 10px;
    font-size: 11px;
    font-weight: 700;
  }

  // Dot state
  &.gs-notification-bubble-dot {
    min-width: 8px;
    width: 8px;
    height: 8px;
    padding: 0;
    border-radius: 50%;
  }

  // Overlay positioning, for placing on top of icons/avatars
  &.gs-notification-bubble-overlay {
    position: absolute;
    top: -8px;
    right: -10px;

    &.gs-notification-bubble-dot {
      top: -2px;
      right: -2px;
    }
  }
}
</style>
