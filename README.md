# 🧠 Adaptive Exam Engine

Live Demo 👉 https://exam-engine-fawn.vercel.app/

An intelligent and responsive online exam platform built using React.  
This project simulates a real-world examination system with offline support, auto-sync functionality, and progress tracking.

---

## 🚀 Project Overview

Adaptive Exam Engine is a web-based exam system where:

- Students can log in
- Attempt multiple-choice questions
- Track score in real time
- Continue working even if internet disconnects
- Automatically sync answers when back online

This project demonstrates real-world frontend architecture and offline-first application design.

---

## ✨ Features

### 🔐 Authentication
- Login system using localStorage
- Protected routes
- Prevents unauthorized access to exam page

### 📝 Exam System
- 10 Multiple Choice Questions
- Real-time score tracking
- Question counter
- Auto submit when timer ends

### ⏳ Timer
- Global countdown timer (60 seconds)
- Automatically ends exam when time finishes

### 🌐 Offline Support
- Detects online/offline status
- Allows answering questions offline
- Stores answers locally when offline

### 🔄 Auto Sync
- Automatically syncs stored answers when internet reconnects
- Clears pending data after successful sync

### 📱 Responsive UI
- Clean modern design
- Mobile-friendly layout

---

## 🛠️ Tech Stack

Frontend:
- React
- React Router DOM
- CSS3

Deployment:
- Vercel

Browser APIs Used:
- localStorage
- Navigator.onLine
- Online/Offline Event Listeners

---

## 🧠 How Auto Sync Works

1. When user is offline → answers are saved in localStorage.
2. The app listens for internet reconnection.
3. When online again → stored answers are automatically synced.
4. Pending data is cleared after successful sync.

This simulates real-world offline-first application behavior.

---

## 🖥️ Run Locally

Clone the repository:

---

## 📌 Future Improvements

- Backend integration (Node.js + MongoDB)
- Adaptive difficulty algorithm
- Progress analytics dashboard
- Persistent exam history
- Convert to Progressive Web App (PWA)

---

## 📧 Author

Built with ❤️ by Shravani Ekre

---

## ⭐ If You Like This Project

Give it a star on GitHub!
