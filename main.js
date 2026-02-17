
import { normalizeData } from './normalize.js';
import Chart from 'chart.js/auto';

async function fetchClimateData() {
  const res = await fetch('https://global-warming.org/api/temperature-api');
  const json = await res.json();
  return json.result.slice(-12).map(entry => ({
    Year: entry.time,
    Value: parseFloat(entry.station)
  }));
}

async function renderChart() {
  const rawData = await fetchClimateData();
  const data = normalizeData(rawData);

  const ctx = document.getElementById('climateChart');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(d => d.year),
      datasets: [{
        label: 'Global Temperature Anomaly',
        data: data.map(d => d.value)
      }]
    }
  });
}

renderChart();
