# Sanchari 🌍✨

Sanchari is a high-precision, AI-powered travel planning platform. It leverages **Gemini 3 Pro** and **Gemini 2.5 Flash** for grounded reasoning with real-time Google Search and Maps data, with an automatic fallback to **Groq (Llama 3.3 70B)**.

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: Version 18 or higher.
- **API Keys**: 
  - [Google Gemini API Key](https://aistudio.google.com/app/apikey) (Primary)
  - [Groq API Key](https://console.groq.com/keys) (Fallback - Optional but recommended)

### 2. Installation
```bash
# Clone the repository (if applicable)
# Install dependencies
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```bash
API_KEY=your_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here
```

### 4. Run Locally
```bash
# Start development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Production Build
To create a production-optimized bundle:
```bash
npm run build
npm run preview # Test the build locally
```

## 🛠 Features & Architecture

- **Multi-Persona Logic**: Tailors itineraries for Individuals, Agencies, and Creators.
- **Precision Grounding**: Uses `googleSearch` and `googleMaps` tools to verify landmarks and business hours.
- **Smart Fallback**: If Gemini hits a rate limit or quota error, the system automatically routes the request through Groq's Llama 3.3 70B model.
- **Glass-Morphism UI**: Built with React 19, Tailwind CSS, and Lucide Icons for a premium feel.

## 🤖 API Fallback Mechanism
The application follows a tiered execution strategy:
1. **Gemini (Primary)**: Attempts 2 retries on 429 (Rate Limit) or 5xx (Server) errors.
2. **Groq (Fallback)**: If Gemini fails persistently, the request is sent to Groq. 
   *Note: Fallback mode will generate the itinerary but will omit real-time Map grounding links.*

## 📄 License
© 2025 Sanchari Travel Engineering. All rights reserved.
