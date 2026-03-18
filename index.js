// ---------- SIGN IN / SIGN UP LOGIC ----------
const authBtn = document.getElementById("authBtn");
const modal = document.getElementById("authModal");
const closeBtn = document.querySelector(".close");
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

authBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});

// ---------- AQI CHECKER (Real API) ----------
const cityInput = document.getElementById("cityInput");
const checkBtn = document.getElementById("checkBtn");
const aqiResult = document.getElementById("aqiResult");

checkBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) {
    aqiResult.textContent = "Please enter a city name!";
    return;
  }

  aqiResult.textContent = "Fetching data...";

  try {
    const response = await fetch(`https://api.openaq.org/v2/latest?city=${city}`);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      const measurement = data.results[0].measurements[0];
      const value = measurement.value;
      const parameter = measurement.parameter.toUpperCase();
      const unit = measurement.unit;

      aqiResult.textContent = `${city} — ${parameter}: ${value} ${unit}`;
    } else {
      aqiResult.textContent = `No data found for "${city}". Try another nearby city.`;
    }
  } catch (err) {
    aqiResult.textContent = "Error fetching data. Please try again later.";
  }
});
