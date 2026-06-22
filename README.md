# Terminal AI Chat System using Groq & Gemini

## Overview

This is a terminal-based AI chatbot built using Node.js. The chatbot can communicate with both Groq and Gemini models. It supports model switching, automatic fallback, and error handling.

## Features

* Terminal Chat Interface
* Groq Integration
* Gemini Integration
* Model Switching
* Automatic Fallback System
* Environment Variables
* Error Handling
* Help Command
* Clear Screen Command

## Project Structure

project/

├── services/

│   ├── groq.js

│   └── gemini.js

├── utils/

│   └── fallback.js

├── index.js

├── .env

├── package.json

└── README.md

## Installation

Install dependencies:

npm install

## Environment Variables

Create a .env file and add:

GROQ_API_KEY=your_groq_api_key

GEMINI_API_KEY=your_gemini_api_key

## Run the Project

node index.js

## Commands

/groq → Switch to Groq

/gemini → Switch to Gemini

/help → Show available commands

/clear → Clear terminal

/exit → Exit chatbot

## Fallback Logic

If the selected model fails due to an API error or network issue, the chatbot automatically switches to the other model and generates a response.

Example:

Groq Selected

↓

Groq Fails

↓

Switch to Gemini

↓

Response Generated

## Technologies Used

* Node.js
* Groq SDK
* Google Gemini API
* dotenv
* readline

## Learning Outcomes

* LLM API Integration
* Async JavaScript
* Environment Variables
* Model Switching
* Fallback Architecture
* Git & GitHub Workflow