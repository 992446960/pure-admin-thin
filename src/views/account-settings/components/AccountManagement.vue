<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { message } from "@/utils/message";
import { deviceDetection } from "@pureadmin/utils";

defineOptions({
  name: "AccountManagement"
});

const { t } = useI18n();
const list = ref([
  {
    title: "account.password",
    illustrate: "account.passwordSet",
    button: "account.edit"
  },
  {
    title: "account.securityPhone",
    illustrate: "account.phoneUnbound",
    button: "account.edit"
  },
  {
    title: "account.securityQuestion",
    illustrate: "account.questionUnset",
    button: "account.edit"
  },
  {
    title: "account.backupEmail",
    illustrate: "account.emailUnbound",
    button: "account.edit"
  }
]);

function onClick() {
  message(t("account.integrateApi"), { type: "info" });
}
</script>

<template>
  <div :class="['min-w-45', deviceDetection() ? 'max-w-full' : 'max-w-[70%]']">
    <h3 class="my-8!">{{ t("account.management") }}</h3>
    <div v-for="(item, index) in list" :key="index">
      <div class="flex items-center">
        <div class="flex-1">
          <p>{{ t(item.title) }}</p>
          <el-text class="mx-1" type="info">
            {{ t(item.illustrate) }}
          </el-text>
        </div>
        <el-button type="primary" text @click="onClick">
          {{ t(item.button) }}
        </el-button>
      </div>
      <el-divider />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.el-divider--horizontal {
  border-top: 0.1px var(--el-border-color) var(--el-border-style);
}
</style>
