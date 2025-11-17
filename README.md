# Personal Portfolio Website

A modern, responsive, and animated personal portfolio website built with React, TailwindCSS, Node.js, Express.js, and Nodemailer.

## Features

- Responsive design that works on all devices
- Dark/light mode toggle with localStorage persistence
- Animated UI with Framer Motion
- Contact form with Nodemailer integration
- Skeleton loaders for better UX
- GitHub projects integration
- Modern UI with glassmorphism effects

## Technologies Used

### Frontend
- React.js (Create React App)
- TailwindCSS
- Framer Motion
- Axios
- React Scroll

### Backend
- Node.js
- Express.js
- Nodemailer
- Dotenv

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Gmail account for Nodemailer (with app password)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

4. Create a `.env` file in the `server` directory:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
PORT=5000
```

Note: For Gmail, you need to generate an app password:
1. Enable 2-factor authentication on your Google account
2. Go to your Google Account settings
3. Navigate to Security > App passwords
4. Generate a new app password for "Mail"
5. Use this password in your EMAIL_PASS variable

### Running the Application

1. Start the backend server:
```bash
npm run dev
```

2. In a new terminal, start the frontend development server:
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Building for Production

1. Build the frontend:
```bash
cd client
npm run build
```

2. Start the production server:
```bash
cd ..
npm start
```

## Deployment

### Backend (Render)
1. Create an account at [Render](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Set the build command to: `npm install`
5. Set the start command to: `npm start`
6. Add environment variables in the Render dashboard

### Frontend (Vercel/Netlify)
1. For Vercel:
   - Create an account at [Vercel](https://vercel.com)
   - Install Vercel CLI: `npm install -g vercel`
   - Deploy: `vercel --prod`

2. For Netlify:
   - Create an account at [Netlify](https://netlify.com)
   - Install Netlify CLI: `npm install -g netlify-cli`
   - Build the frontend: `cd client && npm run build`
   - Deploy: `netlify deploy --prod`

## Project Structure

```
portfolio-website/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       ├── context/        # Theme context
│       ├── App.js          # Main App component
│       └── index.js        # Entry point
├── server/                 # Node.js backend
│   ├── server.js           # Express server
│   └── .env                # Environment variables
├── package.json            # Backend dependencies
└── README.md               # This file
```

## Customization

To customize the portfolio with your own information:

1. Update the personal information in the components:
   - [Hero.js](client/src/components/Hero.js)
   - [About.js](client/src/components/About.js)
   - [Contact.js](client/src/components/Contact.js)
   - [Footer.js](client/src/components/Footer.js)

2. Update the projects in [Projects.js](client/src/components/Projects.js)

3. Update the experience in [Experience.js](client/src/components/Experience.js)

4. Update the certifications in [Certifications.js](client/src/components/Certifications.js)

5. Update the achievements in [Achievements.js](client/src/components/Achievements.js)

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature-name`
3. Make your changes and commit them: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Create a pull request

## License

This project is open source and available under the [MIT License](LICENSE).