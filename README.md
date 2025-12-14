# 🌩️ Atmospheire AI

**Atmospheire AI** is an advanced AI-powered weather forecasting application built using **Google Gemini APIs** and modern frontend tools. It goes beyond traditional weather apps by combining real‑time weather data with **AI‑generated insights, forecasts, and lifestyle suggestions**, all wrapped in a clean, modern UI.

---
<img width="1908" height="853" alt="Atmospheire" src="https://github.com/user-attachments/assets/1ee6e24a-b9ea-4c4b-bbbd-8ce34bcbb00a" />


## 🚀 Features

* 🔍 **City-based Weather Search** – Get current weather data for any city or use Geolocation.
* 🌡️ **Current Weather Overview** – Temperature, conditions, humidity, wind, and UV index.
* ⚠️ **AQI Risk Indicators** – Real-time Air Quality Index monitoring with dynamic visual warnings for unhealthy levels.
* 📊 **Hourly Forecast Visualization** – Interactive temperature trend charts powered by Recharts.
* 📅 **5-Day Forecast** – Multi-day weather outlook with concise summaries.
* 🤖 **AI Weather Insights** – Gemini-generated summaries, clothing recommendations, and activity suggestions.
* 🧠 **Search Grounding** – Uses verified sources via Google Search to ensure data accuracy.
* ⚡ **Fast & Responsive UI** – Built with React 19, Tailwind CSS, and Glassmorphism design.

---

## 🛠️ Tech Stack

### Frontend

* **React 19**
* **TypeScript**
* **Tailwind CSS** (Styling)
* **Recharts** (Data Visualization)
* **Lucide React** (Icons)

### AI & Backend

* **Google Gemini API** (`@google/genai`)
  * **Model:** `gemini-2.5-flash`
  * **Tools:** Google Search Grounding (`googleSearch`)

---

## 📁 Project Structure

```text
├── App.tsx                  # Main application component
├── index.tsx                # Entry point
├── index.html               # HTML template & import maps
├── types.ts                 # TypeScript interfaces and data models
├── metadata.json            # App metadata & permissions
├── services/
│   └── geminiService.ts     # Gemini API integration & data parsing
└── components/
    ├── SearchBar.tsx        # Search input with geolocation support
    ├── CurrentWeatherCard.tsx # Main weather display with AQI risk logic
    ├── ForecastChart.tsx    # Interactive hourly temperature chart
    ├── DailyForecastList.tsx # 5-day forecast list view
    ├── AIInsights.tsx       # AI-generated lifestyle tips
    ├── SkeletonLoader.tsx   # Loading state animations
    └── Icons.tsx            # Weather condition icon mapping
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository

```bash
git clone  https://github.com/OmkarMishra56/Atmospheire---AI-Powered-Weather-Intelligence
cd atmospheire-ai
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Environment Variables

The application requires a valid Google Gemini API Key.
Ensure `process.env.API_KEY` is available in your environment.

Create a `.env.local` file:

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key
```

> ⚠️ **Security Note:** Never commit your API key to version control.

### 4️⃣ Run the App Locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---




## 🧠 AI Integration Details

Atmospheire AI leverages the **Gemini 2.5 Flash** model for high-speed responses.

1. **Search Grounding:** The app uses the `googleSearch` tool to fetch real-time weather information from the web.
2. **Structured Output:** The prompt instructs the model to return data in a strict JSON format embedded in Markdown.
3. **Source Attribution:** Grounding metadata is parsed to display verified source links to the user.

---

## 📄 License

This project is for **learning and demonstration purposes**. Feel free to fork and build upon it.

---

### ⭐ If you like this project, consider giving it a star!
