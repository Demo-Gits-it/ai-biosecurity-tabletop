# AI–Biosecurity Governance Tabletop Exercise

A browser-based training game built from the Module 1 case studies. Players work through three country cases (India, Kenya, Mexico or Viet Nam) and then a shared international case (Case 4), which is decided by a vote in seminar sessions.

- `index.html`: the player page.
- `coordinator.html`: the coordinator page (create sessions, watch progress, run the Case 4 vote, download data).
- `cases.js`, `case2.js`, `case3.js`, `case4.js`: case content. Case 4 is a **placeholder** until the international case document arrives.
- `supabase/schema.sql`: the database setup script.
- `config.js`: your Supabase URL and public key.

The site is plain HTML, CSS and JavaScript, with no build step. Data is stored in **Supabase** (free plan).

---

## 1. Create the Supabase project (one time)

1. Go to <https://supabase.com>, sign up (free; GitHub sign-in works), and click **New project**.
2. Fill in:
   - **Name**: e.g. `biosecurity-tabletop`.
   - **Database password**: generate one and save it somewhere safe. The site doesn't need it, but you may need it later.
   - **Region**: the one closest to your participants (e.g. *South Asia (Mumbai)*).
   - **Plan**: Free.
3. Wait a minute or two for the project to finish setting up.

## 2. Create the tables and security rules

1. In the left sidebar, open **SQL Editor** and click **New query**.
2. Open `supabase/schema.sql` from this project, copy **all** of it, paste it into the editor, and click **Run**.
3. You should see *Success. No rows returned*. If you then open **Table Editor**, it should list `coordinators`, `sessions`, `participants`, `answers`, `case4_items`, `case4_votes`, `solo_players` and `solo_answers`.

Run the script only once. Running it again fails because the tables already exist.

## 3. Allow players to join without an account

Players don't create accounts. They get an anonymous sign-in, so the database knows whose answers are whose.

1. Go to **Authentication**, then **Sign In / Providers** (on some dashboards: **Providers**, or **Settings**).
2. Turn on **Allow anonymous sign-ins** and save.

## 4. Add coordinators

Only approved coordinators can create sessions. For each coordinator:

1. Go to **Authentication**, then **Users**, then **Add user**, then **Create new user**.
2. Enter their email and a password. Tick **Auto Confirm User**, then click **Create user**.
3. Open **SQL Editor** and run the query below, with their email in place of the example:

   ```sql
   insert into public.coordinators (user_id, email)
   select id, email from auth.users where email = 'coordinator@example.org';
   ```

To remove a coordinator: `delete from public.coordinators where email = 'coordinator@example.org';`

## 5. Connect the site

1. In Supabase, click **Connect** (top bar), or go to **Project Settings**, then **API Keys** / **Data API**.
2. Copy the **Project URL** (`https://xxxx.supabase.co`).
3. Copy the **anon** key (labelled *legacy*) or the **publishable** key (`sb_publishable_…`). Either works.
4. Paste both into `config.js`:

   ```js
   const SUPABASE_URL = "https://xxxx.supabase.co";
   const SUPABASE_ANON_KEY = "eyJ...";   // or "sb_publishable_..."
   ```

The anon/publishable key is designed to be public, and the row-level security rules protect the data. **Never** put the `service_role` / secret key in this project, and never commit it to GitHub.

## 6. Try it locally

Serve the folder rather than double-clicking the file:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000> (player) and <http://localhost:8000/coordinator.html> (coordinator).

A quick end-to-end check:

1. Sign in as a coordinator and click **Create a new session**. Note the code.
2. In a second browser window (or a private window), choose **Join a session**, enter the code, and play Cases 1–3.
3. The coordinator page shows the player and their progress. Click **Open Case 4**.
4. The player votes, with a reason for each choice. The coordinator clicks **Close voting round**.
5. Download the CSVs from the coordinator page.

---

## Running a seminar or webinar

1. **The day before**: open the Supabase dashboard. Free projects are **paused after 7 days without activity**; if yours is paused, click **Restore** / **Resume**. Restoring takes a few minutes.
2. Open the coordinator page, sign in, and click **Create a new session**. Show the code on screen.
3. Players open the site, click **Start**, choose **Join a session**, and enter the code, their name, email and country.
4. Watch progress on the coordinator page. Players who finish Cases 1–3 wait in a waiting room.
5. When the room is ready, click **Open Case 4**. Anyone still on Cases 1–3 joins Case 4 when they finish.
6. Players discuss, vote, and must write a reason for each choice. The tallies and reasons appear live for you.
7. Click **Close voting round**. Criteria with a clear winner are decided. Ties go to a **revote** between the tied options, and you close again until every criterion is decided.
8. Players then see the session's answers, the score against the model answer, and their final summary.
9. Download the data: participants, answers for Cases 1–3, Case 4 votes with reasons, and Case 4 results.

Solo players (who choose **Play alone**) are stored in separate tables (`solo_players`, `solo_answers`). Download them from the **Solo play data** buttons on the coordinator page.

You can also export any table from **Table Editor**: open the table and use **Export**, then **CSV**.

## What is stored

| Table | Contents |
|---|---|
| `participants` | Name, email, country, session, join time, time they finished Cases 1–3 |
| `answers` | Each Case 1–3 answer: case, criterion, chosen option, points, whether the hint was used, time |
| `case4_votes` | Each Case 4 vote: criterion, round, option, points, **reason**, time |
| `case4_items` | The session's decided Case 4 answer per criterion and how many rounds it took |
| `solo_players`, `solo_answers` | The same for solo play (Case 4 answers include the reason) |

Players see a consent notice before they start. Store exported CSVs securely, because they contain names and emails.

## Troubleshooting

- **"Anonymous sign-ins are disabled"**: do step 3.
- **"This account is not an approved coordinator"**: do step 4.3 for that email.
- **"permission denied for table …"**: re-run the *Grants* block at the end of `schema.sql`.
- **"Session code not found"**: check the code, and that the session hasn't moved on to Case 4. Players can only join while a session is in its Cases 1–3 stage.
- **Nothing loads or the site says "Not connected to a database"**: check `config.js`, and that the project isn't paused.

## Updating Case 4

Edit `case4.js`: replace `data` with the international case (same shape as a country entry in `case3.js`), and replace `criteria`/`bands` if its rubric differs. Then set `placeholder: false`.
