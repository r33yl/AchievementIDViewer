# Achievement ID Viewer

Displays the internal ID of each achievement directly in its tooltip — useful for mod development and debugging.

**[Steam Workshop →](https://steamcommunity.com/sharedfiles/filedetails/?id=3543811266)**

<img width="392" height="247" alt="image" src="https://github.com/user-attachments/assets/cffe2cc6-bfcf-4c81-b6fa-745e16855e82" />

## Features

- Shows the achievement ID as a colored tag in the tooltip
- Works on all achievement tooltips in the game
- Non-destructive — patches `Game.crateTooltip` without breaking other mods
- Steam Achievements remain enabled

## Installation

### Steam (Workshop)

1. Go to the [Steam Workshop page](https://steamcommunity.com/sharedfiles/filedetails/?id=3543811266).
2. Click **Subscribe**.
3. Launch Cookie Clicker via Steam — the mod will load automatically if you have Mod Manager enabled.

### Web version

1. Open [Cookie Clicker](https://orteil.dashnet.org/cookieclicker/).
2. Open the browser console (`F12`).
3. Paste the following and press Enter:

```js
Game.LoadMod("https://r33yl.github.io/AchievementIDViewer/main.js");
```

## License

This project is licensed under the MIT [License](https://github.com/r33yl/achievement-id-viewer/blob/main/LICENSE).
You are free to use, modify, and distribute the code with attribution.
