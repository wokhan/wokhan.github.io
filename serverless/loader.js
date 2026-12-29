// Imports modules on demand and mounts them on [data-module="name"] elements
const modules = new Map();

async function load(name, engine) {
    if (!/^[a-z0-9-]+$/.test(name)) {
        throw new Error("Invalid module name");
    }

    const module = (await import("./modules/" + name + "/module.js")).default;
    if (module.styles) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = new URL("./modules/" + name + "/styles/default.css", import.meta.url).href;
        document.head.appendChild(link);
    }
    if (module.setup) {
        await module.setup(engine);
    }
    return module;
}

// Returns a function which unmounts everything that was mounted
export async function mountAll(root, engine) {
    const elements = [...root.querySelectorAll("[data-module]")];
    const mounted = [];

    for (const element of elements) {
        const name = element.dataset.module;
        try {
            if (!modules.has(name)) {
                modules.set(name, load(name, engine));
            }
            const module = await modules.get(name);
            if (module.mount) {
                await module.mount(element, engine);
                mounted.push([module, element]);
            }
        } catch (error) {
            // A broken module must not take the page down with it
            engine.log("Loader", "Module " + name + " failed: " + error.message);
        }
    }

    return function () {
        for (const [module, element] of mounted) {
            if (module.unmount) {
                module.unmount(element);
            }
        }
    };
}
