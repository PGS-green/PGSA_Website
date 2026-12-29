# Admin portal setup

The portal is at `/admin`. Admins can add, edit, hide, reorder and delete projects and
vacancies. Do these steps once.

1. **Create a project** at supabase.com, ideally in an account PGSA owns. Pick a region
   close to India, such as Mumbai.
2. **Create the tables.** Open **SQL Editor**, paste all of
   `supabase/migrations/20261229000000_admin_portal.sql` and press **Run**. This also adds
   the projects already on the website. It works on a new project and on the one set up in
   August 2026, whose tables are kept as `projects_old` and `admins_old`. The result lists
   who can sign in; if the right person is there, skip step 4.
3. **Turn off public sign-up.** In **Authentication → Sign In / Providers**, switch off
   **Allow new users to sign up**.
4. **Add an admin.** In **Authentication → Users → Add user**, enter their email and a
   strong password, and tick **Auto Confirm User**. Then run this in the SQL Editor with
   their email. It should report one row.

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'name@example.com'
   returning user_id;
   ```

5. **Connect the website.** In Vercel, open the project's **Settings → Environment
   Variables** and set these for Production and Preview, replacing any old values:

   | Name | Where to find it in Supabase |
   |---|---|
   | `VITE_SUPABASE_URL` | Project URL |
   | `VITE_SUPABASE_PUBLISHABLE_KEY` | Settings → API Keys → Publishable key |

   Never use the **secret** or `service_role` key here: everything named `VITE_` is public.
   For local work, put the same two lines in `.env.local`.
6. **Redeploy** in Vercel, then sign in at `/admin`.

## Good to know

- Adding a user is not enough to give access. Only people in the `admins` table can change
  anything, and the database enforces this itself.
- To remove an admin, delete their user in **Authentication → Users**.
- To reset a password, update it for that user in the Supabase dashboard.
- Supabase pauses free projects after about a week without activity. While it is paused the
  website shows the projects built into `src/data.js`, and Careers asks people to email.
  Restore it from the Supabase dashboard, or use a paid plan to avoid pauses.
- Homepage rows, team members and page text are not part of the portal.
