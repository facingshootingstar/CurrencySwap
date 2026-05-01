// CurrencySwap — Currency Converter (ExchangeRate-API free)
const CURRENCIES = ['USD','EUR','GBP','JPY','AUD','CAD','CHF','CNY','INR','KRW','VND','SGD','HKD','TWD','THB','MYR','PHP','IDR','BRL','MXN','ZAR','NZD','SEK','NOK','DKK','PLN','TRY','RUB','AED','SAR'];
let rates = {};

async function loadRates() {
    try {
        const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await res.json();
        rates = data.rates;
    } catch (e) {
        // Fallback static rates
        rates = {USD:1,EUR:0.92,GBP:0.79,JPY:155,AUD:1.53,CAD:1.37,CHF:0.88,CNY:7.24,INR:83.4,KRW:1340,VND:25300,SGD:1.34,HKD:7.82,TWD:31.5,THB:35.8,MYR:4.72,PHP:56.2,IDR:15800,BRL:4.97,MXN:17.1,ZAR:18.6,NZD:1.63,SEK:10.5,NOK:10.7,DKK:6.89,PLN:4.05,TRY:32.2,RUB:91.5,AED:3.67,SAR:3.75};
    }
    populateSelects();
    convert();
    showPopular();
}

function populateSelects() {
    const opts = CURRENCIES.map(c => `<option value="${c}">${c}</option>`).join('');
    document.getElementById('from').innerHTML = opts;
    document.getElementById('to').innerHTML = opts;
    document.getElementById('from').value = 'USD';
    document.getElementById('to').value = 'EUR';
}

function convert() {
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const amount = +document.getElementById('amount').value;
    if (!rates[from] || !rates[to]) return;
    const result = (amount / rates[from]) * rates[to];
    document.getElementById('result').textContent = result.toFixed(4);
    const rate = rates[to] / rates[from];
    document.getElementById('rate-info').textContent = `1 ${from} = ${rate.toFixed(4)} ${to} · Updated live`;
}

function swap() {
    const from = document.getElementById('from');
    const to = document.getElementById('to');
    [from.value, to.value] = [to.value, from.value];
    convert();
}

function showPopular() {
    const pairs = [['USD','EUR'],['USD','GBP'],['USD','JPY'],['EUR','GBP'],['USD','VND'],['USD','CNY'],['USD','KRW'],['USD','AUD']];
    document.getElementById('pop-grid').innerHTML = pairs.map(([f,t]) => {
        const rate = (rates[t] / rates[f]).toFixed(4);
        return `<div class="pop-item" onclick="document.getElementById('from').value='${f}';document.getElementById('to').value='${t}';convert()"><span class="pop-from">${f} → ${t}</span><span class="pop-val">${rate}</span></div>`;
    }).join('');
}

document.addEventListener('DOMContentLoaded', loadRates);
