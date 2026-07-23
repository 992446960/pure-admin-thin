<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { message } from "@/utils/message";
import { deviceDetection } from "@pureadmin/utils";

defineOptions({
  name: "Preferences"
});

const { t } = useI18n();
const list = ref([
  {
    title: "account.securityNotice",
    illustrate: "account.securityNoticeDesc",
    checked: true
  },
  {
    title: "account.systemNotice",
    illustrate: "account.systemNoticeDesc",
    checked: true
  },
  {
    title: "account.todoNotice",
    illustrate: "account.todoNoticeDesc",
    checked: true
  }
]);

function onChange(_val, item) {
  message(`${t(item.title)}：${t("account.settingUpdated")}`, {
    type: "success"
  });
}
</script>

<template>
  <div :class="['min-w-45', deviceDetection() ? 'max-w-full' : 'max-w-[70%]']">
    <h3 class="my-8!">{{ t("account.preferences") }}</h3>
    <div v-for="(item, index) in list" :key="index">
      <div class="flex items-center">
        <div class="flex-1">
          <p>{{ t(item.title) }}</p>
          <p class="wp-4">
            <el-text class="mx-1" type="info">
              {{ t(item.illustrate) }}
            </el-text>
          </p>
        </div>
        <el-switch
          v-model="item.checked"
          inline-prompt
          :active-text="t('account.yes')"
          :inactive-text="t('account.no')"
          @change="val => onChange(val, item)"
        />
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
