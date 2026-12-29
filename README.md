<div align="center">

# Heavyish

**A cloud or a jumbo jet: which is heavier?**<br>
A daily guessing game with a giant scale, in a harbour made of characters.

### [▶ Play in your browser](https://s0uru.github.io/heavyish/)

[![Two cranes hold a cloud and a plane over a giant scale, and a cat lies on top](docs/start.jpg)](https://s0uru.github.io/heavyish/)

</div>

## How to play

Two things hang above the scale. Pick the heavier one, then watch them fall.

| Your pick | The answer |
| :---: | :---: |
| ![A toilet and a million dollar bills hang above the scale](docs/guess.jpg) | ![The dollar bills are 29 times heavier](docs/answer.jpg) |

- There are 10 new pairs every day, the same for everyone
- The weights get closer from pair to pair, so the day starts easy and ends hard
- The arrow keys work too
- Your result can be shared as colored signs, without giving away the answers
- Playing every day builds a streak

## Look around the harbour

- The bigger the difference, the higher the light thing flies
- When one thing is over 15 times heavier, the other one never comes down again
- The cat on the crane sleeps, yawns and washes its paw, until something falls on the scale
- It is the same cat as in [Guesscii](https://github.com/s0uru/guesscii) and [Hundredish](https://github.com/s0uru/hundredish)

## Where the weights come from

There are 310 things, from a mosquito up. Many weights come from Wikipedia, and the results link to the page. Things with only a rough weight are paired with something clearly lighter or heavier, so that nobody can argue about the answer.

## Run it yourself

You need [Node.js](https://nodejs.org) 24 or newer.

```
npm install
npm run dev
```

Then open the address shown in the terminal.

## How it works

1. The whole harbour is painted small on a canvas, 40 times a second.
2. The things are flat drawings, stacked in layers so that they look solid when they turn.
3. A WebGL shader turns the painting into characters, like in Guesscii and Hundredish.
4. The text and the buttons are normal HTML on top of it.

Made with React, TypeScript and Vite, without any game or graphics library.

<details>
<summary>Project structure</summary>

| File | Purpose |
| --- | --- |
| `src/things.ts` | The things and their weights |
| `scripts/art.ts` | Collects the drawings of the things |
| `scripts/drawings.ts` | Drawings made for this game |
| `src/art.json` | All drawings, made by `scripts/art.ts` |
| `src/daily.ts` | The pairs of each day |
| `src/record.ts` | Saves today's game, the streak and the best score |
| `src/share.ts` | The result in colored signs |
| `src/Harbour.tsx` | Turns the painting into characters |
| `src/scenery.ts` | The painting of the harbour, with everything that moves in it |
| `src/models.ts` | Turns the drawings into models |
| `src/cat.ts` | The cat |
| `src/stage.ts` | What the game tells the harbour, and how far things fly |
| `src/Round.tsx`, `src/Results.tsx` | The screens |

</details>

### Adding a thing

Add a line to `src/things.ts`, then run `npm run art` to collect its drawing. This also changes the pairs of every day.

## Credits

Most drawings come from [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT).
