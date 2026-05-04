<script setup lang="ts">
import { computed } from "vue";
import { iconMap, type IconName } from "./icons";

const props = defineProps<{
  name: IconName;
  size?: number | string;
}>();

const iconComponent = computed(() => iconMap[props.name]);
const iconSize = computed(() => {
  if (props.size) {
    return typeof props.size === "number" ? `${props.size}px` : props.size;
  }
  return "16px"; // default size
});
</script>

<template>
  <component :is="iconComponent" :style="{ width: iconSize, height: iconSize }" />
</template>
