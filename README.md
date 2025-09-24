# Monopoly Online App

This is a full-stack, production-ready implementation of the classic Monopoly board game, built with React and a Manifest-powered backend.

## Features

- **User Authentication**: Secure user registration and login.
- **Game Lobbies**: Create new games or join existing ones from the dashboard.
- **Online Multiplayer**: Play with friends in real-time.
- **Interactive Game Board**: A visual representation of the game board with player tokens.
- **Turn-Based Gameplay**: A simple, automated system for managing player turns.
- **Fully Responsive**: Play on any device, from desktop to mobile.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- A running instance of the Manifest backend generated from the provided `manifest.yml`.

### Frontend Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root of the project and add the following:
    ```
    VITE_API_URL=https://no-code-platform-backend-for-generated.onrender.com/api
    VITE_APP_ID=MonopolyApp
    ```
    Replace the URL with your actual Manifest backend URL if it's hosted elsewhere.

3.  **Run the Development Server**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## How to Play

1.  **Register/Login**: Create an account or sign in.
2.  **Dashboard**: You'll be taken to the game lobby dashboard.
3.  **Create or Join**: Create a new game room or join an existing one from the list.
4.  **Lobby**: Wait for other players to join. The game host can start the game once there are at least 2 players.
5.  **Play**: The game begins! Roll the dice when it's your turn and manage your properties.
