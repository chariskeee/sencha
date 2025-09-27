# Sencha: University Community Hobby & Item Swap

This project is a full-stack web application for university students to swap items, hobbies, and services. It features a React frontend and a Node.js/Express backend with MongoDB Atlas.

Demo Video: https://www.youtube.com/watch?v=NPdgJ998_9c
---

## Prerequisites
- **Node.js** (v18+ recommended)
- **npm** (comes with Node.js)
- **MongoDB Atlas** account (or use the provided connection string)

---

## Project Structure
```
sencha/
  backend/      # Node.js/Express API
  frontend/     # React app
  README.md     # This file
```

---

## 1. Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   - Create a `.env` file in the `backend/` folder:
     ```env
     MONGODB_URI="<your-mongodb-uri>"
     DB_NAME="sencha"
     GOOGLE_API_KEY=xxx
     JWT_SECRET="sencha100299"
     ```
   - Example (provided):
     ```env
     MONGODB_URI="mongodb+srv://jasminehweeying_db_user:GY0vySzDM1iwoa3p@sencha.bitltkd.mongodb.net/?retryWrites=true&w=majority&appName=sencha"
     DB_NAME="sencha"
     GOOGLE_API_KEY=xxx
     JWT_SECRET="sencha100299"
     ```

---

### LangChain & Gemini Model Integration
- The backend is set up for integration with [LangChain](https://js.langchain.com/docs/) and the [Google Gemini model](https://ai.google.dev/gemini-api/docs).
- To enable Gemini-powered features (such as AI-powered search or recommendations), set your `GOOGLE_API_KEY` in the `.env` file.
- If you do not wish to use Gemini/AI features, you can leave `GOOGLE_API_KEY` unset, and the rest of the app will function normally.

---

3. **Start the backend server:**
   ```bash
   npm run dev
   ```
   - The backend will run on [http://localhost:3001](http://localhost:3001)

---

## 2. Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the frontend dev server:**
   ```bash
   npm run dev
   ```
   - The frontend will run on [http://localhost:5173](http://localhost:5173)

---

## 3. Usage
- Open [http://localhost:5173](http://localhost:5173) in your browser.
- Marketplace listings are powered by the backend. Other features (conversations, profiles, etc.) currently use local frontend data/models.

---

## 4. API Testing
- Use the `backend/api.http` file with the [REST Client VS Code extension](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) to test backend endpoints.

---

## 5. Notes
- If you change the backend port, update the frontend API base URL in `frontend/src/services/api.js`.
- For production, set up environment variables and secure credentials properly.

---

## 6. Scripts
- **Backend:**
  - `npm run dev` — Start backend with nodemon (auto-reloads on changes)
  - `node index.js` — Start backend normally
- **Frontend:**
  - `npm run dev` — Start React dev server
