<script lang="ts">
export type TooltipVariant = "light" | "dark";
export type TooltipPosition = "top" | "bottom" | "left" | "right";
</script>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Tooltip text. */
    content: string;
    variant?: TooltipVariant;
    position?: TooltipPosition;
  }>(),
  {
    variant: "light",
    position: "top",
  },
);
</script>

<template>
  <span class="gs-tooltip-anchor">
    <slot />
    <span :class="['gs-tooltip', `gs-tooltip-${variant}`, `gs-tooltip-${position}`]" role="tooltip">
      {{ content }}
    </span>
  </span>
</template>

<style scoped lang="scss">
.gs-tooltip-anchor {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.gs-tooltip {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 6px;
  font-family: $gs-font-family-base;
  font-size: $gs-font-size-sm;
  font-weight: $gs-font-weight-regular;
  line-height: $gs-line-height-md;
  white-space: nowrap;
  pointer-events: none;
  position: absolute;
  z-index: 200;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 140ms ease-out,
    visibility 140ms ease-out,
    transform 140ms ease-out;

  &.gs-tooltip-dark {
    background-color: $gs-color-grey-100;
    color: $gs-color-light;
  }

  &.gs-tooltip-light {
    background-color: $gs-color-grey-00;
    color: $gs-color-grey-90;
    box-shadow: inset 0 0 0 1px $gs-color-grey-20;
  }

  // Position variants — each rests a few pixels back along its axis, then
  // slides in to its final spot as it fades in, instead of just popping in.
  &.gs-tooltip-top {
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%) translateY(4px);
  }

  &.gs-tooltip-bottom {
    top: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%) translateY(-4px);
  }

  &.gs-tooltip-left {
    right: calc(100% + 6px);
    top: 50%;
    transform: translateY(-50%) translateX(4px);
  }

  &.gs-tooltip-right {
    left: calc(100% + 6px);
    top: 50%;
    transform: translateY(-50%) translateX(-4px);
  }
}

// Shown on hover/focus of the wrapped trigger
.gs-tooltip-anchor:hover .gs-tooltip,
.gs-tooltip-anchor:focus-within .gs-tooltip {
  opacity: 1;
  visibility: visible;

  &.gs-tooltip-top,
  &.gs-tooltip-bottom {
    transform: translateX(-50%) translateY(0);
  }

  &.gs-tooltip-left,
  &.gs-tooltip-right {
    transform: translateY(-50%) translateX(0);
  }
}
</style>
