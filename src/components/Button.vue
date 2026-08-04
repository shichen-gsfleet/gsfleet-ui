<script lang="ts">
export type ButtonSize = "xl" | "md" | "sm" | "xs";
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "quiet" | "danger";
</script>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    size?: ButtonSize;
    variant?: ButtonVariant;
    iconOnly?: boolean;
    text?: string;
  }>(),
  {
    size: "md",
    variant: "primary",
  },
);

const classes = computed(() => [
  "gs-btn",
  `gs-btn-${props.size}`,
  `gs-btn-${props.variant}`,
  { "gs-btn-icon-only": props.iconOnly },
]);
</script>

<template>
  <button :class="classes">
    <span v-if="$slots['icon-left']" class="gs-btn-icon">
      <slot name="icon-left" />
    </span>
    <slot>{{ text }}</slot>
    <span v-if="$slots['icon-right']" class="gs-btn-icon">
      <slot name="icon-right" />
    </span>
  </button>
</template>

<style scoped lang="scss">
.gs-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: $gs-font-family-base;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.03em;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  outline: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;

  &:disabled {
    cursor: not-allowed;
  }

  // Sizes
  &.gs-btn-xl {
    height: 56px;
    padding-inline: 20px;
  }

  &.gs-btn-md {
    height: 40px;
    padding-inline: 16px;
  }

  &.gs-btn-sm {
    height: 36px;
    padding-inline: 12px;
  }

  &.gs-btn-xs {
    height: 32px;
    padding-inline: 10px;
  }

  // Icon-only: square dimensions
  &.gs-btn-icon-only {
    padding-inline: 0;

    &.gs-btn-xl {
      width: 56px;
    }

    &.gs-btn-md {
      width: 40px;
    }

    &.gs-btn-sm {
      width: 36px;
    }

    &.gs-btn-xs {
      width: 32px;
    }
  }

  // Variants
  &.gs-btn-primary {
    background-color: $gs-color-purple-100;
    color: $gs-color-light;
    border-color: $gs-color-purple-100;

    &:hover:not(:disabled) {
      background-color: $gs-color-grey-80;
      border-color: $gs-color-grey-80;
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px $gs-color-blue-30;
    }

    &:active:not(:disabled) {
      box-shadow: 0 0 0 3px $gs-color-blue-40;
    }

    &:disabled {
      background-color: $gs-color-grey-10;
      color: $gs-color-grey-50;
      border-color: $gs-color-grey-10;
    }
  }

  &.gs-btn-secondary {
    background-color: $gs-color-light;
    color: $gs-color-dark;
    border-color: $gs-color-grey-80;

    &:hover:not(:disabled) {
      background-color: $gs-color-grey-10;
      border-color: $gs-color-grey-90;
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px $gs-color-blue-30;
    }

    &:active:not(:disabled) {
      box-shadow: 0 0 0 3px $gs-color-blue-40;
    }

    &:disabled {
      background-color: $gs-color-light;
      color: $gs-color-grey-50;
      border-color: $gs-color-grey-20;
    }
  }

  &.gs-btn-tertiary {
    background-color: $gs-color-light;
    color: $gs-color-dark;
    border-color: $gs-color-grey-30;

    &:hover:not(:disabled) {
      background-color: $gs-color-grey-10;
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px $gs-color-blue-30;
    }

    &:active:not(:disabled) {
      background-color: $gs-color-grey-20;
      box-shadow: 0 0 0 3px $gs-color-blue-40;
    }

    &:disabled {
      background-color: transparent;
      color: $gs-color-grey-50;
      border-color: $gs-color-grey-20;
    }
  }

  &.gs-btn-quiet {
    background-color: transparent;
    color: $gs-color-grey-80;
    border-color: transparent;

    &:hover:not(:disabled) {
      background-color: $gs-color-grey-20;
    }

    &:focus-visible {
      background-color: $gs-color-grey-10;
      box-shadow: 0 0 0 3px $gs-color-blue-30;
    }

    &:active:not(:disabled) {
      box-shadow: 0 0 0 3px $gs-color-blue-40;
    }

    &:disabled {
      background-color: transparent;
      color: $gs-color-grey-50;
    }

    &.selected {
      background-color: $gs-color-blue-20;
      color: $gs-color-dark;
      border-color: $gs-color-blue-20;
    }
  }

  &.gs-btn-danger {
    background-color: $gs-color-red-70;
    color: $gs-color-light;
    border-color: $gs-color-red-70;

    &:hover:not(:disabled) {
      background-color: $gs-color-red-80;
      border-color: $gs-color-red-80;
    }

    &:focus-visible {
      background-color: $gs-color-red-60;
      border-color: $gs-color-red-60;
      box-shadow: 0 0 0 3px $gs-color-red-40;
    }

    &:active:not(:disabled) {
      box-shadow: 0 0 0 3px $gs-color-red-50;
    }

    &:disabled {
      background-color: $gs-color-grey-10;
      color: $gs-color-grey-50;
      border-color: $gs-color-grey-10;
    }
  }

  .gs-btn-icon {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }
}
</style>
