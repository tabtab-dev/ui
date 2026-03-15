<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold">
      {{ t('menu.users') }}
    </h1>
    <p class="text-muted-foreground">
      {{ t('menu.usersDescription') }}
    </p>
  </div>
</template>
