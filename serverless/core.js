// ServerLess: a client-side only module engine. No build step, no server code.
import { startRouter } from "./router.js";
import { loadContent, renderContent } from "./content.js";
import { mountAll } from "./loader.js";
import { setupLanguage } from "./i18n.js";

const bus = new EventTarget();

// Events: "page:open" { page, previous }, "page:load" { page }, "page:unload" { page }
const engine = {
    lang: "en",
    pages: [...document.querySelectorAll(".page")],
    on(type, handler) {
        bus.addEventListener(type, function (e) { handler(e.detail); });
    },
    emit(type, detail) {
        bus.dispatchEvent(new CustomEvent(type, { detail: detail }));
    },
    log(source, message) {
        console.log("[ServerLess] [" + source + "] " + message);
    }
};

async function start() {
    // Before the modules, so that the menu is built in the right language
    engine.lang = setupLanguage();
    // Modules declared in index.html are mounted once and stay
    await mountAll(document.body, engine);
    // So is content declared outside of pages
    for (const element of document.querySelectorAll("[data-content]:not(.page)")) {
        await renderContent(element, engine);
    }
    startRouter(engine, loadContent);
}

start();
