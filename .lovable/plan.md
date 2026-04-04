

# Move Hosting to Vercel via GitHub Repo

This is a configuration guide — no code changes are needed in the Lovable project itself.

## Steps to Deploy on Vercel

### 1. Ensure GitHub Repo is Synced
Your repo at `https://github.com/Jaystring20/thefitnessreligioncompany` should already have the latest code from Lovable's GitHub sync.

### 2. Import Project on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **"Add New → Project"**.
3. Select the `thefitnessreligioncompany` repository.
4. Vercel will auto-detect **Vite** as the framework.
5. Set these build settings (Vercel usually auto-detects them):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### 3. Add Environment Variables
In the Vercel project settings → **Environment Variables**, add:

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://kmdsgyzgyfagkevrhtof.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your anon key (the one in your `.env`) |
| `VITE_SUPABASE_PROJECT_ID` | `kmdsgyzgyfagkevrhtof` |

### 4. Configure SPA Routing
Create a `vercel.json` file in the project root so client-side routes (like `/admin-login`, `/challenge`) work on page refresh:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This is the **one file change** needed in the codebase.

### 5. Connect Custom Domain on Vercel
1. In your Vercel project → **Settings → Domains**.
2. Add `thefitnessreligioncompany.com.ng` and `www.thefitnessreligioncompany.com.ng`.
3. Update DNS at your registrar:
   - **A Record** `@` → `76.76.21.21` (Vercel's IP)
   - **CNAME** `www` → `cname.vercel-dns.com`
4. Remove the old Lovable A records pointing to `185.158.133.1`.
5. Vercel will auto-provision SSL.

### 6. Remove Domain from Lovable
In Lovable **Project Settings → Domains**, remove the custom domain entry (if not already removed) to avoid conflicts.

## Summary of Changes

| What | Action |
|---|---|
| **New file**: `vercel.json` | SPA rewrite rule for client-side routing |
| **Vercel dashboard** | Import repo, add env vars, connect domain |
| **DNS registrar** | Update A/CNAME records to point to Vercel |
| **Lovable** | Remove custom domain from project settings |

After deployment, every push to your GitHub repo will auto-deploy on Vercel.

