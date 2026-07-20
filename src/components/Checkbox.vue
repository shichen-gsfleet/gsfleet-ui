<script setup lang="ts">
import { computed } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    id?: string;
  }>(),
  {
    modelValue: false,
    indeterminate: false,
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

function onChange(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).checked);
}

const wrapperClasses = computed(() => ["gs-checkbox", { "gs-checkbox-disabled": props.disabled }]);

const boxClasses = computed(() => [
  "gs-checkbox-box",
  {
    "gs-checkbox-checked": props.modelValue && !props.indeterminate,
    "gs-checkbox-indeterminate": props.indeterminate,
  },
]);
</script>

<template>
  <label :class="wrapperClasses">
    <input
      :id="id"
      type="checkbox"
      class="gs-checkbox-input"
      :checked="modelValue"
      :indeterminate.prop="indeterminate"
      :disabled="disabled"
      @change="onChange"
    />
    <span :class="boxClasses" aria-hidden="true">
      <Icon v-if="indeterminate" name="minus" size="8" />
      <Icon v-else-if="modelValue" name="check" size="10" />
    </span>
    <span v-if="$slots.default" class="gs-checkbox-label"><slot /></span>
  </label>
</template>

<style scoped lang="scss">
.gs-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  &.gs-checkbox-disabled {
    cursor: not-allowed;
  }
}

.gs-checkbox-input {
  position: absolute;
  width: 16px;
  height: 16px;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

.gs-checkbox-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1px solid $gs-color-grey-60;
  background-color: $gs-color-light;
  color: $gs-color-light;
  transition: background-color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;

  .gs-checkbox:hover & {
    border-color: $gs-color-grey-70;
  }

  .gs-checkbox-input:focus-visible ~ & {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-checkbox-checked,
  &.gs-checkbox-indeterminate {
    background-color: $gs-color-purple-100;
    border-color: $gs-color-purple-100;
  }

  .gs-checkbox-disabled & {
    background-color: $gs-color-grey-10;
    border-color: $gs-color-grey-30;
  }

  .gs-checkbox-disabled & {
    &.gs-checkbox-checked,
    &.gs-checkbox-indeterminate {
      background-color: $gs-color-grey-30;
      border-color: $gs-color-grey-30;
    }
  }
}

.gs-checkbox-label {
  font-family: $gs-font-family-base;
  font-size: 14px;
  color: $gs-color-grey-90;
  line-height: 1.4;

  .gs-checkbox-disabled & {
    color: $gs-color-grey-50;
  }
}
</style>
