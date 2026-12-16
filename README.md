# Pydinfinity Solutions LLP Website

React (Vite) front end + Node.js (Express) API + MySQL.

```
pyd-website/
  client/   React app (pages, components, styles, photos, logo)
  server/   Express API (contact form, newsletter) + MySQL
```

## Run (development)

1. Start MySQL (XAMPP Control Panel -> Start MySQL). Default XAMPP login is `root` with no password.
2. First time only: `npm run install:all`
3. `npm run dev`
4. Open http://localhost:5173

The API runs on http://localhost:5000. The database `pyd_website` and its tables are created automatically on first start (`server/schema.sql` is there for reference).
If MySQL is not running, the API still works and saves messages to `server/data/*.json` instead.

## Database settings

Copy `server/.env.example` to `server/.env` and edit if your MySQL user or password differs.

View messages: `SELECT * FROM pyd_website.contact_messages ORDER BY id DESC;`

## Production

`npm run build` then `npm start`. The Node server serves the built React app and the API on http://localhost:5000.

## Where to change content

- `client/src/data.js`: phone, email, address, social links, services, projects, jobs, testimonials
- `client/src/assets/logo.jpg`: logo
- `client/src/assets/img/`: photos (replace with your own team and project photos, same file names)

## Accounts and job applications

- Anyone can browse the site. To apply for a job, a visitor must **register** (name, email, 10-digit mobile, password) and sign in.
- Careers -> Apply now opens the application form in the same tab: contact details, experience, notice period, resume upload (PDF/DOC/DOCX, max 5 MB). One application per job per user.
- Signed-in users see an avatar menu (My applications, Sign out) instead of the Sign in button.
- Resumes are saved in `server/uploads/resumes/`; application details are in MySQL table `job_applications`.
  View them: `SELECT id, job_title, full_name, email, phone, experience_years, resume_file, created_at FROM pyd_website.job_applications ORDER BY id DESC;`

### Enable "Continue with Google" (Google account chooser popup)

1. Open https://console.cloud.google.com/ and create a project.
2. APIs & Services -> OAuth consent screen: set up (External), add your app name and email.
3. APIs & Services -> Credentials -> Create credentials -> OAuth client ID -> Web application.
4. Add Authorized JavaScript origins: `http://localhost:5173` (and your real domain when you go live).
5. Copy the Client ID into `server/.env` as `GOOGLE_CLIENT_ID=...` and restart the server.

Until the Client ID is set, the Google button is hidden and email + password sign-in works.
