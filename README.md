# Vocabulary Explorer

Vocabulary Explorer is a browser-based English vocabulary learning game for beginner Indonesian students. It is a static HTML, CSS, and JavaScript application with no build step or external library dependencies.

## Features

- Five vocabulary collections with Indonesian translations.
- Four game modes, each with Easy, Normal, and Hard difficulty:
  - **Listen & Choose:** hear a word and choose its picture.
  - **Word Match:** pair English words with pictures. Each difficulty has 5, 8, or 10 pairs.
  - **Spell It!:** build a word using letter tiles.
  - **Guess the Picture:** reveal a concealed picture and choose the word.
- Vocabulary Review with search by English word, Indonesian translation, or item ID; filters for each category and items needing practice.
- Pronunciation through the browser's Web Speech API. Review cards can also play example sentences when examples are provided in the vocabulary data.
- Scores, round results, accuracy, best scores by mode and category, and a practice list for missed words.
- Browser-local progress and settings saved with `localStorage`, including the selected category, difficulty, and Indonesian translation preference.
- Responsive layouts, visible keyboard focus, screen-reader labels and live feedback, and reduced-motion support.

Speech output depends on the browser and its available English voices.

## Vocabulary

Each collection currently contains 20 entries, for 100 vocabulary items in total. Every item has an illustration.

| Collection | Category ID | Entries | Content |
| --- | --- | ---: | --- |
| Classroom Objects | `classroom-objects` | 20 | Common classroom items |
| Daily Actions | `daily-actions` | 20 | Everyday actions and verbs |
| Animals | `animals` | 20 | Common animal names |
| Fruits | `fruits` | 20 | Common fruit names |
| Food | `food` | 20 | Meals, snacks, and prepared foods |
| **Total** |  | **100** |  |

Vocabulary is stored in JSON files under `assets/data/vocabulary/`. The application loads these files at startup, validates the required fields and categories, and checks that item IDs are unique.

## Local testing

The application fetches its JSON data at startup, so serve it over HTTP instead of opening `index.html` directly.

From the repository root, run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Project structure

```text
vocabulary-explorer/
├── index.html
├── README.md
├── assets/
│   ├── data/vocabulary/
│   │   ├── animals.json
│   │   ├── classroom-objects.json
│   │   ├── daily-actions.json
│   │   ├── food.json
│   │   └── fruits.json
│   ├── favicon.svg
│   └── images/vocabulary/<category-id>/<item-id>.webp
├── css/
│   ├── style.css
│   ├── game.css
│   └── responsive.css
└── js/
    ├── app.js
    ├── audio.js
    ├── bootstrap.js
    ├── results.js
    ├── scoring.js
    ├── storage.js
    ├── vocabulary.js
    └── games/
        ├── guess-picture.js
        ├── listen-choose.js
        ├── spell-it.js
        └── word-match.js
```

`bootstrap.js` loads and validates the vocabulary JSON, then loads the application scripts. `vocabulary.js` contains category metadata and vocabulary search helpers; `app.js` handles screen navigation, review, and settings. The game modules, scoring, results, audio, and storage logic are separated under `js/`. Pronunciation uses the browser's speech synthesis API; the vocabulary images are local `.webp` assets.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the repository's default branch and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the site.

The project uses relative asset and data paths, so it works from a project URL such as `https://username.github.io/vocabulary-explorer/`.

## Updating the project

- Add or edit entries in `assets/data/vocabulary/<category-id>.json`.
- Replace illustrations under `assets/images/vocabulary/<category-id>/` using `<item-id>.webp` filenames.
- Add or update game modules under `js/games/`.
- Update styles in `css/style.css`, `css/game.css`, and `css/responsive.css`.
- Commit and push changes to the configured Pages branch.

Adding a category also requires updating the category metadata in `js/vocabulary.js`, the JSON file list in `js/bootstrap.js`, the category and review controls in `index.html`, and category defaults in `js/storage.js`.

## Adding vocabulary

Add an object to the corresponding JSON array in `assets/data/vocabulary/<category-id>.json`:

```json
{
  "id": "example",
  "category": "classroom-objects",
  "word": "Example",
  "translation": "Contoh",
  "image": "assets/images/vocabulary/classroom-objects/example.webp",
  "pronunciation": "Example",
  "example": "This is an example.",
  "exampleTranslation": "Ini adalah contoh."
}
```

The required fields are `id`, `category`, `word`, `translation`, `image`, and `pronunciation`. IDs must be unique across all categories. `example` and `exampleTranslation` are optional; when supplied, the review card can show and pronounce the example. Keep the category ID consistent with the JSON file and application metadata.

## Replacing illustrations

Use a square-friendly `.webp` image named with the exact vocabulary item ID, for example `example.webp`, and place it in `assets/images/vocabulary/<category-id>/`. Keep the matching relative path in the JSON entry; do not use an absolute path.

## Quality assurance checklist

- Confirm the five JSON files contain the expected 20 entries each (100 total), with unique IDs and matching category IDs.
- Check that each entry's illustration path resolves and all 100 vocabulary images load.
- Complete a round in each game mode. Listen & Choose, Spell It!, and Guess the Picture have 10 questions; Word Match has 5, 8, and 10 pairs for Easy, Normal, and Hard.
- Test vocabulary search, category filters, the Need practice filter, translation settings, and pronunciation.
- Verify results, category progress, browser storage after refresh, and Reset Progress.
- Test desktop and mobile widths and GitHub Pages under the repository project URL, not only the root of a local server.
