# for you

A tap-through letter, made by hand. One screen at a time, no scrolling: open it on a phone, tap the pink buttons, and it walks you through.

Live at **https://shahmegh01.github.io/little-something-for-you/**

## Changing anything

Everything you would want to change lives in one file: `assets/js/config.js`

- **Photos.** The five picture slots are `charm1`, `charm2` and `wall[0]`, `wall[1]`, `wall[2]`.
  Drop your own pictures into `assets/img/` and point the `src` at them. Keep each under about 300 KB.
- **Captions.** Under each photo in the same file.
- **Words.** Every line on every screen is in `screens` in the same file.
- **The letter.** `letter.paragraphs`, one paragraph per line. `letter.splitAt` decides how many
  paragraphs go on the first letter screen.

After a change, save, commit and push to `main`. GitHub Pages rebuilds in about a minute.

## What is in here

- `index.html` - the eleven screens
- `assets/css/style.css` - the paper, the mat, the type
- `assets/js/config.js` - all content (edit this one)
- `assets/js/app.js` - the tap-through logic
- `assets/img/` - the cat, the gift and the five illustrated photo slots
- `assets/audio/` - two soft taps, muted with the button top right
- `assets/fonts/` - Baloo 2, Caveat, Nunito, served locally

No build step, no dependencies, no tracking.
