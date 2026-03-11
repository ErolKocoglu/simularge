<template>
  <q-page padding class="bg-grey-2">
    <div class="page-container q-mx-auto" style="max-width: 1200px">
      <!-- Başlık ve Ekle butonu -->
      <div class="row items-center justify-between q-mb-lg">
        <div class="col">
          <div class="row items-center">
            <q-icon name="manage_accounts" size="36px" color="primary" class="q-mr-sm" />
            <div class="text-h4 text-weight-bold">Kullanıcı Yönetimi</div>
          </div>
          <div class="text-subtitle2 text-grey-7 q-ml-md">Sistem kullanıcılarını görüntüleyin ve yönetin.</div>
        </div>
        <div class="row q-gutter-sm">
          <q-btn
            outline
            color="primary"
            icon="refresh"
            label="Yenile"
            @click="fetchUsers"
            :loading="loading"
            class="bg-white"
          />
          <q-btn
            color="primary"
            icon="person_add"
            label="Yeni Kullanıcı"
            @click="openCreateDialog"
            unelevated
          />
        </div>
      </div>

      <!-- Kullanıcı Tablosu -->
      <q-card class="shadow-4 no-border-radius" style="border-radius: 12px">
        <q-card-section class="q-pa-none">
          <q-table
            :rows="users"
            :columns="columns"
            row-key="id"
            :loading="loading"
            :filter="filter"
            flat
            class="no-shadow"
            :pagination="{ rowsPerPage: 10 }"
          >
            <!-- Üst Arama Çubuğu -->
            <template v-slot:top-right>
              <q-input
                outlined
                dense
                debounce="300"
                v-model="filter"
                placeholder="Ara..."
                class="bg-white"
                style="min-width: 250px"
              >
                <template v-slot:append>
                  <q-icon name="search" />
                </template>
              </q-input>
            </template>

            <!-- Rol Hücresi -->
            <template v-slot:body-cell-role="props">
              <q-td :props="props">
                <q-chip
                  :color="props.row.role === 'Admin' ? 'negative' : 'primary'"
                  text-color="white"
                  dense
                  class="text-weight-bold px-md"
                  icon="shield"
                >
                  {{ props.row.role }}
                </q-chip>
              </q-td>
            </template>

            <!-- İşlemler Hücresi -->
            <template v-slot:body-cell-actions="props">
              <q-td :props="props" class="q-gutter-xs">
                <q-btn
                  flat
                  round
                  dense
                  icon="edit"
                  color="warning"
                  @click="openEditDialog(props.row)"
                >
                  <q-tooltip>Düzenle</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  round
                  dense
                  icon="delete"
                  color="negative"
                  @click="confirmDelete(props.row)"
                >
                  <q-tooltip>Sil</q-tooltip>
                </q-btn>
              </q-td>
            </template>

            <!-- Yükleniyor State -->
            <template v-slot:loading>
              <q-inner-loading showing color="primary" />
            </template>
          </q-table>
        </q-card-section>
      </q-card>

      <!-- Hata Mesajı -->
      <q-banner v-if="error" rounded class="bg-negative text-white q-mt-md shadow-2">
        <template v-slot:avatar>
          <q-icon name="error" />
        </template>
        {{ error }}
      </q-banner>

      <!-- Oluştur / Düzenle Dialog -->
      <q-dialog v-model="dialogOpen" persistent>
        <q-card style="min-width: 450px; border-radius: 16px">
          <q-card-section class="bg-primary text-white q-py-md">
            <div class="text-h6 row items-center">
              <q-icon :name="isEditing ? 'edit' : 'person_add'" class="q-mr-sm" />
              {{ isEditing ? 'Kullanıcı Düzenle' : 'Yeni Kullanıcı Oluştur' }}
            </div>
          </q-card-section>

          <q-form @submit="handleSave">
            <q-card-section class="q-gutter-y-md q-pt-lg">
              <q-input
                v-model="form.username"
                label="Kullanıcı Adı"
                outlined
                dense
                lazy-rules
                :rules="[ val => val && val.length > 2 || 'En az 3 karakter giriniz']"
              >
                <template v-slot:prepend>
                  <q-icon name="person" color="primary" />
                </template>
              </q-input>

              <q-input
                v-model="form.email"
                label="Email"
                type="email"
                outlined
                dense
                lazy-rules
                :rules="[ val => !!val || 'Email gereklidir', val => /.+@.+\..+/.test(val) || 'Geçerli bir email giriniz']"
              >
                <template v-slot:prepend>
                  <q-icon name="email" color="primary" />
                </template>
              </q-input>

              <q-input
                v-model="form.password"
                :label="isEditing ? 'Yeni Şifre (Değiştirmek istemiyorsanız boş bırakın)' : 'Şifre'"
                :type="showPassword ? 'text' : 'password'"
                outlined
                dense
                lazy-rules
                :rules="isEditing ? [] : [val => val && val.length >= 6 || 'En az 6 karakter giriniz']"
              >
                <template v-slot:prepend>
                  <q-icon name="lock" color="primary" />
                </template>
                <template v-slot:append>
                  <q-icon
                    :name="showPassword ? 'visibility' : 'visibility_off'"
                    class="cursor-pointer"
                    @click="showPassword = !showPassword"
                  />
                </template>
              </q-input>

              <q-select
                v-model="form.role"
                :options="['Admin', 'User']"
                label="Rol"
                outlined
                dense
                emit-value
                map-options
              >
                <template v-slot:prepend>
                  <q-icon name="shield" color="primary" />
                </template>
              </q-select>
            </q-card-section>

            <q-card-actions align="right" class="q-pa-md bg-grey-1">
              <q-btn flat label="İptal" color="grey-7" v-close-popup />
              <q-btn
                unelevated
                color="primary"
                :label="isEditing ? 'Güncelle' : 'Oluştur'"
                :loading="saving"
                type="submit"
                class="q-px-lg"
              />
            </q-card-actions>
          </q-form>
        </q-card>
      </q-dialog>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { api } from 'src/boot/axios';

const $q = useQuasar();

const users = ref([]);
const loading = ref(true);
const saving = ref(false);
const error = ref('');
const filter = ref('');
const dialogOpen = ref(false);
const isEditing = ref(false);
const editingId = ref(null);
const showPassword = ref(false);

const form = reactive({
  username: '',
  email: '',
  password: '',
  role: 'User',
});

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left', sortable: true },
  { name: 'username', label: 'Kullanıcı Adı', field: 'username', align: 'left', sortable: true },
  { name: 'email', label: 'Email', field: 'email', align: 'left', sortable: true },
  { name: 'role', label: 'HESAP TÜRÜ', field: 'role', align: 'center', sortable: true },
  { name: 'actions', label: 'İŞLEMLER', field: 'actions', align: 'center' },
];

// Kullanıcıları backend'den çek
async function fetchUsers() {
  loading.value = true;
  error.value = '';
  try {
    const response = await api.get('/users');
    users.value = response.data.data;
  } catch (err) {
    error.value = err.response?.data?.message || 'Kullanıcılar yüklenirken hata oluştu.';
    $q.notify({
      type: 'negative',
      message: error.value,
      position: 'top'
    });
  } finally {
    loading.value = false;
  }
}

// Yeni kullanıcı dialog'u aç
function openCreateDialog() {
  isEditing.value = false;
  editingId.value = null;
  showPassword.value = false;
  Object.assign(form, {
    username: '',
    email: '',
    password: '',
    role: 'User',
  });
  dialogOpen.value = true;
}

// Düzenleme dialog'u aç
function openEditDialog(user) {
  isEditing.value = true;
  editingId.value = user.id;
  showPassword.value = false;
  Object.assign(form, {
    username: user.username,
    email: user.email,
    password: '',
    role: user.role,
  });
  dialogOpen.value = true;
}

// Kaydet (Oluştur veya Güncelle)
async function handleSave() {
  saving.value = true;
  try {
    const payload = { ...form };
    // Şifre boşsa (güncelleme sırasında) gönderme
    if (isEditing.value && !payload.password) {
      delete payload.password;
    }

    if (isEditing.value) {
      const response = await api.put(`/users/${editingId.value}`, payload);
      $q.notify({
        type: 'positive',
        message: `${payload.username} başarıyla güncellendi.`,
        icon: 'check_circle'
      });
    } else {
      await api.post('/users', payload);
      $q.notify({
        type: 'positive',
        message: `${payload.username} başarıyla oluşturuldu.`,
        icon: 'person_add'
      });
    }

    dialogOpen.value = false;
    await fetchUsers();
  } catch (err) {
    $q.notify({
      type: 'negative',
      message: err.response?.data?.message || 'İşlem başarısız oldu.',
      icon: 'warning'
    });
  } finally {
    saving.value = false;
  }
}

// Silme onayı
function confirmDelete(user) {
  $q.dialog({
    title: 'Kullanıcıyı Sil',
    message: `<strong>${user.username}</strong> kullanıcısını sistemden kalıcı olarak silmek istediğinize emin misiniz?`,
    html: true,
    cancel: {
      flat: true,
      color: 'grey-7',
      label: 'Vazgeç'
    },
    ok: {
      unelevated: true,
      color: 'negative',
      label: 'Evet, Sil'
    },
    persistent: true,
  }).onOk(async () => {
    try {
      await api.delete(`/users/${user.id}`);
      $q.notify({
        type: 'positive',
        message: 'Kullanıcı silindi.',
        icon: 'delete_sweep'
      });
      await fetchUsers();
    } catch (err) {
      $q.notify({
        type: 'negative',
        message: err.response?.data?.message || 'Silme işlemi başarısız.',
        icon: 'error'
      });
    }
  });
}

onMounted(fetchUsers);
</script>

<style scoped>
.page-container {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.q-table th {
  font-weight: bold;
  text-transform: uppercase;
  color: #555;
  background-color: #f9f9f9;
}
</style>
