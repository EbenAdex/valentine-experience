# EmailJS Setup Guide

## Quick Start

EmailJS allows you to send emails directly from your React app without a backend server!

### Step 1: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com)
2. Sign up for free (Gmail, GitHub, or email)
3. Verify your email

### Step 2: Add Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add Service**
3. Select **Gmail** (or your preferred email service)
4. Click **Connect Account** and authenticate
5. Copy your **Service ID** (looks like: `service_abc123...`)

### Step 3: Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Name it something like "Valentine Response"
4. Set **To Email** to: `{{to_email}}`
5. Set **Subject** to: `Valentine's Response from {{nickname}}`
6. Set **Body** to:
```
Hello!

{{nickname}} responded to your Valentine's request:

{{message}}

Answer: {{answer}}
Sent: {{timestamp}}

Enjoy! 💕
```
7. Click **Save**
8. Copy your **Template ID** (looks like: `template_abc123...`)

### Step 4: Get Your Public Key
1. Go to **Account** > **API Keys**
2. Copy your **Public Key** (looks like: `abc123def456...`)

### Step 5: Update Configuration
Edit `src/services/emailService.ts` and replace:
```typescript
const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";      // Paste here
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";      // Paste here
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";    // Paste here
```

### Step 6: Update Email Addresses
Edit `src/data/recipients.ts` and update the email addresses for each person:
```typescript
ewami: {
  email: "their_actual_email@gmail.com",
  // ...
}
```

### Step 7: Test It!
1. Run `npm run dev`
2. Enter a name and click "Yes" or "Of course"
3. Check the email inbox - you should receive the response! 🎉

## Pricing
- **Free Tier**: 200 emails/month (perfect for testing)
- **Pro**: Unlimited emails + advanced features

That's it! No backend server needed! 🚀
