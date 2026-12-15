# Northwest Christian School — Christmas & New Year 2026–2027

A standalone holiday webpage for school families. It does not connect to the vocabulary website and does not change any other project.

This site is static HTML, CSS, and JavaScript. It can be hosted later on GitHub Pages. No database, paid services, or API keys are required.

## Local preview

From this folder, start a local server:

```bash
python3 -m http.server 8080
```

Then open:

**http://127.0.0.1:8080**

Stop the server with `Ctrl+C` in that terminal. Start it again with the same command.

If port 8080 is already in use, use another port:

```bash
python3 -m http.server 8081
```

Preview URL: `http://127.0.0.1:8081`

## How to update content

Almost everything families see is in **`js/config.js`**. Edit that file, save, and refresh the browser.

### Christmas concert date

The school newsletter has listed more than one concert date. Change only this value in `js/config.js`:

```js
concert: {
  date: "2026-12-17",
  pendingConfirmation: true,
  ...
}
```

The concert card and the calendar event with `id: "concert"` both use `concert.date`. Set `pendingConfirmation` to `false` after the date is confirmed.

### Calendar events

Edit the `events` array in `js/config.js`. Dates use `YYYY-MM-DD`.

- One day: set `start` only.
- A date range: set `start` and `end`.
- Concert: use `"useConcertDate": true` so it stays in sync with `concert.date`.

### Announcements, verse, and reminders

Update these objects in `js/config.js`:

- `hero` — welcome banner
- `vocabulary` — no-vocabulary announcement
- `reminders` — parent reminder cards
- `verse` and `nativity` — Christmas message
- `newYear` — New Year section
- `countdowns` — countdown titles, dates, and completion messages

### Animations

Families can turn animations off with the button in the header. To change the default, edit:

```js
animations: {
  enabledByDefault: true
}
```

The site also respects `prefers-reduced-motion`.

## GitHub Pages (later)

Do not publish until the page has been reviewed. When you are ready:

1. Put this `Christmas-2026` folder in a GitHub repository.
2. Enable GitHub Pages from the repository settings.
3. Keep the relative paths already used in `index.html` (`css/styles.css`, `js/config.js`, `assets/...`).

This project does not automatically switch back to another website in January.

## Project files

```
Christmas-2026/
  index.html
  css/styles.css
  js/config.js
  js/main.js
  assets/images/
  assets/icons/
  README.md
```
