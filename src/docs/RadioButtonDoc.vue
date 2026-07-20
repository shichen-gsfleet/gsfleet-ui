<script setup lang="ts">
import { ref } from "vue";
import RadioButton from "../components/RadioButton.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";

const radioControls: SandboxControl[] = [
  { name: "checked", type: "checkbox", default: false },
  { name: "disabled", type: "checkbox", default: false },
  { name: "label", type: "text", default: "North region", slot: true },
];

function buildRadioCode(s: Record<string, any>) {
  const attrs: string[] = [`v-model="selected"`, `value="north"`];
  if (s.disabled) attrs.push("disabled");
  return `<RadioButton ${attrs.join(" ")}>\n  ${s.label || ""}\n</RadioButton>`;
}

const RADIO_STATES = [
  { name: "Default", checked: false, disabled: false, description: "Unselected. Default resting state." },
  { name: "Checked", checked: true, disabled: false, description: "Selected state." },
  { name: "Disabled", checked: false, disabled: true, description: "Cannot be selected." },
  { name: "Disabled + Checked", checked: true, disabled: true, description: "Selected but locked." },
];

const deliveryMethod = ref("standard");
</script>

<template>
  <div class="doc-page radio-button-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Radio Button</h1>
      <p class="doc-lead">Selection control</p>
      <p class="doc-body">
        Radio buttons allow users to select exactly one option from a set. Use them when the list of options is
        short and only a single selection is allowed at a time. Group radio buttons under a shared
        <code class="doc-code">v-model</code> and give each option a distinct <code class="doc-code">value</code>.
      </p>
    </div>

    <section class="doc-section">
      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="RadioButton" :controls="radioControls">
        <template #preview="{ state }">
          <RadioButton
            :model-value="state.checked ? 'north' : ''"
            value="north"
            :disabled="!!state.disabled"
            @update:model-value="(v) => (state.checked = v === 'north')"
          >
            {{ state.label }}
          </RadioButton>
        </template>
        <template #code="{ state }">{{ buildRadioCode(state) }}</template>
      </Sandbox>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">States</h3>
      <div class="states-grid">
        <div v-for="s in RADIO_STATES" :key="s.name" class="state-item">
          <RadioButton :model-value="s.checked ? 'on' : ''" value="on" :disabled="s.disabled" />
          <span class="state-name">{{ s.name }}</span>
          <span class="state-desc">{{ s.description }}</span>
        </div>
      </div>
    </section>

    <section class="doc-section">
      <h3 class="doc-h3">Usage Examples</h3>
      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">DELIVERY METHOD</span>
          <div class="usage-preview usage-preview--list">
            <RadioButton v-model="deliveryMethod" value="standard">Standard (3-5 days)</RadioButton>
            <RadioButton v-model="deliveryMethod" value="express">Express (1-2 days)</RadioButton>
            <RadioButton v-model="deliveryMethod" value="overnight">Overnight</RadioButton>
          </div>
        </div>
        <div class="usage-card">
          <span class="usage-label">DISABLED OPTION</span>
          <div class="usage-preview usage-preview--list">
            <RadioButton :model-value="'card'" value="card">Credit card</RadioButton>
            <RadioButton :model-value="'card'" value="invoice" disabled>Invoice (unavailable)</RadioButton>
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
