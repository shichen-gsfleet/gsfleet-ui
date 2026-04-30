<script setup lang="ts">
import Icon from "../components/Icon.vue";
import type { IconName } from "../components/Icon.vue";

const icons: IconName[] = ["available", "driving", "rest", "unknown", "work"];
</script>

<template>
    <div class="doc-page icons-doc">
        <!-- Page header -->
        <div class="doc-page-header">
            <h1 class="doc-h1">Icons</h1>
            <p class="doc-lead">{{ icons.length }} icons · status indicator set · 24px (sm) / 16px (xs)</p>
        </div>

        <!-- Sizes -->
        <section class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">Sizes</h2>
            </div>
            <p class="doc-body">
                The system uses two icon sizes. Use 24px alongside body text and in buttons; 16px in
                compact contexts like table cells, tags, and dense toolbars.
            </p>
            <div class="size-cards">
                <div v-for="{ label, token, px } in [
                    { label: 'sm', token: '24px', px: 24 },
                    { label: 'xs', token: '16px', px: 16 },
                ]" :key="label" class="size-card">
                    <div class="size-preview">
                        <Icon name="driving" :size="px" />
                    </div>
                    <div class="size-meta">
                        <span class="size-label-name">{{ label }}</span>
                        <span class="size-label-px">{{ token }}</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Icons -->
        <section class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">Icons</h2>
                <span class="group-count">{{ icons.length }}</span>
            </div>
            <div class="icons-grid">
                <div v-for="name in icons" :key="name" class="icon-item">
                    <div class="icon-preview">
                        <Icon :name="name" :size="24" />
                    </div>
                    <span class="icon-name">{{ name }}</span>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
/* ── Sizes ───────────────────────────────────────────────────── */
.size-cards {
    display: flex;
    gap: 12px;
}

.size-card {
    background: var(--gs-color-grey-00);
    border: 1px solid var(--gs-color-grey-20);
    border-radius: 8px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    min-width: 160px;
}

.size-preview {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: var(--gs-color-grey-05);
    border-radius: 6px;
}

.size-meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.size-label-name {
    font-size: 14px;
    font-weight: 600;
    color: var(--gs-color-grey-90);
}

.size-label-px {
    font-size: 12px;
    color: var(--gs-color-grey-60);
    font-family: "SFMono-Regular", "Consolas", monospace;
}

/* ── Icon grid ───────────────────────────────────────────────── */
.icons-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
}

.icon-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 20px 12px 14px;
    background: var(--gs-color-grey-00);
    border: 1px solid var(--gs-color-grey-20);
    border-radius: 8px;
}

.icon-preview {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gs-color-grey-90);
}

.icon-name {
    font-size: 11px;
    color: var(--gs-color-grey-60);
    text-align: center;
    line-height: 1.3;
    text-transform: capitalize;
}
</style>
