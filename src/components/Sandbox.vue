<script lang="ts">
export type SandboxOption = string | { value: string; label?: string };

export type SandboxControl =
    | {
        name: string;
        type: "select";
        options: SandboxOption[];
        default: string;
        label?: string;
        showIf?: (state: Record<string, any>) => boolean;
    }
    | {
        name: string;
        type: "segmented";
        options: SandboxOption[];
        default: string;
        label?: string;
        showIf?: (state: Record<string, any>) => boolean;
    }
    | {
        name: string;
        type: "text";
        default: string;
        label?: string;
        /** If true, this control's value becomes the default slot content in generated code, not a prop. */
        slot?: boolean;
        showIf?: (state: Record<string, any>) => boolean;
    }
    | {
        name: string;
        type: "checkbox";
        default: boolean;
        label?: string;
        showIf?: (state: Record<string, any>) => boolean;
    };

export type SandboxState = Record<string, string | boolean>;
</script>

<script setup lang="ts">
import { reactive, computed, ref, watch } from "vue";

const props = defineProps<{
    /** Component tag name shown in generated code, e.g. "Button". */
    component: string;
    /** Control schema. */
    controls: SandboxControl[];
}>();

/* ── State, seeded from defaults ───────────────────────────── */
function buildInitial(): SandboxState {
    const s: SandboxState = {};
    for (const c of props.controls) s[c.name] = c.default;
    return s;
}
const state = reactive<SandboxState>(buildInitial());

watch(
    () => props.controls,
    (next) => {
        for (const c of next) {
            if (!(c.name in state)) state[c.name] = c.default;
        }
    },
    { deep: true },
);

function reset() {
    for (const c of props.controls) state[c.name] = c.default;
}

function isVisible(c: SandboxControl) {
    return c.showIf ? c.showIf(state) : true;
}
function optValue(o: SandboxOption) {
    return typeof o === "string" ? o : o.value;
}
function optLabel(o: SandboxOption) {
    return typeof o === "string" ? o : (o.label ?? o.value);
}

/* ── Auto-generated code snippet ───────────────────────────── */
const generatedCode = computed(() => {
    const attrs: string[] = [];
    let slotContent = "";

    for (const c of props.controls) {
        if (!isVisible(c)) continue;
        const v = state[c.name];
        if (c.type === "text" && c.slot) {
            slotContent = String(v ?? "");
            continue;
        }
        if (v === c.default) continue;

        if (c.type === "checkbox") {
            if (v === true && c.default === false) attrs.push(c.name);
            else if (v === false && c.default === true) attrs.push(`:${c.name}="false"`);
        } else {
            attrs.push(`${c.name}="${v}"`);
        }
    }

    const attrStr = attrs.length ? " " + attrs.join(" ") : "";
    const tag = props.component;

    if (!slotContent) {
        return `<${tag}${attrStr} />`;
    }
    return `<${tag}${attrStr}>\n  ${slotContent}\n</${tag}>`;
});

/* Allow consumer to override via #code slot; default uses generated. */
const slots = defineSlots<{
    preview(props: { state: SandboxState }): any;
    code?(props: { state: SandboxState; generated: string }): any;
}>();

const copied = ref(false);
const codeText = ref(generatedCode.value);
watch(generatedCode, (v) => (codeText.value = v));

async function copyCode() {
    try {
        await navigator.clipboard.writeText(codeText.value);
        copied.value = true;
        setTimeout(() => (copied.value = false), 1200);
    } catch {
        /* clipboard unavailable */
    }
}

/* Capture rendered #code slot text (if provided) for copying. */
const codeSlotRef = ref<HTMLElement | null>(null);
watch(
    () => slots.code,
    () => {
        if (codeSlotRef.value) codeText.value = codeSlotRef.value.innerText;
    },
);
function onCodeSlotMounted(el: any) {
    codeSlotRef.value = el as HTMLElement | null;
    if (codeSlotRef.value) codeText.value = codeSlotRef.value.innerText;
}

const codeOpen = ref(false);
function toggleCode() {
    codeOpen.value = !codeOpen.value;
}
</script>

<template>
    <div class="sbx">
        <div class="sbx__main">
            <!-- Preview -->
            <div class="sbx__preview">
                <slot name="preview" :state="state" />
            </div>

            <!-- Controls -->
            <div class="sbx__controls">
                <div class="sbx__controls-header">
                    <span>Props</span>
                    <button class="sbx__reset" type="button" @click="reset">Reset</button>
                </div>

                <template v-for="c in controls" :key="c.name">
                    <div v-if="isVisible(c)" :class="['sbx__control', c.type === 'checkbox' && 'sbx__control--inline']">
                        <!-- Label (skipped for checkboxes — they have inline label) -->
                        <label v-if="c.type !== 'checkbox'" class="sbx__label">
                            {{ c.label ?? c.name }}
                        </label>

                        <!-- select -->
                        <select v-if="c.type === 'select'" v-model="state[c.name]" class="sbx__select">
                            <option v-for="o in c.options" :key="optValue(o)" :value="optValue(o)">
                                {{ optLabel(o) }}
                            </option>
                        </select>

                        <!-- segmented -->
                        <div v-else-if="c.type === 'segmented'" class="sbx__segmented">
                            <button v-for="o in c.options" :key="optValue(o)" type="button"
                                :class="['sbx__seg', { 'sbx__seg--active': state[c.name] === optValue(o) }]"
                                @click="state[c.name] = optValue(o)">
                                {{ optLabel(o) }}
                            </button>
                        </div>

                        <!-- text -->
                        <input v-else-if="c.type === 'text'" v-model="state[c.name]" type="text" class="sbx__input" />

                        <!-- checkbox -->
                        <label v-else-if="c.type === 'checkbox'" class="sbx__check">
                            <input v-model="state[c.name]" type="checkbox" />
                            <span>{{ c.label ?? c.name }}</span>
                        </label>
                    </div>
                </template>
            </div>
        </div>

        <!-- Collapsible code panel -->
        <div :class="['sbx__code', { 'sbx__code--open': codeOpen }]">
            <button class="sbx__code-header" type="button" :aria-expanded="codeOpen" @click="toggleCode">
                <span class="sbx__code-toggle">
                    <span :class="['sbx__caret', { 'sbx__caret--open': codeOpen }]" aria-hidden="true">›</span>
                    <span>Template</span>
                </span>
                <span class="sbx__copy" role="button" tabindex="0" @click.stop="copyCode"
                    @keydown.enter.stop.prevent="copyCode" @keydown.space.stop.prevent="copyCode">
                    {{ copied ? "Copied!" : "Copy" }}
                </span>
            </button>
            <div v-show="codeOpen" class="sbx__code-body">
                <pre v-if="$slots.code" :ref="onCodeSlotMounted" class="sbx__code-block"><code>
                <slot name="code" :state="state" :generated="generatedCode" />
            </code></pre>
                <pre v-else class="sbx__code-block"><code>{{ generatedCode }}</code></pre>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.sbx {
    border: 1px solid $gs-color-grey-20;
    border-radius: 8px;
    background: $gs-color-grey-00;
    overflow: hidden;
}

.sbx__main {
    display: grid;
    grid-template-columns: 1fr 320px;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
}

.sbx__preview {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200px;
    padding: 32px 24px;
    background:
        linear-gradient($gs-color-grey-05, $gs-color-grey-05),
        repeating-linear-gradient(45deg, transparent 0 8px, rgba(0, 0, 0, 0.02) 8px 9px);
}

.sbx__body {
    display: block;
}

/* ── Controls ─────────────────────────────────────────────── */
.sbx__controls {
    padding: 16px 20px;
    background: $gs-color-grey-00;
    border-left: 1px solid $gs-color-grey-20;

    @media (max-width: 900px) {
        border-left: none;
        border-top: 1px solid $gs-color-grey-20;
    }
}

.sbx__controls-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: $gs-color-grey-60;
    text-transform: uppercase;
    margin-bottom: 14px;
}

.sbx__reset {
    font-size: 11px;
    text-transform: none;
    letter-spacing: 0;
    font-weight: 500;
    color: $gs-color-grey-70;
    background: transparent;
    border: 1px solid $gs-color-grey-20;
    border-radius: 4px;
    padding: 3px 8px;
    cursor: pointer;

    &:hover {
        background: $gs-color-grey-05;
        color: $gs-color-grey-90;
    }
}

.sbx__control {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 12px;

    &--inline {
        flex-direction: row;
        align-items: center;
        margin-bottom: 8px;
    }
}

.sbx__label {
    font-size: 11px;
    font-weight: 600;
    color: $gs-color-grey-70;
    font-family: "SFMono-Regular", "Consolas", monospace;
}

.sbx__select,
.sbx__input {
    height: 32px;
    padding: 0 10px;
    font-size: 13px;
    font-family: inherit;
    background: $gs-color-grey-00;
    border: 1px solid $gs-color-grey-20;
    border-radius: 4px;
    color: $gs-color-grey-90;
    outline: none;

    &:focus {
        border-color: $gs-color-grey-60;
        box-shadow: 0 0 0 3px $gs-color-blue-30;
    }
}

.sbx__segmented {
    display: inline-flex;
    border: 1px solid $gs-color-grey-20;
    border-radius: 4px;
    overflow: hidden;
    width: fit-content;
}

.sbx__seg {
    background: $gs-color-grey-00;
    border: none;
    border-right: 1px solid $gs-color-grey-20;
    padding: 6px 12px;
    font-size: 12px;
    font-family: "SFMono-Regular", "Consolas", monospace;
    color: $gs-color-grey-70;
    cursor: pointer;

    &:last-child {
        border-right: none;
    }

    &:hover {
        background: $gs-color-grey-05;
    }

    &--active {
        background: $gs-color-grey-90;
        color: $gs-color-light;

        &:hover {
            background: $gs-color-grey-90;
        }
    }
}

.sbx__check {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: $gs-color-grey-80;
    cursor: pointer;
    user-select: none;

    input[type="checkbox"] {
        accent-color: $gs-color-grey-90;
    }
}

/* ── Code ─────────────────────────────────────────────────── */
.sbx__code {
    display: flex;
    flex-direction: column;
    background: $gs-color-grey-90;
    color: $gs-color-light;
    border-top: 1px solid $gs-color-grey-20;
}

.sbx__code-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 14px;
    background: transparent;
    border: none;
    width: 100%;
    cursor: pointer;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $gs-color-grey-30;
    text-align: left;

    &:hover {
        color: $gs-color-light;
    }
}

.sbx__code--open .sbx__code-header {
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sbx__code-toggle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.sbx__caret {
    display: inline-block;
    font-size: 14px;
    line-height: 1;
    transition: transform 0.15s ease;
    transform: rotate(0deg);

    &--open {
        transform: rotate(90deg);
    }
}

.sbx__copy {
    font-size: 11px;
    text-transform: none;
    letter-spacing: 0;
    font-weight: 500;
    color: $gs-color-grey-20;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 4px;
    padding: 3px 10px;
    cursor: pointer;
    user-select: none;

    &:hover {
        background: rgba(255, 255, 255, 0.12);
        color: $gs-color-light;
    }
}

.sbx__code-body {
    border-top: 0;
}

.sbx__code-block {
    margin: 0;
    padding: 14px 16px;
    font-family: "SFMono-Regular", "Consolas", monospace;
    font-size: 12.5px;
    line-height: 1.55;
    color: $gs-color-grey-10;
    white-space: pre;
    overflow-x: auto;
}
</style>
