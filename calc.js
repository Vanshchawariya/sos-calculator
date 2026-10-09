// ---- Calculator state ----
let currentValue = "0";
let previousValue = null;
let pendingOperator = null;
let justEvaluated = false;

const display = document.getElementById("display");

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(num) {
  if (justEvaluated) {
    currentValue = num;
    justEvaluated = false;
  } else {
    currentValue = currentValue === "0" ? num : currentValue + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (justEvaluated) {
    currentValue = "0.";
    justEvaluated = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  pendingOperator = null;
  updateDisplay();
}

function negate() {
  currentValue = (parseFloat(currentValue) * -1).toString();
  updateDisplay();
}

function percent() {
  currentValue = (parseFloat(currentValue) / 100).toString();
  updateDisplay();
}

function chooseOperator(op) {
  if (pendingOperator && !justEvaluated) {
    evaluate();
  }
  previousValue = currentValue;
  pendingOperator = op;
  justEvaluated = true;
}

function evaluate() {
  if (currentValue === "911" && previousValue === null) {
    triggerSilentAlert();
    currentValue = "243";
    previousValue = null;
    pendingOperator = null;
    updateDisplay();
    return;
  }

  if (pendingOperator === null || previousValue === null) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result = 0;

  switch (pendingOperator) {
    case "add": result = a + b; break;
    case "subtract": result = a - b; break;
    case "multiply": result = a * b; break;
    case "divide": result = b === 0 ? "Error" : a / b; break;
  }

  currentValue = result.toString();
  previousValue = null;
  pendingOperator = null;
  justEvaluated = true;
  updateDisplay();
}

function triggerSilentAlert() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported on this device.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      shareLocation(lat, lon);
    },
    (error) => {
      alert("Location error: " + error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000
    }
  );
}

function shareLocation(lat, lon) {
  const message = `EMERGENCY! I need help. My current location: https://maps.google.com/?q=${lat},${lon}`;

  if (navigator.share) {
    navigator.share({
      title: "Emergency Alert",
      text: message
    }).catch((err) => {
      console.log("Share cancelled:", err.message);
    });
  } else {
    const number = "918383XXXXXX";
    const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }
}

document.querySelectorAll("button[data-num]").forEach(btn => {
  btn.addEventListener("click", () => inputNumber(btn.dataset.num));
});

document.querySelectorAll("button[data-action]").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    if (action === "clear") clearAll();
    else if (action === "negate") negate();
    else if (action === "percent") percent();
    else if (action === "decimal") inputDecimal();
    else if (action === "equals") evaluate();
    else chooseOperator(action);
  });
});

// register the service worker so the app works offline / is installable
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}

