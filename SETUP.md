# Valentine's Day App - Setup Guide

## Overview
This is a personalized Valentine's Day application for 5 special people:
- **Ewami** (Octoberryberry)
- **Deborah** (Favourite Celebrity)
- **Simi** (Pablet)
- **Adejoke** (Hot Girl joke)
- **Darasimi** (My Baby)

## Features
✅ Personalized name gate with centered styling
✅ Customized stories for each person
✅ Beautiful question page with styled buttons
✅ Email notifications when responses are received
✅ Celebration page showing the response

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
npm install -D express cors nodemailer
npm install -D @types/express @types/node
```

### 2. Configure Email Service

#### Option A: Using Gmail (Recommended)
1. Go to [Google Account Settings](https://myaccount.google.com)
2. Enable **2-Factor Authentication**
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows"
5. Google will generate a 16-character password
6. Copy this password

#### Option B: Using Another Email Service
- Update the `transporter` configuration in `server.ts`
- Services like SendGrid, Mailgun, or AWS SES also work

### 3. Set Environment Variables
1. Create a `.env` file in the project root:
```bash
cp .env.example .env
```

2. Edit `.env` and add your credentials:
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_char_app_password
PORT=3001
```

**⚠️ IMPORTANT:** Never commit `.env` to version control!

### 4. Update Email Recipients
Edit `src/data/recipients.ts` and update the email addresses:

```typescript
ewami: {
  nickname: "Octoberryberry",
  insideJoke: "you always say you like intentionality",
  email: "ewami_real_email@gmail.com",  // ← Update this
  // ...
}
```

Do this for all 5 recipients.

### 5. Run the Application

#### Development Mode (Both Frontend & Backend)
Terminal 1 - Start the Frontend:
```bash
npm run dev
```

Terminal 2 - Start the Backend Server:
```bash
node --loader ts-node/esm server.ts
```

Or if ts-node is not installed, compile first:
```bash
tsc server.ts
node server.js
```

The app will be available at: `http://localhost:5173`
The backend will be at: `http://localhost:3001`

### 6. Test the Flow
1. Visit the app in your browser
2. Enter one of the names: **ewami**, **deborah**, **simi**, **adejoke**, or **darasimi**
3. Read through the 3 story steps
4. Answer the Valentine's question
5. Check the email inbox - you should receive a notification!

## File Structure
```
valentine/
├── src/
│   ├── component/
│   │   ├── NameGate.tsx        # Name entry page
│   │   ├── Landing.tsx         # Personalized greeting
│   │   ├── StoryStep.tsx       # Story display
│   │   ├── Question.tsx        # Valentine question
│   │   └── Celebration.tsx     # Response celebration
│   ├── data/
│   │   ├── recipients.ts       # Names, stories, emails
│   │   └── content.ts
│   ├── services/
│   │   └── emailService.ts     # Email sending logic
│   └── styles/
│       ├── index.css           # Main styles
│       └── animation.css       # Animations
├── server.ts                   # Express backend
├── .env.example               # Env template
├── package.json
└── vite.config.ts
```

## Styling Updates
- ✅ NameGate is now centered with beautiful styling
- ✅ Input field has focus states
- ✅ Buttons have hover and active states
- ✅ Error messages are styled in red
- ✅ Question buttons are styled with pink theme

## Email Flow
When a user clicks "Yes" or "Of course":
1. The app sends a POST request to `/api/send-email`
2. The backend validates the recipient
3. An email is sent to the specified address
4. The celebration page displays the response

## Troubleshooting

### "Module not found: emailService"
- Make sure `server.ts` and `emailService.ts` exist in the correct folders

### "Cannot find module 'express'"
```bash
npm install express cors nodemailer
```

### "Email sending fails"
1. Check your `.env` file has correct credentials
2. Verify your app password (16-character Gmail password)
3. Check firewall/antivirus isn't blocking port 3001
4. Ensure 2-Factor Authentication is enabled on Gmail

### "CORS Error"
- The backend needs to be running on port 3001
- Make sure `cors` is enabled in `server.ts`

## Production Deployment

When deploying to production:
1. Set environment variables on your hosting platform
2. Build the frontend: `npm run build`
3. Use a production email service (SendGrid, AWS SES)
4. Update API endpoint in `emailService.ts` to your production URL
5. Deploy both frontend and backend

## Notes
- Each person has a unique email address for responses
- The app is fully personalized with custom stories
- Celebration page shows a custom message based on the response
- The styling is consistent and beautiful throughout
