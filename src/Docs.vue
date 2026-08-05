<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from "vue-router";
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";

interface TocItem {
  id: string;
  text: string;
}

const route = useRoute();
const tocItems = ref<TocItem[]>([]);
const activeId = ref<string>("");

let sectionIds: string[] = [];
// Header is 56px tall; treat anything within 80px below it as "active"
const SCROLL_OFFSET = 56 + 24;

function updateActiveFromScroll() {
  if (!sectionIds.length) return;

  let active = sectionIds[0];
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= SCROLL_OFFSET) {
      active = id;
    }
  }
  activeId.value = active;
}

async function buildToc() {
  await nextTick();
  await nextTick();

  const main = document.querySelector(".doc-main");
  if (!main) return;

  const headings = main.querySelectorAll<HTMLElement>("h2.doc-h2");
  const items: TocItem[] = [];

  headings.forEach((heading, index) => {
    const section = heading.closest<HTMLElement>("section.doc-section");
    const text = heading.textContent?.trim() || `Section ${index + 1}`;
    const id = `toc-${text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
    const target = section ?? heading;
    target.id = id;
    items.push({ id, text });
  });

  tocItems.value = items;
  sectionIds = items.map((i) => i.id);
  activeId.value = items[0]?.id ?? "";

  updateActiveFromScroll();
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // Offset scroll to account for the sticky header
  const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
  window.scrollTo({ top: y, behavior: "smooth" });
}

watch(() => route.path, buildToc);
onMounted(() => {
  window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  buildToc();
});
onUnmounted(() => {
  window.removeEventListener("scroll", updateActiveFromScroll);
});
</script>

<template>
  <div class="doc-app">
    <!-- ── Top bar ──────────────────────────────────────────── -->
    <header class="doc-header">
      <div class="doc-header__brand">
        <img src="./assets/gsfleet-logo.svg" alt="Logo" height="20" />
        <span class="doc-header__divider">|</span>
        <span class="doc-header__title">Design System</span>
      </div>
      <span class="doc-header__badge">v0.1.0</span>
    </header>

    <!-- ── Body: sidebar + content ─────────────────────────── -->
    <div class="doc-layout">
      <aside class="doc-sidebar">
        <div class="doc-sidebar__group">
          <p class="doc-sidebar__group-label">Foundations</p>
          <RouterLink to="/colors" :class="['doc-sidebar__item']" active-class="active">
            Colors
          </RouterLink>
          <RouterLink to="/typography" :class="['doc-sidebar__item']" active-class="active">
            Typography
          </RouterLink>
          <RouterLink to="/icons" :class="['doc-sidebar__item']" active-class="active">
            Icons
          </RouterLink>
        </div>

        <div class="doc-sidebar__group">
          <p class="doc-sidebar__group-label">Components</p>
          <RouterLink to="/buttons" :class="['doc-sidebar__item']" active-class="active">
            Button
          </RouterLink>
          <RouterLink to="/tags" :class="['doc-sidebar__item']" active-class="active">
            Tag
          </RouterLink>
          <RouterLink to="/checkbox" :class="['doc-sidebar__item']" active-class="active">
            Checkbox
          </RouterLink>
          <RouterLink to="/radio-button" :class="['doc-sidebar__item']" active-class="active">
            Radio Button
          </RouterLink>
          <RouterLink to="/toggle" :class="['doc-sidebar__item']" active-class="active">
            Toggle
          </RouterLink>
          <RouterLink to="/badge" :class="['doc-sidebar__item']" active-class="active">
            Badge
          </RouterLink>
          <RouterLink to="/breadcrumbs" :class="['doc-sidebar__item']" active-class="active">
            Breadcrumbs
          </RouterLink>
          <RouterLink to="/tooltip" :class="['doc-sidebar__item']" active-class="active">
            Tooltip
          </RouterLink>
          <RouterLink to="/tabs" :class="['doc-sidebar__item']" active-class="active">
            Tabs
          </RouterLink>
          <RouterLink to="/input" :class="['doc-sidebar__item']" active-class="active">
            Input
          </RouterLink>
          <RouterLink to="/select" :class="['doc-sidebar__item']" active-class="active">
            Select
          </RouterLink>
          <RouterLink to="/menu" :class="['doc-sidebar__item']" active-class="active">
            Menu
          </RouterLink>
        </div>
      </aside>

      <div class="doc-content">
        <main class="doc-main">
          <RouterView />
        </main>
      </div>

      <!-- ── On-this-page TOC ──────────────────────────────── -->
      <aside class="doc-toc" v-if="tocItems.length > 0">
        <p class="doc-toc__label">On this page</p>
        <nav>
          <a v-for="item in tocItems" :key="item.id" :class="['doc-toc__item', { active: activeId === item.id }]"
            href="#" @click.prevent="scrollToSection(item.id)">
            {{ item.text }}
          </a>
        </nav>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
/* ── Shell ────────────────────────────────────────────────────── */
.doc-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: $gs-color-grey-05;
}

/* ── Header ───────────────────────────────────────────────────── */
.doc-header {
  height: 56px;
  background: $gs-color-grey-90;
  color: $gs-color-light;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}

.doc-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.doc-header__divider {
  color: $gs-color-grey-50;
  font-size: 18px;
}

.doc-header__title {
  font-size: 14px;
  color: $gs-color-grey-70;
  font-weight: 400;
}

.doc-header__badge {
  font-size: 11px;
  font-weight: 600;
  color: $gs-color-grey-70;
  background: rgba(255, 255, 255, 0.08);
  padding: 3px 8px;
  border-radius: 20px;
}

/* ── Body ─────────────────────────────────────────────────────── */
.doc-layout {
  display: flex;
  flex: 1;
  min-height: 0;
}

/* ── Sidebar ──────────────────────────────────────────────────── */
.doc-sidebar {
  width: 220px;
  background: $gs-color-grey-00;
  border-right: 1px solid $gs-color-grey-20;
  position: sticky;
  top: 56px;
  height: calc(100vh - 56px);
  overflow-y: auto;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.doc-sidebar__group {
  padding: 20px 0 4px;
}

.doc-sidebar__group+.doc-sidebar__group {
  border-top: 1px solid $gs-color-grey-10;
}

.doc-sidebar__group-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: $gs-color-grey-50;
  padding: 0 16px 6px;
}

.doc-sidebar__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 16px;
  font-size: 13px;
  font-weight: 400;
  color: $gs-color-grey-70;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  text-decoration: none;
  font-family: "Roboto", sans-serif;
  transition:
    background 100ms,
    color 100ms;
  position: relative;
}

.doc-sidebar__item:hover {
  background: $gs-color-grey-05;
  color: $gs-color-grey-90;
}

.doc-sidebar__item.active {
  background: $gs-color-blue-10;
  color: $gs-color-blue-80;
  font-weight: 500;
}

.doc-sidebar__item.active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: $gs-color-blue-70;
  border-radius: 0 2px 2px 0;
}

.doc-sidebar__item-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  opacity: 0.65;
}

/* ── Content ──────────────────────────────────────────────────── */
.doc-content {
  flex: 1;
  min-width: 0;
  background: $gs-color-grey-05;
  overflow-y: auto;
}

.doc-main {
  >.doc-page {
    max-width: 1400px;
    margin: 0 auto;
    padding: 48px 40px 80px;
    display: flex;
    flex-direction: column;
    gap: 36px;
  }
}

/* ── TOC ──────────────────────────────────────────────────────── */
.doc-toc {
  width: 200px;
  flex-shrink: 0;
  position: sticky;
  top: 56px;
  height: calc(100vh - 56px);
  padding: 24px 0;
  border-left: 1px solid $gs-color-grey-20;
  overflow-y: auto;
}

.doc-toc__label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: $gs-color-grey-50;
  margin: 0 0 8px;
  padding: 0 16px 6px;
}

.doc-toc__item {
  display: block;
  padding: 6px 16px;
  font-size: 13px;
  color: $gs-color-grey-60;
  text-decoration: none;
  transition:
    color 100ms,
    background 100ms;
  position: relative;

  &:hover {
    color: $gs-color-grey-90;
    background: $gs-color-grey-05;
  }

  &.active {
    color: $gs-color-blue-70;
    font-weight: 500;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 4px;
      bottom: 4px;
      width: 2px;
      background: $gs-color-blue-70;
      border-radius: 1px;
    }
  }
}

/* ── Responsive ───────────────────────────────────────────────── */
@media (max-width: 768px) {
  .doc-main {
    padding: 32px 20px 60px;
  }

  .doc-sidebar {
    display: none;
  }

  .doc-toc {
    display: none;
  }

  .doc-header {
    padding: 0 20px;
  }
}

/* ── Doc page shared ───────────────────────────────────────────── */
.doc-page-header {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.doc-h1 {
  font-size: 32px;
  font-weight: 700;
  color: $gs-color-grey-100;
  line-height: 1.1;
  margin: 0;
}

.doc-h2 {
  font-size: 20px;
  font-weight: 700;
  color: $gs-color-grey-100;
  margin: 0;
}

.doc-lead {
  font-size: 16px;
  color: $gs-color-grey-70;
  margin: 0;
}

.doc-body {
  font-size: 14px;
  color: $gs-color-grey-70;
  line-height: 1.6;
  margin: 0;
}

.doc-code {
  font-family: "SFMono-Regular", "Consolas", monospace;
  font-size: 13px;
  background: $gs-color-grey-10;
  padding: 1px 5px;
  border-radius: 3px;
  color: $gs-color-grey-90;
}

.doc-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.group-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.group-count {
  font-size: 13px;
  font-weight: 600;
  color: $gs-color-grey-60;
  background: $gs-color-grey-10;
  padding: 2px 8px;
  border-radius: 20px;
}
</style>
