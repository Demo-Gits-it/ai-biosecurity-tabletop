# AI–Biosecurity Governance Tabletop Exercise

A browser-based training exercise on AI and biosecurity governance. Players take one of four country scenarios (India, Kenya, Mexico or Vietnam), work through three cases, then decide a shared international case together by vote.

- **Play**: <https://demo-gits-it.github.io/ai-biosecurity-tabletop/>
- **Coordinator page**: <https://demo-gits-it.github.io/ai-biosecurity-tabletop/coordinator.html>

All scenarios are fictional composites. The exercise contains no pathogen engineering, laboratory procedures or operationally sensitive details.

## Contents

1. [How the exercise works](#how-the-exercise-works)
2. [Design](#design)
3. [Running a seminar or webinar](#running-a-seminar-or-webinar)
4. [Saved versions and going back](#saved-versions-and-going-back)
5. [Project files](#project-files)
6. [Setting up the database (Supabase)](#setting-up-the-database-supabase)
7. [What is stored](#what-is-stored)
8. [Changing the content](#changing-the-content)
9. [Troubleshooting](#troubleshooting)

---

## How the exercise works

| Step | What happens |
|---|---|
| Start | The player enters their name, email and country, and chooses **Join a session** (with a code) or **Play alone** |
| Cases 1–3 | For each case: read the scenario, then pick an answer for six decision areas. A hint is available, but using it caps that area at 1 point |
| Scoring | Each area scores 0, 1 or 2 points (12 per case). The model decision brief is shown after the score |
| Case 4 | The international case. In a session, players wait until the coordinator opens it, then vote. Each vote needs a written reason. A tie goes to a revote |
| Summary | Total out of 48, a message based on the score, and the areas to revisit |

A row of numbered steps at the top of every case shows where the player is (Case 1 to 4). After each case, a ring shows the score out of 12 and a bar shows each decision area: green for 2 points, amber for 1, empty for 0.

## Design

The look is called **Field guide**: a light, cool grey background, white panels, one teal accent colour (`#0f766e`) and the Figtree font from Google Fonts. All colours are set at the top of `style.css`, so changing `--accent` there changes the accent everywhere. The previous design is saved as `v0.1.0` (see below).

## Running a seminar or webinar

1. **The day before**: open the Supabase dashboard. Free projects are **paused after 7 days without activity**. If yours is paused, click **Restore**; it takes a few minutes.
2. Open the coordinator page, sign in, and click **Create a new session**. Show the code on screen.
3. Players open the site, click **Start**, choose **Join a session**, and enter the code, their name, email and country.
4. Watch progress on the coordinator page. Players who finish Cases 1–3 wait in a waiting room.
5. When the room is ready, click **Open Case 4**. Anyone still on Cases 1–3 joins Case 4 when they finish.
6. Players discuss and vote, with a reason for each choice. Your page shows only the live vote counts for each option, so it stays readable with a large room. The written reasons are not shown on screen; download them afterwards with **Case 4 votes and reasons (CSV)**.
7. Click **Close voting round**. Areas with a clear winner are decided; ties go to a revote between the tied options. Close again until everything is decided.
8. Players then see the session's answers, the score against the model answer, and their summary.
9. Download the data (CSV buttons on the coordinator page). Exported files contain names and emails, so store them securely and never upload them to GitHub.

Players need an internet connection throughout.

## Saved versions and going back

Every working version of the site is saved on GitHub with a version name (a *tag*). You can see them all under **Releases** on the repository page.

| Version | What it is |
|---|---|
| `v0.1.0` | First working version: Cases 1–3, Case 4 placeholder with voting, Supabase connected, original design |
| `v0.2.0` | New "Field guide" design: progress steps, score ring, score bars, restyled pop-up and coordinator page. Same features and data as v0.1.0 |
| `v0.2.1` | Players' reasons hidden from the coordinator's live view (still in the CSV); "Viet Nam" changed to "Vietnam" across the site and database; hint warning added under "Your decision"; warning reads "Using a hint caps that decision at 1 point", with a round icon |

The project is still in development, so versions start at 0. Version 1.0.0 will be the first final build. The last number goes up for small fixes (v0.2.1, v0.2.2), the middle number for bigger changes such as a new design or the real Case 4 (v0.3.0).

### Download an old version

Open **Releases**, pick the version, and click **Source code (zip)**. This only gives you a copy; the live site does not change.

### Put an old version back on the live site

Run these in PowerShell inside the project folder. Replace `v0.1.0` with the version you want.

```powershell
git checkout v0.1.0 -- .
```

```powershell
git commit -m "Go back to v0.1.0"
```

```powershell
git push
```

GitHub Pages updates the live site within a minute or two. This adds a new step to the history rather than deleting anything, so the newer version is still there if you change your mind. Files that were added after that version stay in the folder; delete them by hand if they get in the way.

### Save a new version

When the site is in a state you want to keep:

```powershell
git tag -a v0.2.2 -m "Short description of this version"
```

```powershell
git push origin v0.2.2
```

Then add a row to the table above.

## Project files

| File | Purpose |
|---|---|
| `index.html`, `app.js` | The player page |
| `coordinator.html`, `coordinator.js` | The coordinator page: sessions, progress, Case 4 vote, data downloads |
| `cases.js`, `case2.js`, `case3.js`, `case4.js` | Case content. Case 4 is a placeholder until the international case is added |
| `style.css` | The design for both pages (colours, fonts, layout) |
| `db.js` | Database connection and CSV export helpers |
| `config.js` | Supabase project URL and public key |
| `supabase/schema.sql` | Database tables and security rules |

The site is plain HTML, CSS and JavaScript with no build step, hosted free on GitHub Pages. Data is stored in Supabase (free plan).

## Setting up the database (Supabase)

This project is already connected. These steps are for setting up a new database from scratch.

### 1. Create the project

1. Go to <https://supabase.com>, sign up (free), and click **New project**.
2. Choose a name, generate a database password (keep it in a password manager; the site doesn't need it), the region closest to your participants, and the **Free** plan.
3. Wait a minute or two for it to finish.

### 2. Create the tables

1. Open **SQL Editor**, then **New query**.
2. Paste in all of `supabase/schema.sql` and click **Run**. You should see *Success. No rows returned*.

Run it only once; a second run fails because the tables already exist.

### 3. Allow anonymous sign-ins

Players don't create accounts; they get an anonymous sign-in so their answers stay separate.

Go to **Authentication**, then **Sign In / Providers**, turn on **Allow anonymous sign-ins**, and save.

### 4. Add coordinators

Only approved coordinators can create sessions. For each one:

1. **Authentication**, then **Users**, then **Add user**, then **Create new user**. Enter the email and a password, tick **Auto Confirm User**, and create.
2. In **SQL Editor**, run:

   ```sql
   insert into public.coordinators (user_id, email)
   select id, email from auth.users where email = 'coordinator@example.org';
   ```

To remove one: `delete from public.coordinators where email = 'coordinator@example.org';`

### 5. Connect the site

Copy the **Project URL** and the **publishable** key (`sb_publishable_…`) from **Project Settings**, then **API Keys**, into `config.js`:

```js
const SUPABASE_URL = "https://xxxx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_...";
```

The publishable key is meant to be public; the security rules protect the data. **Never** put the `service_role` or secret key in this project.

### Try it on your computer

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000> and <http://localhost:8000/coordinator.html>.

## What is stored

| Table | Contents |
|---|---|
| `participants` | Name, email, country, session, join time, time they finished Cases 1–3 |
| `answers` | Each Case 1–3 answer: case, decision area, chosen option, points, whether the hint was used |
| `case4_votes` | Each Case 4 vote: decision area, round, option, points, reason |
| `case4_items` | The session's decided Case 4 answer per decision area, and how many rounds it took |
| `solo_players`, `solo_answers` | The same for people who play alone |

Players agree to a consent notice before they start.

### Clearing test data

To remove a test session (replace the code), run in **SQL Editor**:

```sql
delete from case4_votes  where session_id in (select id from sessions where code = '894001');
delete from case4_items  where session_id in (select id from sessions where code = '894001');
delete from answers      where participant_id in (select p.id from participants p join sessions s on s.id = p.session_id where s.code = '894001');
delete from participants where session_id in (select id from sessions where code = '894001');
delete from sessions     where code = '894001';
```

## Changing the content

- **Case 4**: in `case4.js`, replace `data` with the international case (same shape as a country entry in `case3.js`), replace `criteria` and `bands` if its rubric differs, and set `placeholder: false`.
- **Cases 1–3**: edit the matching `case*.js` file. Each decision area needs exactly one 2-point option.

Save a new version (see above) before big changes.

## Troubleshooting

| Message | Fix |
|---|---|
| "Anonymous sign-ins are disabled" | Turn them on (setup step 3) |
| "This account is not an approved coordinator" | Add the email to `coordinators` (setup step 4) |
| "permission denied for table …" | Re-run the *Grants* block at the end of `schema.sql` |
| "Session code not found" | Check the code. Players can only join while the session is still on Cases 1–3 |
| Nothing loads, or "Not connected to a database" | Check `config.js`, and that the Supabase project isn't paused |

## Known limitations

- Refreshing the page mid-game starts the player again from Case 1.
- Case 4 uses Case 3 content as a placeholder.
- The case content should be reviewed by a subject expert before wider use.

