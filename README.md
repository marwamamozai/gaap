````md
# GAAP – Guided AI-Assisted Journaling Application

## Final Project – CPSC 491

### Author
Marwa Mamozai

---

# Project Overview

GAAP (Guided AI-Assisted Journaling Application) is a multi-screen journaling and emotional reflection system developed using React Native, Expo Router, TypeScript, and AsyncStorage.

The purpose of the application is to transform traditional journaling into an interactive reflection experience by combining structured journaling, AI-style insight generation, mood tracking, behavioral analytics, and emotional pattern recognition.

Unlike standard journaling applications that only store text, GAAP analyzes user input to generate emotional summaries, detect recurring themes, and provide personalized reflective insights.

The application was designed with a strong focus on:
- self-awareness
- emotional reflection
- behavioral analysis
- guided journaling
- privacy
- clean and consistent UI/UX design

---

# Features

## Core Features
- Mood selection system
- Reflection mode selection
- Guided journaling prompts
- AI-style reflection generation
- Emotional summaries
- Theme extraction
- Suggested next steps
- Local data persistence
- Entry history system
- Dashboard analytics
- Behavioral insight generation
- Privacy mode toggle
- Multi-screen navigation

---

# Technologies Used

- React Native
- Expo Router
- TypeScript
- AsyncStorage
- JavaScript Logic Functions

---

# Application Architecture

The project is structured into multiple screens and components:

```bash
app/
│
├── index.tsx          # Home screen
├── mood.tsx           # Mood and reflection mode selection
├── journal.tsx        # Journal input and AI reflection generation
├── entries.tsx        # Stored journal entries and history
├── dashboard.tsx      # Analytics and behavioral insights
└── _layout.tsx        # Navigation system
```

---

# System Workflow

The system follows the workflow below:

1. User selects a mood and reflection mode
2. User writes a journal entry
3. AI-style logic processes the entry
4. Emotional insights are generated
5. Entry is stored locally
6. Dashboard analyzes behavioral patterns over time

The application creates a full pipeline from:
Input → Processing → Storage → Analysis → Output

---

# AI Reflection System

GAAP uses structured rule-based logic to simulate AI reflection behavior.

The AI reflection system:
- analyzes user text
- detects emotional keywords
- identifies recurring themes
- generates emotional summaries
- recommends reflective next steps

The system adapts based on selected modes:
- Reflective
- Supportive
- Analytical

Although the current implementation is rule-based, the architecture was intentionally designed to support future integration with real NLP or LLM APIs such as GPT.

---

# Dashboard Analytics

The dashboard system analyzes all stored entries to:
- calculate mood frequency
- detect recurring emotional patterns
- identify common themes
- generate behavioral insights
- encourage reflection consistency

The dashboard transforms journaling from passive storage into an analytical behavioral reflection system.

---

# Data Persistence

GAAP uses AsyncStorage to store entries locally on the device.

Stored data includes:
- journal entries
- moods
- reflection modes
- timestamps
- AI-generated insights

This allows the system to maintain user history across sessions without requiring external databases.

---

# UI/UX Improvements (80% → 100%)

The application underwent major improvements between the 80% and 100% implementation stages.

Enhancements included:
- full UI redesign
- consistent color palette
- improved visual hierarchy
- rounded modern layouts
- enhanced readability
- guided user flow
- cleaner navigation
- improved dashboard presentation
- more advanced insight generation
- expanded journaling prompts
- privacy mode implementation

These changes transformed the application from a functional prototype into a polished and cohesive system.

---

# How to Execute the Application

## 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

---

## 2. Start the Expo Development Server

Run the following command:

```bash
npm start
```

---

## 3. Open the Application

After the Expo server launches:

- Press `w` to open the application in a web browser

---

# Important Notes

- The application stores all data locally using AsyncStorage
- No external APIs or databases are required
- The AI system currently uses structured rule-based logic
- The architecture supports future AI model integration

---

# Future Improvements

Potential future enhancements include:
- GPT API integration
- cloud database storage
- user authentication
- advanced NLP sentiment analysis
- emotion visualization graphs
- exportable reports
- account synchronization
- personalized AI coaching

---

# Conclusion

GAAP successfully demonstrates how journaling can evolve from simple text storage into an intelligent emotional reflection system.

The project combines:
- guided user interaction
- AI-style processing
- behavioral analytics
- emotional insight generation
- clean UI/UX principles

to create a complete and scalable journaling platform.

---

# Author

Marwa Mamozai  
CPSC 491 – Final Project
````
