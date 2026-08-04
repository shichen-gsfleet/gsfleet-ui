<script setup lang="ts">
import { ref } from "vue";
import Breadcrumbs from "../components/Breadcrumbs.vue";
import Icon from "../components/Icon.vue";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";
import { useBreadcrumb } from "../components/useBreadcrumb";
import type { BreadcrumbItem } from "../components/Breadcrumbs.vue";

/* ── View-level override demo ─────────────────────────────────
 * This doc page IS the routed view for /breadcrumbs, so calling useBreadcrumb
 * here overrides this page's own crumb in every <Breadcrumbs/> instance that
 * auto-generates from the current route — including the live example below.
 */
const simulatedEntityName = ref<string | null>(null);
useBreadcrumb(() => simulatedEntityName.value);
function toggleOverrideDemo() {
  simulatedEntityName.value = simulatedEntityName.value ? null : "Elisabeth B. Keen (loaded async)";
}

/* ── Sandbox config ────────────────────────────────────────────
 * "levels" picks how many crumbs are shown; each crumb's own text field is a
 * free-text control (shown/hidden via showIf) so its label can be edited live.
 */
const breadcrumbControls: SandboxControl[] = [
  { name: "levels", type: "segmented", default: "3", options: ["2", "3", "4"], label: "levels" },
  { name: "first", type: "text", default: "Home", label: "1st crumb" },
  {
    name: "levelTwo",
    type: "text",
    default: "Level two",
    label: "2nd crumb",
    showIf: (s) => s.levels === "4",
  },
  {
    name: "previous",
    type: "text",
    default: "Previous level",
    label: "prev. crumb",
    showIf: (s) => s.levels === "3" || s.levels === "4",
  },
  { name: "current", type: "text", default: "Current breadcrumb", label: "current crumb" },
];

function buildBreadcrumbItems(s: Record<string, any>): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ label: s.first || "Home" }];
  if (s.levels === "4") items.push({ label: s.levelTwo || "Level two" });
  if (s.levels === "3" || s.levels === "4") items.push({ label: s.previous || "Previous level" });
  items.push({ label: s.current || "Current breadcrumb" });
  return items;
}

function buildBreadcrumbsCode(s: Record<string, any>) {
  const itemsStr = buildBreadcrumbItems(s)
    .map((i) => `{ label: '${i.label}' }`)
    .join(", ");
  return `<Breadcrumbs :items="[${itemsStr}]" />`;
}
</script>

<template>
  <div class="doc-page breadcrumbs-doc">
    <!-- ── Page header ─────────────────────────────────────────── -->
    <div class="doc-page-header">
      <h1 class="doc-h1">Breadcrumbs</h1>
      <p class="doc-lead">Secondary navigation · shows location in hierarchy</p>
      <p class="doc-body">
        The breadcrumb is a secondary navigation pattern. It shows users their current location relative to the
        information architecture and enables them to quickly move up to a parent level or previous step.
      </p>
    </div>

    <!-- ── 0. Sandbox ─────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Sandbox</h2>
      </div>
      <p class="doc-body">Tweak the number of levels and each crumb's text live, then copy the generated template.</p>
      <Sandbox component="Breadcrumbs" :controls="breadcrumbControls">
        <template #preview="{ state }">
          <Breadcrumbs :items="buildBreadcrumbItems(state)" />
        </template>
        <template #code="{ state }">{{ buildBreadcrumbsCode(state) }}</template>
      </Sandbox>
    </section>

    <!-- ── 1. Anatomy ──────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Anatomy</h2>
      </div>
      <p class="doc-body">A breadcrumb trail is made up of three elements: main links, separators, and the current-page item.</p>

      <div class="anatomy-card">
        <div class="anatomy-example-row">
          <Breadcrumbs :items="[{ label: 'Home' }, { label: 'Previous level' }, { label: 'Current page' }]" />
        </div>

        <div class="anatomy-labels">
          <div class="anatomy-label">
            <span class="anatomy-badge anatomy-badge--main">1</span>
            <div>
              <strong>1st level breadcrumb ("main")</strong>
              <p>Directs users to the parent-level page (or previous page)</p>
            </div>
          </div>
          <div class="anatomy-label">
            <span class="anatomy-badge anatomy-badge--sep">2</span>
            <div>
              <strong>Separator</strong>
              <p>Clearly distinguishes between each page</p>
            </div>
          </div>
          <div class="anatomy-label">
            <span class="anatomy-badge anatomy-badge--current">3</span>
            <div>
              <strong>2nd+ level breadcrumb ("current")</strong>
              <p>2nd level of page user is at right now</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 2. States ────────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">States</h2>
      </div>
      <div class="doc-table-wrap">
        <table class="doc-state-table">
          <thead>
            <tr>
              <th class="doc-state-table__label">State</th>
              <th>Preview</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="doc-state-table__label"><strong>Default</strong></td>
              <td>
                <Breadcrumbs :items="[{ label: 'Settings' }, { label: 'Users' }, { label: 'Elisabeth B. Keen' }]" />
              </td>
              <td class="doc-state-table__desc">Normal resting state. Links are muted; current page is unlinked.</td>
            </tr>
            <tr>
              <td class="doc-state-table__label"><strong>Hover</strong></td>
              <td>
                <nav class="state-preview" aria-label="Breadcrumb">
                  <ol class="state-preview__list">
                    <li class="state-preview__item">
                      <a href="#" class="state-preview__link state-preview__link--hover" @click.prevent>Settings</a>
                    </li>
                    <li class="state-preview__sep" aria-hidden="true"><Icon name="chevron-right" size="16" /></li>
                    <li class="state-preview__item">
                      <a href="#" class="state-preview__link" @click.prevent>Users</a>
                    </li>
                    <li class="state-preview__sep" aria-hidden="true"><Icon name="chevron-right" size="16" /></li>
                    <li class="state-preview__item">
                      <span class="state-preview__current" aria-current="page">Elisabeth B. Keen</span>
                    </li>
                  </ol>
                </nav>
              </td>
              <td class="doc-state-table__desc">Underline appears on the hovered link; colour shifts to primary text.</td>
            </tr>
            <tr>
              <td class="doc-state-table__label"><strong>Focus</strong></td>
              <td>
                <nav class="state-preview" aria-label="Breadcrumb">
                  <ol class="state-preview__list">
                    <li class="state-preview__item">
                      <a href="#" class="state-preview__link state-preview__link--focus" @click.prevent>Settings</a>
                    </li>
                    <li class="state-preview__sep" aria-hidden="true"><Icon name="chevron-right" size="16" /></li>
                    <li class="state-preview__item">
                      <a href="#" class="state-preview__link" @click.prevent>Users</a>
                    </li>
                    <li class="state-preview__sep" aria-hidden="true"><Icon name="chevron-right" size="16" /></li>
                    <li class="state-preview__item">
                      <span class="state-preview__current" aria-current="page">Elisabeth B. Keen</span>
                    </li>
                  </ol>
                </nav>
              </td>
              <td class="doc-state-table__desc">Keyboard focus ring around the active link. Triggered by Tab.</td>
            </tr>
            <tr>
              <td class="doc-state-table__label"><strong>Current</strong></td>
              <td>
                <Breadcrumbs :items="[{ label: 'Settings' }, { label: 'Current page' }]" />
              </td>
              <td class="doc-state-table__desc">
                Last item — never a link. Uses <code class="doc-code">aria-current="page"</code>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ── 3. Examples ──────────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Examples</h2>
      </div>
      <div class="examples-card">
        <div class="example-group">
          <p class="example-label">Two levels</p>
          <Breadcrumbs :items="[{ label: 'Home' }, { label: 'Current breadcrumb' }]" />
        </div>

        <div class="example-group">
          <p class="example-label">Three levels</p>
          <Breadcrumbs :items="[{ label: 'Home' }, { label: 'Previous level' }, { label: 'Current breadcrumb' }]" />
        </div>

        <div class="example-group">
          <p class="example-label">Four levels</p>
          <Breadcrumbs
            :items="[
              { label: 'Home' },
              { label: 'Level two' },
              { label: 'Previous level' },
              { label: 'Current breadcrumb' },
            ]"
          />
        </div>

        <div class="example-group">
          <p class="example-label">Fleet context example</p>
          <Breadcrumbs :items="[{ label: 'Settings' }, { label: 'Users' }, { label: 'Elisabeth B. Keen' }]" />
        </div>
      </div>
    </section>

    <!-- ── 4. Automatic generation ────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Automatic generation (vue-router)</h2>
      </div>
      <p class="doc-body">
        Omit <code class="doc-code">items</code> entirely and the trail is built from the current vue-router route's
        <code class="doc-code">route.matched</code> chain. Opt a route in with <code class="doc-code">meta.breadcrumb</code>
        — a string, a function of the route (for dynamic labels from params), or <code class="doc-code">true</code>
        to fall back to the route's <code class="doc-code">name</code>. Routes without it are skipped, so layout-only
        wrapper routes don't produce empty crumbs.
      </p>
      <div class="examples-card">
        <div class="example-group">
          <p class="example-label">This page, generated live from its own route</p>
          <Breadcrumbs :home-item="{ label: 'Home', href: '/colors' }" />
        </div>
      </div>
      <pre class="doc-snippet"><code>// router.ts
{ path: "/breadcrumbs", name: "breadcrumbs", component: BreadcrumbsDoc, meta: { breadcrumb: "Breadcrumbs" } }

// anywhere in the app
&lt;Breadcrumbs :home-item="{ label: 'Home', href: '/colors' }" /&gt;</code></pre>

      <h3 class="doc-h3">Combining with view-level content</h3>
      <p class="doc-body">
        A route's static <code class="doc-code">meta.breadcrumb</code> can't know about data a view loads at
        runtime — an entity's name fetched after the route already matched. Call
        <code class="doc-code">useBreadcrumb()</code> from anywhere in that view (it doesn't need to be
        anywhere near the <code class="doc-code">&lt;Breadcrumbs/&gt;</code> instance itself — a header, a
        layout, wherever) to override just that route's own crumb, reactively. Every other crumb still comes
        from <code class="doc-code">meta.breadcrumb</code> as usual.
      </p>
      <div class="examples-card">
        <div class="example-group">
          <p class="example-label">Same trail as above — now with this view's override applied</p>
          <Breadcrumbs :home-item="{ label: 'Home', href: '/colors' }" />
          <button class="override-toggle" type="button" @click="toggleOverrideDemo">
            {{ simulatedEntityName ? "Clear override" : "Simulate async-loaded entity name" }}
          </button>
        </div>
      </div>
      <pre class="doc-snippet"><code>// inside the routed view component (e.g. DriverDetail.vue)
import { useBreadcrumb } from "gsfleet-ui";

const driver = ref&lt;Driver | null&gt;(null);
fetchDriver(route.params.id).then((d) =&gt; (driver.value = d));

useBreadcrumb(() =&gt; driver.value?.name ?? "Loading…");</code></pre>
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
            Breadcrumbs are effective in products and experiences that have a large amount of content organized in
            a hierarchy of more than two levels. They take up little space but still provide context for the
            user's place in the navigation hierarchy.
          </p>
        </div>
        <div class="guideline guideline--dont">
          <p class="guideline__label guideline__label--dont">When not to use</p>
          <p class="doc-body">
            Breadcrumbs are always treated as secondary and should never entirely replace the primary navigation.
          </p>
        </div>
      </div>
    </section>

    <!-- ── 6. Interactions ─────────────────────────────────────── -->
    <section class="doc-section">
      <div class="group-header">
        <h2 class="doc-h2">Interactions</h2>
      </div>
      <p class="doc-body">
        All the pages in the breadcrumb component should be interactive (except the current page) and link to
        their respective pages.
      </p>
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
              Users can trigger an item by clicking on a breadcrumb page link. The separators between page links
              are not interactive.
            </p>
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
              Users can navigate between breadcrumb links by pressing <code class="doc-code">Tab</code> and
              <code class="doc-code">Shift + Tab</code>. Users can trigger a breadcrumb link by pressing
              <code class="doc-code">Enter</code> while the link has focus.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── Anatomy ──────────────────────────────────────────────────── */
.anatomy-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.anatomy-example-row {
  display: flex;
  align-items: center;
}

.anatomy-labels {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 4px;
  border-top: 1px solid $gs-color-grey-10;
}

.anatomy-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;

  strong {
    font-size: 13px;
    font-weight: 600;
    color: $gs-color-grey-90;
    display: block;
    margin-bottom: 2px;
  }

  p {
    font-size: 13px;
    color: $gs-color-grey-60;
    line-height: 1.5;
    margin: 0;
  }
}

.anatomy-badge {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1px;

  &--main {
    background: $gs-color-blue-10;
    color: $gs-color-blue-90;
  }

  &--sep {
    background: $gs-color-grey-10;
    color: $gs-color-grey-60;
  }

  &--current {
    background: $gs-color-grey-10;
    color: $gs-color-grey-90;
  }
}

/* ── States table ─────────────────────────────────────────────── */
.doc-table-wrap {
  overflow-x: auto;
  border-radius: 8px;
  border: 1px solid $gs-color-grey-20;
}

.doc-state-table {
  width: 100%;
  border-collapse: collapse;
  background: $gs-color-grey-00;
  font-size: 13px;

  thead th {
    background: $gs-color-grey-05;
    border-bottom: 1px solid $gs-color-grey-20;
    padding: 12px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: $gs-color-grey-70;
    white-space: nowrap;
  }

  tbody td {
    padding: 14px 20px;
    border-bottom: 1px solid $gs-color-grey-10;
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
}

.doc-state-table__label {
  min-width: 120px;

  strong {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: $gs-color-grey-90;
  }
}

.doc-state-table__desc {
  font-size: 13px;
  color: $gs-color-grey-60;
  max-width: 360px;
}

/* Forced-state previews for the States table only — mirrors Breadcrumbs.vue's
   own (scoped-and-thus-unreachable-from-here) styles so hover/focus can be
   shown without a real mouse/keyboard event. */
.state-preview {
  display: inline-block;
  font-family: $gs-font-family-base;
}

.state-preview__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 0;
  flex-wrap: wrap;
}

.state-preview__item {
  display: flex;
  align-items: center;
}

.state-preview__sep {
  display: flex;
  align-items: center;
  color: $gs-color-grey-40;
  flex-shrink: 0;
}

.state-preview__link {
  font-size: 14px;
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-60;
  text-decoration: none;
  padding: 2px 0;
  border-radius: 2px;

  &--hover {
    color: $gs-color-grey-90;
    text-decoration: underline;
  }

  &--focus {
    color: $gs-color-grey-90;
    outline: 2px solid $gs-color-blue-60;
    outline-offset: 2px;
  }
}

.state-preview__current {
  font-size: 14px;
  font-weight: $gs-font-weight-regular;
  color: $gs-color-grey-90;
}

/* ── Examples ─────────────────────────────────────────────────── */
.examples-card {
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.example-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.example-label {
  font-size: 11px;
  font-weight: 600;
  color: $gs-color-grey-50;
  text-transform: uppercase;
  letter-spacing: 0.07em;
}

/* ── Code snippet ─────────────────────────────────────────────── */
.doc-snippet {
  margin: 0;
  padding: 16px 20px;
  background: $gs-color-grey-90;
  color: $gs-color-grey-10;
  border-radius: 8px;
  font-family: "SFMono-Regular", "Consolas", monospace;
  font-size: 12.5px;
  line-height: 1.6;
  overflow-x: auto;
  white-space: pre;
}

.doc-h3 {
  font-size: 15px;
  font-weight: 600;
  color: $gs-color-grey-90;
  margin: 4px 0 0;
}

.override-toggle {
  align-self: flex-start;
  font-size: 12px;
  font-weight: 500;
  color: $gs-color-grey-70;
  background: $gs-color-grey-00;
  border: 1px solid $gs-color-grey-20;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
  margin-top: 4px;

  &:hover {
    background: $gs-color-grey-05;
    color: $gs-color-grey-90;
  }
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
  .interaction-grid {
    grid-template-columns: 1fr;
  }
}
</style>
