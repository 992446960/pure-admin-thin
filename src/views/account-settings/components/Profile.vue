<script setup lang="ts">
import { message } from "@/utils/message";
import { useI18n } from "vue-i18n";
import { onMounted, reactive, ref } from "vue";
import { type UserInfo, getMine, uploadAvatar } from "@/api/user";
import type { FormInstance, FormRules } from "element-plus";
import ReCropperPreview from "@/components/ReCropperPreview";
import { createFormData, deviceDetection } from "@pureadmin/utils";
import uploadLine from "~icons/ri/upload-line";

defineOptions({
  name: "Profile"
});

const { t } = useI18n();
const imgSrc = ref("");
const cropperBlob = ref();
const cropRef = ref();
const uploadRef = ref();
const isShow = ref(false);
const userInfoFormRef = ref<FormInstance>();

const userInfos = reactive({
  avatar: "",
  nickname: "",
  email: "",
  phone: "",
  description: ""
});

const rules = reactive<FormRules<UserInfo>>({
  nickname: [
    {
      required: true,
      message: t("account.nicknameRequired"),
      trigger: "blur"
    }
  ]
});

function queryEmail(queryString, callback) {
  const emailList = [
    { value: "@qq.com" },
    { value: "@126.com" },
    { value: "@163.com" }
  ];
  let results = [];
  let queryList = [];
  emailList.map(item =>
    queryList.push({ value: queryString.split("@")[0] + item.value })
  );
  results = queryString
    ? queryList.filter(
        item =>
          item.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
      )
    : queryList;
  callback(results);
}

const onChange = uploadFile => {
  const reader = new FileReader();
  reader.onload = e => {
    imgSrc.value = e.target.result as string;
    isShow.value = true;
  };
  reader.readAsDataURL(uploadFile.raw);
};

const handleClose = () => {
  cropRef.value.hidePopover();
  uploadRef.value.clearFiles();
  isShow.value = false;
};

const onCropper = ({ blob }) => (cropperBlob.value = blob);

const handleSubmitImage = () => {
  const formData = createFormData({
    files: new File([cropperBlob.value], "avatar")
  });
  uploadAvatar(formData)
    .then(({ code }) => {
      if (code === 0) {
        message(t("account.updateAvatarSuccess"), { type: "success" });
        handleClose();
      } else {
        message(t("account.updateAvatarFail"));
      }
    })
    .catch(error => {
      message(`${t("account.submitError")}: ${error}`, { type: "error" });
    });
};

// 更新信息
const onSubmit = async (formEl: FormInstance) => {
  const valid = await formEl.validate().catch(() => false);
  if (!valid) return;
  message(t("account.updateInfoSuccess"), { type: "success" });
};

onMounted(async () => {
  const { code, data } = await getMine();
  if (code === 0) {
    Object.assign(userInfos, data);
  }
});
</script>

<template>
  <div :class="['min-w-45', deviceDetection() ? 'max-w-full' : 'max-w-[70%]']">
    <h3 class="my-8!">{{ t("account.profile") }}</h3>
    <el-form
      ref="userInfoFormRef"
      label-position="top"
      :rules="rules"
      :model="userInfos"
    >
      <el-form-item :label="t('account.avatar')">
        <el-avatar :size="80" :src="userInfos.avatar" />
        <el-upload
          ref="uploadRef"
          accept="image/*"
          action="#"
          :limit="1"
          :auto-upload="false"
          :show-file-list="false"
          :on-change="onChange"
        >
          <el-button plain class="ml-4!">
            <IconifyIconOffline :icon="uploadLine" />
            <span class="ml-2">{{ t("account.updateAvatar") }}</span>
          </el-button>
        </el-upload>
      </el-form-item>
      <el-form-item :label="t('account.nickname')" prop="nickname">
        <el-input
          v-model="userInfos.nickname"
          :placeholder="t('account.nicknamePlaceholder')"
        />
      </el-form-item>
      <el-form-item :label="t('account.email')" prop="email">
        <el-autocomplete
          v-model="userInfos.email"
          :fetch-suggestions="queryEmail"
          :trigger-on-focus="false"
          :placeholder="t('account.emailPlaceholder')"
          clearable
          class="w-full"
        />
      </el-form-item>
      <el-form-item :label="t('account.phone')">
        <el-input
          v-model="userInfos.phone"
          :placeholder="t('account.phonePlaceholder')"
          clearable
        />
      </el-form-item>
      <el-form-item :label="t('account.description')">
        <el-input
          v-model="userInfos.description"
          :placeholder="t('account.descriptionPlaceholder')"
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 8 }"
          maxlength="56"
          show-word-limit
        />
      </el-form-item>
      <el-button type="primary" @click="onSubmit(userInfoFormRef)">
        {{ t("account.updateInfo") }}
      </el-button>
    </el-form>
    <el-dialog
      v-model="isShow"
      width="40%"
      :title="t('account.editAvatar')"
      destroy-on-close
      :closeOnClickModal="false"
      :before-close="handleClose"
      :fullscreen="deviceDetection()"
    >
      <ReCropperPreview ref="cropRef" :imgSrc="imgSrc" @cropper="onCropper" />
      <template #footer>
        <div class="dialog-footer">
          <el-button bg text @click="handleClose">
            {{ t("account.cancel") }}
          </el-button>
          <el-button bg text type="primary" @click="handleSubmitImage">
            {{ t("account.confirm") }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
