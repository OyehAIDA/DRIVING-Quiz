# SGI Hard Practice (40 Questions) — Node.js + Express

A small web app you can deploy to Railway. It shows 40 multiple-choice questions with a **Show Answer** button.

## Run locally
```bash
npm install
npm start
```
Open: http://localhost:3000

## Deploy to Railway
1. Create a GitHub repo and push this folder.
2. Railway → New Project → Deploy from GitHub Repo.
3. Select the repo. Railway will detect Node.
4. Ensure Start Command is `npm start`.
5. Deploy and open the Railway-provided URL.

## Edit questions
Update `data/questions.json`.
