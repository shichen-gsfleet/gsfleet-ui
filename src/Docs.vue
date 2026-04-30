<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <div class="gs-app">
    <!-- ── Top bar ──────────────────────────────────────────── -->
    <header class="gs-header">
      <div class="gs-header__brand">
        <img src="./assets/gsfleet-logo.svg" alt="Logo" height="20" />
        <span class="gs-header__divider">|</span>
        <span class="gs-header__title">Design System</span>
      </div>
      <span class="gs-header__badge">v0.1.0</span>
    </header>

    <!-- ── Body: sidebar + content ─────────────────────────── -->
    <div class="gs-body">
      <aside class="gs-sidebar">
        <div class="gs-sidebar__group">
          <p class="gs-sidebar__group-label">Foundations</p>
          <RouterLink to="/colors" :class="['gs-sidebar__item']" active-class="active">
            Colors
          </RouterLink>
          <RouterLink to="/typography" :class="['gs-sidebar__item']" active-class="active">
            Typography
          </RouterLink>
          <RouterLink to="/icons" :class="['gs-sidebar__item']" active-class="active">
            Icons
          </RouterLink>
        </div>

        <div class="gs-sidebar__group">
          <p class="gs-sidebar__group-label">Components</p>
          <RouterLink to="/buttons" :class="['gs-sidebar__item']" active-class="active">
            Button
          </RouterLink>
        </div>
      </aside>

      <div class="gs-content">
        <main class="gs-main">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
/* ── Shell ────────────────────────────────────────────────────── */
.gs-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: $gs-color-grey-05;
}

/* ── Header ───────────────────────────────────────────────────── */
.gs-header {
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

.gs-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.gs-header__divider {
  color: $gs-color-grey-50;
  font-size: 18px;
}

.gs-header__title {
  font-size: 14px;
  color: $gs-color-grey-70;
  font-weight: 400;
}

.gs-header__badge {
  font-size: 11px;
  font-weight: 600;
  color: $gs-color-grey-70;
  background: rgba(255, 255, 255, 0.08);
  padding: 3px 8px;
  border-radius: 20px;
}

/* ── Body ─────────────────────────────────────────────────────── */
.gs-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

/* ── Sidebar ──────────────────────────────────────────────────── */
.gs-sidebar {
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

.gs-sidebar__group {
  padding: 20px 0 4px;
}

.gs-sidebar__group + .gs-sidebar__group {
  border-top: 1px solid $gs-color-grey-10;
}

.gs-sidebar__group-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: $gs-color-grey-50;
  padding: 0 16px 6px;
}

.gs-sidebar__item {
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

.gs-sidebar__item:hover {
  background: $gs-color-grey-05;
  color: $gs-color-grey-90;
}

.gs-sidebar__item.active {
  background: $gs-color-blue-10;
  color: $gs-color-blue-80;
  font-weight: 500;
}

.gs-sidebar__item.active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: $gs-color-blue-70;
  border-radius: 0 2px 2px 0;
}

.gs-sidebar__item-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  opacity: 0.65;
}

/* ── Content ──────────────────────────────────────────────────── */
.gs-content {
  flex: 1;
  min-width: 0;
  background: $gs-color-grey-05;
  overflow-y: auto;
}

.gs-main {
  > .gs-doc {
    max-width: 1400px;
    margin: 0 auto;
    padding: 48px 40px 80px;
    display: flex;
    flex-direction: column;
    gap: 56px;
  }
}

.gs-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ─── Layout ────────────────────────────────────────────────── */
.gs-h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--grey-100);
  line-height: 1.1;
}

.gs-h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--gs-color-grey-90);
}

.gs-lead {
  font-size: 16px;
  color: var(--gs-color-grey-70);
  margin-top: -8px;
}

.gs-body {
  font-size: 14px;
  color: var(--gs-color-grey-70);
  line-height: 1.6;
}

/* ── Responsive ───────────────────────────────────────────────── */
@media (max-width: 768px) {
  .gs-main {
    padding: 32px 20px 60px;
  }

  .gs-sidebar {
    display: none;
  }

  .gs-header {
    padding: 0 20px;
  }
}

@media (max-width: 900px) {
  .primary-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
