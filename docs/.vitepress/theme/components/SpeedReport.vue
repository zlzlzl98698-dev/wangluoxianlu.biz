<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById } from '../utils/data';
import PerformanceReport from './PerformanceReport.vue';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
</script>

<template>
  <div v-if="brand">
    <PerformanceReport :brand-id="brandId" />
  </div>
</template>
