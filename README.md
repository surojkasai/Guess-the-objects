## Devvit React Starter

A starter to build web applications on Reddit's developer platform

- [Devvit](https://developers.reddit.com/): A way to build and deploy immersive games on Reddit
- [Vite](https://vite.dev/): For compiling the webView
- [React](https://react.dev/): For UI
- [Express](https://expressjs.com/): For backend logic
- [Tailwind](https://tailwindcss.com/): For styles
- [Typescript](https://www.typescriptlang.org/): For type safety

## Getting Started

> Make sure you have Node 22 downloaded on your machine before running!

1. Run `npm create devvit@latest --template=react`
2. Go through the installation wizard. You will need to create a Reddit account and connect it to Reddit developers
3. Copy the command on the success page into your terminal

## Commands

- `npm run dev`: Starts a development server where you can develop your application live on Reddit.
- `npm run build`: Builds your client and server projects
- `npm run deploy`: Uploads a new version of your app
- `npm run launch`: Publishes your app for review
- `npm run login`: Logs your CLI into Reddit
- `npm run check`: Type checks, lints, and prettifies your app

## Cursor Integration

This template comes with a pre-configured cursor environment. To get started, [download cursor](https://www.cursor.com/downloads) and enable the `devvit-mcp` when prompted.

# Guess the Object

## Elevator Pitch
A simple and funny guessing game where users reveal hidden objects behind windows by guessing letters.

## How to Play
1. Open the game in a subreddit or web link.
2. Click letters to guess the name of the hidden object.
3. Correct guesses reveal parts of the object.
4. Complete the word to fully reveal the image.

## Built With
- React
- Devvit
- (Optional: TypeScript, CSS)

## Features
- Multi-level guessing game
- Fun and casual gameplay
- Hints / reset functionality (if implemented)

## Demo
- Test Subreddit: [Link to your subreddit post](https://www.reddit.com/r/YourTestSub/comments/abc123/guess_the_object_demo/)
- Video walkthrough (optional): [Link]

## Installation (for local development)
```bash
git clone https://github.com/yourusername/guess-the-object.git
cd guess-the-object
npm install
npm start

