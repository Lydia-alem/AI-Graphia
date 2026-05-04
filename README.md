# AIInk - AI Handwriting Analysis for Kids 🖍️

AIInk is a fun, game-like platform that helps kids practice handwriting while providing a simulated analysis for potential dysgraphia indicators.

## 🚀 Features

- **Kid-Friendly UI**: Colorful, animated, and bouncy design.
- **Missions**: Gives kids a sentence to write and capture.
- **Camera Integration**: Capture handwriting directly from the browser or upload a file.
- **User Authentication**: Secure signup and login for progress tracking.
- **History**: View previous handwriting captures and analysis results.

## 🧱 Tech Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Security**: JWT for auth, bcrypt for password hashing.
- **File Handling**: Multer for image uploads.

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB installed and running locally.

### 2. Backend Setup
1. Open a terminal in the `server` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure MongoDB is running at `mongodb://127.0.0.1:27017/aiink`.
4. Start the server:
   ```bash
   npm start
   ```
   *The server will run on http://localhost:5000*

### 3. Frontend Setup
- Since the server serves the frontend as static files, you can access the app at:
  **http://localhost:5000**

## 📂 Project Structure
- `/client`: Frontend files (HTML, CSS, JS).
- `/server`: Backend API and models.
- `/server/uploads`: Folder where images are stored.

---
**Disclaimer**: This app is for educational and illustrative purposes. It does not provide medical diagnoses.
