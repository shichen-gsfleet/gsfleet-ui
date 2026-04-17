<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="ds-app">

    <!-- ── Top bar ──────────────────────────────────────────── -->
    <header class="ds-header">
      <div class="ds-header__brand">
        <img src="./assets/gsfleet-logo.svg" alt="Logo" height="20" />
        <span class="ds-header__divider">|</span>
        <span class="ds-header__title">Design System</span>
      </div>
      <span class="ds-header__badge">v0.1.0</span>
    </header>

    <!-- ── Body: sidebar + content ─────────────────────────── -->
    <div class="ds-body">

      <aside class="ds-sidebar">
        <div class="ds-sidebar__group">
          <p class="ds-sidebar__group-label">Foundations</p>
          <RouterLink to="/colors" :class="['ds-sidebar__item']" active-class="active">
            Colors
          </RouterLink>
          <RouterLink to="/icons" :class="['ds-sidebar__item']" active-class="active">
            Icons
          </RouterLink>
        </div>

        <div class="ds-sidebar__group">
          <p class="ds-sidebar__group-label">Components</p>
          <RouterLink to="/buttons" :class="['ds-sidebar__item']" active-class="active">
            Button
          </RouterLink>
        </div>
      </aside>

      <div class="ds-content">
        <main class="ds-main">
          <RouterView />
        </main>
      </div>

    </div>
  </div>
</template>

<style lang="scss">
/* ── Shell ────────────────────────────────────────────────────── */
.ds-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: $gs-color-grey-05;
}

/* ── Header ───────────────────────────────────────────────────── */
.ds-header {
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

.ds-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ds-header__divider {
  color: $gs-color-grey-50;
  font-size: 18px;
}

.ds-header__title {
  font-size: 14px;
  color: $gs-color-grey-70;
  font-weight: 400;
}

.ds-header__badge {
  font-size: 11px;
  font-weight: 600;
  color: $gs-color-grey-70;
  background: rgba(255, 255, 255, .08);
  padding: 3px 8px;
  border-radius: 20px;
}

/* ── Body ─────────────────────────────────────────────────────── */
.ds-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

/* ── Sidebar ──────────────────────────────────────────────────── */
.ds-sidebar {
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

.ds-sidebar__group {
  padding: 20px 0 4px;
}

.ds-sidebar__group+.ds-sidebar__group {
  border-top: 1px solid $gs-color-grey-10;
}

.ds-sidebar__group-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: $gs-color-grey-50;
  padding: 0 16px 6px;
}

.ds-sidebar__item {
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
  font-family: 'Roboto', sans-serif;
  transition: background 100ms, color 100ms;
  position: relative;
}

.ds-sidebar__item:hover {
  background: $gs-color-grey-05;
  color: $gs-color-grey-90;
}

.ds-sidebar__item.active {
  background: $gs-color-blue-10;
  color: $gs-color-blue-80;
  font-weight: 500;
}

.ds-sidebar__item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: $gs-color-blue-70;
  border-radius: 0 2px 2px 0;
}

.ds-sidebar__item-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  opacity: 0.65;
}

/* ── Content ──────────────────────────────────────────────────── */
.ds-content {
  flex: 1;
  min-width: 0;
  background: $gs-color-grey-05;
  overflow-y: auto;
}

.ds-main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 48px 40px 80px;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.ds-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ── Responsive ───────────────────────────────────────────────── */
@media (max-width: 768px) {
  .ds-sidebar {
    display: none;
  }

  .ds-header {
    padding: 0 20px;
  }
}
</style>