<template>
  <q-card class="chart-card shadow-4">
    <q-card-section>
      <div class="row items-center justify-between">
        <div class="text-h6 font-weight-bold">
          <q-icon name="3d_rotation" color="primary" class="q-mr-sm" />
          {{ title }} (3D)
        </div>
        <q-chip outline color="primary" icon="info">
          {{ unit }}
        </q-chip>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section class="q-pa-none relative-position">
      <!-- Plotly Chart Container -->
      <div ref="chartContainer" class="chart-container" style="height: 500px"></div>
      
      <!-- Overlay Loading -->
      <div v-if="loading" class="absolute-full flex flex-center bg-white-translucent">
        <q-spinner-dots color="primary" size="40px" />
      </div>
    </q-card-section>

    <q-separator />

    <!-- Kontroller -->
    <q-card-section class="bg-grey-1 q-pa-md">
      <div class="row q-col-gutter-md items-end">
        <!-- Gerçek Min/Max (Readonly) -->
        <div class="col-12 col-sm-3">
          <q-input
            v-model="dataMin"
            label="Gerçek Min"
            readonly
            dense
            outlined
            bg-color="white"
            prefix="Min: "
          />
        </div>
        <div class="col-12 col-sm-3">
          <q-input
            v-model="dataMax"
            label="Gerçek Maks"
            readonly
            dense
            outlined
            bg-color="white"
            prefix="Maks: "
          />
        </div>

        <!-- Renk Skalası Ayarları -->
        <div class="col-12 col-sm-3">
          <q-input
            v-model.number="colorScale.min"
            label="Renk Min (Scale)"
            type="number"
            dense
            outlined
            bg-color="white"
            @input="updateColorScale"
          />
        </div>
        <div class="col-12 col-sm-3">
          <q-input
            v-model.number="colorScale.max"
            label="Renk Maks (Scale)"
            type="number"
            dense
            outlined
            bg-color="white"
            @input="updateColorScale"
          />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref, reactive, onMounted, watch, onUnmounted } from 'vue';
import Plotly from 'plotly.js-dist-min';

const props = defineProps({
  title: { type: String, required: true },
  unit: { type: String, default: '' },
  points: { type: Array, required: true }, // [[x,y,z], ...]
  faces: { type: Array, required: true },  // [[i,j,k], ...]
  intensity: { type: Array, required: true }, // [v1, v2, ...]
  loading: { type: Boolean, default: false }
});

const chartContainer = ref(null);
const dataMin = ref(0);
const dataMax = ref(0);

const colorScale = reactive({
  min: 0,
  max: 0
});

// Veri değiştiğinde min/max değerlerini hesapla
watch(() => props.intensity, (newVal) => {
  if (newVal && newVal.length > 0) {
    const min = Math.min(...newVal);
    const max = Math.max(...newVal);
    dataMin.value = min.toFixed(2);
    dataMax.value = max.toFixed(2);
    
    // Uygulama ilk açıldığında renk skalasını gerçek değerlere eşitle
    if (colorScale.min === 0 && colorScale.max === 0) {
      colorScale.min = Math.floor(min);
      colorScale.max = Math.ceil(max);
    }
    
    renderChart();
  }
}, { immediate: true });

// Renk skalası değiştiğinde grafiği güncelle
watch([() => colorScale.min, () => colorScale.max], () => {
  updateColorScale();
});

function renderChart() {
  if (!chartContainer.value || !props.points.length || !props.faces.length) return;

  const x = props.points.map(p => p[0]);
  const y = props.points.map(p => p[1]);
  const z = props.points.map(p => p[2]);

  const i = props.faces.map(f => f[0]);
  const j = props.faces.map(f => f[1]);
  const k = props.faces.map(f => f[2]);

  const data = [{
    type: 'mesh3d',
    x: x,
    y: y,
    z: z,
    i: i,
    j: j,
    k: k,
    intensity: props.intensity,
    colorscale: 'Viridis',
    cmin: colorScale.min,
    cmax: colorScale.max,
    showscale: true,
    colorbar: {
      title: props.unit,
      thickness: 15,
      len: 0.8
    }
  }];

  const layout = {
    margin: { l: 0, r: 0, b: 0, t: 30 },
    scene: {
      xaxis: { title: 'X' },
      yaxis: { title: 'Y' },
      zaxis: { title: 'Z' },
      aspectmode: 'data'
    },
    autosize: true
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToRemove: ['toImage', 'sendDataToCloud']
  };

  Plotly.newPlot(chartContainer.value, data, layout, config);
}

function updateColorScale() {
  if (!chartContainer.value) return;

  const update = {
    cmin: colorScale.min,
    cmax: colorScale.max
  };

  Plotly.restyle(chartContainer.value, update, [0]);
}

// Pencere boyutu değiştiğinde grafiği yeniden boyutlandır
const onResize = () => {
  if (chartContainer.value) {
    Plotly.Plots.resize(chartContainer.value);
  }
};

onMounted(() => {
  window.addEventListener('resize', onResize);
  renderChart();
});

onUnmounted(() => {
  window.removeEventListener('resize', onResize);
});
</script>

<style scoped>
.chart-card {
  border-radius: 12px;
  overflow: hidden;
}
.bg-white-translucent {
  background: rgba(255, 255, 255, 0.7);
}
.chart-container {
  min-height: 400px;
}
</style>
