# 🏛️ NyayaVoice: AI-Powered Legal Assistant

**NyayaVoice** is a "Demo-Safe" simulated AI pipeline designed to provide legal assistance for rural settings. It leverages a multi-stage deterministic pipeline to simulate a real-world AI legal consultation, bridging the gap between voice input and verified legal advice.

---

## 🌟 Key Features

- **🚀 Automated AI Pipeline**: Real-time simulation of a 10-step legal analysis flow.
- **🎙️ Bilingual Voice Support**: Intelligent handling of Hindi and English queries catering to rural demographics.
- **🔐 Legal Verification Layer**: Cross-references AI-generated responses with an internal "Rule Book" (`legal_book.json`) to provide a confidence score.
- **❓ Active Clarification Engine**: Detects low-confidence queries and requests additional information in the source language.
- **✨ Premium Glassmorphism UI**: A high-fidelity, interactive interface designed for maximum visual impact during demos.

---

## 🛠️ Technology Stack

- **Frontend**: Vanilla HTML5, Modern CSS (Glassmorphism), JavaScript (ES6+).
- **Backend**: Node.js, Express.js.
- **Simulation Layer**: Deterministic logic simulating Sarvam AI (STT), Gemini (LLM), and RAG retrieval.
- **Aesthetics**: Google Fonts (Outfit & Inter), Custom SVG/CSS animations.

---

## 📂 Project Structure

```text
nyayavoice/
├── backend/
│   ├── server.js          # Entry point
│   ├── routes.js          # Pipeline Orchestrator
│   ├── validation.js      # Keyword-based validation
│   ├── rag.js             # Simulated Retrieval
│   ├── gemini.js          # Simulated LLM Responses
│   └── verification.js    # Legal Book Verification logic
├── data/
│   ├── legal_data.json    # RAG Context Source
│   └── legal_book.json    # Verified Legal Rule Book
├── frontend/
│   ├── index.html         # Main UI
│   └── bg.png             # UI Background Image
├── uploads/               # Input Audio Samples (WAV)
├── outputs/               # TTS Output Samples (MP3)
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher)
- A modern web browser (Chrome/Edge/Firefox)

### 2. Installation
Clone the project and install dependencies:
```bash
npm install
```

### 3. Setup Audio Cases
Ensure the following files are in their respective folders for the demo to work flawlessly:

**Input (uploads/):**
- `cheque_fraud_hindi.wav`
- `salary_issue_english.wav`
- `online_fraud_hindi.wav`
- `rent_issue_english.wav`
- `unclear_query.wav`

**Output (outputs/):**
- `output_cheque.mp3`
- `output_salary.mp3`
- `output_fraud.mp3`
- `output_rent.mp3`
- `output_unclear.mp3`

### 4. Run the Project
1. **Start the Backend:**
   ```bash
   node backend/server.js
   ```
2. **Launch the Frontend:**
   Open `frontend/index.html` in your browser.

---

## ⚖️ Legal Verification Logic

The system assigns a **Confidence Score** based on verification against the local `legal_book.json`:

- **Score >= 90% (High Confidence)**: The advice was found in the official rule book and is verified for usage.
- **Score < 40% (Low Confidence)**: The advice is unverified or the query was too vague; a warning is displayed.

---

## 👨‍💻 Developer Notes
This system is designed for high-stakes presentations where stability is paramount. The pipeline logic is deterministic, meaning it uses pre-defined mappings to ensure predictable and error-free execution during live demonstrations.

---

Developed with ❤️ for the **NyayaVoice** Legal Tech Initiative.
