let count = 0;
const digitsEl = document.getElementById('digits');
const incBtn = document.getElementById('incBtn');
const decBtn = document.getElementById('decBtn');
const resetBtn = document.getElementById('resetBtn');
const statusText = document.getElementById('statusText');
const DIGIT_COUNT = 4;

function render(rolled) {
    const padded = String(Math.max(0, count)).padStart(DIGIT_COUNT, '0');
    digitsEl.innerHTML = '';
    [...padded].forEach((d) => {
        const cell = document.createElement('div');
        cell.className = 'digit-cell' + (rolled ? ' roll' : '');
        const span = document.createElement('span');
        span.textContent = d;
        cell.appendChild(span);
        digitsEl.appendChild(cell);
    });
}

incBtn.addEventListener('click', () => {
    count++;
    render(true);
    statusText.textContent = 'Counted';
});

decBtn.addEventListener('click', () => {
    if (count > 0) count--;
    render(true);
    statusText.textContent = 'Adjusted';
});

resetBtn.addEventListener('click', () => {
    count = 0;
    render(true);
    statusText.textContent = 'Reset';
});

render(false);