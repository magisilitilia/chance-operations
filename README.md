# Last Chance Bar & Grill

A random meal generator built in p5.js. Press a button and chance plates up a protein, a base, and a vegetable. Then curate the menu: switch off the foods you don't eat, and the generator only draws from what's left. Download any plate you like as an image.

![Three generated plates: salmon with rice and broccoli, chicken with ramen and carrots, and eggs with fried potatoes and green beans](screenshots/preview.png)

**▶ [Try it in your browser](https://magisilitilia.github.io/chance-operations/)** · **[View the sketch in the p5.js editor](https://editor.p5js.org/alissa.barendse/sketches)** ✏️

*Creative Project 2: Chance Operations · UCF Digital Media MA · Fall 2026*

---

## Concept

Deciding what to make for dinner is a small, daily chore. Last Chance Bar & Grill hands that decision to chance. It's also a tool for writers and game makers: a quick way to keep the meals in a story fresh and avoid repeating the same dish.

## How chance and curation work

- **Randomness:** each press of **🎲 Generate Random Meal** picks one protein, one base, and one vegetable at random with p5.js `random()`.
- **Curation:** on the **Customize Options** screen you switch individual foods on or off. The generator only picks from foods that are switched on, and each row keeps at least one choice so a meal is always possible.
- **A different meal each time:** the full menu has 4 proteins × 3 bases × 4 vegetables = **48 possible plates**. The illustrations layer on top of each other, so every combination looks like its own dish.

## How to use it

| Input | What it does |
|---|---|
| **Click to Start**, then **I'm ready for my meal!** | Go to the plate |
| **🎲 Generate Random Meal** | Serve a new random plate |
| **Customize Options** or `O` | Choose which foods can appear |
| **Save Settings** or `Enter` | Go back to the plate |
| **Download Meal** or `E` | Save the current plate as a PNG |
| `Spacebar` | Return to the start screen |

## Running it on Windows 11

**Option 1, no install (recommended):**
1. Open Microsoft Edge or Google Chrome.
2. Go to **https://magisilitilia.github.io/chance-operations/**
3. Click **Click to Start**.

**Option 2, the p5.js web editor:** open the editor link at the top of this page and press ▶ Play.

**Option 3, from the downloaded files:**
1. On this page, click **Code → Download ZIP** and unzip it.
2. Install [Visual Studio Code](https://code.visualstudio.com/) and its **Live Server** extension.
3. Open the unzipped folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.

Opening `index.html` by double-clicking it won't work, because browsers block loading images straight from your hard drive. An internet connection is needed in every option to load p5.js and the fonts.

## Assets I made myself

All food illustrations were drawn by me:

1. Salmon (`images/salmon.png`)
2. Eggs (`images/eggs.png`)
3. Chicken (`images/chicken.png`)
4. Steak (`images/steak.png`)
5. Rice (`images/rice.png`)
6. Ramen (`images/ramen.png`)
7. Fried potatoes (`images/fried-potatoes.png`)
8. Broccoli (`images/broccoli.png`)
9. Carrots (`images/carrots.png`)
10. Green beans (`images/green-beans.png`)
11. Bell peppers (`images/bell-peppers.png`)

The plate and the wood-grain lines are drawn in code. ✏️ Confirm or add credits for the background texture (`images/background.png`) and the options and download icons.

## Other credits

- Built with [p5.js](https://p5js.org/)
- Fonts: Revla Serif and Montserrat via Adobe Fonts

## AI usage

✏️ If you used AI for any assets or code help, describe it here with an example prompt. If not, delete this section.
