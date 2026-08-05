<script setup lang="ts">
import { ref, computed } from "vue";
import Tabs, { type TabItem, type TabsVariant, type TabsSize } from "../components/Tabs.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";

/* ── Sandbox config ────────────────────────────────────────── */
const sandboxItems: TabItem[] = [
  { label: "Overview", value: "overview" },
  { label: "Activity", value: "activity" },
  { label: "Settings", value: "settings" },
  { label: "Team", value: "team" },
];

const tabsControls: SandboxControl[] = [
  { name: "variant", type: "segmented", default: "pill", options: ["line", "pill"] },
  { name: "size", type: "segmented", default: "md", options: ["sm", "md"] },
  { name: "fullWidth", type: "checkbox", default: false, label: "Full width" },
  { name: "lastDisabled", type: "checkbox", default: false, label: 'Disable "Team" tab' },
];

const sandboxValue = ref("overview");

function sandboxTabItems(lastDisabled: boolean): TabItem[] {
  return sandboxItems.map((item) =>
    item.value === "team" ? { ...item, disabled: lastDisabled } : item,
  );
}

function buildTabsCode(s: Record<string, any>) {
  const attrs: string[] = ['v-model="active"', 'items="items"'];
  if (s.variant !== "line") attrs.push(`variant="${s.variant}"`);
  if (s.size !== "md") attrs.push(`size="${s.size}"`);
  if (s.fullWidth) attrs.push("full-width");
  return `<Tabs ${attrs.join(" ")} />`;
}

const VARIANTS: { name: TabsVariant; description: string }[] = [
  {
    name: "line",
    description:
      "An underline slides beneath the active tab. Default — use for page-level navigation.",
  },
  {
    name: "pill",
    description:
      "Active tab sits on a raised chip inside a track. Use for compact, self-contained controls.",
  },
];

const SIZES: { name: TabsSize; description: string }[] = [
  { name: "md", description: "Default. Use for standalone tab bars." },
  { name: "sm", description: "Use inside cards, toolbars, or other dense contexts." },
];

const variantPreviewValue = ref<Record<TabsVariant, string>>({
  line: "overview",
  pill: "overview",
});
const sizePreviewValue = ref<Record<TabsSize, string>>({ md: "overview", sm: "overview" });

const statesValue = ref("overview");
const statesItems = computed<TabItem[]>(() => [
  { label: "Overview", value: "overview" },
  { label: "Activity", value: "activity" },
  { label: "Settings", value: "settings", disabled: true },
]);
</script>

<template>
  <div class="doc-page tabs-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Tabs</h1>
      <p class="doc-lead">2 variants · 2 sizes</p>
      <p class="doc-body">
        A set of mutually exclusive controls that switch between related views without leaving the
        page. Use it to organize content into sections a user can move between on demand.
      </p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">
        Click a tab to preview, tweak props live, then copy the generated template.
      </p>
      <Sandbox component="Tabs" :controls="tabsControls">
        <template #preview="{ state }">
          <Tabs
            v-model="sandboxValue"
            :items="sandboxTabItems(state.lastDisabled as boolean)"
            :variant="state.variant as TabsVariant"
            :size="state.size as TabsSize"
            :full-width="state.fullWidth as boolean"
          />
        </template>
        <template #code="{ state }">{{ buildTabsCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. Anatomy ──────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Anatomy</h2>
      </div>
      <p class="doc-body">
        A <code class="doc-code">Tabs</code> renders one button per entry in
        <code class="doc-code">items</code>. The <code class="doc-code">modelValue</code> prop holds
        the active tab's <code class="doc-code">value</code> — pair it with
        <code class="doc-code">v-model</code> and switch your panel content on the same value.
      </p>
      <div class="anatomy-card">
        <Tabs v-model="variantPreviewValue.line" :items="sandboxItems" />
      </div>
    </section>

    <!-- ── 2. Variants ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Variants</h2>
      </div>
      <p class="doc-body">Line for primary navigation, pill for a compact, contained switcher.</p>
      <div class="variants-row">
        <div v-for="v in VARIANTS" :key="v.name" class="variant-item">
          <span class="variant-label">{{ v.name.toUpperCase() }}</span>
          <div class="variant-preview">
            <Tabs v-model="variantPreviewValue[v.name]" :items="sandboxItems" :variant="v.name" />
          </div>
          <span class="variant-desc">{{ v.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 3. Sizes ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sizes</h2>
      </div>
      <p class="doc-body">Match the size to how much visual weight the tab bar should carry.</p>
      <div class="variants-row">
        <div v-for="s in SIZES" :key="s.name" class="variant-item">
          <span class="variant-label">{{ s.name.toUpperCase() }}</span>
          <div class="variant-preview">
            <Tabs v-model="sizePreviewValue[s.name]" :items="sandboxItems" :size="s.name" />
          </div>
          <span class="variant-desc">{{ s.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 4. States ───────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">States</h2>
      </div>
      <p class="doc-body">
        An individual tab can be disabled via <code class="doc-code">disabled</code> on its item.
        It's skipped by both pointer and keyboard navigation.
      </p>
      <div class="anatomy-card">
        <Tabs v-model="statesValue" :items="statesItems" />
      </div>
    </section>

    <!-- ── 5. Usage guidelines ─────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage guidelines</h2>
      </div>
      <div class="guideline-grid">
        <div class="guideline guideline--do">
          <p class="guideline__label guideline__label--do">When to use</p>
          <p class="doc-body">
            Use tabs to switch between a small number of related views that share the same context —
            typically 2 to 6. Keep labels short and parallel in structure.
          </p>
        </div>
        <div class="guideline guideline--dont">
          <p class="guideline__label guideline__label--dont">When not to use</p>
          <p class="doc-body">
            Don't use tabs for a sequential, multi-step flow — use a stepper instead. Don't hide
            primary or time-sensitive actions inside a non-default tab, and avoid nesting one tab
            bar inside another.
          </p>
        </div>
      </div>
    </section>

    <!-- ── 6. Interactions ─────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Interactions</h2>
      </div>
      <div class="interaction-grid">
        <div class="interaction-card">
          <div class="interaction-card__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M7.5 4.5l5 5.5-5 5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle cx="7.5" cy="4.5" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div>
            <strong class="interaction-card__title">Mouse</strong>
            <p class="doc-body">
              Clicking an enabled tab activates it immediately; disabled tabs ignore clicks.
            </p>
          </div>
        </div>

        <div class="interaction-card">
          <div class="interaction-card__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect
                x="5"
                y="3"
                width="10"
                height="14"
                rx="2"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <path
                d="M8 7h4M8 10h4M8 13h2"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div>
            <strong class="interaction-card__title">Keyboard</strong>
            <p class="doc-body">
              <code class="doc-code">Tab</code> moves focus to the active tab. With focus inside the
              tab list, <code class="doc-code">←</code>/<code class="doc-code">→</code> move to and
              activate the previous or next enabled tab, wrapping at the ends, and
              <code class="doc-code">Home</code>/<code class="doc-code">End</code>
              jump to the first or last enabled tab. Disabled tabs are skipped.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── Anatomy / states ─────────────────────────────────────────── */
.anatomy-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

/* ── Variants / sizes ─────────────────────────────────────────── */
.variants-row {
  display: flex;
  gap: 16px;
}

.variant-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
  min-width: 0;
}

.variant-preview {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px 0;
}

.variant-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
}

.variant-desc {
  font-size: 12px;
  color: $gs-color-grey-60;
  line-height: 1.5;
}

/* ── Guideline grid ───────────────────────────────────────────── */
.guideline-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.guideline {
  padding: 20px;
  border-radius: 8px;
  border-top: 3px solid;
  background: $gs-color-grey-00;
  border-left: 1px solid $gs-color-grey-20;
  border-right: 1px solid $gs-color-grey-20;
  border-bottom: 1px solid $gs-color-grey-20;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &--do {
    border-top-color: $gs-color-green-60;
  }

  &--dont {
    border-top-color: $gs-color-red-60;
  }
}

.guideline__label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;

  &--do {
    color: $gs-color-green-90;
  }

  &--dont {
    color: $gs-color-red-70;
  }
}

/* ── Interaction cards ────────────────────────────────────────── */
.interaction-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.interaction-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.interaction-card__icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  background: $gs-color-grey-05;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $gs-color-grey-70;
  margin-top: 1px;
}

.interaction-card__title {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: $gs-color-grey-90;
  margin-bottom: 6px;
}

@media (max-width: 768px) {
  .guideline-grid,
  .interaction-grid,
  .variants-row {
    grid-template-columns: 1fr;
    flex-direction: column;
  }
}
</style>
