<script setup lang="ts">
import Tag from "../components/Tag.vue";
import Icon from "../components/Icon.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import { ref } from "vue";
import type { TagType, TagSize } from "../components/Tag.vue";

/* ── Sandbox config ────────────────────────────────────────── */
const tagControls: SandboxControl[] = [
  {
    name: "type",
    type: "select",
    default: "neutral",
    options: [
      "neutral",
      "neutral-outline",
      "neutral-inverted",
      "success",
      "success-strong",
      "informational",
      "informational-strong",
      "informational-inverted",
      "danger",
      "warning",
      "moderate",
      "highlight",
    ],
  },
  {
    name: "size",
    type: "segmented",
    default: "sm",
    options: ["sm", "md"],
  },
  { name: "label", type: "text", default: "Label", slot: true },
  { name: "icon", type: "checkbox", default: false, label: "icon slot" },
  { name: "dismissible", type: "checkbox", default: false },
];

function buildTagCode(s: Record<string, any>) {
  const attrs: string[] = [];
  if (s.type !== "neutral") attrs.push(`type="${s.type}"`);
  if (s.size !== "sm") attrs.push(`size="${s.size}"`);
  if (s.dismissible) attrs.push("dismissible");
  const attrStr = attrs.length ? " " + attrs.join(" ") : "";

  const lines: string[] = [];
  if (s.icon) lines.push(`  <template #icon><Icon name="success" /></template>`);
  lines.push(`  ${s.label || ""}`);
  return `<Tag${attrStr}>\n${lines.join("\n")}\n</Tag>`;
}

const TYPES: { name: TagType; label: string; description: string }[] = [
  { name: "neutral", label: "Neutral", description: "Default state. Informational, no semantic weight." },
  { name: "neutral-outline", label: "Neutral Outline", description: "Bordered variant. Subtle separation on white backgrounds." },
  { name: "neutral-inverted", label: "Neutral Inverted", description: "Dark background. Use on light surfaces for contrast." },
  { name: "success", label: "Success", description: "Active, online, healthy. Positive status." },
  { name: "success-strong", label: "Success Strong", description: "Critical positive status. High contrast success." },
  { name: "informational", label: "Informational", description: "Sync in progress, pending review." },
  { name: "informational-strong", label: "Informational Strong", description: "High-contrast informational. Prominent sync or active state." },
  { name: "informational-inverted", label: "Informational Inverted", description: "Dark informational. Use on light surfaces for strong contrast." },
  { name: "danger", label: "Danger", description: "Error, offline, critical fault." },
  { name: "warning", label: "Warning", description: "Degraded, partially unavailable, recoverable warning." },
  { name: "moderate", label: "Moderate", description: "Idle, parked, moderate risk. Mid-range caution." },
  { name: "highlight", label: "Highlight", description: "Selected, featured, newly added." },
];

const SIZES: { name: TagSize; description: string }[] = [
  { name: "sm", description: "24px. Default. Inline status labels, filters, table cells." },
  { name: "md", description: "56px card tag. Title + subtitle, used for prominent metadata cards." },
];

/* Dismissible demo */
const activeFilters = ref(["Active", "Region: North", "Type: HGV", "Driver assigned"]);
function removeFilter(label: string) {
  activeFilters.value = activeFilters.value.filter((f) => f !== label);
}
function resetFilters() {
  activeFilters.value = ["Active", "Region: North", "Type: HGV", "Driver assigned"];
}
</script>

<template>
  <div class="doc-page tags-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Tag</h1>
      <p class="doc-lead">12 types · 2 sizes · icon support · dismissible</p>
      <p class="doc-body">
        Tags communicate status, category, or metadata at a glance. Use them on vehicle lists, driver cards, and
        filter bars. Tags are non-interactive by default — add <code class="doc-code">dismissible</code> only when
        the user can remove them.
      </p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">Tweak props live and copy the generated template.</p>
      <Sandbox component="Tag" :controls="tagControls">
        <template #preview="{ state }">
          <Tag :type="(state.type as TagType)" :size="(state.size as TagSize)" :dismissible="!!state.dismissible">
            <template v-if="state.icon" #icon>
              <Icon name="success" />
            </template>
            {{ state.label }}
          </Tag>
        </template>
        <template #code="{ state }">{{ buildTagCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. Types ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Types</h2>
      </div>
      <p class="doc-body">All 12 semantic types, with and without an icon, and as a dismissible tag.</p>
      <div class="types-table">
        <div class="types-header">
          <div class="types-cell types-cell--label"></div>
          <div class="types-cell">Tag</div>
          <div class="types-cell">With icon</div>
          <div class="types-cell">Dismissible</div>
        </div>
        <div v-for="t in TYPES" :key="t.name" class="types-row">
          <div class="types-cell types-cell--label">
            <span class="type-name">{{ t.label }}</span>
            <span class="type-desc">{{ t.description }}</span>
          </div>
          <div class="types-cell">
            <Tag :type="t.name">{{ t.label }}</Tag>
          </div>
          <div class="types-cell">
            <Tag :type="t.name">
              <template #icon>
                <Icon name="success" />
              </template>
              {{ t.label }}
            </Tag>
          </div>
          <div class="types-cell">
            <Tag :type="t.name" dismissible>{{ t.label }}</Tag>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 2. Sizes ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sizes</h2>
      </div>
      <p class="doc-body">SM 24px inline tag · MD 56px card tag with a title and subtitle.</p>

      <div class="sizes-row">
        <div v-for="s in SIZES" :key="s.name" class="size-item">
          <span class="size-label">{{ s.name.toUpperCase() }}</span>
          <Tag v-if="s.name === 'sm'" type="success">Active</Tag>
          <Tag v-else type="informational" size="md" card-title="Fleet status">Sync in progress</Tag>
          <span class="size-desc">{{ s.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 3. Icon Variants ───────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Icon Variants</h2>
      </div>
      <p class="doc-body">
        Pass any icon into the <code class="doc-code">#icon</code> slot. When only an icon is provided (no label,
        not dismissible), padding collapses to a square.
      </p>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON + LABEL</span>
        <div class="icon-group-row">
          <Tag type="success">
            <template #icon>
              <Icon name="driving" />
            </template>
            Driving
          </Tag>
          <Tag type="neutral">
            <template #icon>
              <Icon name="rest" />
            </template>
            Resting
          </Tag>
          <Tag type="neutral-outline">
            <template #icon>
              <Icon name="unknown" />
            </template>
            Unknown
          </Tag>
          <Tag type="danger">
            <template #icon>
              <Icon name="warning" />
            </template>
            Fault
          </Tag>
          <Tag type="informational">
            <template #icon>
              <Icon name="time" />
            </template>
            Idling
          </Tag>
        </div>
      </div>

      <div class="icon-variant-group">
        <span class="icon-group-label">ICON ONLY</span>
        <div class="icon-group-row">
          <Tag type="success" aria-label="Success">
            <template #icon>
              <Icon name="check" />
            </template>
          </Tag>
          <Tag type="danger" aria-label="Fault">
            <template #icon>
              <Icon name="error" />
            </template>
          </Tag>
          <Tag type="warning" aria-label="Warning">
            <template #icon>
              <Icon name="warning" />
            </template>
          </Tag>
          <Tag type="neutral-outline" aria-label="Filter">
            <template #icon>
              <Icon name="filter" />
            </template>
          </Tag>
        </div>
      </div>
    </section>

    <!-- ── 4. Dismissible ──────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Dismissible</h2>
      </div>
      <p class="doc-body">
        Set <code class="doc-code">dismissible</code> to show a close button. Listen for the
        <code class="doc-code">dismiss</code> event to remove the tag from state.
      </p>
      <div class="dismissible-demo">
        <template v-if="activeFilters.length">
          <Tag v-for="f in activeFilters" :key="f" type="informational" dismissible @dismiss="removeFilter(f)">
            {{ f }}
          </Tag>
        </template>
        <span v-else class="dismissible-empty">No active filters</span>
        <button class="dismissible-reset" type="button" @click="resetFilters">Reset</button>
      </div>
    </section>

    <!-- ── 5. Usage Examples ──────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage Examples</h2>
      </div>

      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">VEHICLE LIST ROW</span>
          <div class="usage-preview">
            <Tag type="success">
              <template #icon>
                <Icon name="driving" />
              </template>
              Driving
            </Tag>
            <Tag type="neutral-outline">
              <template #icon>
                <Icon name="parked" />
              </template>
              Parked
            </Tag>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">FILTER BAR</span>
          <div class="usage-preview">
            <Tag type="informational" dismissible>Region: North</Tag>
            <Tag type="informational" dismissible>Type: HGV</Tag>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">FAULT / STATUS ALERTS</span>
          <div class="usage-preview">
            <Tag type="danger">
              <template #icon>
                <Icon name="error" />
              </template>
              Critical fault
            </Tag>
            <Tag type="warning">
              <template #icon>
                <Icon name="warning" />
              </template>
              Degraded
            </Tag>
            <Tag type="moderate">Idle</Tag>
          </div>
        </div>

        <div class="usage-card usage-card--full">
          <span class="usage-label">DRIVER CARD METADATA</span>
          <div class="usage-preview">
            <Tag size="md" type="success" card-title="Status">On duty</Tag>
            <Tag size="md" type="informational" card-title="Assigned vehicle">HGV-1042</Tag>
            <Tag size="md" type="highlight" card-title="Certification">Newly added</Tag>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── Types ────────────────────────────────────────────────────── */
.types-table {
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  overflow: hidden;
  background: $gs-color-grey-00;
}

.types-header {
  display: grid;
  grid-template-columns: 260px repeat(3, 1fr);
  background: $gs-color-grey-05;
  border-bottom: 1px solid $gs-color-grey-20;

  .types-cell {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $gs-color-grey-60;
  }
}

.types-row {
  display: grid;
  grid-template-columns: 260px repeat(3, 1fr);
  border-bottom: 1px solid $gs-color-grey-10;

  &:last-child {
    border-bottom: none;
  }
}

.types-cell {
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

.type-name {
  font-size: 13px;
  font-weight: 600;
  color: $gs-color-grey-90;
}

.type-desc {
  font-size: 11px;
  color: $gs-color-grey-60;
  line-height: 1.4;
}

/* ── Sizes ────────────────────────────────────────────────────── */
.sizes-row {
  display: flex;
  gap: 24px;
}

.size-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
}

.size-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
}

.size-desc {
  font-size: 12px;
  color: $gs-color-grey-60;
  line-height: 1.5;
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
}

/* ── Dismissible ──────────────────────────────────────────────── */
.dismissible-demo {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 16px 20px;
  min-height: 24px;
}

.dismissible-empty {
  font-size: 13px;
  color: $gs-color-grey-50;
}

.dismissible-reset {
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  color: $gs-color-grey-70;
  background: transparent;
  border: 1px solid $gs-color-grey-20;
  border-radius: 4px;
  padding: 4px 10px;
  cursor: pointer;

  &:hover {
    background: $gs-color-grey-05;
    color: $gs-color-grey-90;
  }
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
}
</style>