<script lang="ts">
export type ButtonSize = "small" | "medium" | "large";
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "quiet";
</script>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string;
    size?: ButtonSize;
    variant?: ButtonVariant;
  }>(),
  {
    size: "medium",
    variant: "primary",
  },
);

const classes = [
  "gs-btn",
  props.size ? `gs-btn-${props.size}` : "",
  props.variant ? `gs-btn-${props.variant}` : "",
].join(" ");
</script>

<template>
  <button :class="classes">
    <slot />
  </button>
</template>

<style scoped lang="scss">
@mixin btn-border($color) {
  border: 1px solid $color;
}

.gs-btn {
  font-size: 14px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.03em;
  border-radius: 4px;
  height: 40px;
  padding: 10px 12px;

  &.gs-btn-primary {
    background-color: $gs-color-accent;
    color: $gs-color-light;
    @include btn-border($gs-color-accent);

    &:hover {
      background-color: $gs-color-blue-80;
      color: $gs-color-light;
      @include btn-border($gs-color-blue-80);
    }

    &:disabled {
      background-color: $gs-color-grey-00;
      color: $gs-color-grey-50;
      @include btn-border($gs-color-grey-10);
    }
  }

  &.gs-btn-secondary {
    background-color: $gs-color-light;
    color: $gs-color-dark;
    @include btn-border($gs-color-dark);

    &:hover {
      background-color: $gs-color-grey-10;
      color: $gs-color-dark;
      @include btn-border($gs-color-dark);
    }

    &:disabled {
      background-color: $gs-color-light;
      color: $gs-color-grey-50;
      @include btn-border($gs-color-grey-20);
    }
  }

  &.gs-btn-tertiary {
    background-color: $gs-color-light;
    color: $gs-color-dark;
    @include btn-border($gs-color-grey-30);

    &:hover {
      background-color: $gs-color-accent;
      color: $gs-color-light;
      @include btn-border($gs-color-accent);
    }

    &:disabled {
      background-color: transparent;
      color: $gs-color-grey-50;
      @include btn-border($gs-color-grey-20);
    }
  }

  &.gs-btn-quiet {
    background-color: transparent;
    color: $gs-color-grey-80;
    @include btn-border(transparent);

    &:hover {
      background-color: $gs-color-grey-20;
      color: $gs-color-dark;
      @include btn-border($gs-color-grey-20);
    }

    &:disabled {
      background-color: transparent;
      color: $gs-color-grey-50;
      @include btn-border(transparent);
    }

    &.selected {
      background-color: $gs-color-blue-20;
      color: $gs-color-dark;
      @include btn-border($gs-color-blue-20);
    }
  }

  &.gs-btn-danger {
    background-color: $gs-color-red-70;
    color: $gs-color-light;
    @include btn-border($gs-color-red-70);

    &:hover {
      background-color: $gs-color-red-80;
      color: $gs-color-light;
      @include btn-border($gs-color-red-80);
    }

    &:disabled {
      background-color: $gs-color-grey-10;
      color: $gs-color-grey-50;
      @include btn-border($gs-color-grey-10);
    }
  }
}
</style>
