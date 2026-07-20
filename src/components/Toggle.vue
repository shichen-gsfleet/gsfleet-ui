<script lang="ts">
export type ToggleSize = "sm" | "md";
</script>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    size?: ToggleSize;
    disabled?: boolean;
  }>(),
  {
    modelValue: false,
    size: "md",
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

function toggle() {
  if (props.disabled) return;
  emit("update:modelValue", !props.modelValue);
}

const classes = computed(() => [
  "gs-toggle",
  `gs-toggle-${props.size}`,
  { "gs-toggle-on": props.modelValue, "gs-toggle-disabled": props.disabled },
]);
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :class="classes"
    :disabled="disabled"
    @click="toggle"
  >
    <span class="gs-toggle-track" />
    <span class="gs-toggle-thumb" />
  </button>
</template>

<style scoped lang="scss">
.gs-toggle {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 36px;
  height: 20px;
  padding: 0;
  background: none;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-toggle-disabled {
    cursor: not-allowed;
  }
}

.gs-toggle-track {
  position: absolute;
  border-radius: 10px;
  background-color: $gs-color-grey-30;
  transition: background-color 0.15s ease;

  .gs-toggle-sm & {
    top: 3px;
    bottom: 3px;
    left: 0;
    right: 0;
    border-radius: 7px;
  }

  .gs-toggle-md & {
    inset: 0;
  }

  .gs-toggle-on & {
    background-color: $gs-color-purple-100;
  }

  .gs-toggle-disabled & {
    background-color: $gs-color-grey-20;
  }
}

.gs-toggle-thumb {
  position: absolute;
  border-radius: 50%;
  background-color: $gs-color-light;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
  transition: transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
  transform: translateX(0);

  .gs-toggle-sm & {
    top: 0;
    left: 0;
    width: 20px;
    height: 20px;
  }

  .gs-toggle-md & {
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
  }

  .gs-toggle-on.gs-toggle-sm & {
    transform: translateX(16px);
  }

  .gs-toggle-on.gs-toggle-md & {
    transform: translateX(16px);
  }

  .gs-toggle-disabled & {
    background-color: $gs-color-grey-10;
    box-shadow: none;
  }
}
</style>
