const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const swapBtn = document.getElementById('swapBtn');
const resultValue = document.getElementById('resultValue');
const rateEl = document.getElementById('rate');
const loading = document.getElementById('loading');
const errorEl = document.getElementById('error');

let rates = {};

// Monedas populares
const currencies = ['USD', 'EUR', 'MXN', 'GBP', 'JPY', 'BRL', 'CAD', 'AUD', 'CHF', 'CNY'];

// Poblar selects
function populateSelects() {
  currencies.forEach((code) => {
    fromSelect.add(new Option(code, code));
    toSelect.add(new Option(code, code));
  });
  fromSelect.value = 'USD';
  toSelect.value = 'MXN';
}

// Fetch tasas
async function fetchRates() {
  loading.hidden = false;
  errorEl.hidden = true;

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = await res.json();
    rates = data.rates;
    loading.hidden = true;
    convert();
  } catch {
    loading.hidden = true;
    errorEl.textContent = 'No se pudieron cargar las tasas. Verifica tu conexión.';
    errorEl.hidden = false;
  }
}

// Convertir
function convert() {
  const amount = parseFloat(amountInput.value) || 0;
  const from = fromSelect.value;
  const to = toSelect.value;

  if (from === to) {
    resultValue.textContent = amount.toFixed(2);
    rateEl.textContent = 'Misma moneda';
    return;
  }

  // USD → target (rates están base USD)
  const usdValue = from === 'USD' ? amount : amount / rates[from];
  const result = to === 'USD' ? usdValue : usdValue * rates[to];

  resultValue.textContent = result.toLocaleString('es-MX', {
    maximumFractionDigits: 4
  });
  rateEl.textContent = `1 ${from} = ${(rates[to] / rates[from]).toFixed(4)} ${to}`;
}

// Eventos
amountInput.addEventListener('input', convert);
fromSelect.addEventListener('change', convert);
toSelect.addEventListener('change', convert);

swapBtn.addEventListener('click', () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});

// Init
populateSelects();
fetchRates();   
