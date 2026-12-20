# Vocabulary Explorer

Vocabulary Explorer is a client-side English vocabulary learning game for beginner Indonesian students.

## Stage 8

Stage 8 is the final responsive QA and deployment stage. The complete static application includes all four game modes, reusable scoring and results, LocalStorage progress, vocabulary review, and GitHub Pages-compatible relative assets.

## Local testing

Because this is a static project, open `index.html` directly in a browser or run a small local server:

```powers
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Project structure

```text
vocabulary-explorer/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   ├── game.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── vocabulary.js
│   ├── audio.js
│   ├── storage.js
│   ├── scoring.js
│   ├── results.js
│   └── games/
│       ├── listen-choose.js
│       ├── word-match.js
│       ├── spell-it.js
│       └── guess-picture.js
└── assets/
    └── images/
        └── vocabulary/
            └── classroom-objects/
```

## GitHub Pages deployment

1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the repository's default branch and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the site.

The project uses relative paths, so it works from a project URL such as `https://username.github.io/vocabulary-explorer/`.

## Updating the project

- Edit the 20-item classroom pack in `js/vocabulary.js`.
- Replace classroom-object illustrations in `assets/images/vocabulary/classroom-objects/` using `<vocabulary-id>.webp` filenames.
- Add future game modules under `js/games/`.
- Update styles in `css/style.css`, `css/game.css`, and `css/responsive.css`.
- Commit and push changes to the configured Pages branch.

## Adding vocabulary

Add an item to the `items` array in `js/vocabulary.js`:

```javascript
{
  id: "example",
  word: "Example",
  translation: "Contoh",
  image: "assets/images/vocabulary/classroom-objects/example.webp",
  pronunciation: "Example"
}
```

Use a unique lowercase ID, add a matching `.webp` illustration under `assets/images/vocabulary/classroom-objects/`, and keep the `word` and `pronunciation` values in English. Put future vocabulary packs in their own named subfolder and use that full relative path in each item's `image` value.

## Replacing illustrations

Export or save a square-friendly `.webp` image with the exact vocabulary ID as its filename, for example `pencil.webp`. Replace the existing file in `assets/images/vocabulary/classroom-objects/`. Do not rename the file or add absolute paths.

## Quality assurance checklist

- Test every game mode on desktop and mobile widths.
- Complete at least one round per mode.
- Verify 10 unique targets in each 10-question mode.
- Verify Word Match pair counts of 5, 8, and 10.
- Verify LocalStorage survives a page refresh.
- Verify Reset Progress restores default values.
- Verify all 20 images load without broken asset paths.
- Verify GitHub Pages under the repository project URL, not only `localhost`.
