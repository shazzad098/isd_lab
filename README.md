# Sentient AI - Smart Attendance & Behavior Dashboard

Sentient AI is a minimalist, AI-powered monitoring dashboard designed for academic and corporate environments. It tracks real-time attendance via Face ID and analyzes student behavior/emotions using AI-calculated focus metrics.

## ✨ Key Features

* **Intelligent Dashboard**: Displays real-time attendance trends, average class attention scores, and anomalous engagement alerts using interactive charts.
* **Behavior & Emotion Tracking**: Analyzes class sentiments (Focused, Neutral, Distracted, Confused) and individual student behavior profiles.
* **Attendance Ledger**: A detailed log of check-ins featuring timestamps, status (Present, Late, Absent), and authentication methods (Face ID or Manual).
* **Performance Analytics**: Correlates attendance rates with concentration levels and grades to provide AI-driven quarterly insights and recommendations.
* **Student Management**: Comprehensive list of students with consistent/needs attention status indicators and individual attention score trends.
* **AI Configuration**: Customizable distraction sensitivity and real-time alert notifications for focus drops.

## 🛠 Tech Stack

* **Framework**: [React 19](https://react.dev/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Build Tool**: [Vite](https://vitejs.dev/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Charts**: [Recharts](https://recharts.org/)

## 🚀 Getting Started

### Prerequisites
* Node.js installed on your system.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <your-repo-url>
    cd sentient-dashboard
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure API Key**:
    Set your `GEMINI_API_KEY` in the `.env.local` file to enable AI features.

4.  **Run Locally**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000`.

## 📂 Project Structure

* `/components`: Reusable UI elements like `StatsCard`, `Sidebar`, and `Header`.
* `/pages`: Main application views including `Dashboard`, `Attendance`, `Behavior`, and `Reports`.
* `/types.ts`: Centralized TypeScript interfaces for Students and Attendance records.
* `/constants.tsx`: Mock data and distribution configurations for the dashboard.

---
*Note: This project is configured to request camera permissions for AI-based monitoring features.*
