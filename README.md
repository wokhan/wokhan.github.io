Wokhan Solutions website, built on a client-side only "engine" in plain JavaScript: no build step, no server code.

## Layout

- `index.html`: site map. Each page is a `<div class="page" data-content="name">`, and `data-menu` elements build the menu.
- `content/en/name.md` and `content/fr/name.md`: the content of a page in each language, in Markdown. HTML is allowed for what Markdown cannot do.
- Texts written in `index.html` take their French version from `data-title-fr`, `data-description-fr` and `data-text-fr`.
- `serverless/`: the engine.
  - `core.js`: startup and events (`page:open`, `page:load`, `page:unload`)
  - `router.js`: URL anchor to page
  - `content.js`: fetches and renders Markdown
  - `i18n.js`: language choice (`?lang=`, last choice, browser language)
  - `loader.js`: imports and mounts modules
  - `vendor/marked.js`: Markdown parser ([marked](https://github.com/markedjs/marked), MIT)
  - `modules/name/module.js`

## Modules

Use one with `data-module="name"`, in `index.html` or in a page. It is imported on demand.

```js
export default {
    styles: true,       // loads styles/default.css
    setup(engine) {},   // once
    mount(element) {},  // for each element
    unmount(element) {} // when leaving the page
};
```

Available: `menu`, `imageboard`, `youtube`, `music`, `book`, `jseval`.

## Run locally

Any static file server will do, for instance `python -m http.server`.
