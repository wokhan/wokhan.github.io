// A video preview which becomes a player on click.
// Options: data-id, data-picture, data-title
function play(owner) {
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(owner.dataset.id) + "?rel=0&autoplay=1";
    frame.title = owner.dataset.title || "Video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    owner.replaceChildren(frame);
    owner.classList.add("playing");
}

export default {
    styles: true,
    mount(element) {
        element.classList.add("video");
        const preview = document.createElement("button");
        preview.type = "button";
        const image = document.createElement("img");
        image.src = "https://img.youtube.com/vi/" + encodeURIComponent(element.dataset.id) + "/" + (element.dataset.picture || "0") + ".jpg";
        image.alt = "Play " + (element.dataset.title || "video");
        preview.appendChild(image);
        preview.addEventListener("click", function () { play(element); });
        element.replaceChildren(preview);
    }
};
