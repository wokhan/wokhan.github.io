// Fetches the Markdown content of an element and mounts the modules it uses.
// HTML is allowed in those files, so only load content you wrote yourself.
import { mountAll } from "./loader.js";
import { marked } from "./vendor/marked.js";

export async function renderContent(element, engine, signal) {
    const name = element.dataset.content;
    const inner = document.createElement("div");
    inner.className = "page_content";

    try {
        // "no-cache" still uses the browser cache, after checking the file has not changed
        const response = await fetch("content/" + engine.lang + "/" + name + ".md", { cache: "no-cache", signal: signal });
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        inner.innerHTML = marked.parse(await response.text());
    } catch (error) {
        if (error.name === "AbortError") {
            return function () { };
        }
        engine.log("Content", "Cannot load " + name + ": " + error.message);
        inner.innerHTML = engine.lang === "fr"
            ? "<p>Impossible de charger cette page. Réessayez plus tard.</p>"
            : "<p>This page could not be loaded. Please try again later.</p>";
    }

    element.replaceChildren(inner);
    runScripts(inner);
    const unmount = await mountAll(inner, engine);

    return function () {
        unmount();
        inner.remove();
    };
}

export async function loadContent(page, engine, signal) {
    return page.dataset.content ? renderContent(page, engine, signal) : function () { };
}

// Scripts inserted through innerHTML do not run: recreate them
function runScripts(root) {
    // Scripts meant for the jseval module are left to it
    for (const old of root.querySelectorAll("script:not([data-modules-jseval])")) {
        const script = document.createElement("script");
        for (const attribute of old.attributes) {
            script.setAttribute(attribute.name, attribute.value);
        }
        script.textContent = old.textContent;
        old.replaceWith(script);
    }
}
