# Personal Academic Homepage

A responsive static academic homepage with a profile, academic experience,
contact information, journal articles, and conference papers.

## Usage

Open `index.html` directly for an offline preview. To enable the visitor count,
start the Python server from this directory:

```bash
python3 server.py
```

Then visit `http://127.0.0.1:8765/`. The counter starts with the first visit to the
new server. A first-party cookie keeps refreshes from adding new visitors for up
to a year. The total survives server restarts and is stored in
`../.academic-homepage-visitors.sqlite3` (override with `--database`).

On `mengxiao-tian.github.io`, the footer uses [Hits](https://hits.sh/docs/)
instead, so GitHub Pages can display a count without running the Python server.
The hosted total counts page views, including possible repeat views, and is
separate from the local SQLite counter. The displayed number updates on page load.
To publish this update, replace `index.html`, `styles.css`, and `script.js`
together, or publish `../academic-homepage-offline.html` as `index.html`.

## Editing

- `index.html`: edit the profile, academic experience, publications, email, and external links.
- `styles.css`: adjust colors, typography, spacing, and responsive layout.
- `script.js`: updates the footer year and fetches the visitor count.
- `paper-previews/`: stores all publication images. Each filename uses the
  exact publication title plus the image extension. In `index.html`, encode
  spaces as `%20` and colons as `%3A` in the image path.

For an experience entry with known dates, put the range first in
`<strong class="experience-period">Aug. 2013 - Jul. 2017</strong>.`,
then list the position, department, institution, and country separated by commas.
Replace the example dates with confirmed dates before publishing.

Verify the academic details and replace the example email before publishing.
