# 🐈 Cats & FunFacts 🪄
This app was created with a little magic, a little curiosity, and a whole lot of cat naps!

Cats & FunFacts is a cozy pixel-art style desktop companion featuring two of your very own sleepy wizard cats who spend most of their days napping by the window. Give them a little nudge, and they will wake up to share some magic with you!

Whether you are curious for some fun facts, looking for something to do while you are bored or simply want your very own cat companions while you work, these wizards cats are here for you.

## The App

<p align="center">
  <img src="screenshots/MainApp.png" width="31%" />
  <img src="screenshots/FunFact.png" width="31%" />
  <img src="screenshots/BoredActivity.png" width="31%" />
</p>

<p align="center">
  Sleeping State &emsp; &emsp; · &emsp; &emsp; Fun Fact Interaction &emsp; &emsp; · &emsp; &emsp;Activity Suggestion
</p>

## Features
- Interactive cats with sleeping and waking states.
- Random fun facts and activity suggestions fetched through REST APIs.
- Automatic return to sleep using timed interactions.
- Animated pixel-art sprites and ambient cofee steam.
- Dynamic speech bubbles with responsive text.
- Custom draggable Electron window with themed styling


## Tech Stack 
- **React**
- **TypeScript**
- **Electron**
- **CSS**
- **HTML**

## External APIs & Resources

### Useless Facts API
Used to retrieve random fun facts shared by the orange wizard cat.
- Website: `https://uselessfacts.jsph.pl/`
- Endpoint: `https://uselessfacts.jsph.pl/api/v2/facts/random?language=en`

### Bored API
Used to retrieve rrandom activity suggestions shared by the white wizard cat.
- Website: `https://bored-api.appbrewery.com/`
- Endpoint: `https://bored-api.appbrewery.com/random`

### Typography
- [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) — Google Fonts


## Installation and Usage

### Prerequisites
- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Mahita64/Cats-And-FunFacts.git
cd Cats-And-FunFacts
```

### Install dependencies

```bash
npm ci
```

### Build the application

```bash
npm run build
```

### Launch the desktop application

```bash
npm run electron
```

### Development Mode

To run the React application in a browser:

```bash
npm start
```

After making changes, rebuild and relaunch Electron to view the updated desktop application.

## Notes

- An internet connection is required to retrieve facts and activity suggestions.
- The application was developed on macOS.
- The application currently runs through Electron and is not distributed as a standalone installer.

---

Made with curiosity, magic, and a love for cats. 🐱♡
