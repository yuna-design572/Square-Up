const minBudget = document.querySelector('[name="min-budget"]');
const maxBudget = document.querySelector('[name="max-budget"]');
const progress = document.querySelector('.range-progress');

function updateRange(){
    const min = Number(minBudget.value);
    const max = Number(maxBudget.value);

    progress.style.left = (min / 10000) * 100 + '%';
    progress.style.right = 100 - (max / 10000) * 100 + '%';
}

minBudget.addEventListener('input', updateRange);
maxBudget.addEventListener('input', updateRange);

updateRange();