<script lang="ts">
export type SelectOption = { value: string; label: string; disabled?: boolean };
</script>

<script setup lang="ts">
import { computed, useId } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    options: SelectOption[];
    label?: string;
    optional?: boolean;
    placeholder?: string;
    hint?: string;
    error?: string;
    disabled?: boolean;
    id?: string;
  }>(),
  {
    modelValue: "",
    optional: false,
    placeholder: "Please select",
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

function onChange(event: Event) {
  emit("update:modelValue", (event.target as HTMLSelectElement).value);
}

const autoId = useId();
const selectId = computed(() => props.id ?? autoId);
const hintId = computed(() => `${selectId.value}-hint`);
const errorId = computed(() => `${selectId.value}-error`);
const describedBy = computed(() => (props.error ? errorId.value : props.hint ? hintId.value : undefined));

const wrapperClasses = computed(() => [
  "gs-select",
  { "gs-select-error": !!props.error, "gs-select-disabled": props.disabled },
]);
</script>

<template>
  <div :class="wrapperClasses">
    <label v-if="label" :for="selectId" class="gs-select-label">
      {{ label }}
      <span v-if="optional" class="gs-select-optional">(Optional)</span>
    </label>

    <div class="gs-select-ctrl">
      <select
        :id="selectId"
        class="gs-select-field"
        :value="modelValue"
        :disabled="disabled"
        :aria-invalid="!!error"
        :aria-describedby="describedBy"
        @change="onChange"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
          {{ opt.label }}
        </option>
      </select>
      <span class="gs-select-chevron" aria-hidden="true">
        <Icon name="chevron-down" size="10" />
      </span>
    </div>

    <p v-if="hint && !error" :id="hintId" class="gs-select-hint">{{ hint }}</p>
    <p v-if="error" :id="errorId" class="gs-select-error-text" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.gs-select {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: $gs-font-family-base;
}

.gs-select-label {
  font-size: 13px;
  font-weight: $gs-font-weight-medium;
  color: $gs-color-grey-90;

  .gs-select-disabled & {
    color: $gs-color-grey-60;
  }
}

.gs-select-optional {
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-60;
}

.gs-select-ctrl {
  position: relative;
  display: flex;
  align-items: center;
}

.gs-select-chevron {
  position: absolute;
  right: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: $gs-color-grey-70;
  pointer-events: none;
}

.gs-select-field {
  width: 100%;
  height: 40px;
  padding: 8px 36px 8px 12px;
  font-family: inherit;
  font-size: 14px;
  color: $gs-color-grey-90;
  background-color: $gs-color-light;
  border: 1px solid $gs-color-grey-30;
  border-radius: 4px;
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;

  &:hover:not(:disabled) {
    background-color: $gs-color-grey-10;
    border-color: $gs-color-grey-80;
  }

  &:focus:not(:disabled) {
    border-color: $gs-color-grey-80;
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &:disabled {
    color: $gs-color-grey-50;
    border-color: $gs-color-grey-20;
    cursor: not-allowed;
  }

  .gs-select-error & {
    background-color: $gs-color-red-10;
    border-color: $gs-color-red-70;
  }
}

.gs-select-hint {
  margin: 0;
  font-size: 12px;
  color: $gs-color-grey-60;
}

.gs-select-error-text {
  margin: 0;
  font-size: 12px;
  color: $gs-color-red-90;
}
</style>
