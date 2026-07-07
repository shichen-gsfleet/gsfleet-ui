<script setup lang="ts">
import { ref } from "vue";
import Icon from "../components/Icon.vue";
import { iconCategories, allIconNames } from "../components/icons";
import type { IconName } from "../components/icons";
import Sandbox, { type SandboxControl } from "../components/Sandbox.vue";

const iconControls: SandboxControl[] = [
    {
        name: "name",
        type: "select",
        default: "check",
        options: allIconNames as unknown as string[],
    },
    {
        name: "size",
        type: "segmented",
        default: "24",
        options: [
            { value: "16", label: "16" },
            { value: "24", label: "24" },
            { value: "32", label: "32" },
            { value: "48", label: "48" },
        ],
    },
    {
        name: "color",
        type: "select",
        default: "inherit",
        options: [
            { value: "inherit", label: "inherit" },
            { value: "#010028", label: "grey-100" },
            { value: "#5d6065", label: "grey-70" },
            { value: "#1e90d6", label: "blue-60" },
            { value: "#dc2626", label: "red-60" },
            { value: "#16a34a", label: "green-60" },
        ],
    },
];

function buildIconCode(s: Record<string, any>) {
    const attrs: string[] = [`name="${s.name}"`];
    if (s.size !== "24") attrs.push(`:size="${s.size}"`);
    if (s.color !== "inherit") attrs.push(`:style="{ color: '${s.color}' }"`);
    return `<Icon ${attrs.join(" ")} />`;
}

const groupDescriptions: Record<string, string> = {
    Arrows: "Navigation and directional cues.",
    Alerts: "Status and feedback indicators.",
    System: "UI controls, actions, and domain-specific symbols.",
    Drivers: "Driver activity and availability indicators.",
    Assets: "Asset state and map-marker icons with themed colours.",
};

const copiedName = ref<IconName | null>(null);
let copiedTimer: ReturnType<typeof setTimeout> | null = null;

function getIconSvg(name: IconName): string {
    const live = document.querySelector(`[data-icon-name="${name}"] svg`);
    return live ? live.outerHTML : "";
}

async function copyIcon(name: IconName) {
    const svg = getIconSvg(name);
    if (!svg) return;
    try {
        await navigator.clipboard.writeText(svg);
    } catch {
        // ignore — copy not supported
    }
    copiedName.value = name;
    if (copiedTimer) clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
        copiedName.value = null;
    }, 1400);
}

function downloadIcon(event: Event, name: IconName) {
    event.stopPropagation();
    const svg = getIconSvg(name);
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

const usageExamples = [
    {
        label: "Inline component (24 px)",
        code: `<Icon name="check" :size="24" />`,
    },
    {
        label: "16 px — compact context",
        code: `<Icon name="check" :size="16" />`,
    },
];
</script>

<template>
    <div class="doc-page icons-doc">
        <!-- Page header -->
        <div class="doc-page-header">
            <h1 class="doc-h1">Icons</h1>
            <p class="doc-lead">
                {{ allIconNames.length }} icons · {{ Object.keys(iconCategories).length }} categories ·
                24 px (sm) · 16 px (xs)
            </p>
        </div>

        <!-- Sandbox -->
        <section class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">Sandbox</h2>
            </div>
            <p class="doc-body">Pick an icon, size, and color — then copy the snippet.</p>
            <Sandbox component="Icon" :controls="iconControls">
                <template #preview="{ state }">
                    <Icon :name="(state.name as IconName)" :size="Number(state.size)"
                        :style="state.color !== 'inherit' ? { color: state.color as string } : {}" />
                </template>
                <template #code="{ state }">{{ buildIconCode(state) }}</template>
            </Sandbox>
        </section>

        <!-- Sizes -->
        <section class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">Sizes</h2>
            </div>
            <p class="doc-body">
                The system uses two icon sizes. Use 24&nbsp;px alongside body text and in buttons; 16&nbsp;px in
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

        <!-- Icons grouped by category -->
        <section v-for="(names, category) in iconCategories" :key="category" class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">{{ category }}</h2>
                <span class="group-count">{{ names.length }}</span>
            </div>
            <p v-if="groupDescriptions[category]" class="doc-body">
                {{ groupDescriptions[category] }}
            </p>
            <div class="icon-grid">
                <div v-for="name in names" :key="name" class="icon-card" :class="{ copied: copiedName === name }"
                    :data-icon-name="name" role="button" tabindex="0" :aria-label="`Copy ${name} SVG`"
                    @click="copyIcon(name)" @keydown.enter.prevent="copyIcon(name)"
                    @keydown.space.prevent="copyIcon(name)">
                    <button type="button" class="icon-dl-btn" :aria-label="`Download ${name}.svg`"
                        @click="(e) => downloadIcon(e, name)">
                        <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path
                                d="M8 1.25c.41 0 .75.34.75.75v6.44l1.97-1.97a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.53a.75.75 0 1 1 1.06-1.06l1.97 1.97V2c0-.41.34-.75.75-.75ZM2 12c.41 0 .75.34.75.75v.5h10.5v-.5a.75.75 0 0 1 1.5 0v.75c0 .69-.56 1.25-1.25 1.25h-11C1.81 14.75 1.25 14.19 1.25 13.5v-.75c0-.41.34-.75.75-.75Z" />
                        </svg>
                    </button>
                    <div class="icon-previews">
                        <Icon :name="name" :size="24" />
                        <Icon :name="name" :size="16" class="icon-sm" />
                    </div>
                    <span class="icon-name">{{ name }}</span>
                    <span class="icon-copied-badge">Copied!</span>
                </div>
            </div>
        </section>

        <!-- Usage -->
        <section class="doc-section">
            <div class="group-header">
                <h2 class="doc-h2">Usage</h2>
            </div>
            <p class="doc-body">
                Icons render inline SVG with <code>currentColor</code> fill — they inherit the text color of
                their container. Click any icon above to copy its SVG markup. Always include an accessible
                label for interactive icons.
            </p>
            <div class="usage-cards">
                <div v-for="{ label, code } in usageExamples" :key="label" class="usage-card">
                    <div class="usage-label">{{ label }}</div>
                    <pre class="usage-code">{{ code }}</pre>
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
    flex-wrap: wrap;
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
    color: var(--gs-color-grey-90);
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

/* ── Group header ────────────────────────────────────────────── */
.group-header {
    display: flex;
    align-items: center;
    gap: 10px;
}

.group-count {
    font-size: 12px;
    font-weight: 500;
    color: var(--gs-color-grey-60);
    background: var(--gs-color-grey-10);
    border-radius: 20px;
    padding: 1px 8px;
}

/* ── Icon grid ───────────────────────────────────────────────── */
.icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 4px;
}

@media (max-width: 768px) {
    .icon-grid {
        grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
    }
}

/* ── Icon card ──────────────────────────────────────────────── */
.icon-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px 8px 12px;
    background: var(--gs-color-grey-00);
    border: 1px solid var(--gs-color-grey-20);
    border-radius: 8px;
    cursor: pointer;
    transition: background 120ms ease, border-color 120ms ease, transform 80ms ease;
    overflow: hidden;
    user-select: none;
}

.icon-card:hover {
    background: var(--gs-color-grey-05);
    border-color: var(--gs-color-grey-40);
}

.icon-card:active {
    transform: scale(0.97);
}

.icon-card:focus-visible {
    outline: 2px solid var(--gs-color-blue-40);
    outline-offset: 2px;
}

.icon-card.copied {
    background: var(--gs-color-blue-10);
    border-color: var(--gs-color-blue-40);
}

/* Download button (top-right, on hover) */
.icon-dl-btn {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    color: var(--gs-color-grey-60);
    border-radius: 4px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 120ms ease, background 120ms ease, color 120ms ease;
    padding: 0;
}

.icon-card:hover .icon-dl-btn,
.icon-card:focus-within .icon-dl-btn {
    opacity: 1;
}

.icon-dl-btn:hover {
    background: var(--gs-color-grey-10);
    color: var(--gs-color-grey-90);
}

.icon-previews {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    color: var(--gs-color-grey-90);
}

.icon-previews :deep(.icon-sm) {
    opacity: 0.5;
}

.icon-name {
    font-size: 11px;
    color: var(--gs-color-grey-60);
    text-align: center;
    line-height: 1.3;
    word-break: break-word;
}

.icon-card.copied .icon-name {
    color: var(--gs-color-blue-70);
}

/* Copied overlay */
.icon-copied-badge {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--gs-color-blue-70);
    background: var(--gs-color-blue-10);
    opacity: 0;
    pointer-events: none;
    transition: opacity 120ms ease;
    border-radius: 8px;
}

.icon-card.copied .icon-copied-badge {
    opacity: 1;
}

/* ── Usage ──────────────────────────────────────────────────── */
.usage-cards {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.usage-card {
    background: var(--gs-color-grey-00);
    border: 1px solid var(--gs-color-grey-20);
    border-radius: 8px;
    overflow: hidden;
}

.usage-label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--gs-color-grey-60);
    padding: 10px 16px;
    background: var(--gs-color-grey-05);
    border-bottom: 1px solid var(--gs-color-grey-20);
}

.usage-code {
    font-family: "SFMono-Regular", "Consolas", monospace;
    font-size: 12px;
    color: var(--gs-color-grey-80);
    padding: 16px;
    line-height: 1.7;
    white-space: pre;
    overflow-x: auto;
    margin: 0;
}

.doc-body code {
    font-family: "SFMono-Regular", "Consolas", monospace;
    font-size: 0.9em;
    background: var(--gs-color-grey-05);
    padding: 1px 6px;
    border-radius: 4px;
    color: var(--gs-color-grey-80);
}
</style>
