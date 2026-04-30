<script setup lang="ts">
import IconDriving from '@/components/icons/IconDriving.vue';
import Icon from '../components/Icon.vue';
import type { IconName } from '../components/Icon.vue';

const icons: IconName[] = ['available', 'driving', 'rest', 'unknown', 'work'];
</script>

<template>
    <div class="gs-doc icons-doc">
        <!-- Title -->
        <section class="gs-section">
            <h1 class="gs-h1">Icons</h1>
            <p class="gs-lead">{{ icons.length }} icons · Material Design ·
                <b><code>24px (sm) / 16px (xs)</code></b>.
            </p>
        </section>

        <!-- Sizing reference -->
        <section class="gs-section">
            <h2 class="gs-h2">Sizes</h2>
            <p class="gs-body">
                The system uses two icon sizes. Use 24 px alongside body text and in buttons;
                16 px in compact contexts like table cells, tags, and dense toolbars.
            </p>
            <div class="size-cards">
                <div v-for="{ label, token, px } in [{ label: 'sm', token: '24px', px: 24 }, { label: 'xs', token: '16px', px: 16 }]"
                    :key="label" class="size-card">
                    <div class="size-preview">
                        <Icon :name="'driving'" :size="px" />
                    </div>
                    <div class="size-meta">
                        <span class="size-label-name">{{ label }}</span>
                        <span class="size-label-px">{{ token }}</span>
                    </div>
                </div>
            </div>
        </section>

        <h2>Icons</h2>
        <div class="icons-grid">
            <div v-for="name in icons" :key="name" class="icon-item">
                <Icon :name="name" />
                <span class="icon-name">{{ name }}</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.gs-lead {
    font-size: 16px;
    color: var(--grey-70);
    margin-top: -8px;
}

.gs-body {
    font-size: 14px;
    color: var(--grey-70);
    line-height: 1.6;
}

/* ── Sizes ───────────────────────────────────────────────────── */
.size-cards {
    display: flex;
    gap: 12px;
}

.size-card {
    background: #fff;
    border: 1px solid var(--grey-20);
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
    background: var(--grey-05);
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
    color: var(--grey-90);
}

.size-label-px {
    font-size: 12px;
    color: var(--grey-60);
    font-family: 'SFMono-Regular', 'Consolas', monospace;
}

/* ── Group header ────────────────────────────────────────────── */
.group-header {
    display: flex;
    align-items: center;
    gap: 10px;
}

.group-count {
    font-size: 12px;
    font-weight: 500;
    color: var(--grey-60);
    background: var(--grey-10);
    border-radius: 20px;
    padding: 1px 8px;
}

/* ── Icon grid ───────────────────────────────────────────────── */
.icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 4px;
}

.icon-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px 8px 12px;
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    cursor: pointer;
    transition: background 120ms, border-color 120ms, transform 80ms;
    font-family: 'Roboto', sans-serif;
    overflow: hidden;
}

.icon-card:hover {
    background: var(--grey-05);
    border-color: var(--grey-40);
}

.icon-card:active {
    transform: scale(0.97);
}

.icon-card.copied {
    background: var(--blue-azure-10);
    border-color: var(--blue-azure-40);
}

.icon-previews {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    color: var(--grey-90);
}

.icon-sm {
    opacity: 0.5;
}

.icon-xs {
    opacity: 0.35;
}

.icon-dl-btn {
    position: absolute;
    top: 5px;
    right: 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    background: none;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    color: var(--grey-50);
    opacity: 0;
    transition: opacity 120ms, background 120ms;
    padding: 0;
}

.icon-card:hover .icon-dl-btn {
    opacity: 1;
}

.icon-dl-btn:hover {
    background: var(--grey-10);
    color: var(--grey-90);
}

.icon-card.copied .icon-previews {
    color: var(--blue-azure-70);
}

.icon-name {
    font-size: 11px;
    color: var(--grey-60);
    text-align: center;
    line-height: 1.3;
    word-break: break-word;
}

.icon-card.copied .icon-name {
    color: var(--blue-azure-70);
}

.icon-copied-badge {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--blue-azure-70);
    background: var(--blue-azure-10);
    opacity: 0;
    transition: opacity 120ms;
    border-radius: 8px;
}

.icon-card.copied .icon-copied-badge {
    opacity: 1;
}

/* ── Map Pointers ────────────────────────────────────────────── */
.mp-subsection {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.mp-sub-h3 {
    font-size: 15px;
    font-weight: 600;
    color: var(--grey-90);
}

.mp-sub-note {
    font-size: 12px;
    font-weight: 400;
    color: var(--grey-60);
}

/* Types grid */
.mp-type-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: 4px;
}

.mp-type-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px 8px 12px;
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    cursor: pointer;
    transition: background 120ms, border-color 120ms;
    overflow: hidden;
    font-family: 'Roboto', sans-serif;
}

.mp-type-card:hover {
    background: var(--grey-05);
    border-color: var(--grey-40);
}

.mp-type-card.copied {
    background: var(--blue-azure-10);
    border-color: var(--blue-azure-40);
}

.mp-type-icon {
    filter: drop-shadow(0 2px 6px rgba(54, 56, 59, 0.22));
}

.mp-type-name {
    font-size: 11px;
    color: var(--grey-60);
    text-align: center;
    line-height: 1.3;
    word-break: break-word;
}

.mp-type-card.copied .mp-type-name {
    color: var(--blue-azure-70);
}

/* Pointer content columns */
.mp-pointer-cols {
    display: flex;
    gap: 0;
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    overflow: hidden;
}

.mp-pointer-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 20px 16px;
    border-right: 1px solid var(--grey-10);
}

.mp-pointer-col:last-child {
    border-right: none;
}

.mp-pointer-col--wide {
    flex: 3;
    align-items: flex-start;
}

.mp-pointer-variant-label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--grey-60);
    align-self: flex-start;
}

.mp-pointer-desc {
    font-size: 12px;
    color: var(--grey-60);
    line-height: 1.4;
}

/* Activity grid inside pointer-col--wide */
.mp-activity-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.mp-icon-btn {
    position: relative;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    filter: drop-shadow(0 2px 5px rgba(54, 56, 59, 0.18));
    transition: transform 80ms, filter 120ms, background 120ms;
    overflow: visible;
    font-family: 'Roboto', sans-serif;
}

.mp-icon-btn:hover {
    transform: scale(1.1);
    filter: drop-shadow(0 4px 10px rgba(54, 56, 59, 0.28));
    background: var(--grey-05);
}

.mp-icon-btn.mp-copied {
    filter: drop-shadow(0 2px 6px rgba(3, 105, 161, 0.35));
}

.mp-act-label {
    font-size: 10px;
    color: var(--grey-60);
    white-space: nowrap;
}

.mp-copied-badge {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 700;
    color: var(--blue-azure-70);
    background: rgba(232, 246, 255, 0.95);
    border-radius: 8px;
    opacity: 0;
    transition: opacity 120ms;
    pointer-events: none;
}

.mp-icon-btn.mp-copied .mp-copied-badge {
    opacity: 1;
}

/* Sizes row */
.mp-sizes-row {
    display: flex;
    gap: 8px;
    align-items: flex-end;
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    padding: 24px 28px;
}

.mp-size-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 72px;
}

.mp-size-preview {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    height: 72px;
}

.mp-size-label {
    font-size: 12px;
    font-weight: 600;
    color: var(--grey-90);
}

.mp-size-desc {
    font-size: 11px;
    color: var(--grey-60);
    font-family: 'SFMono-Regular', 'Consolas', monospace;
}

/* States row */
.mp-states-row {
    display: flex;
    gap: 8px;
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    overflow: hidden;
}

.mp-state-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 24px 16px 20px;
    border-right: 1px solid var(--grey-10);
}

.mp-state-item:last-child {
    border-right: none;
}

.mp-state-preview {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.mp-state-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--grey-90);
}

.mp-state-note {
    font-size: 11px;
    color: var(--grey-60);
    text-align: center;
    line-height: 1.4;
}

/* ── Hover-subtle state animation ───────────────────────────── */
.mp-state-hover-subtle {
    filter: drop-shadow(0 2px 6px rgba(54, 56, 59, 0.18));
    transform: translateY(0) scale(1);
    transition: filter 200ms ease, transform 200ms ease;
    cursor: pointer;
}

.mp-state-hover-subtle:hover {
    filter: drop-shadow(0 6px 18px rgba(54, 56, 59, 0.32));
    transform: translateY(-3px) scale(1.08);
}

/* ── Usage ───────────────────────────────────────────────────── */
.usage-card {
    background: #fff;
    border: 1px solid var(--grey-20);
    border-radius: 8px;
    overflow: hidden;
}

.usage-label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--grey-60);
    padding: 10px 16px;
    background: var(--grey-05);
    border-bottom: 1px solid var(--grey-20);
}

.usage-code {
    font-family: 'SFMono-Regular', 'Consolas', monospace;
    font-size: 12px;
    color: var(--grey-80);
    padding: 16px;
    margin: 0;
    line-height: 1.7;
    white-space: pre;
    overflow-x: auto;
}

@media (max-width: 768px) {
    .ds-main {
        padding: 32px 20px 60px;
    }

    .icon-grid {
        grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
    }
}
</style>