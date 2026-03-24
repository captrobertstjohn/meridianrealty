# GitHub Setup Guide — Meridian Realty

Follow these steps exactly, in order. No coding experience needed.

---

## Step 1 — Install Git on Your Computer

### Windows:
1. Go to https://git-scm.com/download/win
2. Download and run the installer
3. Click **Next** through all steps (defaults are fine)
4. Open **Git Bash** from your Start menu — this is your terminal

### Mac:
1. Open **Terminal** (search "Terminal" in Spotlight)
2. Type: `git --version`
3. If not installed, macOS will prompt you to install it automatically

---

## Step 2 — Create a GitHub Account

1. Go to https://github.com
2. Click **Sign up**
3. Enter your email, create a password, choose a username
4. Verify your email address

---

## Step 3 — Create a New Repository on GitHub

1. Log in to GitHub
2. Click the **+** icon (top right) → **New repository**
3. Fill in:
   - **Repository name:** `meridian-realty`
   - **Description:** `Meridian Realty Group website`
   - **Visibility:** Public ✅ (required for free Vercel deploys)
   - **Do NOT** check "Add a README" (we already have one)
4. Click **Create repository**
5. Leave this page open — you'll need the URL shown

---

## Step 4 — Configure Git (One Time Only)

Open **Git Bash** (Windows) or **Terminal** (Mac) and run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

Use the same email as your GitHub account.

---

## Step 5 — Push Your Site to GitHub

In Git Bash / Terminal, navigate to your `meridian` folder:

```bash
# Windows example:
cd C:/Users/YourName/Downloads/meridian

# Mac example:
cd ~/Downloads/meridian
```

Then run these commands **one by one**:

```bash
git init
```
```bash
git add .
```
```bash
git commit -m "Initial launch — Meridian Realty"
```
```bash
git branch -M main
```
```bash
git remote add origin https://github.com/YOUR_USERNAME/meridian-realty.git
```
> ⚠️ Replace `YOUR_USERNAME` with your actual GitHub username

```bash
git push -u origin main
```

When prompted:
- **Username:** your GitHub username
- **Password:** use a **Personal Access Token** (not your password) — see below

---

## Step 5b — Create a Personal Access Token (GitHub Password Replacement)

GitHub no longer accepts passwords in the terminal. Create a token:

1. GitHub → click your **profile photo** (top right) → **Settings**
2. Scroll down → **Developer settings** (bottom left)
3. **Personal access tokens** → **Tokens (classic)**
4. Click **Generate new token (classic)**
5. Note: `Meridian Realty Deploy`
6. Expiration: **No expiration** (or 1 year)
7. Check the **`repo`** scope checkbox
8. Click **Generate token**
9. **Copy the token immediately** — you won't see it again
10. Use this token as your "password" when Git asks

---

## Step 6 — Connect GitHub to Vercel

1. Go to https://vercel.com and click **Sign Up**
2. Choose **Continue with GitHub** — this links both accounts
3. Click **Add New Project**
4. You'll see your GitHub repos listed — click **Import** next to `meridian-realty`
5. Configure project:
   - **Framework Preset:** Other
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** (leave empty)
   - **Output Directory:** (leave empty)
6. Click **Deploy**

✅ Your site is live in ~30 seconds at `https://meridian-realty.vercel.app`

---

## Step 7 — Every Future Update (How to Push Changes)

Whenever you edit your site files, push updates like this:

```bash
cd path/to/meridian

git add .
git commit -m "Describe what you changed"
git push
```

Vercel automatically detects the push and re-deploys your site within 30 seconds.

---

## Step 8 — Add a Custom Domain on Vercel

1. Vercel Dashboard → your project → **Settings** → **Domains**
2. Click **Add Domain** → enter `meridianrealty.com`
3. Vercel gives you DNS records to add at your registrar:

```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

4. Add those records at wherever you bought your domain (Namecheap, GoDaddy, etc.)
5. Wait 10–48 hours for DNS to propagate
6. Vercel auto-provisions free HTTPS/SSL ✅

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `git: command not found` | Reinstall Git, restart terminal |
| `Permission denied` | Use Personal Access Token as password |
| `remote origin already exists` | Run `git remote remove origin` then re-add |
| Pages show 404 on Vercel | Check `vercel.json` is in root folder |
| Site looks broken | Make sure folder structure matches README |
| Push rejected | Run `git pull origin main --allow-unrelated-histories` first |

---

## Your Repository URL

After setup, your code lives at:
```
https://github.com/YOUR_USERNAME/meridian-realty
```

Your live site:
```
https://meridian-realty.vercel.app
```

---

*Need help? Open an issue on your GitHub repo or contact your developer.*
