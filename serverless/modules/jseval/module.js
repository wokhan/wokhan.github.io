// Evaluates the <script data-modules-jseval> blocks found in the element.
// Only use it on content you wrote yourself.
export default {
    mount(element) {
        for (const script of element.querySelectorAll("script[data-modules-jseval]")) {
            (0, eval)(script.textContent);
        }
    }
};
