# Fitness App

Here is my workout app, inspired by [Hevy](https://www.hevyapp.com/).

A lightweight, mobile-first workout tracker that helps you log your training, rest at the right pace and see your progress over time. No sign-up and no backend: everything stays on your device.

## Features

- **Live workouts:** start a session, add exercises and log sets with weight, reps and completion.
- **Exercise library:** search hundreds of exercises from the [wger](https://wger.de/) API, filtered by name or muscle group.
- **Rest timer:** set a rest time per exercise; it starts automatically when you finish a set and plays a sound when it is time to get back to work.
- **Never lose a session:** your workout in progress is saved locally, so it survives navigation and page reloads.
- **History and progress:** review past workouts and their durations, and follow your strength gains per exercise on a progress chart.

## Tech stack

Preact · TypeScript · Vite · wger REST API · localStorage · HTML5 Audio

## Getting started

```bash
npm install
npm start          # dev server at http://localhost:5173/
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173/
```
