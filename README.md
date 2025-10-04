# ⚡ Zustand + React + Tailwind Counter & Login App

A simple yet modern **React** app demonstrating how to use **Zustand** for state management with **persistent login**, a fully **mobile-first responsive UI**, and a **beautiful gradient design** built with Tailwind CSS.

---

## 🚀 Features

- 🧠 Global state management using **Zustand**
- 💾 **Persisted login** with Zustand middleware (`persist`)
- 🔐 **Login / Logout** functionality with validation
- ➕ **Increment / Decrement counter**
- 📱 **Mobile-first responsive design**
- 🎨 **Tailwind CSS styling** with gradient background and glassmorphism
- ⚡ Built with React Hooks + Vite

---

## 🧩 Project Structure

📦 zustand-counter-app
├── src
│ ├── store
│ │ └── index.js # Zustand stores (counter & user info)
│ ├── App.jsx # Main React component
│ ├── main.jsx # Vite entry file
│ └── index.css # Tailwind setup
├── package.json
└── README.md


---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|----------|
| ⚛️ React | Frontend UI |
| 🎨 Tailwind CSS | Styling |
| 🧠 Zustand | State management |
| 💽 Zustand Persist | Save login data locally |
| 🔄 Vite | Dev server & build tool |

---

## ⚙️ Installation

1️⃣ **Clone this repository**
```bash
git clone https://github.com/yourusername/zustand-counter-app.git
cd zustand-counter-app

2️⃣ Install dependencies

npm install


3️⃣ Run the development server

npm run dev


4️⃣ Visit 👉 http://localhost:5173

🖼️ UI Overview
🔐 Login Screen

Enter username and password (both required)

Press Login

Login state persists after refresh

📊 Counter Screen

Displays your username and counter

Increment / Decrement counter easily

Logout clears saved session

📱 Responsive Design

✅ Mobile-First — works beautifully on all devices
✅ Adaptive card width using Tailwind’s responsive utilities
✅ Proper spacing, typography, and large tap targets for touch devices

💡 Future Enhancements

🔒 Add signup & password encryption

🌓 Dark mode toggle

🌐 API-based authentication

🧭 Add routing for multiple pages

🧑‍💻 Author

Pavan Birari
Frontend Developer | React | Zustand | Tailwind CSS