<script setup lang="ts">
import { useI18n } from "vue-i18n";

defineOptions({
  name: "Welcome"
});

const { t } = useI18n();
</script>

<template>
  <el-card shadow="never">
    <h1 class="text-xl font-medium">{{ t("menus.pureHome") }}</h1>
  </el-card>
</template>
