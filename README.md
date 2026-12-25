# Feetz & Pawz Go Walking

A gentle walking game for the browser. Feetz (cheerful, talkative, easily startled) and Pawz (a shiba, unimpressed) walk a circular trail round a lake, meeting animals for the Professor's Field Guide. The Professor has a suspiciously big mustache.

**Play:** https://ai-gamez-r-funz.github.io/feetz-and-pawz-walking/ (GitHub Pages serves the root of `main`.)

There are six short chapters, then the valley is open to wander. Progress is saved in the browser.

## Controls

| | Keyboard and mouse | Touch |
|---|---|---|
| Walk | WASD or arrows | Left stick |
| Run / tiptoe | Shift / C | Push fully / push gently, or Tiptoe |
| Look, zoom | Drag, wheel | Drag |
| Talk, pick up | E | Tap the prompt |
| Throw a stick | F | Throw |
| Ask Pawz the way, or to say hello | Q | Pawz |
| Jump, photo, journal, menu, sound | Space, P, J, Esc, M | Buttons |

Scenery detail is picked automatically. Change it in the menu, or add `?q=low`, `?q=medium` or `?q=high` to the address.

## Changing things

It is a static site with no build step: edit a file, refresh. Everything it needs is in the repository.

```bash
node tools/serve.mjs
```

Then open http://localhost:8080.

| To change | Look in |
|---|---|
| Dialogue, missions, sights, treasures | `src/story.js` |
| Which animals live where | `CAST` in `src/critters.js` |
| Places, trail and the shape of the land | `PLACES` and `TRAIL` in `src/terrain.js` |
| Colours of the sky through the day | `K` in `src/sky.js` |
| Camera, interactions, quality tiers | `src/main.js` |

`tools/` is only needed to rebuild the prepared assets (run `npm install` there first): `build-characters.mjs` shrinks the originals in `Meshy_models/`, `build-trees.mjs` grows the trees, and `build-vendor.mjs` refreshes the libraries in `vendor/`.

Feetz and the Professor share a skeleton, so every clip on one plays on the other. Feetz borrows the Professor's pick-up-and-throw for sticks.

## Credits

- [three.js](https://threejs.org), MIT
- [threejs-procedural-animals](https://github.com/majidmanzarpour/threejs-procedural-animals) by Majid Manzarpour, MIT. All the animals.
- [ez-tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, MIT. All the trees.
- Grandstander and Patrick Hand fonts, SIL Open Font License
- Feetz, Pawz and the Professor were made with [Meshy](https://www.meshy.ai)

Licence texts sit beside each library and font.

## Licence

The code is [MIT](LICENSE): use it, change it, learn from it. Feetz, Pawz, the Professor and their story are [not included](LICENSE-CHARACTERS.md) and all rights are reserved. Third-party parts keep their own licences, as listed above.
