<script lang="ts">
export type { IconName } from "./icons";
</script>

<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { iconMap, type IconName } from "./icons";

defineOptions({ inheritAttrs: false });

const props = defineProps<{
  name: IconName;
  size?: number | string;
}>();

const attrs = useAttrs();

const iconComponent = computed(() => iconMap[props.name]);
const iconSize = computed(() => {
  if (props.size) {
    return typeof props.size === "number" ? `${props.size}px` : props.size;
  }
  return "16px"; // default size
});
// Icons are decorative by default — pass aria-label (or aria-labelledby) to
// mark this instance as meaningful content instead of hiding it.
const isHidden = computed(() => attrs["aria-label"] == null && attrs["aria-labelledby"] == null);
</script>

<template>
  <component
    :is="iconComponent"
    v-bind="attrs"
    :aria-hidden="isHidden ? 'true' : undefined"
    :style="{ width: iconSize, height: iconSize }"
  />
</template>
