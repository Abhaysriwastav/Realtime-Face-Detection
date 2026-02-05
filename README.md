# Real-Time Emotion Detection Dashboard

A modern, real-time emotion detection application that analyzes webcam feed using deep learning and visualizes the results on a live dashboard.

![Project Banner](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070)

## 🚀 Features

-   **Real-Time Detection**: Uses **DeepFace** (VGG-Face) for high-accuracy facial emotion recognition.
-   **Live Streaming**: Low-latency video processing via **WebSockets**.
-   **Interactive Dashboard**: Built with **React** and **Recharts** to visualize emotion trends over time.
-   **Modern UI**: Sleek, glassmorphism-inspired design using **TailwindCSS**.
-   **Stats Panel**: Displays the dominant emotion and confidence score in real-time.

## 🛠️ Tech Stack

-   **Backend**: Django, Django Channels, Daphne (ASGI)
-   **AI/ML**: DeepFace, TensorFlow/Keras, OpenCV
-   **Frontend**: React, Vite, TailwindCSS, Lucide Icons
-   **Communication**: WebSockets (ws://)

## 📦 Installation

### Prerequisites
-   Python 3.10+
-   Node.js 18+

### 1. Backend Setup (Django)

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the ASGI server
daphne -p 8000 emotion_dashboard.asgi:application
```
*Note: The first run will download DeepFace weights (~500MB). Please wait for it to complete.*

### 2. Frontend Setup (React)

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🖥️ Usage

1.  Ensure both Backend (`daphne`) and Frontend (`npm run dev`) servers are running.
2.  Open your browser to the URL shown in the frontend terminal (default: `http://localhost:5173`).
3.  Grant camera permissions when prompted.
4.  The dashboard will start displaying your live video feed and analyzing emotions!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source.
