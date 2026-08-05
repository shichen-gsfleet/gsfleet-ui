<script lang="ts">
import type { IconName } from "./icons";

export type MenuAlign = "left" | "right";

export type MenuItemDef = {
  label: string;
  icon?: IconName;
  danger?: boolean;
  disabled?: boolean;
  divider?: boolean;
  checked?: boolean;
};
</script>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    items: MenuItemDef[];
    align?: MenuAlign;
    wide?: boolean;
    multiple?: boolean;
    closeOnSelect?: boolean;
  }>(),
  {
    modelValue: false,
    align: "left",
    wide: false,
    multiple: false,
    closeOnSelect: undefined,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  select: [item: MenuItemDef];
}>();

const rootRef = ref<HTMLElement | null>(null);

const shouldCloseOnSelect = computed(() => props.closeOnSelect ?? !props.multiple);

const panelClasses = computed(() => [
  "gs-menu-panel",
  `gs-menu-panel-${props.align}`,
  { "gs-menu-panel-wide": props.wide },
]);

function itemClasses(item: MenuItemDef) {
  return [
    "gs-menu-item",
    {
      "gs-menu-item-danger": item.danger,
      "gs-menu-item-disabled": item.disabled,
      "gs-menu-item-checked": !props.multiple && item.checked,
    },
  ];
}

function toggle() {
  emit("update:modelValue", !props.modelValue);
}

function close() {
  emit("update:modelValue", false);
}

function selectItem(item: MenuItemDef) {
  if (item.disabled || item.divider) return;
  emit("select", item);
  if (shouldCloseOnSelect.value) close();
}

function onDocumentClick(event: MouseEvent) {
  if (props.modelValue && rootRef.value && !rootRef.value.contains(event.target as Node)) {
    close();
  }
}

onMounted(() => document.addEventListener("click", onDocumentClick));
onUnmounted(() => document.removeEventListener("click", onDocumentClick));
</script>

<template>
  <div ref="rootRef" class="gs-menu-wrap" @keydown.esc="close">
    <div class="gs-menu-trigger" @click="toggle">
      <slot name="trigger" />
    </div>

    <div v-if="modelValue" :class="panelClasses" role="menu">
      <div class="gs-menu-body">
        <template v-for="(item, i) in items" :key="i">
          <div v-if="item.divider" class="gs-menu-divider" role="separator" />
          <div
            v-else
            :class="itemClasses(item)"
            :role="multiple ? 'menuitemcheckbox' : 'menuitem'"
            :aria-disabled="item.disabled"
            :aria-checked="multiple ? !!item.checked : undefined"
            @click="selectItem(item)"
          >
            <span v-if="multiple" class="gs-menu-item-box" :class="{ 'gs-menu-item-box-checked': item.checked }" aria-hidden="true">
              <Icon v-if="item.checked" name="check" size="10" />
            </span>
            <Icon v-else-if="item.icon" :name="item.icon" size="16" class="gs-menu-item-icon" />

            <span class="gs-menu-item-label">{{ item.label }}</span>

            <Icon v-if="!multiple && item.checked" name="check" size="12" class="gs-menu-item-check" />
          </div>
        </template>
      </div>

      <div v-if="$slots.footer" class="gs-menu-footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.gs-menu-wrap {
  position: relative;
  display: inline-flex;
}

.gs-menu-trigger {
  display: inline-flex;
}

.gs-menu-panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  min-width: 180px;
  background-color: $gs-color-light;
  border: 1px solid $gs-color-grey-20;
  border-radius: 4px;
  box-shadow: 0 4px 7.5px rgba(0, 0, 0, 0.24);
  padding: 4px;

  &.gs-menu-panel-right {
    left: auto;
    right: 0;
  }

  &.gs-menu-panel-wide {
    min-width: 220px;
  }
}

.gs-menu-body {
  display: flex;
  flex-direction: column;
}

.gs-menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 30px;
  padding: 8px;
  border-radius: 2px;
  font-family: $gs-font-family-base;
  font-size: 14px;
  color: $gs-color-grey-90;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.08s ease;

  &:hover:not(.gs-menu-item-disabled) {
    background-color: $gs-color-grey-10;
  }

  &.gs-menu-item-checked {
    background-color: $gs-color-blue-10;
  }

  &.gs-menu-item-danger {
    color: $gs-color-red-80;
  }

  &.gs-menu-item-disabled {
    color: $gs-color-grey-40;
    cursor: not-allowed;
  }
}

.gs-menu-item-icon {
  flex-shrink: 0;
  color: $gs-color-grey-80;

  .gs-menu-item-danger & {
    color: $gs-color-red-80;
  }
}

.gs-menu-item-label {
  flex: 1;
  min-width: 0;
}

.gs-menu-item-check {
  flex-shrink: 0;
  color: $gs-color-blue-80;
}

.gs-menu-item-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid $gs-color-grey-60;
  color: $gs-color-light;

  .gs-menu-item:hover & {
    border-color: $gs-color-grey-70;
  }

  &.gs-menu-item-box-checked {
    background-color: $gs-color-purple-100;
    border-color: $gs-color-purple-100;
  }
}

.gs-menu-divider {
  height: 1px;
  background-color: $gs-color-grey-20;
  margin: 4px 0;
}

.gs-menu-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  margin: 0 -4px -4px;
  border-top: 1px solid $gs-color-grey-20;
}
</style>
