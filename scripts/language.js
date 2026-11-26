async function setLanguage(language) {
    const response = await fetch(`assets/dictionaries/${language}.json`);
    if (!response.ok) {
        throw new Error(`Failed to load ${language} dictionary: ${response.status}`);
    }

    const translations = await response.json();
    document.documentElement.lang = language === "polish" ? "pl" : "en";
    document.title = translations.title;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = translations[element.dataset.i18n];
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", translations[element.dataset.i18nAriaLabel]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        element.setAttribute("alt", translations[element.dataset.i18nAlt]);
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
}

function handleLanguageError(error) {
    console.error("Unable to change the application language.", error);
    alert("Unable to load the selected language.");
}

document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.language).catch(handleLanguageError);
    });
});

setLanguage("english").catch(handleLanguageError);
