Nasa Hair Clips - Objects from NASA

The NASA Space Data Explorer brings together real-time space weather, APOD imagery, cosmic events, and an interactive storm-tracking globe.
Users can create accounts, save their favorite discoveries, and even receive NASA’s picture of the day directly in their inbox.

# Features

· Astronomy Picture of the Day - View NASA’s daily cosmic photo with details.
· Space Weather Dashboard: GST, SEP, IPS, solar storms — all in one place.
· Interactive Globe: Visualizes active storms and their intensity in real time.
· Authentication: Email-based OTP + JWT for secure login.
· Personal Gallery: Save “hearted” photos & videos to your own collection.
· Email Automation: Sends APOD images to subscribed users.

# Tech Stack

Frontend: React, Context API
Backend: Node.js, Express, JWT, Nodemailer
API Sources: NASA APIs

1. Run locally
   git clone https://github.com/ninjanights/objectsfromnasa.git
   cd objectsfromnasa

2. Install dependencies
   Frontend
   cd frontend
   npm install

   Backend
   cd backend
   npm install

3. Add environment variables
   Create .env inside backend:
   MONGO_URI=your_mongo_uri
   JWT_SECRET=your_secret
   SMTP_USER=your_email
   SMTP_PASS=your_password
   NASA_API_KEY=your_key

4. Start the app
   Frontend
   npm run dev

   Backend
   npm start