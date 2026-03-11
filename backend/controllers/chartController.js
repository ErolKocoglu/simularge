const fs = require('fs');
const path = require('path');

/**
 * GET /api/chart-data
 * Displacement, Temperature ve Thickness verilerini döner.
 */
const getChartData = (req, res) => {
  // ... (previous implementation remains same, just adding context)
  const chartData = {
    displacement: {
      label: 'Displacement (mm)',
      labels: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s'],
      data: [0.0, 0.12, 0.25, 0.41, 0.58, 0.73, 0.85, 0.94, 1.01, 1.05, 1.08],
    },
    temperature: {
      label: 'Temperature (°C)',
      labels: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s'],
      data: [22.0, 24.5, 27.8, 31.2, 35.6, 40.1, 44.3, 48.0, 51.2, 53.8, 55.5],
    },
    thickness: {
      label: 'Thickness (mm)',
      labels: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s'],
      data: [10.0, 9.98, 9.95, 9.91, 9.86, 9.80, 9.73, 9.65, 9.56, 9.47, 9.38],
    },
  };

  return res.status(200).json({
    success: true,
    data: chartData,
  });
};

/**
 * GET /api/chart-data-3d
 * mesh.json dosyasını okur ve 3D görselleştirme için döner.
 */
const getChartData3D = (req, res) => {
  try {
    const filePath = path.join(__dirname, '../data/mesh.json');
    const data = fs.readFileSync(filePath, 'utf8');
    const meshData = JSON.parse(data);

    return res.status(200).json({
      success: true,
      data: meshData,
    });
  } catch (error) {
    console.error('Mesh data error:', error);
    return res.status(500).json({
      success: false,
      message: 'Mesh verisi okunurken bir hata oluştu.',
    });
  }
};

module.exports = { getChartData, getChartData3D };
