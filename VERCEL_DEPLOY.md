# EduSphere Vercel Deployment Guide

We have pre-configured both the backend and frontend directories with `vercel.json` files and refactored the code to use dynamic environment variables. This makes hosting the application on Vercel extremely quick.

---

## Step 1: Deploy Backend (Serverless Node.js API)

1. Open your terminal and navigate to the backend directory:
   ```bash
   cd edusphere-backend
   ```
2. Run the Vercel deployment command:
   ```bash
   npx vercel
   ```
3. Follow the CLI prompts:
   - **Log in** if you haven't (choose GitHub/Email).
   - **Set Up and Deploy**: Say `Y` to setup.
   - **Link to existing project**: Say `N` (create a new project).
   - **Project Name**: e.g., `edusphere-backend`.
   - **Directory**: Press `Enter` (current `./`).
   - **Configure settings**: Say `N` (defaults will automatically detect the express config in `vercel.json`).
4. **Important**: Add your Database URI when prompted or in the Vercel Dashboard under **Project Settings > Environment Variables**:
   - Key: `MONGO_URI`
   - Value: `mongodb+srv://...` (your MongoDB Atlas connection string)
5. Redeploy or run `npx vercel --prod` to get your production API URL (e.g., `https://edusphere-backend.vercel.app`).

---

## Step 2: Deploy Frontend (Vite/React Static SPA)

1. Navigate to the frontend directory:
   ```bash
   cd ../edusphere-frontend
   ```
2. Run the Vercel deployment command:
   ```bash
   npx vercel
   ```
3. Follow the CLI prompts:
   - **Set Up and Deploy**: Say `Y` to setup.
   - **Link to existing project**: Say `N`.
   - **Project Name**: e.g., `edusphere`.
   - **Directory**: Press `Enter` (current `./`).
   - **Configure settings**: Say `N` (Vercel automatically detects Vite framework configurations).
4. **Configure Environment Variable**: Set the backend Vercel URL so the React app knows where to send requests:
   - Key: `VITE_API_BASE_URL`
   - Value: `https://edusphere-backend.vercel.app` (use your actual backend URL generated in Step 1)
5. Deploy to production:
   ```bash
   npx vercel --prod
   ```

---

## Live Local Testing reminder
While testing locally, the servers continue running:
- **Backend Port**: `5000` (listening to local DB)
- **Frontend Port**: `5173` (hot-reloads changes)
