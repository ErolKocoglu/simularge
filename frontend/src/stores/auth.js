import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { api } from 'src/boot/axios';

export const useAuthStore = defineStore('auth', () => {
  // ----- State -----
  const token = ref(localStorage.getItem('token') || null);
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));

  // ----- Getters -----
  const isLoggedIn = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'Admin');
  const username = computed(() => user.value?.username || '');

  // ----- Actions -----
  async function login(username, password) {
    try {
      const response = await api.post('/login', { username, password });
      const data = response.data;

      if (data.success) {
        token.value = data.token;
        user.value = data.user;

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      return data;
    } catch (error) {
      const message =
        error.response?.data?.message || 'Bağlantı hatası oluştu.';
      throw new Error(message);
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return {
    token,
    user,
    isLoggedIn,
    isAdmin,
    username,
    login,
    logout,
  };
});
