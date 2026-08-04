<script setup lang="ts">
import Tooltip from "../components/Tooltip.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { TooltipVariant, TooltipPosition } from "../components/Tooltip.vue";

/* ── Sandbox config ────────────────────────────────────────── */
const tooltipControls: SandboxControl[] = [
  { name: "content", type: "text", default: "Tooltip text" },
  {
    name: "variant",
    type: "select",
    default: "light",
    options: ["light", "dark"],
  },
  {
    name: "position",
    type: "segmented",
    default: "top",
    options: ["top", "bottom", "left", "right"],
  },
];

function buildTooltipCode(s: Record<string, any>) {
  const attrs: string[] = [`content="${s.content}"`];
  if (s.variant !== "light") attrs.push(`variant="${s.variant}"`);
  if (s.position !== "top") attrs.push(`position="${s.position}"`);
  return `<Tooltip ${attrs.join(" ")}>\n  <button>Hover me</button>\n</Tooltip>`;
}

const VARIANTS: { name: TooltipVariant; description: string }[] = [
  { name: "light", description: "White background with a hairline border. Default — use on most surfaces." },
  { name: "dark", description: "Solid dark background with white text. Use where extra contrast is needed." },
];

const POSITIONS: { name: TooltipPosition; description: string }[] = [
  { name: "top", description: "Default. Above the trigger, centered." },
  { name: "bottom", description: "Below the trigger, centered." },
  { name: "left", description: "To the left of the trigger, vertically centered." },
  { name: "right", description: "To the right of the trigger, vertically centered." },
];
</script>

<template>
  <div class="doc-page tooltip-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Tooltip</h1>
      <p class="doc-lead">2 variants · 4 positions</p>
      <p class="doc-body">
        A short, contextual hint that appears next to an element on hover or keyboard focus. Use it to clarify an
        icon-only control or surface supplementary information without permanently occupying layout space.
      </p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">Hover the button to preview, tweak props live, then copy the generated template.</p>
      <Sandbox component="Tooltip" :controls="tooltipControls">
        <template #preview="{ state }">
          <Tooltip
            :content="state.content as string"
            :variant="(state.variant as TooltipVariant)"
            :position="(state.position as TooltipPosition)"
          >
            <button class="demo-trigger" type="button">Hover me</button>
          </Tooltip>
        </template>
        <template #code="{ state }">{{ buildTooltipCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. Anatomy ──────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Anatomy</h2>
      </div>
      <p class="doc-body">
        A tooltip wraps a single trigger element via its default slot and renders its
        <code class="doc-code">content</code> text absolutely positioned next to it. The trigger keeps its normal
        behavior — the tooltip only adds a hover/focus hint on top.
      </p>
      <div class="anatomy-card">
        <div class="anatomy-example-row force-open">
          <Tooltip content="Tooltip text" position="top">
            <button class="demo-trigger" type="button">Trigger</button>
          </Tooltip>
        </div>
      </div>
    </section>

    <!-- ── 2. Variants ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Variants</h2>
      </div>
      <p class="doc-body">Light for most surfaces, dark for higher-contrast emphasis.</p>
      <div class="variants-row">
        <div v-for="v in VARIANTS" :key="v.name" class="variant-item">
          <span class="variant-label">{{ v.name.toUpperCase() }}</span>
          <div class="variant-preview force-open">
            <Tooltip :content="'Tooltip text'" :variant="v.name" position="top">
              <button class="demo-trigger" type="button">Trigger</button>
            </Tooltip>
          </div>
          <span class="variant-desc">{{ v.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 3. Positions ────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Positions</h2>
      </div>
      <p class="doc-body">Choose the side with the most available space so the tooltip is never clipped.</p>
      <div class="positions-row">
        <div v-for="p in POSITIONS" :key="p.name" class="position-item">
          <span class="position-label">{{ p.name.toUpperCase() }}</span>
          <div class="position-preview force-open">
            <Tooltip content="Tooltip text" :position="p.name">
              <button class="demo-trigger" type="button">Trigger</button>
            </Tooltip>
          </div>
          <span class="position-desc">{{ p.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 4. Usage guidelines ─────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage guidelines</h2>
      </div>
      <div class="guideline-grid">
        <div class="guideline guideline--do">
          <p class="guideline__label guideline__label--do">When to use</p>
          <p class="doc-body">
            Use a tooltip to label an icon-only button, or to add a brief clarification to an element whose meaning
            isn't fully obvious from its visible label alone.
          </p>
        </div>
        <div class="guideline guideline--dont">
          <p class="guideline__label guideline__label--dont">When not to use</p>
          <p class="doc-body">
            Don't put essential information only in a tooltip — it's hidden by default and unavailable on
            touch-only devices. Don't use it for long-form content; keep it to a short phrase.
          </p>
        </div>
      </div>
    </section>

    <!-- ── 5. Interactions ─────────────────────────────────────── -->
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
            <p class="doc-body">The tooltip appears while the pointer is over the trigger, and hides on mouse out.</p>
          </div>
        </div>

        <div class="interaction-card">
          <div class="interaction-card__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="5" y="3" width="10" height="14" rx="2" stroke="currentColor" stroke-width="1.5" />
              <path d="M8 7h4M8 10h4M8 13h2" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
            </svg>
          </div>
          <div>
            <strong class="interaction-card__title">Keyboard</strong>
            <p class="doc-body">
              The tooltip appears when the trigger (or anything inside the anchor) receives focus via
              <code class="doc-code">Tab</code>, and hides on blur. The tooltip text is exposed with
              <code class="doc-code">role="tooltip"</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── Shared trigger for demos ─────────────────────────────────── */
.demo-trigger {
  font-family: $gs-font-family-base;
  font-size: 13px;
  font-weight: 500;
  color: $gs-color-grey-90;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-30;
  border-radius: 6px;
  padding: 7px 14px;
  cursor: pointer;

  &:hover {
    background: $gs-color-grey-05;
  }
}

/* Forces the wrapped Tooltip's hover-only text to render at rest (not
   mid-animation), for static docs */
.force-open :deep(.gs-tooltip) {
  opacity: 1;
  visibility: visible;

  &.gs-tooltip-top,
  &.gs-tooltip-bottom {
    transform: translateX(-50%) translateY(0);
  }

  &.gs-tooltip-left,
  &.gs-tooltip-right {
    transform: translateY(-50%) translateX(0);
  }
}

/* ── Anatomy ──────────────────────────────────────────────────── */
.anatomy-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
}

.anatomy-example-row {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Variants ─────────────────────────────────────────────────── */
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
}

.variant-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 24px 0;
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

/* ── Positions ────────────────────────────────────────────────── */
.positions-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.position-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
}

.position-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 24px 0;
}

.position-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: $gs-color-grey-60;
}

.position-desc {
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
  .positions-row {
    grid-template-columns: 1fr;
  }
}
</style>
