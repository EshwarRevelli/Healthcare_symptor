document.addEventListener("DOMContentLoaded", () => {

  // Dark Mode
  window.toggleMode = function () {
    document.body.classList.toggle("dark");

    const circle = document.getElementById("toggleCircle");
    const text = document.getElementById("modeText");

    if (document.body.classList.contains("dark")) {
      circle.textContent = "🌙";
      text.textContent = "NIGHT MODE";
    } else {
      circle.textContent = "☀️";
      text.textContent = "DAY MODE";
    }
  };

  // Check Symptoms
  window.checkSymptoms = async function () {
    const input = document.getElementById("symptoms").value;

    const resultDiv = document.getElementById("result");
    const loadingBox = document.getElementById("loadingBox");
    const bar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    resultDiv.innerHTML = "";
    loadingBox.style.display = "block";

    let progress = 0;

    const interval = setInterval(() => {
      if (progress < 90) {
        progress += 5;
        bar.style.width = progress + "%";
        progressText.innerText = progress + "%";
      }
    }, 200);

    try {
      const response = await fetch("http://localhost:5000/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ symptoms: input })
      });

      const data = await response.json();

      clearInterval(interval);
      bar.style.width = "100%";
      progressText.innerText = "100%";

      setTimeout(() => {
        loadingBox.style.display = "none";
        resultDiv.innerHTML = marked.parse(data.result);
      }, 400);

    } catch (error) {
      clearInterval(interval);
      loadingBox.style.display = "none";
      resultDiv.innerHTML = "Error fetching response";
      console.error(error);
    }
  };

  // Tips
  const tips = [
    "Stay hydrated 💧",
    "Exercise regularly 🏃",
    "Eat more fruits & vegetables 🍎",
    "Get enough sleep 😴",
    "Wash hands frequently 🧼",
    "Avoid junk food 🍔",
    "Manage stress 🧘",
    "Take regular breaks 🖥️",
    "Maintain good posture 🪑",
    "Stay physically active 🚶"
  ];

  function changeTip() {
    const tipElement = document.getElementById("tip");

    tipElement.style.opacity = 0;

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * tips.length);
      tipElement.textContent = tips[randomIndex];
      tipElement.style.opacity = 1;
    }, 300);
  }

  setInterval(changeTip, 3000);

  // Mic
  const mic = document.querySelector(".mic");

  if (mic && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
    mic.addEventListener("click", () => {
      const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.lang = "en-US";

      recognition.start();

      recognition.onresult = function (event) {
        document.getElementById("symptoms").value = event.results[0][0].transcript;
      };

      recognition.onerror = function () {
        alert("Voice input not supported");
      };
    });
  }
console.log("working");
});