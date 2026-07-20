<script setup lang="ts">
import { reactive } from "vue";
import Checkbox from "../components/Checkbox.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";

const checkboxControls: SandboxControl[] = [
  { name: "checked", type: "checkbox", default: false },
  { name: "indeterminate", type: "checkbox", default: false },
  { name: "disabled", type: "checkbox", default: false },
  { name: "label", type: "text", default: "Notify me by email", slot: true },
];

function buildCheckboxCode(s: Record<string, any>) {
  const attrs: string[] = [];
  attrs.push(`:model-value="${!!s.checked}"`);
  if (s.indeterminate) attrs.push("indeterminate");
  if (s.disabled) attrs.push("disabled");
  return `<Checkbox ${attrs.join(" ")}>\n  ${s.label || ""}\n</Checkbox>`;
}

const CHECKBOX_STATES = [
  { name: "Default", checked: false, indeterminate: false, disabled: false, description: "Unselected. Default resting state." },
  { name: "Checked", checked: true, indeterminate: false, disabled: false, description: "Selected state." },
  { name: "Indeterminate", checked: false, indeterminate: true, disabled: false, description: "Some, but not all, nested items are selected." },
  { name: "Disabled", checked: false, indeterminate: false, disabled: true, description: "Cannot be toggled." },
  { name: "Disabled + Checked", checked: true, indeterminate: false, disabled: true, description: "Selected but locked." },
];

const list = reactive({
  north: true,
  south: false,
  east: true,
  west: false,
});
</script>

<template>
  <div class="doc-page checkbox-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Checkbox</h1>
      <p class="doc-lead">Selection control</p>
      <p class="doc-body">
        Checkboxes allow users to select one, some, or none of a list of items. Use them standalone, in checkbox
        lists, or nested checkbox lists.
      </p>
    </div>

    <section class="doc-section">
      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="Checkbox" :controls="checkboxControls">
        <template #preview="{ state }">
          <Checkbox
            :model-value="!!state.checked"
            :indeterminate="!!state.indeterminate"
            :disabled="!!state.disabled"
            @update:model-value="(v) => (state.checked = v)"
          >
            {{ state.label }}
          </Checkbox>
        </template>
        <template #code="{ state }">{{ buildCheckboxCode(state) }}</template>
      </Sandbox>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">States</h3>
      <div class="states-grid">
        <div v-for="s in CHECKBOX_STATES" :key="s.name" class="state-item">
          <Checkbox :model-value="s.checked" :indeterminate="s.indeterminate" :disabled="s.disabled" />
          <span class="state-name">{{ s.name }}</span>
          <span class="state-desc">{{ s.description }}</span>
        </div>
      </div>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">Usage Examples</h3>
      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">REGION FILTER LIST</span>
          <div class="usage-preview usage-preview--list">
            <Checkbox v-model="list.north">North</Checkbox>
            <Checkbox v-model="list.south">South</Checkbox>
            <Checkbox v-model="list.east">East</Checkbox>
            <Checkbox v-model="list.west">West</Checkbox>
          </div>
        </div>
        <div class="usage-card">
          <span class="usage-label">TERMS ACCEPTANCE</span>
          <div class="usage-preview usage-preview--list">
            <Checkbox :model-value="false">I agree to the terms of service</Checkbox>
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

.states-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.state-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
}

.state-name {
  font-size: 13px;
  font-weight: 600;
  color: $gs-color-grey-90;
}

.state-desc {
  font-size: 12px;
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

.usage-preview--list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
