# Muhammad Alam's Portfolio

## Overview

This is a professional portfolio website for Muhammad Alam, a Content Marketing Strategist & SEO Specialist.

## Features

- Responsive design that works on all screen sizes
- Professional styling that matches the portfolio's color scheme
- Sections for showcasing skills, experience, and services
- Contact form for potential clients

## Deployment

This project can be deployed with any standard React deployment process.

### GitHub Pages Deployment

This project includes specific configuration files for GitHub Pages deployment:

- `package.json`: Contains homepage field and deployment scripts
- `.gitignore`: Specifies files to ignore during deployment

To deploy to GitHub Pages:
1. Make sure you have a GitHub repository for this project
2. Run `npm run deploy` to build and deploy the site
3. Your portfolio will be available at https://[username].github.io/[repository-name]

### Other Deployment Options

This portfolio can also be deployed to other platforms like Vercel or Netlify using their standard React deployment processes.

# Chatbot Integration with Gemini API

## Setup Instructions

To enable the chatbot functionality, you need to set up a Gemini API key from Google AI Studio:

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Copy the API key
4. Replace `YOUR_GEMINI_API_KEY_HERE` in the `.env` file with your actual API key:

```
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

## How the Chatbot Works

The chatbot is integrated into the portfolio as a floating element in the bottom-right corner. It uses the Gemini Pro model to provide responses about Muhammad Tahir's digital marketing services, including:

- Content Strategy and Creation
- SEO Optimization
- Link Building
- Digital Marketing
- Analytics & Reporting
- Experience with premium websites like Forbes.com
- Collaborations with RTEETECH and Awisee.com
- Role as Founder & CEO of MA Digital Marketing Agency

## Features

- Non-intrusive design that doesn't affect the existing portfolio layout
- Toggle functionality to show/hide the chatbot
- Responsive design that works on all screen sizes
- Professional styling that matches the portfolio's color scheme
- Loading indicators during API requests
- Error handling for API connectivity issues

## Customization

You can customize the chatbot's behavior by modifying the `src/components/ChatBot.js` file:

- Adjust the positioning by modifying the CSS classes in the main container div
- Change the welcome message by editing the initial message in the messages state
- Modify the context prompt to change how the AI responds
- Adjust the styling by modifying the CSS classes

## Deployment

The chatbot will work with any standard React deployment process. The .env file with your API key should not be committed to version control (it's already in .gitignore).

### Vercel Deployment

This project includes specific configuration files for Vercel deployment:

- `vercel.json`: Contains build configuration to ensure proper dependency installation
- `.vercelignore`: Specifies files to ignore during Vercel deployment

When deploying to Vercel, make sure to add your `REACT_APP_GEMINI_API_KEY` as an environment variable in your Vercel project settings.