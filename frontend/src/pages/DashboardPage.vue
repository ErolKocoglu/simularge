<template>
  <q-page padding class="bg-grey-2">
    <div class="page-container q-mx-auto" style="max-width: 1400px">
      <!-- Başlık -->
      <div class="row items-center q-mb-lg">
        <div class="col">
          <div class="row items-center">
            <q-icon name="dashboard" size="32px" color="primary" class="q-mr-sm" />
            <div class="text-h4 text-weight-bold">Dashboard</div>
          </div>
          <div class="text-subtitle2 text-grey-7 q-ml-md">Simülasyon Verileri Analizi</div>
        </div>
        <q-btn
          color="primary"
          icon="refresh"
          label="Verileri Güncelle"
          @click="fetchData"
          flat
          rounded
          :loading="loading"
        />
      </div>

      <!-- İstatistik Kartları -->
      <div class="row q-col-gutter-md q-mb-xl">
        <div class="col-12 col-sm-4">
          <q-card class="summary-card bg-primary text-white shadow-4">
            <q-card-section>
              <div class="text-subtitle2 opacity-70">Toplam Displacement</div>
              <div class="text-h4 text-weight-bold">1.08 mm</div>
              <q-icon name="swap_vert" size="64px" class="absolute-right q-mr-md q-mt-md" style="opacity: 0.2" />
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-sm-4">
          <q-card class="summary-card bg-negative text-white shadow-4">
            <q-card-section>
              <div class="text-subtitle2 opacity-70">Maks. Temperature</div>
              <div class="text-h4 text-weight-bold">55.5 °C</div>
              <q-icon name="thermostat" size="64px" class="absolute-right q-mr-md q-mt-md" style="opacity: 0.2" />
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-sm-4">
          <q-card class="summary-card bg-positive text-white shadow-4">
            <q-card-section>
              <div class="text-subtitle2 opacity-70">Min. Thickness</div>
              <div class="text-h4 text-weight-bold">9.38 mm</div>
              <q-icon name="straighten" size="64px" class="absolute-right q-mr-md q-mt-md" style="opacity: 0.2" />
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- 3D Grafikler ve Tablar -->
      <div class="q-mb-xl">
        <q-card flat class="bg-transparent">
          <q-tabs
            v-model="activeTab"
            dense
            class="text-grey-7 bg-white rounded-top shadow-2"
            active-color="primary"
            indicator-color="primary"
            align="left"
            narrow-indicator
          >
            <q-tab name="displacement" icon="swap_vert" label="Displacement 3D" />
            <q-tab name="temperature" icon="thermostat" label="Temperature 3D" />
            <q-tab name="thickness" icon="straighten" label="Thickness 3D" />
          </q-tabs>

          <q-separator />

          <q-tab-panels v-model="activeTab" animated class="rounded-bottom shadow-2">
            <q-tab-panel name="displacement" class="q-pa-md">
              <chart-3d
                v-if="meshData"
                title="Displacement"
                unit="mm"
                :points="meshData.points"
                :faces="meshData.faces"
                :intensity="meshData.intensityDisplacement"
                :loading="loading3d"
              />
            </q-tab-panel>

            <q-tab-panel name="temperature" class="q-pa-md">
              <chart-3d
                v-if="meshData"
                title="Temperature"
                unit="°C"
                :points="meshData.points"
                :faces="meshData.faces"
                :intensity="meshData.intensity"
                :loading="loading3d"
              />
            </q-tab-panel>

            <q-tab-panel name="thickness" class="q-pa-md">
              <chart-3d
                v-if="meshData"
                title="Thickness"
                unit="mm"
                :points="meshData.points"
                :faces="meshData.faces"
                :intensity="meshData.intensityThickness"
                :loading="loading3d"
              />
            </q-tab-panel>
          </q-tab-panels>
        </q-card>
      </div>

      <!-- Grafik Verileri Tabloları (Alt Kısım) -->
      <div class="text-h5 text-weight-bold q-mb-md">Zaman Serisi Verileri</div>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-4" v-for="chart in charts" :key="chart.key">
          <q-card class="shadow-2">
            <q-card-section>
              <div class="text-h6 text-weight-medium">
                <q-icon :name="chart.icon" :color="chart.color" class="q-mr-xs" />
                {{ chart.title }} Gözlemleri
              </div>
            </q-card-section>
            <q-card-section class="q-pt-none">
              <q-markup-table flat separator="horizontal" dense class="bg-grey-1">
                <thead>
                  <tr>
                    <th class="text-left">Zaman</th>
                    <th class="text-right">Değer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="loading">
                    <td colspan="2" class="text-center">
                      <q-spinner color="primary" size="24px" />
                    </td>
                  </tr>
                  <tr v-else v-for="(val, idx) in chart.data" :key="idx">
                    <td class="text-left">{{ chart.labels[idx] }}</td>
                    <td class="text-right text-weight-medium text-primary">{{ val }}</td>
                  </tr>
                </tbody>
              </q-markup-table>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- Hata mesajı -->
      <q-banner v-if="error" rounded class="bg-negative text-white q-mt-md shadow-2">
        <template v-slot:avatar>
          <q-icon name="error" />
        </template>
        {{ error }}
      </q-banner>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api } from 'src/boot/axios';
import Chart3d from 'src/components/Chart3D.vue';

const loading = ref(true);
const loading3d = ref(true);
const error = ref('');
const activeTab = ref('displacement');

const charts = ref([
  { key: 'displacement', title: 'Displacement', icon: 'swap_vert', color: 'primary', labels: [], data: [] },
  { key: 'temperature', title: 'Temperature', icon: 'thermostat', color: 'negative', labels: [], data: [] },
  { key: 'thickness', title: 'Thickness', icon: 'straighten', color: 'positive', labels: [], data: [] },
]);

const meshData = ref(null);

async function fetchData() {
  loading.value = true;
  loading3d.value = true;
  error.value = '';

  try {
    // 1D Veriler
    const response = await api.get('/chart-data');
    const chartData = response.data.data;

    charts.value[0].labels = chartData.displacement.labels;
    charts.value[0].data = chartData.displacement.data;

    charts.value[1].labels = chartData.temperature.labels;
    charts.value[1].data = chartData.temperature.data;

    charts.value[2].labels = chartData.thickness.labels;
    charts.value[2].data = chartData.thickness.data;

    // 3D Mesh Verisi
    const res3d = await api.get('/chart-data-3d');
    meshData.value = res3d.data.data;

  } catch (err) {
    error.value = err.response?.data?.message || 'Veriler yüklenirken bir hata oluştu.';
    console.error('Data fetch error:', err);
  } finally {
    loading.value = false;
    loading3d.value = false;
  }
}

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.summary-card {
  border-radius: 12px;
  transition: transform 0.3s ease;
}
.summary-card:hover {
  transform: translateY(-5px);
}
.rounded-top {
  border-radius: 12px 12px 0 0;
}
.rounded-bottom {
  border-radius: 0 0 12px 12px;
}
.opacity-70 {
  opacity: 0.7;
}
</style>
