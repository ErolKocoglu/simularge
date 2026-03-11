<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Header -->
    <q-header elevated class="bg-dark">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menü" @click="toggleLeftDrawer" />
        <q-toolbar-title>
          <q-icon name="insights" class="q-mr-sm" />
          Simularge
        </q-toolbar-title>

        <q-space />

        <!-- Kullanıcı bilgisi -->
        <div class="row items-center q-gutter-sm">
          <q-chip color="primary" text-color="white" icon="person">
            {{ authStore.username }}
          </q-chip>
          <q-chip
            :color="authStore.isAdmin ? 'positive' : 'warning'"
            text-color="white"
            dense
          >
            {{ authStore.user?.role }}
          </q-chip>
          <q-btn flat round icon="logout" @click="handleLogout">
            <q-tooltip>Çıkış Yap</q-tooltip>
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <!-- Sol Drawer (Sidebar) -->
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-grey-1">
      <q-list>
        <q-item-label header class="text-grey-8 text-weight-bold">
          Navigasyon
        </q-item-label>

        <q-item clickable v-ripple to="/" exact>
          <q-item-section avatar>
            <q-icon name="dashboard" color="primary" />
          </q-item-section>
          <q-item-section>Dashboard</q-item-section>
        </q-item>

        <q-item v-if="authStore.isAdmin" clickable v-ripple to="/users">
          <q-item-section avatar>
            <q-icon name="people" color="primary" />
          </q-item-section>
          <q-item-section>Kullanıcı Yönetimi</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- Sayfa İçeriği -->
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'src/stores/auth';

const authStore = useAuthStore();
const router = useRouter();
const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>
