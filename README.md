# University Event & Club Management

A practice starter with React + Vite frontend and Express backend.

## Requirements
- Node.js 20 LTS (or newer) and npm
- Internet connection for the first install

## Run on Windows
1. Extract this ZIP.
2. Open the extracted `university-event-club-management` folder.
3. Confirm `package.json` is visible directly inside this folder.
4. Click the File Explorer address bar, type `cmd`, and press Enter.
5. Run `npm install`
6. Copy `.env.example` and rename the copy to `.env` (optional for local practice).
7. Run `npm run dev`
8. Open http://localhost:5173

Keep the terminal window open while using the site. Press Ctrl+C in that terminal to stop it.

## Demo logins
- Admin: admin@university.edu / Admin123!
- Student: student@university.edu / Student123!

## Deploy to Render
1. Upload this extracted project to a GitHub repository.
2. In Render choose **New + → Web Service**, then connect the repository.
3. Runtime: Node. Build command: `npm install && npm run build`. Start command: `npm start`.
4. Add environment variable `JWT_SECRET` with a long random value.
5. Deploy. Open the Render URL after deployment completes.

## Important data-storage note
This starter stores practice data in `backend/data.json`. On Render, the normal filesystem is ephemeral, so changes can be lost on redeploy/restart. For persistent production data, connect a persistent disk (if available on your plan) or migrate to a managed database. Do not use the demo passwords or default JWT secret for a real public deployment.

## Scope
This is a learning/practice starter, not a production-ready university system. It includes demo login, event listing/registration, club listing/join requests, and admin event creation/deletion. It has not been deployed or independently production-tested.
