<script lang="ts">
export type InputType = "text" | "email" | "password" | "search" | "date" | "time";
</script>

<script setup lang="ts">
import { computed, useId } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    label?: string;
    optional?: boolean;
    placeholder?: string;
    hint?: string;
    error?: string;
    disabled?: boolean;
    type?: InputType;
    id?: string;
  }>(),
  {
    modelValue: "",
    optional: false,
    disabled: false,
    type: "text",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).value);
}

const autoId = useId();
const inputId = computed(() => props.id ?? autoId);
const hintId = computed(() => `${inputId.value}-hint`);
const errorId = computed(() => `${inputId.value}-error`);
const describedBy = computed(() => (props.error ? errorId.value : props.hint ? hintId.value : undefined));

const wrapperClasses = computed(() => [
  "gs-input",
  { "gs-input-error": !!props.error, "gs-input-disabled": props.disabled },
]);
</script>

<template>
  <div :class="wrapperClasses">
    <label v-if="label" :for="inputId" class="gs-input-label">
      {{ label }}
      <span v-if="optional" class="gs-input-optional">(Optional)</span>
    </label>

    <div class="gs-input-ctrl">
      <span v-if="type === 'search'" class="gs-input-icon" aria-hidden="true">
        <Icon name="search" size="16" />
      </span>
      <input
        :id="inputId"
        class="gs-input-field"
        :class="{ 'gs-input-field-has-icon': type === 'search' }"
        :type="type"
        :placeholder="placeholder"
        :value="modelValue"
        :disabled="disabled"
        :aria-invalid="!!error"
        :aria-describedby="describedBy"
        @input="onInput"
      />
    </div>

    <p v-if="hint && !error" :id="hintId" class="gs-input-hint">{{ hint }}</p>
    <p v-if="error" :id="errorId" class="gs-input-error-text" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.gs-input {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: $gs-font-family-base;
}

.gs-input-label {
  font-size: 13px;
  font-weight: $gs-font-weight-medium;
  color: $gs-color-grey-90;

  .gs-input-disabled & {
    color: $gs-color-grey-60;
  }
}

.gs-input-optional {
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-60;
}

.gs-input-ctrl {
  position: relative;
  display: flex;
  align-items: center;
}

.gs-input-icon {
  position: absolute;
  left: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: $gs-color-grey-70;
  pointer-events: none;
}

.gs-input-field {
  width: 100%;
  height: 40px;
  padding: 8px 12px;
  font-family: inherit;
  font-size: 14px;
  color: $gs-color-grey-90;
  background-color: $gs-color-light;
  border: 1px solid $gs-color-grey-30;
  border-radius: 4px;
  outline: none;
  transition: background-color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;

  &::placeholder {
    color: $gs-color-grey-70;
  }

  &.gs-input-field-has-icon {
    padding-left: 36px;
  }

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

  .gs-input-error & {
    background-color: $gs-color-red-10;
    border-color: $gs-color-red-70;
  }
}

.gs-input-hint {
  margin: 0;
  font-size: 12px;
  color: $gs-color-grey-60;
}

.gs-input-error-text {
  margin: 0;
  font-size: 12px;
  color: $gs-color-red-90;
}
</style>
