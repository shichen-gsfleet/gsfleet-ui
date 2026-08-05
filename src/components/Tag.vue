<script lang="ts">
export type TagSize = "sm" | "md";
export type TagType =
  | "neutral"
  | "neutral-outline"
  | "neutral-inverted"
  | "success"
  | "success-strong"
  | "informational"
  | "informational-strong"
  | "informational-inverted"
  | "danger"
  | "warning"
  | "moderate"
  | "highlight";
</script>

<script setup lang="ts">
import { computed, useSlots } from "vue";
import Icon, { type IconName } from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    type?: TagType;
    size?: TagSize;
    dismissible?: boolean;
    title?: string;
    icon?: IconName;
  }>(),
  {
    type: "neutral",
    size: "sm",
  },
);

const emit = defineEmits<{
  dismiss: [];
}>();

const slots = useSlots();

const hasIcon = computed(() => !!slots.icon || !!props.icon);
const hasLabel = computed(() => !!slots.default);
const isIconOnly = computed(() => hasIcon.value && !hasLabel.value && !props.dismissible);

const classes = computed(() => [
  "gs-tag",
  `gs-tag-${props.type}`,
  `gs-tag-${props.size}`,
  { "gs-tag-has-icon": hasIcon.value },
  { "gs-tag-icon-only": isIconOnly.value },
  { "gs-tag-dismissible": props.dismissible },
]);
</script>

<template>
  <div :class="classes">
    <span v-if="hasIcon" class="gs-tag-icon" aria-hidden="true">
      <slot name="icon">
        <Icon v-if="icon" :name="icon" />
      </slot>
    </span>

    <template v-if="size === 'md'">
      <div class="gs-tag-card-body">
        <span class="gs-tag-card-title">{{ title }}</span>
        <span class="gs-tag-card-sub">
          <slot />
        </span>
      </div>

      <button v-if="dismissible" type="button" class="gs-tag-close" aria-label="Remove" @click.stop="emit('dismiss')">
        <Icon name="close" size="8" aria-hidden="true" />
      </button>
    </template>

    <template v-else>
      <span v-if="hasLabel" class="gs-tag-label">
        <slot />
      </span>

      <button v-if="dismissible" type="button" class="gs-tag-close" aria-label="Remove" @click.stop="emit('dismiss')">
        <Icon name="close" size="8" aria-hidden="true" />
      </button>
    </template>
  </div>
</template>

<style scoped lang="scss">
.gs-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: $gs-font-family-base;
  font-size: 12px;
  font-weight: $gs-font-weight-regular;
  line-height: 1;
  white-space: nowrap;
  border-radius: 4px;
  border: 1px solid transparent;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;

  // Sizes
  &.gs-tag-sm {
    height: 24px;
    padding: 6px 13px;

    &.gs-tag-has-icon {
      padding: 4px 8px 4px 4px;
    }

    &.gs-tag-icon-only {
      padding: 4px;
    }

    &.gs-tag-dismissible {
      padding: 6px 6px 6px 8px;
    }
  }

  &.gs-tag-md {
    height: 56px;
    min-width: 198px;
    padding: 10px 12px;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    white-space: nowrap;

    .gs-tag-card-body {
      flex: 1;
    }
  }

  .gs-tag-card-body {
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  .gs-tag-card-title {
    font-size: 12px;
    font-weight: $gs-font-weight-regular;
    line-height: 1;
  }

  .gs-tag-card-sub {
    font-size: 12px;
    font-weight: $gs-font-weight-regular;
    line-height: 1;
    color: $gs-color-grey-90;
  }

  .gs-tag-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 16px;
    width: 16px;
    height: 16px;
  }

  .gs-tag-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    padding: 0;
    background: none;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    color: inherit;
    opacity: 0.65;
    transition: opacity 0.12s ease;

    &:hover {
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 1px;
    }
  }

  // Types
  &.gs-tag-neutral {
    background-color: $gs-color-grey-20;
    color: $gs-color-grey-80;

    &:hover {
      border-color: $gs-color-grey-40;
      color: $gs-color-grey-90;
    }
  }

  &.gs-tag-neutral-outline {
    background-color: $gs-color-grey-00;
    color: $gs-color-grey-70;
    border-color: $gs-color-grey-40;

    &:hover {
      background-color: $gs-color-grey-05;
      color: $gs-color-grey-90;
    }
  }

  &.gs-tag-neutral-inverted {
    background-color: $gs-color-grey-70;
    color: $gs-color-grey-10;

    &:hover {
      background-color: $gs-color-grey-80;
      border-color: $gs-color-grey-70;
    }
  }

  &.gs-tag-success {
    background-color: $gs-color-green-30;
    color: $gs-color-green-100;

    &:hover {
      background-color: $gs-color-green-40;
      border-color: $gs-color-green-60;
    }
  }

  &.gs-tag-success-strong {
    background-color: $gs-color-green-90;
    color: $gs-color-green-10;

    &:hover {
      background-color: $gs-color-green-100;
      border-color: $gs-color-green-80;
    }
  }

  &.gs-tag-informational {
    background-color: $gs-color-blue-30;
    color: $gs-color-blue-100;

    &:hover {
      border-color: $gs-color-blue-40;
    }
  }

  &.gs-tag-informational-strong {
    background-color: $gs-color-blue-50;
    color: $gs-color-light;

    &:hover {
      background-color: $gs-color-blue-60;
      border-color: $gs-color-blue-40;
    }
  }

  &.gs-tag-informational-inverted {
    background-color: $gs-color-blue-90;
    color: $gs-color-light;

    &:hover {
      background-color: $gs-color-blue-100;
      border-color: $gs-color-blue-60;
    }
  }

  &.gs-tag-danger {
    background-color: $gs-color-red-30;
    color: $gs-color-red-100;

    &:hover {
      border-color: $gs-color-red-40;
    }
  }

  &.gs-tag-warning {
    background-color: $gs-color-orange-20;
    color: $gs-color-orange-100;

    &:hover {
      border-color: $gs-color-orange-40;
    }
  }

  &.gs-tag-moderate {
    background-color: $gs-color-yellow-20;
    color: $gs-color-yellow-100;

    &:hover {
      border-color: $gs-color-yellow-30;
    }
  }

  &.gs-tag-highlight {
    background-color: $gs-color-purple-20;
    color: $gs-color-purple-80;

    &:hover {
      border-color: $gs-color-purple-40;
      color: $gs-color-purple-90;
    }
  }

  // MD card title color per type
  &.gs-tag-md {
    &.gs-tag-highlight .gs-tag-card-title {
      color: $gs-color-purple-80;
    }

    &.gs-tag-neutral .gs-tag-card-title {
      color: $gs-color-grey-80;
    }

    &.gs-tag-success .gs-tag-card-title {
      color: $gs-color-green-100;
    }

    &.gs-tag-informational .gs-tag-card-title {
      color: $gs-color-blue-100;
    }

    &.gs-tag-informational-strong .gs-tag-card-title,
    &.gs-tag-informational-inverted .gs-tag-card-title {
      color: $gs-color-light;
    }
  }
}
</style>
