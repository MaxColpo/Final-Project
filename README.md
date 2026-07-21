# Project 4: Express Integration & Cloud Deployment

## Overview
This full-stack dashboard uses Node.js, Express, HTML, CSS, and JavaScript. The browser consumes live Express endpoints and allows users to create, complete, refresh, and delete dashboard items.

## Features
- GET `/api/items`
- POST `/api/items` with validation
- PATCH and DELETE routes as additional features
- `express.json()` middleware
- Request logging with method, URL, and timestamp
- Environment variable: `APP_NAME`
- Cloud port support: `process.env.PORT || 3000`
- Loading, error, and empty states
- Responsive cards, hover effects, and tooltips

## Local Setup
```bash
npm install
npm start
```
Open `http://localhost:3000`.

## Render Deployment
1. Upload the project to GitHub.
2. Create a Render Web Service and connect the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variable:
   - Key: `APP_NAME`
   - Value: `My Live Full-Stack Dashboard`
6. Select the free plan and deploy.
7. Open the public URL and test adding an item.

## Live URL
`[PASTE LIVE URL HERE]`

## Environment Variable
The server reads `process.env.APP_NAME`. When it is not configured, the fallback is `Student Task Dashboard`.

## Screenshots
Add these files to the `screenshots` folder before submitting:
- Live application with the full URL visible
- Render deployment page or deployment log

## Issues Encountered
Replace this section with your own experience. Example: The cloud platform assigned its own port, so the server was changed to use `process.env.PORT || 3000`. The `APP_NAME` setting was then added in Render and the service was redeployed.

## Submission Checklist
- index.html
- styles.css
- dashboard_project.js
- server.js
- package.json
- package-lock.json after `npm install`
- README.md
- Two screenshots
