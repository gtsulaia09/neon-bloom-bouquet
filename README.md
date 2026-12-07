<div align="center">

<img src="favicon.svg" width="88" height="88" alt="Neon Bloom icon" />

# 💐 Neon Bloom

**A bouquet of neon flowers that blooms on screen, with a personal note that only you can edit.**

[![Open the bouquet](https://img.shields.io/badge/open%20the%20bouquet-live-ff5ca8?style=for-the-badge)](https://neon-bloom-mu.vercel.app)

![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas%202D-e34f26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-Functions%20%C2%B7%20Blob-000000?logo=vercel&logoColor=white)
![No libraries](https://img.shields.io/badge/front%20end-zero%20dependencies-3dffb8)

</div>

---

## 🌸 What it is

A digital gift. Open the link and a bouquet grows in post-punk neon on a dark, scanlined screen: cyber-roses with glowing veins, layered petals, a silk ribbon round the stems, drifting spores and falling petals. A dedication card sits underneath with a name and a short message.

The owner can change that message at any time from the page itself, protected by a passcode, and everyone who opens the link sees the new note.

## ✨ Features

| | |
|---|---|
| 🌹 **Hand-drawn flowers** | Every petal is drawn with the Canvas 2D API: no images, no WebGL, no libraries |
| 👆 **Bloom pulse** | Tap or click the bouquet to send a shockwave and a shower of petals |
| 🎨 **Colour modes** | Switch palettes with one button |
| 🔊 **Ambient sound** | Optional, generated live with the Web Audio API |
| 🔁 **Re-bloom & pause** | Replay the growth or freeze the scene |
| ✍️ **Live note** | Edit the dedication from the page; it is stored in Vercel Blob |
| ♿ **Calmer motion** | Respects `prefers-reduced-motion` and pauses when the tab is hidden |

## 🔐 How the note is protected

`api/note.js` is a Vercel Function:

- `GET /api/note` returns the current note, or the default one if none is saved
- `POST /api/note` saves a new note only if the passcode matches the `ADMIN_PASSCODE` environment variable, compared in constant time
- Inputs are trimmed and capped (name 48 characters, message 200)

## 🚀 Deploy your own

1. Fork this repository and import it on [Vercel](https://vercel.com/).
2. In the project's **Storage** tab, create a **Blob** store and connect it (this sets `BLOB_READ_WRITE_TOKEN`).
3. Add an environment variable `ADMIN_PASSCODE` with a passcode of your choice.
4. Deploy, open the site, press **Edit Note** and write your message.

To run it locally: `npm install`, then `vercel dev`.

## 🗂 Files

```text
neon-bloom-bouquet/
├── index.html     The whole experience: markup, styles and canvas animation
├── api/note.js    Read and update the dedication note
├── favicon.svg    Icon
└── package.json   @vercel/blob dependency
```

<div align="center">
<br/>
<sub>Every bloom lights up for you ✨</sub>
</div>
