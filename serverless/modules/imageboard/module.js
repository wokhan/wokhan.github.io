// A grid of pictures, with captions taken from their title.
// Options: data-zoomable, data-margin, data-maxheight, data-minheight
let zoomed = null;

function hide() {
    if (zoomed) {
        zoomed.className = "hidden";
    }
}

function zoom(image) {
    if (!zoomed) {
        zoomed = document.createElement("img");
        zoomed.id = "zoomedImg";
        zoomed.className = "hidden";
        zoomed.addEventListener("click", hide);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                hide();
            }
        });
        document.body.appendChild(zoomed);
    }
    zoomed.src = image.src.replace("_mini", "");
    zoomed.alt = image.alt || image.title;
    window.setTimeout(function () { zoomed.className = "zoomed"; }, 1);
}

export default {
    styles: true,
    mount(board) {
        board.classList.add("imageboard");
        const options = board.dataset;

        const items = [...board.querySelectorAll("img")].map(function (image) {
            if (options.zoomable !== undefined) {
                image.addEventListener("click", function () { zoom(image); });
            }
            if (options.margin) { image.style.margin = options.margin; }
            if (options.maxheight) { image.style.maxHeight = options.maxheight; }
            if (options.minheight) { image.style.minHeight = options.minheight; }

            if (!image.title) {
                return image;
            }
            const container = document.createElement("div");
            container.className = "imgcontainer";
            const caption = document.createElement("div");
            caption.className = "imgtitle";
            caption.textContent = image.title;
            container.append(image, caption);
            return container;
        });
        // Drops whatever wrapped the pictures, so that each one is a grid cell
        board.replaceChildren(...items);
    },
    unmount: hide
};
