# Vinjo Text-to-CAD Setup Guide

To fully enable the features of Vinjo, follow these steps:

## 1. Google Authentication (Google Cloud Console)
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. Navigate to **APIs & Services > Credentials**.
4. Click **Create Credentials > OAuth client ID**.
5. Select **Web application**.
6. Add `http://localhost:3000/api/auth/callback/google` to **Authorized redirect URIs**.
7. Copy the **Client ID** and **Client Secret**.

## 2. Gemini AI API Key
1. Go to the [Google AI Studio](https://aistudio.google.com/).
2. Click **Get API key**.
3. Create a new API key.

## 3. Environment Variables
Create a `.env.local` file in the root directory and add the following:

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_any_random_string

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Gemini AI
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

## 4. Run the Application
1. Run npm install
2. Run npm run dev
