# Nexora Branding Preview

Upload a photo of a shop, describe the branding you want to see, and get
an AI-generated preview of that branding applied to the real photo.

You already have GitHub and OpenAI accounts. Here's the rest of the way,
step by step.

## 1. Get your OpenAI API key

1. Go to https://platform.openai.com and log in.
2. Click your account menu → **API keys**.
3. Click **Create new secret key**, name it (e.g. "nexora-branding"), and
   copy the key immediately — you won't be able to see it again.
4. Keep this somewhere safe for a minute. You'll paste it into Vercel in
   step 4, never into any file in this project.

## 2. Put this project on GitHub

1. Go to https://github.com/new and create a new repository (e.g.
   `nexora-branding-preview`). Keep it **private** if you'd rather the
   code not be public — this doesn't affect anything below.
2. On your computer, inside this project folder, run:
   ```
   git init
   git add .
   git commit -m "Initial branding preview tool"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/nexora-branding-preview.git
   git push -u origin main
   ```
   (Replace `YOUR-USERNAME` with your actual GitHub username — GitHub
   shows you this exact command on the new repository page too.)

## 3. Sign up for Vercel and import the project

1. Go to https://vercel.com and sign up using your GitHub account (this
   makes the next step automatic).
2. Click **Add New → Project**.
3. Find and select the `nexora-branding-preview` repository you just
   pushed, then click **Import**.
4. Leave the default settings as they are — Vercel automatically
   detects the `api/` folder as serverless functions and `public/` as
   the website itself.

## 4. Add your API key to Vercel

1. Before clicking Deploy, open **Environment Variables**.
2. Add one:
   - Name: `OPENAI_API_KEY`
   - Value: the key you copied in step 1
3. Click **Deploy**.

Vercel will build and deploy the project. When it finishes, you'll get a
live URL like `nexora-branding-preview.vercel.app` — open it and try
uploading a photo.

## Updating later

Any time you push a new commit to the `main` branch on GitHub, Vercel
automatically redeploys. You don't need to repeat steps 3-4 again.

## Cost

Each generated preview costs roughly $0.01–$0.05 depending on image
size and quality, billed to your OpenAI account. New accounts get $5 in
free credit, which covers dozens to hundreds of test generations.

## If something goes wrong

- **"Something went wrong generating the preview"** on the website
  usually means the API key is missing or invalid in Vercel's
  environment variables, or your OpenAI account needs billing enabled
  once the free credit runs out.
- Check the actual error detail in Vercel's dashboard under your
  project → **Deployments** → the latest deployment → **Functions** →
  `api/generate` → **Logs**.
