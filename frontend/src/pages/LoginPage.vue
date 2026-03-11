<template>
  <div class="flex flex-center bg-grey-2" style="min-height: 100vh">
    <q-card class="login-card q-pa-lg shadow-8" style="width: 420px; border-radius: 16px">
      <!-- Logo / Başlık -->
      <q-card-section class="text-center q-pb-none">
        <q-icon name="insights" size="56px" color="primary" />
        <div class="text-h4 text-weight-bold q-mt-sm text-dark">Simularge</div>
        <div class="text-subtitle1 text-grey-7 q-mt-xs">Yönetim Paneli</div>
      </q-card-section>

      <!-- Form -->
      <q-card-section class="q-mt-md">
        <q-form @submit.prevent="handleLogin" class="q-gutter-md">
          <q-input
            v-model="form.username"
            label="Kullanıcı Adı"
            outlined
            dense
            :rules="[val => !!val || 'Kullanıcı adı gereklidir']"
          >
            <template v-slot:prepend>
              <q-icon name="person" />
            </template>
          </q-input>

          <q-input
            v-model="form.password"
            label="Şifre"
            :type="showPassword ? 'text' : 'password'"
            outlined
            dense
            :rules="[val => !!val || 'Şifre gereklidir']"
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>

          <q-btn
            type="submit"
            label="Giriş Yap"
            color="primary"
            class="full-width q-mt-md"
            size="lg"
            :loading="loading"
            rounded
          />
        </q-form>
      </q-card-section>

      <!-- Hata mesajı -->
      <q-card-section v-if="errorMessage" class="q-pt-none">
        <q-banner rounded class="bg-negative text-white">
          <template v-slot:avatar>
            <q-icon name="error" />
          </template>
          {{ errorMessage }}
        </q-banner>
      </q-card-section>

      <!-- Bilgi notu -->
      <q-card-section class="q-pt-none text-center">
        <q-badge color="grey-4" text-color="grey-8" class="q-pa-xs">
          Demo: admin / admin123
        </q-badge>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'src/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

const form = reactive({
  username: '',
  password: '',
});

const loading = ref(false);
const showPassword = ref(false);
const errorMessage = ref('');

async function handleLogin() {
  loading.value = true;
  errorMessage.value = '';

  try {
    await authStore.login(form.username, form.password);
    router.push('/');
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    loading.value = false;
  }
}
</script>
