// Maps the URL anchor to a page element
export function startRouter(engine, loadContent) {
    let current = null;
    let unload = null;
    let request = null;

    async function show(id) {
        let page = engine.pages.find(function (p) { return p.id === id; });
        if (!page) {
            // Unknown anchor: stay where we are, or open the first page on load
            if (current) {
                return;
            }
            page = engine.pages[0];
        }
        if (page === current) {
            return;
        }

        const previous = current;
        current = page;
        if (request) {
            request.abort();
        }
        request = new AbortController();
        const signal = request.signal;

        if (previous) {
            engine.emit("page:unload", { page: previous });
            if (unload) {
                unload();
                unload = null;
            }
            previous.classList.remove("page_active");
        }

        page.classList.add("page_active");
        engine.emit("page:open", { page: page, previous: previous });
        window.scrollTo(0, 0);

        const release = await loadContent(page, engine, signal);
        // The visitor may have moved on while the page was loading
        if (signal.aborted) {
            release();
            return;
        }
        unload = release;
        engine.emit("page:load", { page: page });
    }

    window.addEventListener("hashchange", function () { show(location.hash.slice(1)); });
    show(location.hash.slice(1));
}
