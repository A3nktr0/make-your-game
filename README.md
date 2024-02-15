## make-your-game

With the passing of time and evolution of technology, the human brain has been requesting
more and more stimuli to keep the brain occupied. Boredom happens whenever
people don't receive enough of these stimuli. And you are not receiving enough
of it, so you decide to make **your own game**. And to make it more challenging you decide to use
JavaScript to make it.

Your game will be single player only and you will have to create your
own engine and tools for the game. And as you try to search for all sorts
of information you start to remember all the [60 FPS memes](https://pics.me.me/60-fps-59-fps-35518800.png).

### Objectives

Here are some of the features you want to implement in your game:

- Game runs at at least **60 FPS** at all times
- No frame drops!
- Proper use of **RequestAnimationFrame**
- It is very hard to predict performances in JS. So measure performances to see if your code is fast. This will be tested!
- Pause menu, that includes:
  - Continue
  - Restart
- A score board that displays the following metrics:
  - **Countdown clock or Timer** that will indicate the amount of time the player has until the game ends or the time that the game has been running
  - **Score** that will display the current score (XP or points)
  - **Lives** that shows the number of lives that the player has left
- The use of layers must be minimal but not zero in order to optimize the rendering performance.

You must not use frameworks or canvas, the game must be implemented using plain JS/DOM and HTML only

### Instructions

Animation must have consistent motion, so in order to have a smooth animation (without interruptions or so called jank animation) you must achieve the special number, [**60 FPS**](https://www.algolia.com/developers-tech-blog/code-and-deep-dives/performant-web-animations/). You can see more about performance [here](../good-practices/README.md)

In order to play the game the player must only use the keyboard. The controls must be smooth, in other words you should not need to spam a key to take actions in the game. Instead, for example, if a key is kept pressed, the player must continue to do the relevant action. If the key is released the player should stop doing the action.

Basically, motions triggered by a key must not jank or stutter.

For the pause menu you must be able to pause, restart, and continue the game whenever you want to do so. The frames should not drop if paused.

### Pre-Approved List

Your game will have to respect the genre of one of these games listed below. In other words, the main goal of the game has to be similar to one of these:

- [Bomberman](https://en.wikipedia.org/wiki/Super_Bomberman)
- [Flipper/ Pinball](https://en.wikipedia.org/wiki/Pinball)
- [Space Invaders](https://en.wikipedia.org/wiki/Space_Invaders)
- [Donkey Kong](https://en.wikipedia.org/wiki/Donkey_Kong)
- [Brick Breaker/ Arkanoid](https://en.wikipedia.org/wiki/Arkanoid)
- [Pac-Man](https://en.wikipedia.org/wiki/Pac-Man)
- [Super Mario](https://en.wikipedia.org/wiki/Super_Mario)
- [Tetris](https://en.wikipedia.org/wiki/Tetris)
- [Duck Hunt](https://en.wikipedia.org/wiki/Duck_Hunt)

### Dev Tools

We strongly advise you to use Developer Tools available in every browser (can be accessed using hot keys that depend on the browser or from the browser's Tools menu option).

Developer tools that will help the most with developing this project:

- **Page Inspector**: You can view and edit page content and layout.
- **Web Console**: You can see your `console.log`s and interact with the page using JavaScript.
- **Performance Tool**: You can analyze your site's general responsiveness, performance, Javascript and layout performance.

The tool that will help you the most is the Performance Tool. There you can record a sample of your actions on the site and analyze the FPS, check for frame drops, how much time your functions take to execute, and other useful metrics monitoring.

In the developer tools you can also find a Paint Flashing option that will highlight every paint that happens in your page as actions are performed on it.

This project will help you learn about:

- [`requestAnimationFrame`](https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame)
- [Event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- FPS
- DOM
- [Jank/stutter animation](https://murtada.nl/blog/going-jank-free-achieving-60-fps-smooth-websites)
- [Transform](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)/ [opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity)
- Tasks
  - JavaScript
  - Styles
  - Layout
  - Painting
  - Compositing
- Developer Tools
  - [Firefox](https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_are_browser_developer_tools)
  - [Chrome](https://developers.google.com/web/tools/chrome-devtools)

## scoreboard

### Objectives

You must follow the same [principles](../README.md) as the first subject.

For this project you must implement:

- **scoreboards**
- **go API service** that allows saving the data from the game in JSON format
  - The API should accept POST and GET requests from the client side for the scoreboard data

### Instructions

Just like with the first subject you must respect performance.

In order to tell scores apart the player's name should be requested before submitting the score after the game has ended.

After every game, whether the player wins or loses, a scoreboard should be shown with the five highest scores.

For each score, the scoreboard must display **position**, **name**, **score**, **time** in minutes. Scores must be paginated. For the submitted score, the position percentile must be displayed.

For example:

```console
Congrats O.J, you are in the top 6%, on the 2nd position.

Rank| Name | Score  | time
---------------------------
1st | Kave | 233254 | 12:01
2nd | A.J. | 222555 | 03:00
3rd | O.J. | 14356  | 05:40
4th | -.-  | 13663  | 02:34
5th | iris | 2354   | 00:40

     <- Page 1/50 ->
```

The scores should be displayed in descending order, so that the player with the most points appears on the first place.

You will have to create a **go API service**, where you can load the data (POST), and request it (GET). This service will store the information of each play (name, score, and time) in JSON format and return all the information when requested.
The data can be organized in JSON as you wish.

Here is an example:

```json
[
  {
    "name": "O.j.",
    "Rank": 3,
    "Score": 14356,
    "time": "05:40"
  },
  {
    "name": "Kave",
    "Rank": 1,
    "Score": 233254,
    "time": "12:01"
  },
  ....
]
```

### Allowed Packages

- Only [standard Go](https://golang.org/pkg/) packages are allowed.
- [Gorilla](https://pkg.go.dev/github.com/gorilla/websocket) websocket

This project will help you learn about:

- Creating and using an API
  - POST requests
  - GET requests
- JSON
- Sorting algorithms

## history

### Objectives

You must follow the same [principles](../README.md) as in the first subject.

For this project you must create a **story mode**, a mode in a computer game in which the player plays through a story.

Take for instance **Super Mario** where a story is being told in which the main character tries to save the princess.
With some creativity even [Brick Breaker/ Arkanoid](https://en.wikipedia.org/wiki/Arkanoid) can be done with a story mode.

### Instructions

A story must have some kind of logic and evolution, you must not simply write something on a board and it is done, no!

The story must have at least:

- an introduction, the context and beginning of the story (should be shown before starting the game)
- a development, the story reaches a waypoint (should be shown when you hit a specific score while playing)
- a conclusion, the end of the story (should be shown when the game ends, either with a loss or a victory)

This project will help you learn about:

- Game story mode

## different-maps

### Objectives

You must follow the same [principles](../README.md) as the first subject.

For this project you must create:

- A tileset to use in tile map generation
- Your own engine to generate tile maps. You must not use tile editors!
- At least 3 different [tile maps](https://developer.mozilla.org/en-US/docs/Games/Techniques/Tilemaps)
- Each map should be different from the others

### Instructions

To store the **tile images** efficiently, you should group them all in a single image.
To get the image for a tile, you must select a section of the big image (tile set) and render it into the game.
This will help with performance and memory usage.

---

If you plan to use scrolling tile maps it can be pretty costly on [rendering performance](https://developer.mozilla.org/en-US/docs/Games/Techniques/Tilemaps#Performance). So you must take special caution if you do so. One of the best ways is to render only the tiles that will be visible to the player using opacity or other methods. Sometime this is not enough.

---

A tile map can be mapped to a logical grid, helping with the map display and the game logic. Here is an example of a tile map data structure:

```js
let map = {
  columns: 5,
    rows: 5,
    size: 25,
    tiles: [
        1, 3, 3, 3, 1,
        1, 1, 1, 1, 1,
        1, 1, 1, 1, 1,
        1, 3, 1, 1, 1,
        1, 3, 1, 2, 1,
        1, 3, 1, 2, 2,
    ],
    getTile: (col, row) => this.tiles[row * map.columns + col]
}
```

This will generate a map object that contains:

- `columns` the number of columns that the grid will have
- `rows` the number of rows that the grid will have
- `size` the size of the map
- `tiles` the array with the grid logic
- `getTile` the function to get the tile position

**Note that this is an example! You can add properties that better suit your game**

This project will help you learn about:

- [Tile maps](https://developer.mozilla.org/en-US/docs/Games/Techniques/Tilemaps)
- Image manipulation
- Rendering
