<script setup lang="ts">
import { reactive, ref } from "vue";
import Input from "../components/Input.vue";
import Select from "../components/Select.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { InputType } from "../components/Input.vue";
import type { SelectOption } from "../components/Select.vue";

/* ── Input ────────────────────────────────────────────────────── */
const inputControls: SandboxControl[] = [
  { name: "value", type: "text", default: "", label: "value" },
  { name: "label", type: "text", default: "Email address" },
  { name: "type", type: "select", default: "text", options: ["text", "email", "password", "search", "date", "time"] },
  { name: "placeholder", type: "text", default: "you@example.com" },
  { name: "optional", type: "checkbox", default: false },
  { name: "hint", type: "text", default: "We'll never share your email." },
  { name: "error", type: "text", default: "" },
  { name: "disabled", type: "checkbox", default: false },
];

function buildInputCode(s: Record<string, any>) {
  const attrs: string[] = [`v-model="value"`];
  if (s.label) attrs.push(`label="${s.label}"`);
  if (s.type !== "text") attrs.push(`type="${s.type}"`);
  if (s.placeholder) attrs.push(`placeholder="${s.placeholder}"`);
  if (s.optional) attrs.push("optional");
  if (s.error) attrs.push(`error="${s.error}"`);
  else if (s.hint) attrs.push(`hint="${s.hint}"`);
  if (s.disabled) attrs.push("disabled");
  return `<Input\n  ${attrs.join("\n  ")}\n/>`;
}

const inputEmptyValue = ref("");
const inputFilledValue = ref("jane.doe@gsfleet.io");
const inputErrorValue = ref("not-an-email");
const inputDisabledValue = ref("locked@gsfleet.io");

const INPUT_TYPES: { name: InputType; label: string; placeholder: string }[] = [
  { name: "text", label: "Text", placeholder: "Fleet name" },
  { name: "email", label: "Email", placeholder: "you@example.com" },
  { name: "password", label: "Password", placeholder: "••••••••" },
  { name: "search", label: "Search", placeholder: "Search vehicles…" },
  { name: "date", label: "Date", placeholder: "" },
  { name: "time", label: "Time", placeholder: "" },
];
const typeValues = reactive<Record<string, string>>({
  text: "", email: "", password: "", search: "", date: "", time: "",
});

const login = reactive({ email: "", password: "" });
const profile = reactive({ name: "", vatNumber: "" });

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
  <div class="doc-page form-elements-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Form Elements</h1>
      <p class="doc-lead">Input · Select</p>
      <p class="doc-body">
        Field controls for capturing free-form and single-choice input, sharing the same field tokens for label,
        hint, error, and disabled states.
      </p>
    </div>

    <!-- ══════════════════════════════════════════════════════════
         INPUT
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Input</h2>
      </div>
      <p class="doc-body">
        Text fields for free-form entry. Use <code class="doc-code">hint</code> for guidance and
        <code class="doc-code">error</code> for validation feedback — the hint is hidden automatically whenever
        an error is present. Add <code class="doc-code">optional</code> only on fields genuinely not required.
      </p>

      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="Input" :controls="inputControls">
        <template #preview="{ state }">
          <Input
            :model-value="String(state.value)"
            :label="state.label as string"
            :type="(state.type as InputType)"
            :placeholder="state.placeholder as string"
            :optional="!!state.optional"
            :hint="state.error ? undefined : (state.hint as string)"
            :error="(state.error as string) || undefined"
            :disabled="!!state.disabled"
            @update:model-value="(v) => (state.value = v)"
          />
        </template>
        <template #code="{ state }">{{ buildInputCode(state) }}</template>
      </Sandbox>

      <h3 class="doc-h3">States</h3>
      <p class="doc-body">Empty, filled, error, and disabled — try hover and keyboard focus directly on the fields below.</p>
      <div class="states-grid">
        <div class="state-item">
          <span class="state-name">Empty</span>
          <Input v-model="inputEmptyValue" label="Email address" placeholder="you@example.com" />
        </div>
        <div class="state-item">
          <span class="state-name">Filled</span>
          <Input v-model="inputFilledValue" label="Email address" />
        </div>
        <div class="state-item">
          <span class="state-name">Error</span>
          <Input v-model="inputErrorValue" label="Email address" error="Enter a valid email address." />
        </div>
        <div class="state-item">
          <span class="state-name">Disabled</span>
          <Input v-model="inputDisabledValue" label="Email address" disabled />
        </div>
      </div>

      <h3 class="doc-h3">Types</h3>
      <p class="doc-body">
        <code class="doc-code">search</code> renders a leading magnifier icon; the rest map directly to native
        <code class="doc-code">&lt;input type&gt;</code> values.
      </p>
      <div class="states-grid">
        <div v-for="t in INPUT_TYPES" :key="t.name" class="state-item">
          <span class="state-name">{{ t.label }}</span>
          <Input v-model="typeValues[t.name]" :type="t.name" :placeholder="t.placeholder" />
        </div>
      </div>

      <h3 class="doc-h3">Usage Examples</h3>
      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">LOGIN FORM</span>
          <div class="usage-preview usage-preview--form">
            <Input v-model="login.email" label="Email" type="email" placeholder="you@example.com" />
            <Input v-model="login.password" label="Password" type="password" placeholder="••••••••" />
          </div>
        </div>
        <div class="usage-card">
          <span class="usage-label">COMPANY PROFILE</span>
          <div class="usage-preview usage-preview--form">
            <Input v-model="profile.name" label="Company name" placeholder="Acme Logistics" />
            <Input
              v-model="profile.vatNumber"
              label="VAT number"
              optional
              hint="Required for EU-registered fleets only."
            />
          </div>
        </div>
      </div>
    </section>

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
