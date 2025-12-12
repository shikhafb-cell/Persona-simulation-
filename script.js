// Load or initialize Arjun
let arjun = JSON.parse(localStorage.getItem("arjun")) || {
  name: "Arjun",
  age: 36,
  job: "Gig Worker — Delivery & Odd Jobs",
  income: 22000,
  balance: 5000,
  risk: "Low",
  events: [],
  lastUpdate: new Date().toISOString()
};

// Save function
function save() {
  localStorage.setItem("arjun", JSON.stringify(arjun));
}

// Random life events
const lifeEvents = [
  { text: "Unexpected medical expense", impact: -3000 },
  { text: "Bike repair needed", impact: -1500 },
  { text: "Good week of extra gig work", impact: +2000 },
  { text: "Festival bonus from client", impact: +5000 },
  { text: "EMI deducted", impact: -2500 },
  { text: "Bought a new phone on EMI", impact: -1000 },
  { text: "Helped family financially", impact: -2000 },
  { text: "Saved money this month", impact: +1000 }
];

function randomEvent() {
  const event = lifeEvents[Math.floor(Math.random() * lifeEvents.length)];
  arjun.balance += event.impact;
  arjun.events.push(event.text + " (₹" + event.impact + ")");
}

// Time advancement
function advanceDays(days) {
  for (let i = 0; i < days; i++) {
    arjun.age += 1 / 365;

    // Monthly stuff
    if (i % 30 === 0) {
      arjun.balance += arjun.income; // salary
      randomEvent(); // something happens
    }

    // Risk profile change over time
    if (arjun.balance > 50000) arjun.risk = "Medium";
    if (arjun.balance > 150000) arjun.risk = "High";
    if (arjun.balance < 20000) arjun.risk = "Low";
  }

  save();
  render();
}

// UI Rendering
function render() {
  document.getElementById("age").textContent = arjun.age.toFixed(1);
  document.getElementById("job").textContent = arjun.job;
  document.getElementById("income").textContent = arjun.income;
  document.getElementById("balance").textContent = arjun.balance;
  document.getElementById("risk").textContent = arjun.risk;

  const eventsList = document.getElementById("events");
  eventsList.innerHTML = "";

  arjun.events.slice(-10).forEach(e => {
    const li = document.createElement("li");
    li.textContent = e;
    eventsList.appendChild(li);
  });
}

render();
