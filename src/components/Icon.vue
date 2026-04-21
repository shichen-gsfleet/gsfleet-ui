<script setup lang="ts">
import { computed } from 'vue'
import IconAvailable from './icons/IconAvailable.vue'
import IconDriving from './icons/IconDriving.vue'
import IconRest from './icons/IconRest.vue'
import IconUnknown from './icons/IconUnknown.vue'
import IconWork from './icons/IconWork.vue'

export type IconName = 'available' | 'driving' | 'rest' | 'unknown' | 'work';

const props = defineProps<{
    name: IconName;
    size?: number | string;
}>()

const iconMap: Record<IconName, any> = {
    available: IconAvailable,
    driving: IconDriving,
    rest: IconRest,
    unknown: IconUnknown,
    work: IconWork,
}

const iconComponent = computed(() => iconMap[props.name]);
const iconSize = computed(() => {
    if (props.size) {
        return typeof props.size === 'number' ? `${props.size}px` : props.size;
    }
    return '16px'; // default size
});
</script>

<template>
    <component :is="iconComponent" :style="{ width: iconSize, height: iconSize }" />
</template>
