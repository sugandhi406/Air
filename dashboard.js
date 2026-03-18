const authBtn = document.getElementById("authBtn");
authBtn.addEventListener("click", () => {
  authBtn.textContent = authBtn.textContent === "Sign In" ? "Sign Out" : "Sign In";
});

const ctx = document.getElementById("aqiChart");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"],
    datasets: [{
      label: "AQI Level",
      data: [120, 135, 150, 130, 110, 90],
      borderColor: "#007bff",
      fill: true,
      backgroundColor: "rgba(0,123,255,0.2)",
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: false }
    }
  }
});

// City AQI Info
const cityData = [
  { name: "Delhi", aqi: 180, status: "Unhealthy" },
  { name: "Mumbai", aqi: 70, status: "Moderate" },
  { name: "Bengaluru", aqi: 45, status: "Good" },
  { name: "Chennai", aqi: 60, status: "Moderate" },
  { name: "Kolkata", aqi: 120, status: "Sensitive Groups" },
];

const cityList = document.getElementById("cityList");
cityData.forEach(c => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${c.name}</strong> <span>${c.aqi} (${c.status})</span>`;
  cityList.appendChild(li);
});
