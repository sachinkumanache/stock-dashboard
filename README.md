# StockDash – Stock Market Dashboard

A responsive stock market dashboard built with React and Vite.  
It displays NIFTY50 stock data, lets users search stocks, view key metrics, switch between dark/light themes, and open detailed stock information with a mini price chart.

Live Demo:  
https://preeminent-cajeta-3f42a0.netlify.app/

GitHub Repository:  
https://github.com/sachinkumanache/stock-dashboard

---

## ⭐ Features

### **1. Dashboard Overview**
- Displays key stock statistics such as  
  - Total Volume  
  - Top Gainer  
  - Top Loser  
- Fully responsive metrics cards.

### **2. Search Functionality**
- Search stocks by **company name** or **symbol**.
- Real-time filtering.

### **3. Interactive Stock Table**
- Clean table showing:
  - Company  
  - Symbol  
  - Price  
  - Change %  
  - Volume  
- Click any row to open stock details.

### **4. Stock Details Page**
- Shows:
  - Current price  
  - Day High / Day Low  
  - 52-Week High / Low  
  - Market Cap  
  - Volume  
- Includes a **7-day mini price trend chart** (Recharts).

### **5. Dark / Light Mode**
- Theme handled using **React Context API**.
- Smooth toggle and persistent styling.

### **6. Mobile Responsive**
- Fully optimized for:
  - Mobile phones  
  - Tablets  
  - Desktop  
- Hamburger menu with auto-close on navigation.

---

## 📸 Screenshots

### **Dashboard – Desktop View**
<img width="1920" height="1080" alt="Screenshot (31)" src="https://github.com/user-attachments/assets/44b2610a-dcc5-4b18-9436-837f5623f27d" />


### **Stock Details – Desktop View**
<img width="1920" height="1080" alt="Screenshot (32)" src="https://github.com/user-attachments/assets/276462c1-a2eb-4ab5-8f9c-ae521570a816" />


### **Dashboard – Mobile View**

<img width="1920" height="1080" alt="Screenshot (34)" src="https://github.com/user-attachments/assets/66fa5fb5-7113-4fe2-8465-25f4262b7154" />

### **Stock Details – Mobile View**

<img width="1920" height="1080" alt="Screenshot (33)" src="https://github.com/user-attachments/assets/875e1224-3e61-4be9-ba94-0bf74be2a8f6" />


---

## 🛠️ Tech Stack

- **React.js**
- **Vite**
- **React Router**
- **Context API** (Theme handling)
- **CSS (Custom responsive styling)**

---
## 📂 Folder Structure
```  
stock-dashboard/
│
├── public/
│
├── src/
│ ├── assets/
│ │
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── SearchBar.jsx
│ │ ├── StockCard.jsx
│ │ └── StockTable.jsx
│ │
│ ├── context/
│ │ └── ThemeContext.jsx
│ │
│ ├── data/
│ │ └── stocks.json
│ │
│ ├── pages/
│ │ ├── Dashboard.jsx
│ │ ├── StockDetails.jsx
│ │ └── About.jsx
│ │
│ ├── App.jsx
│ ├── App.css
│ ├── index.css
│ └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
