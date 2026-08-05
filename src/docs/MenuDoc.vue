<script setup lang="ts">
import { reactive, ref } from "vue";
import Menu from "../components/Menu.vue";
import Button from "../components/Button.vue";
import Tag from "../components/Tag.vue";
import Icon from "../components/Icon.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { MenuItemDef } from "../components/Menu.vue";

/* ── Sandbox ──────────────────────────────────────────────────── */
const sandboxControls: SandboxControl[] = [
  { name: "align", type: "segmented", options: ["left", "right"], default: "left" },
  { name: "wide", type: "checkbox", default: false },
];

function buildCode(s: Record<string, any>) {
  const attrs: string[] = ["v-model:open=\"open\"", ':items="items"', '@select="onSelect"'];
  if (s.align !== "left") attrs.push(`align="${s.align}"`);
  if (s.wide) attrs.push("wide");
  return `<Menu\n  ${attrs.join("\n  ")}\n>\n  <template #trigger>\n    <Button variant="tertiary" size="sm">Actions</Button>\n  </template>\n</Menu>`;
}

const sandboxOpen = ref(false);
const sandboxSelected = ref("");
const sandboxItems: MenuItemDef[] = [
  { label: "Edit", icon: "open" },
  { label: "Export", icon: "export" },
  { label: "Assign to", icon: "user" },
  { divider: true, label: "" },
  { label: "Delete", danger: true, icon: "close" },
];
function onSandboxSelect(item: MenuItemDef) {
  sandboxSelected.value = item.label;
}

/* ── Item states ──────────────────────────────────────────────── */
const itemStates: { name: string; item: MenuItemDef }[] = [
  { name: "Default", item: { label: "Option here" } },
  { name: "Selected", item: { label: "Option here", checked: true } },
  { name: "Left icon", item: { label: "Option here", icon: "user" } },
  { name: "Danger", item: { label: "Delete", danger: true, icon: "close" } },
  { name: "Disabled", item: { label: "Option here", disabled: true } },
];

/* ── Single-select (kebab / bulk actions) ────────────────────── */
const bulkOpen = ref(false);
const bulkSelected = ref("");
const bulkItems: MenuItemDef[] = [
  { label: "Edit", icon: "open" },
  { label: "Export", icon: "export" },
  { label: "Assign to", icon: "user" },
  { divider: true, label: "" },
  { label: "Delete", danger: true, icon: "close" },
];
function onBulkSelect(item: MenuItemDef) {
  bulkSelected.value = item.label;
}

/* ── Multi-select (filter) ───────────────────────────────────── */
const filterOpen = ref(false);
const appliedRegions = ref<string[]>([]);
const regionItems = reactive<MenuItemDef[]>([
  { label: "North", checked: false },
  { label: "South", checked: false },
  { label: "East", checked: false },
  { label: "West", checked: false },
]);
function toggleRegion(item: MenuItemDef) {
  item.checked = !item.checked;
}
function applyRegions() {
  appliedRegions.value = regionItems.filter((i) => i.checked).map((i) => i.label);
  filterOpen.value = false;
}
function removeRegion(label: string) {
  appliedRegions.value = appliedRegions.value.filter((r) => r !== label);
  const item = regionItems.find((i) => i.label === label);
  if (item) item.checked = false;
}

/* ── Account menu (usage example) ────────────────────────────── */
const accountOpen = ref(false);
const accountItems: MenuItemDef[] = [
  { label: "My account", icon: "user" },
  { label: "Send feedback", icon: "send" },
  { divider: true, label: "" },
  { label: "Logout", icon: "logout" },
];
</script>

<template>
  <div class="doc-page menu-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Menu</h1>
      <p class="doc-lead">Contextual dropdown of actions</p>
      <p class="doc-body">
        A dropdown panel anchored to a trigger, listing actions or selectable options. Used for kebab
        (overflow) menus, bulk actions, and filter dropdowns — the same building block that would
        otherwise reach for Vuetify's <code class="doc-code">v-menu</code> +
        <code class="doc-code">v-list</code>.
      </p>
    </div>

    <!-- ══════════════════════════════════════════════════════════
         SANDBOX
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Menu</h2>
      </div>
      <p class="doc-body">
        Wraps a trigger (any element, via the <code class="doc-code">trigger</code> slot) with a
        <code class="doc-code">v-model:open</code> dropdown panel. Closes on outside click, on
        <code class="doc-code">Esc</code>, and on item select.
      </p>

      <h3 class="doc-h3">Sandbox</h3>
      <Sandbox component="Menu" :controls="sandboxControls">
        <template #preview="{ state }">
          <Menu
            v-model="sandboxOpen"
            :items="sandboxItems"
            :align="(state.align as 'left' | 'right')"
            :wide="!!state.wide"
            @select="onSandboxSelect"
          >
            <template #trigger>
              <Button variant="tertiary" size="sm">Actions</Button>
            </template>
          </Menu>
          <p v-if="sandboxSelected" class="doc-body sandbox-feedback">Selected: <strong>{{ sandboxSelected }}</strong></p>
        </template>
        <template #code="{ state }">{{ buildCode(state) }}</template>
      </Sandbox>

      <h3 class="doc-h3">Item states</h3>
      <p class="doc-body">Default, selected (checked), left icon, danger, and disabled.</p>
      <div class="states-grid">
        <div v-for="s in itemStates" :key="s.name" class="state-item">
          <span class="state-name">{{ s.name }}</span>
          <Menu :items="[s.item]" :model-value="true" class="static-menu">
            <template #trigger><span /></template>
          </Menu>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════════
         SINGLE-SELECT
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Optional menu (single-select)</h2>
      </div>
      <p class="doc-body">
        Consolidates secondary actions — edit, export, assign, delete — without cluttering the primary
        interface. Typically triggered by a kebab button in a table row, card header, or toolbar.
        Selecting an item immediately fires the action and closes the menu.
      </p>

      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">Bulk actions</span>
          <div class="usage-preview">
            <Menu v-model="bulkOpen" :items="bulkItems" @select="onBulkSelect">
              <template #trigger>
                <Button variant="tertiary" size="sm">Bulk actions</Button>
              </template>
            </Menu>
            <p v-if="bulkSelected" class="doc-body sandbox-feedback">Selected: <strong>{{ bulkSelected }}</strong></p>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">Help menu</span>
          <div class="usage-preview">
            <Menu :model-value="true" :items="[{ label: 'Help Center' }, { label: 'Submit Feedback' }, { label: 'About FleetView' }]" class="static-menu">
              <template #trigger><span /></template>
            </Menu>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════════
         MULTI-SELECT
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Multi-select menu</h2>
      </div>
      <p class="doc-body">
        Set <code class="doc-code">multiple</code> to show a checkbox per item instead of an icon.
        Items stay open on select (<code class="doc-code">closeOnSelect</code> defaults to
        <code class="doc-code">false</code> when <code class="doc-code">multiple</code> is set) so
        several options can be picked before applying. Pair with the
        <code class="doc-code">footer</code> slot for an Apply / Cancel action.
      </p>

      <div class="usage-grid">
        <div class="usage-card usage-card--full">
          <span class="usage-label">Filter by region</span>
          <div class="usage-preview" style="align-items: flex-start; gap: 16px;">
            <Menu v-model="filterOpen" :items="regionItems" multiple @select="toggleRegion">
              <template #trigger>
                <Button variant="tertiary" size="sm">
                  Region
                  <template #icon-right><Icon name="chevron-down" size="14" /></template>
                </Button>
              </template>
              <template #footer>
                <Button variant="primary" size="sm" style="width: 100%" @click="applyRegions">Apply</Button>
              </template>
            </Menu>

            <div v-if="appliedRegions.length" class="applied-chips">
              <span class="doc-body">Selected:</span>
              <Tag
                v-for="r in appliedRegions"
                :key="r"
                type="neutral-outline"
                dismissible
                @dismiss="removeRegion(r)"
              >
                {{ r }}
              </Tag>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════════
         USAGE EXAMPLE
    ══════════════════════════════════════════════════════════ -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage Example</h2>
      </div>
      <div class="usage-grid">
        <div class="usage-card usage-card--full">
          <span class="usage-label">Account menu</span>
          <div class="usage-preview">
            <Menu v-model="accountOpen" :items="accountItems" align="right">
              <template #trigger>
                <Button variant="quiet" size="sm">Elisabeth Keen</Button>
              </template>
            </Menu>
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

.sandbox-feedback {
  margin-top: 12px;
}

/* ── States ──────────────────────────────────────────────────── */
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

.static-menu {
  :deep(.gs-menu-panel) {
    position: static;
    box-shadow: none;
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
}

.applied-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
</style>
