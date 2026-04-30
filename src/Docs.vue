<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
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
        </div>
      </aside>

      <div class="doc-content">
        <main class="doc-main">
          <RouterView />
        </main>
      </div>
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

/* ── Responsive ───────────────────────────────────────────────── */
@media (max-width: 768px) {
  .doc-main {
    padding: 32px 20px 60px;
  }

  .doc-sidebar {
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
