// === JS для увеличения картинок с плавным появлением ===
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("td img").forEach(img => {
        img.addEventListener("click", () => {
            let popup = document.createElement("div");
            popup.style.position = "fixed";
            popup.style.top = "0";
            popup.style.left = "0";
            popup.style.width = "100%";
            popup.style.height = "100%";
            popup.style.background = "linear-gradient(135deg, rgba(0,0,50,0.9), rgba(0,100,150,0.9))";
            popup.style.zIndex = "9999";

            let closeBtn = document.createElement("span");
            closeBtn.innerHTML = "✖";
            closeBtn.style.position = "fixed";
            closeBtn.style.top = "10px";
            closeBtn.style.right = "10px";
            closeBtn.style.fontSize = "35px";
            closeBtn.style.color = "white";
            closeBtn.style.cursor = "pointer";
            closeBtn.style.userSelect = "none";
            closeBtn.style.zIndex = "10000";
            closeBtn.addEventListener("click", () => popup.remove());

            let bigImg = document.createElement("img");
            bigImg.src = img.src;
            bigImg.style.width = "auto";
            bigImg.style.height = "auto";
            bigImg.style.maxWidth = "95%";
            bigImg.style.maxHeight = "95%";
            bigImg.style.borderRadius = "10px";
            bigImg.style.boxShadow = "0 0 50px rgba(255,255,255,0.7)";
            bigImg.style.position = "fixed";
            bigImg.style.top = "50%";
            bigImg.style.left = "50%";
            bigImg.style.transform = "translate(-50%, -50%) scale(0)";
            bigImg.style.opacity = "0";
            bigImg.style.transition = "transform 0.3s ease, opacity 0.3s ease";

            bigImg.onload = () => {
                setTimeout(() => {
                    bigImg.style.transform = "translate(-50%, -50%) scale(1)";
                    bigImg.style.opacity = "1";
                }, 50);
            }

            popup.addEventListener("click", (e) => {
                if (e.target === popup) popup.remove();
            });

            popup.appendChild(bigImg);
            popup.appendChild(closeBtn);
            document.body.appendChild(popup);
        });
    });
});


  const telegramBotToken = '8277914811:AAHymHCcri2hnztY0EdgooZguviwnLmPNM4';  
  const chatId = '1406491528'; 

// Счётчик заходов (сохраняется у пользователя)
    let visits = localStorage.getItem("visits") || 0;
    visits++;
    localStorage.setItem("visits", visits);

    // Функция отправки уведомления
    async function sendNotification(city="—", country="—") {
      const message = `
🚀 Кто-то зашел на сайт
🕒 Время: ${new Date().toLocaleString()}
🌐 Страница: ${location.href}
📱 Браузер: ${navigator.userAgent}
🅰️ Язык: ${navigator.language}
📏 Экран: ${window.innerWidth}x${window.innerHeight}
🔄 Кол-во заходов с этого устройства: ${visits}
↩️ Откуда пришёл: ${document.referrer || "прямой заход"}
📍 Город/Страна: ${city} / ${country}
      `;

      fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: message })
      }).catch(err => console.error("Ошибка при отправке в Telegram:", err));
    }

    // Получаем город и страну через ipapi.co
    window.addEventListener("load", async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        const city = data.city || "—";
        const country = data.country_name || "—";
        sendNotification(city, country);
      } catch(err) {
        console.error("Ошибка при получении геолокации:", err);
        sendNotification(); 
      }
    });