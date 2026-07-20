<script setup lang="ts">
import { reactive } from "vue";
import Toggle from "../components/Toggle.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { ToggleSize } from "../components/Toggle.vue";

const toggleControls: SandboxControl[] = [
  { name: "on", type: "checkbox", default: false },
  { name: "size", type: "segmented", default: "md", options: ["sm", "md"] },
  { name: "disabled", type: "checkbox", default: false },
];

function buildToggleCode(s: Record<string, any>) {
  const attrs: string[] = [`:model-value="${!!s.on}"`];
  if (s.size !== "md") attrs.push(`size="${s.size}"`);
  if (s.disabled) attrs.push("disabled");
  return `<Toggle ${attrs.join(" ")} />`;
}

const TOGGLE_SIZES: { name: ToggleSize; description: string }[] = [
  { name: "sm", description: "Compact toggle. Dense tables, inline row controls." },
  { name: "md", description: "Default. Settings pages, forms." },
];

const TOGGLE_STATES = [
  { name: "Off", on: false, disabled: false },
  { name: "On", on: true, disabled: false },
  { name: "Disabled", on: false, disabled: true },
];

const settings = reactive({
  notifications: true,
  autoAssign: false,
  darkMode: false,
});
</script>

<template>
  <div class="doc-page toggle-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Toggle</h1>
      <p class="doc-lead">Selection control</p>
      <p class="doc-body">
        Toggle switches are digital on/off switches. They prompt users to choose between two mutually exclusive
        options and always have a default value. Toggles should provide immediate results — avoid pairing them
        with a separate "Save" action.
      </p>
    </div>

    <section class="doc-section">
      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="Toggle" :controls="toggleControls">
        <template #preview="{ state }">
          <Toggle
            :model-value="!!state.on"
            :size="(state.size as ToggleSize)"
            :disabled="!!state.disabled"
            @update:model-value="(v) => (state.on = v)"
          />
        </template>
        <template #code="{ state }">{{ buildToggleCode(state) }}</template>
      </Sandbox>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">Sizes & States</h3>
      <div class="sizes-table">
        <div class="sizes-header">
          <div class="sizes-cell sizes-cell--label"></div>
          <div v-for="s in TOGGLE_STATES" :key="s.name" class="sizes-cell">{{ s.name }}</div>
        </div>
        <div v-for="sz in TOGGLE_SIZES" :key="sz.name" class="sizes-row">
          <div class="sizes-cell sizes-cell--label">
            <span class="size-name">{{ sz.name.toUpperCase() }}</span>
            <span class="size-desc">{{ sz.description }}</span>
          </div>
          <div v-for="s in TOGGLE_STATES" :key="s.name" class="sizes-cell">
            <Toggle :model-value="s.on" :size="sz.name" :disabled="s.disabled" />
          </div>
        </div>
      </div>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">Usage Examples</h3>
      <div class="usage-grid">
        <div class="usage-card usage-card--full">
          <span class="usage-label">NOTIFICATION SETTINGS</span>
          <div class="settings-list">
            <div class="settings-row">
              <span>Email notifications</span>
              <Toggle v-model="settings.notifications" />
            </div>
            <div class="settings-row">
              <span>Auto-assign new drivers</span>
              <Toggle v-model="settings.autoAssign" size="sm" />
            </div>
            <div class="settings-row">
              <span>Dark mode (coming soon)</span>
              <Toggle v-model="settings.darkMode" disabled />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.doc-h3 {
  font-size: 16px;
  font-weight: 700;
  color: $gs-color-grey-100;
  margin: 12px 0 0;
}

.sizes-table {
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  overflow: hidden;
  background: $gs-color-grey-00;
}

.sizes-header {
  display: grid;
  grid-template-columns: 260px repeat(3, 1fr);
  background: $gs-color-grey-05;
  border-bottom: 1px solid $gs-color-grey-20;

  .sizes-cell {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $gs-color-grey-60;
  }
}

.sizes-row {
  display: grid;
  grid-template-columns: 260px repeat(3, 1fr);
  border-bottom: 1px solid $gs-color-grey-10;

  &:last-child {
    border-bottom: none;
  }
}

.sizes-cell {
  padding: 14px 16px;
  display: flex;
  align-items: center;

  &--label {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 3px;
    border-right: 1px solid $gs-color-grey-10;
  }
}

.size-name {
  font-size: 13px;
  font-weight: 600;
  color: $gs-color-grey-90;
}

.size-desc {
  font-size: 11px;
  color: $gs-color-grey-60;
  line-height: 1.4;
}

.usage-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.usage-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;

  &--full {
    grid-column: 1 / -1;
  }
}

.usage-label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.settings-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 420px;
}

.settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: $gs-color-grey-90;
}
</style>
