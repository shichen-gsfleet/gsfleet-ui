<script setup lang="ts">
import NotificationBubble from "../components/NotificationBubble.vue";
import Icon from "../components/Icon.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import type { NotificationBubbleVariant, NotificationBubbleSize } from "../components/NotificationBubble.vue";

/* ── Sandbox config ────────────────────────────────────────── */
const bubbleControls: SandboxControl[] = [
  {
    name: "variant",
    type: "select",
    default: "elevated",
    options: ["elevated", "flat"],
  },
  {
    name: "size",
    type: "segmented",
    default: "md",
    options: ["md", "sm"],
  },
  { name: "count", type: "text", default: "4" },
  { name: "dot", type: "checkbox", default: false },
];

function buildBubbleCode(s: Record<string, any>) {
  const attrs: string[] = [];
  if (s.variant !== "elevated") attrs.push(`variant="${s.variant}"`);
  if (s.size !== "md") attrs.push(`size="${s.size}"`);
  if (s.dot) attrs.push("dot");
  if (!s.dot && s.count) attrs.push(`:count="${s.count}"`);
  const attrStr = attrs.length ? " " + attrs.join(" ") : "";
  return `<NotificationBubble${attrStr} />`;
}

const VARIANTS: { name: NotificationBubbleVariant; label: string; description: string }[] = [
  { name: "elevated", label: "Elevated", description: "Light blue background. Use on white/light surfaces." },
  { name: "flat", label: "Flat", description: "Dark background. Use on dark or image surfaces." },
];

const SIZES: { name: NotificationBubbleSize; description: string }[] = [
  { name: "md", description: "24px. Default. Standalone count indicators." },
  { name: "sm", description: "20px. Overlay badge on top of icons or avatars." },
];
</script>

<template>
  <div class="doc-page bubble-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Notification Bubble</h1>
      <p class="doc-lead">2 variants · 2 sizes · count or dot</p>
      <p class="doc-body">
        A compact count indicator that sits on top of icons, avatars, or navigation items to signal pending
        notifications or unread items.
      </p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">Tweak props live and copy the generated template.</p>
      <Sandbox component="NotificationBubble" :controls="bubbleControls">
        <template #preview="{ state }">
          <NotificationBubble
            :variant="(state.variant as NotificationBubbleVariant)"
            :size="(state.size as NotificationBubbleSize)"
            :dot="!!state.dot"
            :count="state.dot ? undefined : Number(state.count) || 0"
          />
        </template>
        <template #code="{ state }">{{ buildBubbleCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. Variants ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Variants</h2>
      </div>
      <p class="doc-body">Elevated for light surfaces, flat for dark or image surfaces.</p>
      <div class="variants-row">
        <div v-for="v in VARIANTS" :key="v.name" class="variant-item" :class="{ 'variant-item--dark': v.name === 'flat' }">
          <span class="variant-label">{{ v.label.toUpperCase() }}</span>
          <NotificationBubble :variant="v.name" :count="4" />
          <span class="variant-desc">{{ v.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 2. Sizes ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sizes</h2>
      </div>
      <p class="doc-body">MD 24px standalone bubble · SM 20px overlay badge.</p>
      <div class="sizes-row">
        <div v-for="s in SIZES" :key="s.name" class="size-item">
          <span class="size-label">{{ s.name.toUpperCase() }}</span>
          <NotificationBubble :size="s.name" :count="s.name === 'md' ? 4 : 12" />
          <span class="size-desc">{{ s.description }}</span>
        </div>
      </div>
    </section>

    <!-- ── 3. States ───────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">States</h2>
      </div>
      <p class="doc-body">
        Single-digit, multi-digit, counts above <code class="doc-code">max</code> (clamped to "99+" by default), and
        a dot for unread indicators without a count.
      </p>
      <div class="states-row">
        <div class="state-item">
          <NotificationBubble :count="2" />
          <span class="state-label">Single digit</span>
        </div>
        <div class="state-item">
          <NotificationBubble :count="12" />
          <span class="state-label">Multi digit</span>
        </div>
        <div class="state-item">
          <NotificationBubble :count="128" />
          <span class="state-label">Over max</span>
        </div>
        <div class="state-item">
          <NotificationBubble dot />
          <span class="state-label">Dot</span>
        </div>
      </div>
    </section>

    <!-- ── 4. Usage Examples ──────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Usage Examples</h2>
      </div>
      <p class="doc-body">
        Use <code class="doc-code">size="sm"</code> with <code class="doc-code">overlay</code> to position the
        bubble on top of an icon or avatar. The parent element needs
        <code class="doc-code">position: relative</code>.
      </p>

      <div class="usage-grid">
        <div class="usage-card">
          <span class="usage-label">ICON + ELEVATED</span>
          <div class="usage-preview">
            <span class="usage-anchor">
              <Icon name="bell" size="20" aria-label="Notifications" />
              <NotificationBubble variant="elevated" size="sm" overlay :count="4" />
            </span>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">AVATAR + FLAT</span>
          <div class="usage-preview">
            <span class="usage-anchor">
              <span class="usage-avatar">AS</span>
              <NotificationBubble variant="flat" size="sm" overlay :count="7" />
            </span>
          </div>
        </div>

        <div class="usage-card">
          <span class="usage-label">ICON + DOT</span>
          <div class="usage-preview">
            <span class="usage-anchor">
              <Icon name="bell" size="20" aria-label="Notifications" />
              <NotificationBubble variant="elevated" size="sm" overlay dot />
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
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

  &--dark {
    background: $gs-color-grey-100;
    border-color: $gs-color-grey-90;

    .variant-label,
    .variant-desc {
      color: $gs-color-grey-30;
    }
  }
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

/* ── Sizes ────────────────────────────────────────────────────── */
.sizes-row {
  display: flex;
  gap: 16px;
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

/* ── States ───────────────────────────────────────────────────── */
.states-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
}

.state-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.state-label {
  font-size: 12px;
  color: $gs-color-grey-70;
}

/* ── Usage Examples ─────────────────────────────────────────── */
.usage-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.usage-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 20px;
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
  justify-content: center;
  min-height: 48px;
}

.usage-anchor {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: $gs-color-grey-80;
}

.usage-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: $gs-color-purple-80;
  color: $gs-color-light;
  font-size: 13px;
  font-weight: 600;
}
</style>
