const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const API = "https://ekox-backenddd.onrender.com";

const user = tg.initDataUnsafe?.user;
if (!user) {
  alert("Telegram user topilmadi");
}

const userId = String(user.id);

// register
fetch(`${API}/start`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ user_id: userId })
});

// load balance
fetch(`${API}/balance/${userId}`)
  .then(res => res.json())
  .then(data => {
    document.getElementById("balance").innerText = data.balance;
  });

// click
document.getElementById("clickBtn").onclick = () => {
  fetch(`${API}/click`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert(data.error);
    } else {
      document.getElementById("balance").innerText = data.balance;
    }
  });
};
