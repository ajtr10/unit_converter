

const M2F = 3.281; // meters -> feet (rounded)
const L2G = 0.264; // liters -> gallons (rounded)
const KG2LB = 2.204; // kg -> lb (rounded)

const convertBtn = document.getElementById('convert-button');
const inputEl = document.getElementById('input-value');
const lengthResult = document.getElementById('length-result');
const volumeResult = document.getElementById('volume-result');
const massResult = document.getElementById('mass-result');

function clearAll() {
  lengthResult.textContent = '';
  volumeResult.textContent = '';
  massResult.textContent = '';
}

function convert() {
  const value = inputEl.value.trim();
  if (value === '') { clearAll(); return; }

  const n = Number(value);
  if (Number.isNaN(n)) {
    clearAll();
    lengthResult.textContent = 'Please enter a number';
    return;
  }

  // Kept formatting simple: 3 decimal places
  lengthResult.textContent = `${n} m = ${(n * M2F).toFixed(3)} ft | ${n} ft = ${(n / M2F).toFixed(3)} m`;
  volumeResult.textContent = `${n} L = ${(n * L2G).toFixed(3)} gal | ${n} gal = ${(n / L2G).toFixed(3)} L`;
  massResult.textContent = `${n} kg = ${(n * KG2LB).toFixed(3)} lb | ${n} lb = ${(n / KG2LB).toFixed(3)} kg`;
}

convertBtn.onclick = convert;
inputEl.onkeydown = (e) => { if (e.key === 'Enter') convert(); };

// start with empty results
clearAll();