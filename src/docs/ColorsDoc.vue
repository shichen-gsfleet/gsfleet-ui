<script setup lang="ts">
import { ref, onMounted } from "vue";

interface PaletteStop {
  stop: string;
  token: string;
  hex: string;
}
interface Palette {
  name: string;
  prefix: string;
  description: string;
  tag?: string;
  stops: PaletteStop[];
}

// Palette definitions — only structure and stop names are stored here.
// Actual hex values are resolved at runtime from CSS custom properties.
const PALETTE_DEFS = [
  {
    name: "Grey / Shades",
    prefix: "grey",
    description:
      "Used to build most of the UI; backgrounds, text, ... Use darker shades to create contrast, primary used for typography and rarely dominate the UI. Lighter shades can be used for subtile backgrounds, to indicate various interactive states (hover, disabled...), or simply to create secondary attention towards component.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10", "05", "00"],
  },
  {
    name: "Blue",
    prefix: "blue",
    description: "Primary brand color. Links, interactive elements, accent.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    name: "Red",
    prefix: "red",
    description: "Errors, destructive actions, and danger states.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    name: "Green",
    prefix: "green",
    description: "Success states, confirmations, and positive indicators.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    name: "Orange",
    prefix: "orange",
    description: "High-visibility warnings and notification badges.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10", "05"],
  },
  {
    name: "Purple",
    prefix: "purple",
    description: "Brand backgrounds, deep UI surfaces, and emphasis.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    name: "Yellow",
    prefix: "yellow",
    description: "Warnings, cautions, and attention-required indicators.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    name: "Vivid Blue",
    prefix: "vivid-blue",
    description: "Another set of blue colors.",
    stops: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
];

// Reads the resolved value of a CSS custom property from the document root.
function resolveColor(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim().toUpperCase();
}

function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5;
}

const PALETTES = ref<Palette[]>([]);

onMounted(() => {
  PALETTES.value = PALETTE_DEFS.map((p) => ({
    ...p,
    stops: p.stops.map((stop) => {
      const token = `--gs-color-${p.prefix}-${stop}`;
      return { stop, token, hex: resolveColor(token) };
    }),
  }));
});
</script>

<template>
  <div class="doc-page colors-doc">
    <!-- Title -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Colors</h1>
      <p class="doc-lead">{{ PALETTE_DEFS.length }} families · 10–12 stops · sourced from
        <b><code>variables.scss</code></b>.</p>
    </div>

    <!-- Primary Colors -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Primary Colors</h2>
      </div>
      <p class="doc-body">Core brand colors. The foundation for interactive elements, backgrounds, and typography.</p>
      <div class="primary-grid">
        <div class="primary-swatch" :style="{ background: 'var(--gs-color-grey-90)' }">
          <span class="ps-label" style="color: #ffffff">Grey 90</span>
          <span class="ps-hex" style="color: rgba(255, 255, 255, 0.75)">{{
            resolveColor("--gs-color-grey-90")
            }}</span>
          <span class="ps-token" style="color: rgba(255, 255, 255, 0.45)">--gs-color-grey-90</span>
        </div>
        <div class="primary-swatch" :style="{ background: 'var(--gs-color-blue-20)' }">
          <span class="ps-label" style="color: #013b57">Blue 20</span>
          <span class="ps-hex" style="color: #0a74a6">{{
            resolveColor("--gs-color-blue-20")
            }}</span>
          <span class="ps-token" style="color: #39ade3">--gs-color-blue-20</span>
        </div>
        <div class="primary-swatch" :style="{
          background: 'var(--gs-color-grey-00)',
          border: '1px solid var(--gs-color-grey-20)',
        }">
          <span class="ps-label" style="color: #1f2124">White</span>
          <span class="ps-hex" style="color: #6f7176">{{
            resolveColor("--gs-color-grey-00")
            }}</span>
          <span class="ps-token" style="color: #9c9ea3">--gs-color-grey-00</span>
        </div>
      </div>
    </section>

    <!-- Extended Palette -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Extended Palette</h2>
      </div>
      <div class="palettes-list">
        <div v-for="p in PALETTES" :key="p.prefix" class="palette-row">
          <div class="palette-header">
            <span class="palette-name">{{ p.name }}</span>
            <span v-if="p.tag" class="palette-tag">{{ p.tag }}</span>
            <span class="palette-desc">{{ p.description }}</span>
          </div>
          <div class="palette-strip">
            <div v-for="s in p.stops" :key="s.stop" class="palette-swatch" :style="{ background: s.hex }"
              :title="`${p.prefix}/${s.stop} · ${s.hex.toUpperCase()}`">
              <span class="sw-stop" :style="{ color: isLight(s.hex) ? '#1f2124' : '#ffffff' }">{{
                s.stop
                }}</span>
              <span class="sw-hex" :style="{ color: isLight(s.hex) ? '#36383b' : '#ffffff' }">{{
                s.hex.toUpperCase()
                }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Token Reference -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Token Reference</h2>
      </div>
      <p class="doc-body">All color variables sourced from <b><code>variables.scss</code></b>. Reference in CSS as <code
          class="doc-code">var(--gs-color-blue-70)</code>.</p>
      <div class="color-token-grid">
        <div v-for="p in PALETTES" :key="p.prefix" class="token-card">
          <p class="token-card-title">
            {{ p.name }}
            <span v-if="p.tag" class="token-card-tag"> &ndash; {{ p.tag }}</span>
          </p>
          <table class="token-table">
            <thead>
              <tr>
                <th class="col-stop">Stop</th>
                <th>Variable</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in p.stops" :key="s.stop">
                <td class="cell-stop">{{ s.stop }}</td>
                <td>
                  <code>--gs-color-{{ p.prefix }}-{{ s.stop }}</code>
                </td>
                <td class="cell-value">
                  <span class="stop-swatch" :style="{ background: s.hex }" />
                  <span class="cell-hex">{{ s.hex.toUpperCase() }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ─── Primary swatches ──────────────────────────────────────── */
.primary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.primary-swatch {
  border-radius: 8px;
  padding: 20px;
  min-height: 128px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 3px;
  border: 1px solid var(--gs-color-grey-20);
}

.ps-label {
  font-size: 13px;
  font-weight: 600;
}

.ps-hex {
  font-size: 12px;
  font-family: "SFMono-Regular", "Consolas", monospace;
}

.ps-token {
  font-size: 11px;
  font-family: "SFMono-Regular", "Consolas", monospace;
  opacity: 0.6;
}

/* ─── Palette strips ────────────────────────────────────────── */
.palettes-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.palette-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.palette-header {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.palette-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--gs-color-grey-90);
}

.palette-tag {
  font-size: 11px;
  font-weight: 500;
  color: var(--gs-color-grey-60);
  background: var(--gs-color-grey-10);
  border: 1px solid var(--gs-color-grey-20);
  border-radius: 3px;
  padding: 1px 6px;
}

.palette-desc {
  font-size: 12px;
  color: var(--gs-color-grey-60);
}

.palette-strip {
  display: flex;
  border-radius: 4px;
  overflow: hidden;
  height: 80px;
  border: 1px solid var(--gs-color-grey-10);
}

.palette-swatch {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 8px 6px;
  transition: flex 0.15s ease;
  cursor: default;
}

.sw-stop {
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  margin-bottom: 4px;
  font-family: "SFMono-Regular", "Consolas", monospace;
}

.sw-hex {
  font-size: 10px;
  line-height: 1;
  font-family: "SFMono-Regular", "Consolas", monospace;
  transition: opacity 0.12s;
  white-space: nowrap;
}

/* ─── Token reference ───────────────────────────────────────── */
.color-token-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.token-card {
  background: #fff;
  border: 1px solid var(--gs-color-grey-20);
  border-radius: 8px;
  overflow: hidden;
}

.token-card-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--gs-color-grey-70);
  padding: 12px 16px;
  background: var(--gs-color-grey-05);
  border-bottom: 1px solid var(--gs-color-grey-20);
}

.token-card-tag {
  font-weight: 400;
  text-transform: none;
  font-size: 11px;
  opacity: 0.6;
  letter-spacing: 0;
}

.token-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.token-table th {
  text-align: left;
  padding: 8px 12px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gs-color-grey-60);
  font-weight: 600;
  border-bottom: 1px solid var(--gs-color-grey-10);
  background: none;
}

.token-table td {
  padding: 7px 12px;
  border-bottom: 1px solid var(--gs-color-grey-10);
  vertical-align: middle;
}

.token-table tr:last-child td {
  border-bottom: none;
}

.col-stop {
  width: 40px;
}

.cell-stop {
  color: var(--gs-color-grey-60);
  font-family: "SFMono-Regular", "Consolas", monospace;
  font-size: 11px;
}

.cell-value {
  display: flex;
  align-items: center;
}

.cell-hex {
  font-family: "SFMono-Regular", "Consolas", monospace;
  font-size: 12px;
  color: var(--gs-color-grey-80);
}

.stop-swatch {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  margin-right: 8px;
  border: 1px solid var(--gs-color-grey-20);
  flex-shrink: 0;
}

/* ─── Responsive ────────────────────────────────────────────── */
@media (max-width: 900px) {
  .primary-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .color-token-grid {
    grid-template-columns: 1fr;
  }
}
</style>
