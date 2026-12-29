// Builds a menu from the [data-menu] elements of the page.
// Optional attributes: data-description, data-menu-image (picture or icon class).
function build(container, list) {
    for (const marker of container.querySelectorAll("[data-menu]")) {
        // Only direct entries: nested ones go into a submenu
        const parent = marker.parentElement.closest("[data-menu]");
        if (parent && parent !== container && container.contains(parent)) {
            continue;
        }

        const item = document.createElement("li");
        item.className = "menu";
        const link = document.createElement("a");

        const image = marker.dataset.menuImage;
        if (image) {
            const icon = document.createElement(image.startsWith("fa") ? "i" : "img");
            if (icon.tagName === "I") {
                icon.className = image;
            } else {
                icon.src = image;
                icon.alt = "";
            }
            link.appendChild(icon);
        }
        link.append(marker.dataset.title);
        if (marker.dataset.description) {
            link.title = marker.dataset.description;
        }

        // Real links keep the menu usable with a keyboard
        if (marker.classList.contains("page")) {
            link.href = "#" + marker.id;
        } else {
            link.tabIndex = 0;
        }
        item.appendChild(link);
        list.appendChild(item);

        if (marker.querySelector("[data-menu]")) {
            const submenu = document.createElement("ul");
            item.appendChild(submenu);
            build(marker, submenu);
        }
    }
}

export default {
    styles: true,
    mount(nav) {
        const list = document.createElement("ul");
        list.setAttribute("data-menu-for", "container");
        nav.appendChild(list);
        build(document.getElementById("container"), list);

        // Small screens: a button (aria-controls) opens the menu
        const button = document.querySelector('[aria-controls="' + nav.id + '"]');
        const setOpen = function (open) {
            nav.classList.toggle("open", open);
            if (button) {
                button.setAttribute("aria-expanded", open);
            }
        };
        if (button) {
            button.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
        }
        window.addEventListener("hashchange", function () {
            setOpen(false);
            // Lets the desktop dropdown close once an entry has been picked
            if (document.activeElement) {
                document.activeElement.blur();
            }
        });
    }
};
