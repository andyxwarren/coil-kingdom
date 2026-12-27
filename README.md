# Coil Kingdom
A 3D snake game for the browser, on tablets and phones held either way up. Steer a lifelike snake through a jungle with a river, a waterfall and temple ruins. Eat, grow, evolve through five kinds of snake, then face a boss at the end of each two-minute round. There is also a ladder of 30 challenges. Easy, Medium and Hard. No adverts, no purchases, no accounts, no other players. Progress stays on the device.

Open `index.html` through any web server, for example `python3 -m http.server`.

- `js/data.js` holds the numbers and names: difficulty, rivals, power-ups, upgrades, challenges, saved games. Start here to change how the game plays.
- `js/snake.js` builds the snakes and colour patterns; `js/world.js` the jungle; `js/bosses.js` the four bosses; `js/tex.js` pictures made in code.
- `js/main.js` is the game and its menus, `js/sound.js` the sounds (all made in code), `js/update.js` new versions and playing offline, `js/trouble.js` the message shown if the game can't start.
- `play.js` is all of those joined into one file that older iPads can read. The page uses it, so change the files in `js/` and rebuild with [esbuild](https://esbuild.github.io).

Drawn with [three.js](https://threejs.org) (MIT licence, see `lib/LICENSE.txt`), with our own painted skins and jungle surfaces.
