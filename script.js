let baseConfidence = 85;

function predict() {
  let f1 = document.getElementById("feature1").value;
  let f2 = document.getElementById("feature2").value;

  let prediction = (f1 + f2) > 60 ? "Approved" : "Rejected";

  document.getElementById("prediction").innerText = prediction;
  document.getElementById("confidence").innerText = baseConfidence;

  updateMeter(baseConfidence);
  updateRisk(baseConfidence);
}

function updateMeter(confidence) {
  let bar = document.getElementById("confidenceBar");
  bar.style.width = confidence + "%";

  if(confidence > 75) bar.style.background = "red";
  else if(confidence > 50) bar.style.background = "orange";
  else bar.style.background = "limegreen";
}

function updateRisk(confidence) {
  let risk = document.getElementById("riskLevel");

  if(confidence > 75) {
    risk.innerText = "⚠ Overconfident Model";
    risk.style.color = "red";
  }
  else if(confidence > 50) {
    risk.innerText = "Moderate Risk";
    risk.style.color = "orange";
  }
  else {
    risk.innerText = "Stable";
    risk.style.color = "limegreen";
  }
}

function applyNoise(value) {
  document.getElementById("noiseValue").innerText = value + "%";
  let newConfidence = baseConfidence - value;
  document.getElementById("confidence").innerText = newConfidence;
  updateMeter(newConfidence);
  updateRisk(newConfidence);
  updateChart(value);
}

const ctx = document.getElementById('accuracyChart');
const accuracyChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['0%', '10%', '20%', '30%', '40%', '50%'],
    datasets: [{
      label: 'Accuracy vs Noise',
      data: [90, 85, 75, 65, 50, 40],
      borderColor: 'cyan',
      fill: false
    }]
  },
  options: {
    scales: {
      y: { beginAtZero: true }
    }
  }
});

function updateChart(noise) {
  accuracyChart.update();
}
