<script setup lang="ts">
import { reactive, ref } from "vue";
import Select from "../components/Select.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { SelectOption } from "../components/Select.vue";

/* ── Select ───────────────────────────────────────────────────── */
const REGION_OPTIONS: SelectOption[] = [
  { value: "north", label: "North" },
  { value: "south", label: "South" },
  { value: "east", label: "East" },
  { value: "west", label: "West", disabled: true },
];

const selectControls: SandboxControl[] = [
  { name: "value", type: "select", default: "", options: ["", "north", "south", "east"] },
  { name: "label", type: "text", default: "Region" },
  { name: "placeholder", type: "text", default: "Please select" },
  { name: "optional", type: "checkbox", default: false },
  { name: "hint", type: "text", default: "" },
  { name: "error", type: "text", default: "" },
  { name: "disabled", type: "checkbox", default: false },
];

function buildSelectCode(s: Record<string, any>) {
  const attrs: string[] = [`v-model="region"`, `:options="REGION_OPTIONS"`];
  if (s.label) attrs.push(`label="${s.label}"`);
  if (s.placeholder && s.placeholder !== "Please select") attrs.push(`placeholder="${s.placeholder}"`);
  if (s.optional) attrs.push("optional");
  if (s.error) attrs.push(`error="${s.error}"`);
  else if (s.hint) attrs.push(`hint="${s.hint}"`);
  if (s.disabled) attrs.push("disabled");
  return `<Select\n  ${attrs.join("\n  ")}\n/>`;
}

const selectEmptyValue = ref("");
const selectFilledValue = ref("north");
const selectErrorValue = ref("");
const selectDisabledValue = ref("south");

const vehicle = reactive({ type: "", region: "" });
const VEHICLE_TYPES: SelectOption[] = [
  { value: "hgv", label: "HGV" },
  { value: "van", label: "Van" },
  { value: "car", label: "Car" },
];
</script>

<template>
  <div class="doc-page select-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Select</h1>
      <p class="doc-lead">Single-choice field</p>
      <p class="doc-body">
        A native <code class="doc-code">&lt;select&gt;</code> with a custom chevron overlay, sharing the same field
        tokens, states, and layout as <code class="doc-code">Input</code>.
      </p>
    </div>

    <!-- ══════════════════════════════════════════════════════════
         SELECT
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Select</h2>
      </div>
      <p class="doc-body">
        A native <code class="doc-code">&lt;select&gt;</code> with a custom chevron overlay. Shares the same field
        tokens, states, and layout as <code class="doc-code">Input</code>, so the two compose naturally in the same
        form.
      </p>

      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="Select" :controls="selectControls">
        <template #preview="{ state }">
          <Select
            :model-value="state.value as string"
            :options="REGION_OPTIONS"
            :label="state.label as string"
            :placeholder="state.placeholder as string"
            :optional="!!state.optional"
            :hint="state.error ? undefined : (state.hint as string) || undefined"
            :error="(state.error as string) || undefined"
            :disabled="!!state.disabled"
            @update:model-value="(v) => (state.value = v)"
          />
        </template>
        <template #code="{ state }">{{ buildSelectCode(state) }}</template>
      </Sandbox>

      <h3 class="doc-h3">States</h3>
      <p class="doc-body">Empty (placeholder), selected, error, and disabled.</p>
      <div class="states-grid">
        <div class="state-item">
          <span class="state-name">Empty</span>
          <Select v-model="selectEmptyValue" label="Region" :options="REGION_OPTIONS" />
        </div>
        <div class="state-item">
          <span class="state-name">Selected</span>
          <Select v-model="selectFilledValue" label="Region" :options="REGION_OPTIONS" />
        </div>
        <div class="state-item">
          <span class="state-name">Error</span>
          <Select v-model="selectErrorValue" label="Region" :options="REGION_OPTIONS" error="Select a region." />
        </div>
        <div class="state-item">
          <span class="state-name">Disabled</span>
          <Select v-model="selectDisabledValue" label="Region" :options="REGION_OPTIONS" disabled />
        </div>
      </div>

      <h3 class="doc-h3">Usage Examples</h3>
      <div class="usage-grid">
        <div class="usage-card usage-card--full">
          <span class="usage-label">NEW VEHICLE FORM</span>
          <div class="usage-preview usage-preview--form">
            <Select v-model="vehicle.type" label="Vehicle type" :options="VEHICLE_TYPES" />
            <Select
              v-model="vehicle.region"
              label="Assigned region"
              optional
              :options="REGION_OPTIONS"
              hint="Leave blank to assign later."
            />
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

/* ── States / Types ──────────────────────────────────────────── */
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

/* ── Usage Examples ─────────────────────────────────────────── */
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

.usage-preview--form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 360px;
}
</style>
