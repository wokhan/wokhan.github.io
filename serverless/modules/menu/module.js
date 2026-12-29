Wokhan.ServerLess.Modules.add(
    {
        name: "menu",
        type: Wokhan.ServerLess.Modules.Types.Global,
        friendlyName: "Page menu",
        icon: "",
        description: "",
        settingsKeys: ["caption", "static", "image"],
        init: function () {
            Wokhan.ServerLess.Engine.addCSS(this.name + "/styles/default.css");
            this.initToggle();
            Wokhan.ServerLess.Actions.PageOpen.push(function (page, pageidx, cpageidx) {
                if (page.id === "menu") {
                    return true;
                } else {
                    Wokhan.ServerLess.Engine._openpagedefault(page, pageidx, cpageidx);
                }
            });
        },
        initToggle: function () {
            const button = document.querySelector(".menutoggle");
            if (!button) {
                return;
            }
            const nav = document.getElementById(button.getAttribute("aria-controls"));
            const setOpen = function (open) {
                nav.classList.toggle("open", open);
                button.setAttribute("aria-expanded", open);
            };
            button.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
            window.addEventListener("hashchange", function () {
                setOpen(false);
                // Lets the desktop dropdown close once an entry has been picked
                if (document.activeElement) { document.activeElement.blur(); }
            });
        },
        apply: function (container, parent, prvallmenu) {
            if (Wokhan.ServerLess.Engine.CheckApplied(this, container, false)) {
                return;
            }

            const allmenu = [].slice.call(container.querySelectorAll("[data-modules-menu]"));
            if (!allmenu.length) {
                return;
            }

            let menuContainer = document.querySelector("ul[data-menu-for=" + container.id + "]");
            if (!menuContainer) {
                menuContainer = document.createElement("ul");
                menuContainer.setAttribute("data-menu-for", container.id);
                (parent || container).appendChild(menuContainer);
            }

            while (allmenu.length) {
                const marker = allmenu.shift();
                if (prvallmenu) {
                    delete prvallmenu[prvallmenu.indexOf(marker)];
                }

                if (marker === undefined) { continue; }
                const li = document.createElement("li");
                li.className = "menu";

                const mlnk = document.createElement("a");
                //mlnk.setAttribute("data-menu-linkid", marker.id);
                const img = marker.getAttribute("data-menu-image");
                if (img !== null) {
                    let xtimg;
                    if (img.startsWith("fa")) {
                        xtimg = document.createElement("i");
                        xtimg.className = img;
                    } else {
                        xtimg = document.createElement("img");
                        xtimg.src = img;
                        xtimg.alt = "";
                    }
                    mlnk.appendChild(xtimg);
                }
                mlnk.appendChild(document.createTextNode(marker.title));
                li.appendChild(mlnk);

                const title = marker.getAttribute("data-description");
                if (title !== null) {
                    mlnk.title = title;
                }

                menuContainer.appendChild(li);
                
                // Real links keep the menu usable with a keyboard
                if (marker.classList.contains("page")) {
                    mlnk.href = "#" + marker.id;
                } else {
                    mlnk.tabIndex = 0;
                }

                this.apply(marker, li, allmenu);
            }
        }
    });