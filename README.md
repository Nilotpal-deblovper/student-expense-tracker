# Student Expense Tracker

A full-stack, responsive web application for students to track their expenses. Built with Vanilla JS, HTML, CSS, Node.js, Express, and MongoDB.

## Project Structure
- `frontend/`: Contains the UI built with HTML, CSS, and Vanilla JavaScript.
- `backend/`: Contains the Express server and MongoDB integration.

---

## 1. Local Setup Instructions

### Prerequisites
- Node.js installed on your machine
- MongoDB Atlas account (free tier)

### Install Dependencies
Navigate to the backend folder and install the required NPM packages:
```bash
cd backend
npm install
```

---

## 2. Running the Application

### Start the Backend
You must create a `.env` file in the `backend/` directory first (see MongoDB section below).

```bash
cd backend
npm start
# OR
npm run dev
```
The server will run on `http://localhost:5000`.

### Start the Frontend
Simply open `frontend/index.html` in any modern web browser.
*Note: If you use an extension like "Live Server" in VS Code, right-click `index.html` and select "Open with Live Server".*

---

## 3. MongoDB Atlas Setup Instructions

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up/log in.
2. Click **Create a Cluster** (Select the Free "M0" tier).
3. Once created, click **Connect**.
4. Set up a Database User (create a username and password). *Remember these!*
5. Set up Network Access: Allow access from anywhere (`0.0.0.0/0`) or just your current IP.
6. Choose **Connect your application** and copy the connection string.
7. Open the `.env` file in the `backend/` folder and paste the string.
   - Replace `<username>` with your database username.
   - Replace `<password>` with your database password (remove the `< >` symbols).
   - *Example:* `mongodb+srv://admin:MySecretPassword@cluster0.abcde.mongodb.net/student-expense-tracker?retryWrites=true&w=majority`

---

## 4. GitHub Upload Steps

1. Create a new empty repository on GitHub.
2. Open your terminal in the root `student-expense-tracker` folder.
3. Run the following commands:
```bash
git init
git add .
git commit -m "Initial commit - Student Expense Tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```
*Note: Make sure to add a `.gitignore` file in your backend folder with `node_modules/` and `.env` so you don't upload your secrets!*

---

## 5. Deployment Steps

### Backend Deployment (Render)
1. Go to [Render](https://render.com/) and create an account.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.
4. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Go to **Environment Variables** and add:
   - Key: `MONGO_URI`, Value: (Your MongoDB Connection String)
   - Key: `PORT`, Value: `5000`
6. Click **Create Web Service**. Wait for it to deploy.
7. *Important:* Copy the new URL Render gives you (e.g., `https://your-backend.onrender.com`).

### Frontend Deployment (Netlify)
1. Before deploying, open `frontend/script.js` and change `API_URL`:
   - *From:* `const API_URL = 'http://localhost:5000/expenses';`
   - *To:* `const API_URL = 'https://your-backend.onrender.com/expenses';` (Use your actual Render URL).
2. Commit and push this change to GitHub.
3. Go to [Netlify](https://www.netlify.com/) and log in.
4. Click **Add new site** -> **Import an existing project**.
5. Connect to GitHub and select your repository.
6. Settings:
   - Base directory: `frontend`
   - Build command: (Leave blank)
   - Publish directory: `frontend`
7. Click **Deploy site**.

Your Student Expense Tracker is now live on the internet!
