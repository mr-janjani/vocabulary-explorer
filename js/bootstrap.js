"use strict";

(async function initializeApplication() {
    const vocabularyFiles = [
        {
            category: "classroom-objects",
            path: "assets/data/vocabulary/classroom-objects.json"
        },
        {
            category: "daily-actions",
            path: "assets/data/vocabulary/daily-actions.json"
        },
        {
            category: "animals",
            path: "assets/data/vocabulary/animals.json"
        },
        {
            category: "fruits",
            path: "assets/data/vocabulary/fruits.json"
        },
        {
            category: "food",
            path: "assets/data/vocabulary/food.json"
        }
    ];

    const applicationScripts = [
        "js/audio.js",
        "js/storage.js",
        "js/scoring.js",
        "js/results.js",
        "js/games/listen-choose.js",
        "js/games/word-match.js",
        "js/games/spell-it.js",
        "js/games/guess-picture.js",
        "js/app.js"
    ];

    function validateVocabulary(data, expectedCategory) {
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error(
                `The ${expectedCategory} vocabulary file is empty or invalid.`
            );
        }

        const requiredFields = [
            "id",
            "category",
            "word",
            "translation",
            "image",
            "pronunciation"
        ];

        data.forEach((item, index) => {
            if (!item || typeof item !== "object") {
                throw new Error(
                    `Invalid vocabulary entry ${index + 1} in ${expectedCategory}.`
                );
            }

            for (const field of requiredFields) {
                if (
                    typeof item[field] !== "string" ||
                    !item[field].trim()
                ) {
                    throw new Error(
                        `Missing or invalid "${field}" in ${expectedCategory}, entry ${index + 1}.`
                    );
                }
            }

            if (item.category !== expectedCategory) {
                throw new Error(
                    `Incorrect category in ${expectedCategory}, entry ${index + 1}.`
                );
            }
        });
    }

    async function loadVocabulary() {
        const results = await Promise.all(
            vocabularyFiles.map(async ({ category, path }) => {
                const response = await fetch(path);

                if (!response.ok) {
                    throw new Error(
                        `Could not load ${path} (HTTP ${response.status}).`
                    );
                }

                const data = await response.json();

                validateVocabulary(data, category);

                return data;
            })
        );

        const allVocabulary = results.flat();

        const vocabularyIds = allVocabulary.map(item => item.id);
        const uniqueIds = new Set(vocabularyIds);

        if (uniqueIds.size !== vocabularyIds.length) {
            throw new Error(
                "Duplicate vocabulary IDs were found. Each vocabulary item must have a unique ID."
            );
        }

        window.VocabularyData.setVocabulary(allVocabulary);

        console.info(
            `Vocabulary loaded successfully: ${allVocabulary.length} items.`
        );
    }

    function loadScript(path) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");

            script.src = path;

            script.onload = resolve;

            script.onerror = () => {
                reject(new Error(`Could not load application script: ${path}`));
            };

            document.body.appendChild(script);
        });
    }

    function showInitializationError(error) {
        console.error("Application initialization failed:", error);

        const errorMessage = document.createElement("div");
        errorMessage.setAttribute("role", "alert");

        errorMessage.style.cssText = `
            margin: 24px auto;
            padding: 20px;
            max-width: 600px;
            border-radius: 12px;
            background: #fff0f0;
            color: #8b1e1e;
            font-family: sans-serif;
        `;

        const heading = document.createElement("h2");
        heading.textContent = "Unable to load Vocabulary Explorer";

        const description = document.createElement("p");
        description.textContent =
            "Some application files could not be loaded. Please check your internet connection and file paths, then refresh the page.";

        const details = document.createElement("p");
        details.textContent = error.message;

        errorMessage.append(heading, description, details);

        document.body.prepend(errorMessage);
    }

    try {
        await loadVocabulary();

        for (const scriptPath of applicationScripts) {
            await loadScript(scriptPath);
        }

        console.info("Vocabulary Explorer initialized successfully.");
    } catch (error) {
        showInitializationError(error);
    }
})();
