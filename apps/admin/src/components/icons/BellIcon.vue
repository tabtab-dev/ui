<script setup lang="ts">
import { Bell } from 'lucide-vue-next'

defineProps<{
  /** 图标大小 */
  size?: number
}>()
</script>

<template>
  <Bell :size="size || 20" class="shrink-0" />
</template>
