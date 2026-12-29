// Page turning effect: pages are stacked, and the ones before the current one are turned.
// Usage: data-module="book" on any element of index.html
export default {
    styles: true,
    setup(engine) {
        const turn = function (current) {
            const index = engine.pages.indexOf(current);
            engine.pages.forEach(function (page, i) {
                page.style.zIndex = engine.pages.length - i;
                page.style.transitionDelay = Math.max(0, index - i - 1) * 0.1 + "s";
                page.classList.toggle("turned", i < index);
            });
        };
        document.getElementById("container").classList.add("book");
        engine.on("page:open", function (detail) { turn(detail.page); });
    },
    mount() { }
};
