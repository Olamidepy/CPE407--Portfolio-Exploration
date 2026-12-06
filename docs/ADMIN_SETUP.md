# Admin panel setup

The admin panel lives at `https://<site>/#/admin`. It needs two free services:
Supabase stores the content and handles sign-in, and Cloudinary stores the photos.
Until both are set up, the site keeps showing its built-in content and the admin
page says it is not connected.

## 1. Supabase project

1. Sign in at [supabase.com](https://supabase.com) and create a new project on the free plan.
   Pick a region close to Nigeria (for example West EU, London or Frankfurt) and keep the
   database password somewhere safe.
2. Open **SQL Editor**, then **New query**. Paste the whole of `supabase/schema.sql`.
   It already lists the emails of the two admins. To add another editor later, add a line
   with their email, then press **Run**.
3. Optional: run `supabase/seed.sql` the same way to store the current content in the
   database. The Overview page in the admin panel has a button that does the same.

## 2. Admin accounts

Admins sign in with a username and password. Each username belongs to the Supabase user
with the matching email, set in `src/admin/username.ts`.

| Username to type | Supabase user email |
| --- | --- |
| Adesoba | `ocadesoba@gmail.com` |
| Olamide | `inertia.stdio@gmail.com` |

1. Open **Authentication > Users > Add user > Create new user**.
2. Enter the email from the table, choose a password, and tick **Auto Confirm User**.
   Repeat for the second account. Usernames are not case sensitive.
3. Open **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**.
   Only the accounts you create can then sign in.

Passwords can be changed from the **Account** page in the admin panel. A forgotten password
can be reset from Supabase: open the user in **Authentication > Users** and send a password
recovery email. The link signs them in and opens the Account page, where they set a new
password. For the link to reach the site, set **Authentication > URL Configuration > Site URL**
to the live site address. To add an editor with a new username, add them to `src/admin/username.ts`
and to the admins table; anyone can also sign in by typing their full email.

## 3. Cloudinary upload preset

1. Sign in to Cloudinary, open **Settings > Upload > Upload presets**, then **Add upload preset**.
2. Set **Signing mode** to **Unsigned** and save. The preset in use is named `Adesoba`.
   The admin panel puts every upload in the `adesoba` folder itself.

An unsigned preset lets the admin panel upload photos without storing a secret in the site.
Anyone who finds the preset name could upload to the account, but nothing they upload appears
on the site unless an admin adds it. You can delete stray uploads in the Cloudinary Media Library.

To give the lecturer their own access to Cloudinary, use **Settings > Users > Invite user**.

## 4. Vercel environment variables

In Vercel, open the project, then **Settings > Environment Variables**, and add:

| Name | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase **Project Settings > API > Project URL** |
| `VITE_SUPABASE_ANON_KEY` | Supabase **anon public** key (or the **publishable** key) |
| `VITE_CLOUDINARY_CLOUD_NAME` | `qeb7mup6`, unless the photos move to another account |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | `Adesoba` (the default, so this one can be left out) |

Then open **Deployments**, pick the latest one and choose **Redeploy**. The variables are read
when the site is built, so a redeploy is needed after any change.

The anon key is safe in the browser: row level security in `schema.sql` allows anyone to read
the content but only signed-in admins to change it. Never put the **service_role** key in the site.

## 5. Use it

Open `/#/admin`, sign in with the username and password, and edit. Each page has a **Save changes** bar; nothing reaches the
live site until you press it. Visitors see the changes the next time they load a page.

## Adding photos

Photos can be added two ways, on the Photos page or in any photo box:

- **From the computer:** drag photos in or click to choose. Files up to 25 MB are accepted.
  Before upload the browser shrinks each photo to at most 2400 pixels on its longest side and
  re-saves it as a JPEG, so a 12 MB phone photo usually uploads as about 1 MB. Cloudinary then
  serves each visitor a resized, compressed copy (`f_auto,q_auto`), which keeps pages fast.
- **By link:** paste the link of a photo, for example one copied from the Cloudinary Media
  Library. Links to this Cloudinary account are resized like uploads. Links to other sites are
  shown as they are, so use them only for photos that are already small. This works even
  before the upload preset is set up.

## Good to know

- **Free plan pausing.** Supabase pauses free projects after a week with no activity. The site
  keeps working from the built-in content and the last copy each visitor's browser saved; open
  the Supabase dashboard and press **Restore** to wake it.
- **Deleting a photo** removes it from the site. The file stays in Cloudinary, where it can be
  deleted from the Media Library.
- **Local development.** Copy `.env.example` to `.env.local`, fill in the values, and run `npm run dev`.
