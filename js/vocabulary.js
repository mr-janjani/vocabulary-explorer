"use strict";

const VocabularyData = (() => {
    const categories = [
        {
            id: "classroom-objects",
            name: "Classroom Objects",
            description: "Learn words for things in and around the classroom.",
            image: "assets/images/vocabulary/classroom-objects/book.webp",
            count: 20
        },
        {
            id: "daily-actions",
            name: "Daily Actions",
            description: "Learn common English verbs through everyday activities.",
            image: "assets/images/vocabulary/daily-actions/wake-up.webp",
            count: 20
        },
        {
            id: "animals",
            name: "Animals",
            description: "Learn common animal names at Pre-A1–A1 level.",
            image: "assets/images/vocabulary/animals/cat.webp",
            count: 20
        },
        {
            id: "fruits",
            name: "Fruits",
            description: "Learn the names of common fruits in English.",
            image: "assets/images/vocabulary/fruits/apple.webp",
            count: 20
        },
        {
            id: "food",
            name: "Food",
            description: "Explore common meals, snacks, and prepared foods.",
            image: "assets/images/vocabulary/food/rice.webp",
            count: 20
        }
    ];

    let items = [];

    function setVocabulary(data) {
        if (!Array.isArray(data)) {
            throw new Error("Vocabulary data must be an array.");
        }

        items = data;
    }

    function getById(id) {
        return items.find(item => item.id === id);
    }

    function getByCategory(categoryId) {
        return items.filter(item => item.category === categoryId);
    }

    function getCategory(categoryId) {
        return categories.find(category => category.id === categoryId);
    }

    function search(query = "", categoryId = "all") {
        const normalized = query.trim().toLowerCase();

        return items.filter(item => {
            const matchesCategory =
                categoryId === "all" || item.category === categoryId;

            const matchesSearch =
                !normalized ||
                item.word.toLowerCase().includes(normalized) ||
                item.translation.toLowerCase().includes(normalized) ||
                item.id.includes(normalized);

            return matchesCategory && matchesSearch;
        });
    }

    return {
        categories,
        setVocabulary,
        getById,
        getByCategory,
        getCategory,
        search
    };
})();

window.VocabularyData = VocabularyData;
