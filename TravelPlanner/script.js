// Поиск элементов DOM: используем оба требуемых метода.
const destination = document.getElementById("destination");
const days = document.querySelector("#days");
const people = document.getElementById("people");
const comfort = document.querySelector("#comfort");
const budget = document.getElementById("budget");
const theme = document.querySelector("#theme");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.querySelector("#resetBtn");
const result = document.getElementById("result");
const budgetValue = document.querySelector("#budgetValue");
const destinationInfo = document.getElementById("destinationInfo");
const progressBar = document.querySelector("#progressBar");
const progressText = document.getElementById("progressText");
const liveEstimate = document.querySelector("#liveEstimate");

// Базовая стоимость за одного человека в день для направления Алматы.
const destinationPrices = {
    "Алматы": 27000,
    "Астана": 30000,
    "Бурабай": 24000,
    "Туркестан": 22000
};

const destinationDescriptions = {
    "Алматы": "Город у подножия гор. Можно посетить Кок-Тобе, Медеу и Шымбулак.",
    "Астана": "Современная столица Казахстана с архитектурой, музеями и набережной.",
    "Бурабай": "Курортная зона с озёрами, лесами и красивыми природными маршрутами.",
    "Туркестан": "Исторический город, известный мавзолеем Ходжи Ахмеда Ясави."
};

const comfortMultipliers = {
    economy: 0.6,
    comfort: 1,
    luxury: 1.7
};

const comfortNames = {
    economy: "Эконом",
    comfort: "Комфорт",
    luxury: "Люкс"
};

function getTravelCost() {
    const dayCount = Number(days.value);
    const peopleCount = Number(people.value);
    const basePrice = destinationPrices[destination.value];
    const multiplier = comfortMultipliers[comfort.value];

    return Math.round(basePrice * dayCount * peopleCount * multiplier);
}

function formatMoney(amount) {
    return amount.toLocaleString("ru-RU");
}

function updateBudgetDisplay() {
    const currentBudget = Math.max(0, Number(budget.value) || 0);
    const cost = getTravelCost();

    budgetValue.textContent = formatMoney(currentBudget);
    liveEstimate.textContent = formatMoney(cost) + " ₸";

    const percentage = currentBudget > 0 ? (cost / currentBudget) * 100 : 0;
    progressBar.style.width = Math.min(percentage, 100) + "%";
    progressBar.style.backgroundColor = percentage > 100 ? "#e05252" : "#20a36b";

    if (currentBudget === 0) {
        progressText.textContent = "Укажите бюджет, чтобы увидеть его использование.";
    } else {
        progressText.textContent = "Использовано " + Math.round(percentage) + "% бюджета";
    }
}

function updateDestinationInfo() {
    destinationInfo.textContent = destinationDescriptions[destination.value];
}

function calculateTrip() {
    const dayCount = Number(days.value);
    const peopleCount = Number(people.value);
    const currentBudget = Number(budget.value);

    if (!Number.isInteger(dayCount) || dayCount < 1 ||
        !Number.isInteger(peopleCount) || peopleCount < 1 ||
        !Number.isFinite(currentBudget) || currentBudget < 0) {
        result.className = "warning";
        result.innerHTML = "<p>Пожалуйста, укажите корректные значения: минимум 1 день, 1 путешественник и бюджет не меньше 0 ₸.</p>";
        return;
    }

    const cost = getTravelCost();
    const difference = Math.abs(currentBudget - cost);

    let message = "";
    let resultClass = "";

    if (currentBudget >= cost) {
        message = "Отлично! Вашего бюджета достаточно! После путешествия у вас останется " +
            formatMoney(difference) + " ₸.";
        resultClass = "success";
    } else {
        message = "К сожалению, вашего бюджета недостаточно. Вам не хватает " +
            formatMoney(difference) + " ₸.";
        resultClass = "warning";
    }

    result.className = resultClass;
    result.innerHTML = `
        <p class="result-details"><strong>Ваше путешествие</strong></p>
        <p class="result-details">Направление: ${destination.value}</p>
        <p class="result-details">Продолжительность: ${dayCount} дней</p>
        <p class="result-details">Путешественников: ${peopleCount}</p>
        <p class="result-details">Тип отдыха: ${comfortNames[comfort.value]}</p>
        <p class="result-details">Расчётная стоимость: <strong>${formatMoney(cost)} ₸</strong></p>
        <p><strong>${message}</strong></p>
    `;
    updateBudgetDisplay();
}

function resetPlanner() {
    destination.value = "Алматы";
    days.value = 5;
    people.value = 2;
    comfort.value = "comfort";
    budget.value = 250000;
    theme.value = "light";

    document.body.classList.remove("dark");
    result.className = "";
    result.innerHTML = "<p>Выберите параметры путешествия и нажмите «Рассчитать».</p>";

    updateDestinationInfo();
    updateBudgetDisplay();
}

// События click, input и change.
calculateBtn.addEventListener("click", calculateTrip);
resetBtn.addEventListener("click", resetPlanner);

[days, people, budget].forEach(function (field) {
    field.addEventListener("input", updateBudgetDisplay);
});

destination.addEventListener("change", function () {
    updateDestinationInfo();
    updateBudgetDisplay();
    console.log(destination.value);
});

comfort.addEventListener("change", updateBudgetDisplay);

theme.addEventListener("change", function () {
    document.body.classList.toggle("dark", theme.value === "dark");
});

// Начальное отображение при открытии страницы.
updateDestinationInfo();
updateBudgetDisplay();
console.log(destination.value);
