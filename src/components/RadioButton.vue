<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | boolean;
    value: string | number | boolean;
    name?: string;
    disabled?: boolean;
    id?: string;
  }>(),
  {
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number | boolean];
}>();

const isChecked = computed(() => props.modelValue === props.value);

function onChange() {
  emit("update:modelValue", props.value);
}

const wrapperClasses = computed(() => ["gs-radio", { "gs-radio-disabled": props.disabled }]);

const boxClasses = computed(() => ["gs-radio-box", { "gs-radio-checked": isChecked.value }]);
</script>

<template>
  <label :class="wrapperClasses">
    <input
      :id="id"
      type="radio"
      class="gs-radio-input"
      :name="name"
      :checked="isChecked"
      :disabled="disabled"
      @change="onChange"
    />
    <span :class="boxClasses" aria-hidden="true" />
    <span v-if="$slots.default" class="gs-radio-label"><slot /></span>
  </label>
</template>

<style scoped lang="scss">
.gs-radio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  &.gs-radio-disabled {
    cursor: not-allowed;
  }
}

.gs-radio-input {
  position: absolute;
  width: 18px;
  height: 18px;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

.gs-radio-box {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid $gs-color-grey-60;
  background-color: $gs-color-light;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    margin: auto;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: $gs-color-purple-100;
    opacity: 0;
    transition: opacity 0.12s ease, background-color 0.12s ease;
  }

  .gs-radio:hover & {
    border-color: $gs-color-grey-70;
  }

  .gs-radio-input:focus-visible ~ & {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-radio-checked {
    border-color: $gs-color-purple-100;

    &::after {
      opacity: 1;
    }
  }

  .gs-radio-disabled & {
    background-color: $gs-color-grey-10;
    border-color: $gs-color-grey-30;

    &::after {
      background-color: $gs-color-grey-30;
    }
  }
}

.gs-radio-label {
  font-family: $gs-font-family-base;
  font-size: 14px;
  color: $gs-color-grey-90;
  line-height: 1.4;

  .gs-radio-disabled & {
    color: $gs-color-grey-50;
  }
}
</style>
