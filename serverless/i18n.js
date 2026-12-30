// Two languages: page content lives in content/<lang>/, and the few texts of index.html
// carry their French version in data-*-fr attributes (English being the markup itself).
const languages = ["en", "fr"];
const key = "lang";

// In order: the address (?lang=fr), the last choice made, the browser language
function detect() {
    const asked = new URLSearchParams(location.search).get(key);
    if (languages.includes(asked)) {
        remember(asked);
        return asked;
    }
    try {
        const saved = localStorage.getItem(key);
        if (languages.includes(saved)) {
            return saved;
        }
    } catch (error) {
        // Storage can be blocked: fall back on the browser language
    }
    return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function remember(lang) {
    try {
        localStorage.setItem(key, lang);
    } catch (error) {
        // Nothing to do: the address still carries the choice
    }
}

export function setupLanguage() {
    const lang = detect();
    document.documentElement.lang = lang;

    if (lang === "fr") {
        for (const element of document.querySelectorAll("[data-title-fr]")) {
            element.dataset.title = element.dataset.titleFr;
        }
        for (const element of document.querySelectorAll("[data-description-fr]")) {
            element.dataset.description = element.dataset.descriptionFr;
        }
        for (const element of document.querySelectorAll("[data-text-fr]")) {
            element.textContent = element.dataset.textFr;
        }
    }

    // The button shows the flag of the other language
    const other = lang === "fr" ? "en" : "fr";
    const button = document.querySelector(".langswitch");
    if (button) {
        const label = other === "fr" ? "Passer en français" : "Switch to English";
        button.querySelector("img").src = "content/assets/flags/" + other + ".svg";
        button.title = label;
        button.setAttribute("aria-label", label);
        button.lang = other;
        button.addEventListener("click", function () {
            const url = new URL(location.href);
            url.searchParams.set(key, other);
            location.assign(url);
        });
    }
    return lang;
}
