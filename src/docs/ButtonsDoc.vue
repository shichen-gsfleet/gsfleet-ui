<script setup lang="ts">
import { computed } from "vue";
import Button from "../components/Button.vue";
import Icon from "../components/Icon.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import { allIconNames } from "../components/icons";

type Variant = "primary" | "secondary" | "tertiary" | "quiet" | "danger";
type Size = "xl" | "md" | "sm" | "xs";

/* ── Sandbox config ────────────────────────────────────────── */
const buttonControls: SandboxControl[] = [
  {
    name: "variant",
    type: "select",
    default: "primary",
    options: ["primary", "secondary", "tertiary", "quiet", "danger"],
  },
  {
    name: "size",
    type: "segmented",
    default: "md",
    options: ["xl", "md", "sm", "xs"],
  },
  { name: "label", type: "text", default: "Click me", label: "text" },
  { name: "iconLeft", type: "checkbox", default: false, label: "icon-left slot", showIf: (s) => !s.iconOnly },
  { name: "iconRight", type: "checkbox", default: false, label: "icon-right slot", showIf: (s) => !s.iconOnly },
  { name: "iconOnly", type: "checkbox", default: false, label: "icon-only" },
  { name: "disabled", type: "checkbox", default: false },
  {
    name: "iconName",
    type: "select",
    default: "available",
    options: allIconNames as unknown as string[],
    showIf: (s) => Boolean(s.iconLeft || s.iconRight || s.iconOnly),
  },
];

function iconPx(size: string) {
  return size === "xl" ? 24 : 16;
}

function buildButtonCode(s: Record<string, any>) {
  const attrs: string[] = [];
  if (s.variant !== "primary") attrs.push(`variant="${s.variant}"`);
  if (s.size !== "md") attrs.push(`size="${s.size}"`);
  if (s.disabled) attrs.push("disabled");
  const iconTag = `<Icon name="${s.iconName}" size="${iconPx(s.size)}" />`;

  if (s.iconOnly) {
    attrs.push(`:icon-only="true"`);
    attrs.push(`aria-label="${s.label || "action"}"`);
    const attrStr = attrs.length ? " " + attrs.join(" ") : "";
    return `<Button${attrStr}>\n  ${iconTag}\n</Button>`;
  }

  attrs.push(`text="${s.label || ""}"`);
  const attrStr = attrs.length ? " " + attrs.join(" ") : "";
  const lines: string[] = [];
  if (s.iconLeft) lines.push(`  <template #icon-left>${iconTag}</template>`);
  if (s.iconRight) lines.push(`  <template #icon-right>${iconTag}</template>`);
  if (!lines.length) return `<Button${attrStr} />`;
  return `<Button${attrStr}>\n${lines.join("\n")}\n</Button>`;
}

const VARIANTS: { name: Variant; label: string; description: string }[] = [
  { name: "primary", label: "Primary", description: "Main call-to-action. Use once per screen." },
  { name: "secondary", label: "Secondary", description: "Negative action paired with a primary: Cancel, Back, Close. Never use alone or for positive actions." },
  { name: "tertiary", label: "Tertiary", description: "Less prominent positive/neutral actions. Often paired with primary." },
  { name: "quiet", label: "Quiet", description: "Least pronounced: filters, standalone icons." },
  { name: "danger", label: "Danger", description: "Destructive actions (delete, remove)." },
];

const SIZES: { name: Size; px: number }[] = [
  { name: "xl", px: 56 },
  { name: "md", px: 40 },
  { name: "sm", px: 36 },
  { name: "xs", px: 32 },
];

const STATES = ["Default", "Hover", "Focus", "Active", "Disabled"];

const TOKEN_GROUPS = [
  {
    label: "Primary",
    rows: [
      { role: "Main", token: "--btn-primary-bg", value: "#010028" },
      { role: "Hover", token: "--btn-primary-hover", value: "#5d6065" },
      { role: "Focus ring", token: "--btn-primary-ring-focus", value: "#b3e1f7" },
      { role: "Active ring", token: "--btn-primary-ring-active", value: "#61bde9" },
      { role: "Disabled bg", token: "--btn-disabled-bg", value: "#f1f1f2" },
    ],
  },
  {
    label: "Secondary",
    rows: [
      { role: "Main border", token: "--btn-secondary-border", value: "#5d6065" },
      { role: "Hover bg", token: "--btn-secondary-hover-bg", value: "#f1f1f2" },
      { role: "Hover border", token: "--btn-secondary-border-hover", value: "#36383b" },
      { role: "Focus ring", token: "--btn-secondary-ring-focus", value: "#b3e1f7" },
      { role: "Active ring", token: "--btn-secondary-ring-active", value: "#61bde9" },
    ],
  },
  {
    label: "Tertiary",
    rows: [
      { role: "Main border", token: "--btn-tertiary-border", value: "#d8d8da" },
      { role: "Hover bg", token: "--btn-tertiary-hover-bg", value: "#f1f1f2" },
      { role: "Active bg", token: "--btn-tertiary-active-bg", value: "#e6e6e7" },
      { role: "Focus ring", token: "--btn-tertiary-ring-focus", value: "#b3e1f7" },
      { role: "Active ring", token: "--btn-tertiary-ring-active", value: "#61bde9" },
    ],
  },
  {
    label: "Quiet",
    rows: [
      { role: "Main", token: "--btn-quiet-bg", value: "transparent" },
      { role: "Hover bg", token: "--btn-quiet-hover-bg", value: "#e6e6e7" },
      { role: "Focus bg", token: "--btn-quiet-focus-bg", value: "#f1f1f2" },
      { role: "Focus ring", token: "--btn-quiet-ring-focus", value: "#b3e1f7" },
      { role: "Active ring", token: "--btn-quiet-ring-active", value: "#61bde9" },
    ],
  },
  {
    label: "Danger",
    rows: [
      { role: "Main", token: "--btn-danger-bg", value: "#dc2626" },
      { role: "Hover", token: "--btn-danger-hover-bg", value: "#b91c1c" },
      { role: "Focus bg", token: "--btn-danger-focus-bg", value: "#f94144" },
      { role: "Focus ring", token: "--btn-danger-ring-focus", value: "#fca5a5" },
      { role: "Active ring", token: "--btn-danger-ring-active", value: "#f87171" },
    ],
  },
];
</script>

<template>
  <div class="doc-page btn-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Button</h1>
      <p class="doc-lead">5 variants · 4 sizes · 5 states · icon support</p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">
        Tweak props live and copy the generated template.
      </p>
      <Sandbox component="Button" :controls="buttonControls">
        <template #preview="{ state }">
          <Button v-if="state.iconOnly" :variant="(state.variant as Variant)" :size="(state.size as Size)" icon-only
            :disabled="!!state.disabled" :aria-label="(state.label as string) || 'action'">
            <Icon :name="(state.iconName as any)" :size="iconPx(state.size as string)" />
          </Button>
          <Button v-else :variant="(state.variant as Variant)" :size="(state.size as Size)"
            :disabled="!!state.disabled" :text="state.label as string">
            <template v-if="state.iconLeft" #icon-left>
              <Icon :name="(state.iconName as any)" :size="iconPx(state.size as string)" />
            </template>
            <template v-if="state.iconRight" #icon-right>
              <Icon :name="(state.iconName as any)" :size="iconPx(state.size as string)" />
            </template>
          </Button>
        </template>
        <template #code="{ state }">{{ buildButtonCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. States × Variants ───────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">States × Variants</h2>
      </div>
      <p class="doc-body">
        All interactive states shown side-by-side.
      </p>
      <div class="states-table">
        <!-- Header row -->
        <div class="states-header">
          <div class="states-cell states-cell--label"></div>
          <div v-for="state in STATES" :key="state" class="states-cell states-cell--state">
            {{ state }}
          </div>
        </div>
        <!-- Variant rows -->
        <div v-for="v in VARIANTS" :key="v.name" class="states-row">
          <div class="states-cell states-cell--label">
            <span class="variant-name">{{ v.label }}</span>
            <span class="variant-desc">{{ v.description }}</span>
          </div>
          <div class="states-cell">
            <Button :variant="v.name">Button</Button>
          </div>
          <div class="states-cell states-cell--simulated states-cell--hover">
            <Button :variant="v.name" class="state-hover">Button</Button>
          </div>
          <div class="states-cell states-cell--simulated states-cell--focus">
            <Button :variant="v.name" class="state-focus">Button</Button>
          </div>
          <div class="states-cell states-cell--simulated states-cell--active">
            <Button :variant="v.name" class="state-active">Button</Button>
          </div>
          <div class="states-cell">
            <Button :variant="v.name" disabled>Button</Button>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 2. Sizes ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sizes</h2>
      </div>
      <p class="doc-body">Heights: XL 56px · MD 40px · SM 36px · XS 32px</p>

      <div v-for="v in VARIANTS" :key="v.name" class="size-variant-row">
        <span class="size-variant-label">{{ v.label.toUpperCase() }}</span>
        <div class="size-buttons">
          <div v-for="s in SIZES" :key="s.name" class="size-btn-item">
            <Button :variant="v.name" :size="s.name">{{ s.name.toUpperCase() }}</Button>
            <span class="size-btn-label">{{ s.name.toUpperCase() }} — {{ s.px }}px</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 3. Icon Variants ───────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Icon Variants</h2>
      </div>
      <p class="doc-body">
        Use <code class="doc-code">#icon-left</code>, <code class="doc-code">#icon-right</code>, or both slots.
        Icon-only
        buttons should have an <code class="doc-code">aria-label</code>. Label text can be passed via the
        default slot or the <code class="doc-code">text</code> prop — use <code class="doc-code">text</code>
        when the label is a plain string (enables a self-closing tag).
      </p>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON LEFT</span>
        <div class="icon-group-row">
          <Button>
            <template #icon-left>
              <Icon name="plus" size="16" />
            </template>Create
          </Button>
          <Button variant="secondary">
            <template #icon-left>
              <Icon name="close" size="16" />
            </template>Cancel
          </Button>
          <Button variant="tertiary">
            <template #icon-left>
              <Icon name="open" size="16" />
            </template>Export</Button>
          <Button variant="quiet">
            <template #icon-left>
              <Icon name="download" size="16" />
            </template>Download</Button>
          <Button variant="danger">
            <template #icon-left>
              <Icon name="minus" size="16" />
            </template>Delete</Button>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON RIGHT</span>
        <div class="icon-group-row">
          <Button>
            <template #icon-right>
              <Icon name="arrow-right" size="16" />
            </template>Continue
          </Button>
          <Button variant="secondary">
            <template #icon-right>
              <Icon name="arrow-right" size="16" />
            </template>Back
          </Button>
          <Button variant="tertiary">
            <template #icon-right>
              <Icon name="work" size="16" />
            </template>More Options
          </Button>
          <Button variant="danger">
            <template #icon-right>
              <Icon name="unknown" size="16" />
            </template>Remove
          </Button>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON BOTH</span>
        <div class="icon-group-row">
          <Button>
            <template #icon-left>
              <Icon name="plus" size="16" />
            </template>
            Add Item
            <template #icon-right>
              <Icon name="arrow-right" size="16" />
            </template>
          </Button>
          <Button variant="tertiary">
            <template #icon-left>
              <Icon name="download" size="16" />
            </template>
            Export All
            <template #icon-right>
              <Icon name="arrow-right" size="16" />
            </template>
          </Button>
          <Button variant="danger">
            <template #icon-left>
              <Icon name="minus" size="16" />
            </template>
            Delete All
            <template #icon-right>
              <Icon name="unknown" size="16" />
            </template>
          </Button>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON ONLY</span>
        <div class="icon-group-row">
          <Button :icon-only="true" aria-label="Create">
            <Icon name="plus" :size="16" />
          </Button>
          <Button variant="secondary" :icon-only="true" aria-label="Cancel">
            <Icon name="close" :size="16" />
          </Button>
          <Button variant="tertiary" :icon-only="true" aria-label="Export">
            <Icon name="open" :size="16" />
          </Button>
          <Button variant="quiet" :icon-only="true" aria-label="Download">
            <Icon name="download" :size="16" />
          </Button>
          <Button variant="danger" :icon-only="true" aria-label="Delete">
            <Icon name="minus" :size="16" />
          </Button>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON ONLY — SIZES (PRIMARY)</span>
        <div class="icon-group-row icon-group-row--sizes">
          <div v-for="s in SIZES" :key="s.name" class="icon-size-item">
            <Button :size="s.name" :icon-only="true" :aria-label="s.name">
              <Icon name="plus" :size="s.name === 'xl' ? 24 : 16" />
            </Button>
            <span class="size-btn-label">{{ s.name.toUpperCase() }} — {{ s.px }}px</span>
          </div>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON ONLY — SIZES (QUIET)</span>
        <div class="icon-group-row icon-group-row--sizes">
          <div v-for="s in SIZES" :key="s.name" class="icon-size-item">
            <Button variant="quiet" :size="s.name" :icon-only="true" :aria-label="s.name">
              <Icon name="plus" :size="s.name === 'xl' ? 24 : 16" />
            </Button>
            <span class="size-btn-label">{{ s.name.toUpperCase() }} — {{ s.px }}px</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 4. Usage Examples ──────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage Examples</h2>
      </div>

      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">DIALOG / MODAL FOOTER</span>
          <div class="usage-preview">
            <Button variant="secondary">Cancel</Button>
            <Button variant="tertiary">Save draft</Button>
            <Button>Publish</Button>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">DESTRUCTIVE CONFIRMATION</span>
          <div class="usage-preview">
            <Button variant="secondary">Cancel</Button>
            <Button variant="danger">Delete permanently</Button>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">MULTI-STEP WIZARD</span>
          <div class="usage-preview">
            <Button variant="secondary">
              <template #icon-left>
                <Icon name="driving" size="16" />
              </template>
              Back
            </Button>
            <Button>
              Next
              <template #icon-right>
                <Icon name="driving" size="16" />
              </template>
            </Button>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">TOOLBAR</span>
          <div class="usage-preview">
            <Button>
              <template #icon-left>
                <Icon name="available" size="16" />
              </template>
              Add vehicle
            </Button>
            <Button variant="tertiary">
              <template #icon-left>
                <Icon name="work" size="16" />
              </template>
              Export
            </Button>
          </div>
        </div>

        <div class="usage-card usage-card--full">
          <span class="usage-label">HERO / FULL-WIDTH CTA</span>
          <div class="usage-preview usage-preview--full">
            <Button size="xl" text="Get started" />
            <Button size="xl" variant="tertiary" text="Learn more" />
          </div>
        </div>

        <div class="usage-card usage-card--full">
          <span class="usage-label">DISABLED STATE IN CONTEXT</span>
          <div class="usage-preview">
            <Button variant="secondary" disabled>Cancel</Button>
            <Button variant="tertiary" disabled>Save draft</Button>
            <Button disabled>Submit form</Button>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 5. Token Reference ─────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Token Reference</h2>
      </div>

      <div class="token-groups">
        <div v-for="group in TOKEN_GROUPS" :key="group.label" class="token-group-card">
          <p class="token-group-title">{{ group.label.toUpperCase() }}</p>
          <table class="token-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Token</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in group.rows" :key="row.token">
                <td>{{ row.role }}</td>
                <td><code>{{ row.token }}</code></td>
                <td class="token-value-cell">
                  <span class="token-swatch" :style="{
                    background: row.value === 'transparent' ? 'transparent' : row.value,
                    border: row.value === 'transparent' || row.value === '#ffffff' ? '1px solid #d8d8da' : 'none',
                  }" />
                  <span>{{ row.value }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── States × Variants ──────────────────────────────────────── */
.states-table {
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  overflow: hidden;
  background: $gs-color-grey-00;
}

.states-header {
  display: grid;
  grid-template-columns: 220px repeat(5, 1fr);
  background: $gs-color-grey-05;
  border-bottom: 1px solid $gs-color-grey-20;
}

.states-row {
  display: grid;
  grid-template-columns: 220px repeat(5, 1fr);
  border-bottom: 1px solid $gs-color-grey-10;

  &:last-child {
    border-bottom: none;
  }
}

.states-cell {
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

  &--state {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $gs-color-grey-60;
  }
}

.variant-name {
  font-size: 13px;
  font-weight: 600;
  color: $gs-color-grey-90;
}

.variant-desc {
  font-size: 11px;
  color: $gs-color-grey-60;
  line-height: 1.4;
}

/* Simulated hover/focus/active states via CSS override */
.states-cell--hover :deep(.gs-btn) {
  &.gs-btn-primary {
    background-color: $gs-color-grey-80;
    border-color: $gs-color-grey-80;
  }

  &.gs-btn-secondary {
    background-color: $gs-color-grey-10;
    border-color: $gs-color-grey-90;
  }

  &.gs-btn-tertiary {
    background-color: $gs-color-grey-10;
  }

  &.gs-btn-quiet {
    background-color: $gs-color-grey-20;
  }

  &.gs-btn-danger {
    background-color: $gs-color-red-80;
    border-color: $gs-color-red-80;
  }
}

.states-cell--focus :deep(.gs-btn) {
  &.gs-btn-primary {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-btn-secondary {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-btn-tertiary {
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-btn-quiet {
    background-color: $gs-color-grey-10;
    box-shadow: 0 0 0 3px $gs-color-blue-30;
  }

  &.gs-btn-danger {
    background-color: $gs-color-red-60;
    box-shadow: 0 0 0 3px $gs-color-red-40;
  }
}

.states-cell--active :deep(.gs-btn) {
  &.gs-btn-primary {
    box-shadow: 0 0 0 3px $gs-color-blue-40;
  }

  &.gs-btn-secondary {
    box-shadow: 0 0 0 3px $gs-color-blue-40;
  }

  &.gs-btn-tertiary {
    background-color: $gs-color-grey-20;
    box-shadow: 0 0 0 3px $gs-color-blue-40;
  }

  &.gs-btn-quiet {
    box-shadow: 0 0 0 3px $gs-color-blue-40;
  }

  &.gs-btn-danger {
    box-shadow: 0 0 0 3px $gs-color-red-50;
  }
}

/* ── Sizes ──────────────────────────────────────────────────── */
.size-variant-row {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 14px 0;
  border-bottom: 1px solid $gs-color-grey-10;

  &:last-child {
    border-bottom: none;
  }
}

.size-variant-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
  text-transform: uppercase;
  width: 80px;
  flex-shrink: 0;
}

.size-buttons {
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.size-btn-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.size-btn-label {
  font-size: 10px;
  color: $gs-color-grey-50;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

/* ── Icon Variants ──────────────────────────────────────────── */
.icon-variant-group {
  margin-bottom: 24px;
}

.icon-group-label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.icon-group-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  &--sizes {
    align-items: flex-end;
  }
}

.icon-size-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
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

.usage-preview {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  &--full {
    justify-content: center;
    gap: 16px;
  }
}

/* ── Token Reference ────────────────────────────────────────── */
.token-groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.token-group-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
}

.token-group-title {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
  margin: 0 0 12px;
}

.token-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;

  th {
    text-align: left;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $gs-color-grey-50;
    padding: 0 8px 8px 0;
    border-bottom: 1px solid $gs-color-grey-10;
  }

  td {
    padding: 7px 8px 7px 0;
    color: $gs-color-grey-80;
    border-bottom: 1px solid $gs-color-grey-05;
    vertical-align: middle;

    code {
      font-family: "SFMono-Regular", "Consolas", monospace;
      font-size: 11px;
      color: $gs-color-grey-90;
      background: $gs-color-grey-05;
      padding: 1px 4px;
      border-radius: 3px;
    }
  }

  tr:last-child td {
    border-bottom: none;
  }
}

.token-value-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.token-swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  flex-shrink: 0;
}
</style>