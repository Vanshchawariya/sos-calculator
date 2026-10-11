# SOS Calculator

A calculator web app that looks ordinary but works as a discreet safety tool. Typing **911=** asks for the user's location and prepares an emergency message with a location link, ready to send through the app of their choice.

<img src="screenshots/calculator.png" alt="Calculator screen" width="300">

## Why I built this

In an emergency, it may be unsafe to open an obvious SOS or panic app. This project hides the alert inside a normal-looking calculator, so a person can ask for help without drawing attention.

## Features

- Fully working calculator for everyday use
- Typing `911=` triggers the SOS flow
- Asks for location permission and gets the user's current location
- Lets the user choose which app to send the alert through
- Prepares this message: `EMERGENCY! I need help. My current location: <link>`
- Installable as a web app (includes `manifest.json` and a service worker, `sw.js`)

## How it works

1. The user types on the calculator as usual.
2. When the user types `911` and presses `=`, the browser asks for permission to access the location.
3. The app builds a message containing a link to the current location.
4. The user picks an app (such as WhatsApp or Messages) and sends the message.

## Test cases

| Case | Input | Expected result |
|---|---|---|
| Normal calculation | `7 + 8 =` | Shows `15`, no alert |
| Trigger | `911 =` | Location permission prompt, then the share screen with the emergency message |
| Number without `=` | `911` | [Confirm: no alert until `=` is pressed] |
| Different number | `912 =` | Shows `912`, no alert |
| Permission denied | `911 =`, then the user blocks location | [Confirm: what message the app shows] |
| Browser without sharing support | `911 =` on an unsupported browser | [Confirm: what the app does] |
| Clear | `AC` | Resets the display to `0` |

## Tech stack

- HTML, CSS, JavaScript
- JSON (web app manifest)
- Browser Geolocation API
- Service worker

## Project structure

```
index.html      page layout
calc.css        styling
calc.js         calculator logic and SOS trigger
manifest.json   web app manifest
sw.js           service worker
calc.png        [describe: app icon or image, confirm]
screenshots/    images used in this README
```

## How to run it locally

```bash
git clone https://github.com/Vanshchawariya/SafeCalc.git
cd SafeCalc
```

Open `index.html` in a browser and allow location access when asked. Location access works best over `https` or `localhost`.

## Limitations

- The user must grant location permission and choose an app and contact manually, so the alert is not fully automatic.
- Browsers do not let a web page send messages silently, so the final send step is always done by the user.
- This is a prototype for learning and demonstration. It should not be relied on in a real emergency.

## Future improvements

- A custom trigger code instead of a fixed `911`
- Saved trusted contacts for one-tap sending
- A short cancel countdown to prevent accidental alerts
- Repeated location updates until the user stops them

## Author

**Vansh Chawariya** | [GitHub](https://github.com/Vanshchawariya) | [LinkedIn](https://www.linkedin.com/in/vansh-chawariya-ab8905417/)