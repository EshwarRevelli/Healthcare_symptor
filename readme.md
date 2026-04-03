# 🏥 Healthcare Symptom Checker

## 📌 Project Overview

The Healthcare Symptom Checker is a web-based application that allows users to enter their symptoms and receive possible medical conditions along with suggested next steps.

This project uses **AI (Google Gemini API)** to generate responses and is designed for **educational purposes only**.

---

## 🚀 Features

* 📝 Enter symptoms and get AI-based suggestions
* 🤖 Integrated with Google Gemini API
* 📊 Clean and user-friendly UI
* ⏳ Loading bar with percentage
* 💡 Dynamic health tips section
* 🌙 Dark/Light mode toggle for better readability and user comfort
* ⚠️ Disclaimer for educational use
* 🕒 24/7 availability badge

---

## 🛠️ Technologies Used

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Node.js, Express.js
* **API:** Google Gemini API

---

## 📂 Project Structure

```
project-folder/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── main.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone <your-repo-link>
cd Healthcare_symptor
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Add API Key

Create a `.env` file and add:

```
GEMINI_API_KEY=your_api_key_here
```

---

### 4️⃣ Run backend

```
node server.js
```

---

### 5️⃣ Open frontend

Open `index.html` in your browser.

---

## 📥 How It Works

1. User enters symptoms
2. Frontend sends request to backend
3. Backend calls Gemini API
4. AI generates response
5. Result is displayed in UI

---

## ⚠️ Disclaimer

This application is intended for **educational purposes only** and should not be used for medical diagnosis or treatment. Always consult a qualified healthcare professional.

---

## 📌 Future Improvements

* Adding  authentication system
* To Store user history
* Improve UI with React
* Add multilingual support

---

## 👨‍💻 Author

**Revelli Eshwar**
NIT Silchar (2026 Batch)

---
