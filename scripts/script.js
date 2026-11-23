"use strict";

// Imports for cleaner code :D
import Enemy from "./enemyClass.js"; //Imports the enemy class
import templates from "./enemyTemplates.js";
import maps from "./mapTemplates.js";
import enemyLayouts from "./enemyLayouts.js";
import Tower from "./towerClass.js";
import towerTemplates from "./towerTemplates.js";
// import waveTimer from "./waveTimerClass.js";
import Game from "./gameClass.js";
// Load the UI font. It is called UIFont

async function loadCustomFont() {
    try {
        // 1. Define the FontFace with a name and the relative path to your asset
        const UIFont = new FontFace("UIFont", "url(./assets/ui-font.ttf)");

        // 2. Wait for the font file to download and parse
        const loadedFont = await UIFont.load();

        // 3. Add the loaded font to the document's FontFaceSet
        document.fonts.add(loadedFont);

        // 4. (Optional) Apply it immediately to the body or specific element

        console.log("Font loaded successfully!");
    } catch (error) {
        console.error("Failed to load font:", error);
    }
}

// guess what this does lmao
loadCustomFont();

// spawnButton and the spawnInput dorpdown menu (I realized i misspelled dropdown)
// All of the DOM elements that i am using
const glowSelector = document.getElementById("glowSelector");

const gameContainer = document.getElementById("gameContainer");

const gameCanvas = document.getElementById("gameCanvas");
const loadingScreen = document.getElementById("loadingScreen");
const loadingText = document.getElementById("loadingText");
const mapButtons = document.querySelectorAll(".map");
const playButton = document.getElementById("playButton");
const mapMenuContainer = document.getElementById("mapMenuContainer");
const playerInfoContainer = document.getElementById("playerInfoContainer");
const sideContainer = document.getElementById("sideContainer");

const equipmentButton = document.getElementById("equipmentButton");
const equipmentMenuContainer = document.getElementById(
    "equipmentMenuContainer",
);
const equipmentCloseButton = document.getElementById("equipmentCloseButton");


// Test for fitting text into tower thingys
function fitTextToContainer(textElement) {
    let currentFontSize = parseFloat(
        window.getComputedStyle(textElement).fontSize,
    );
    while (textElement.scrollWidth > textElement.clientWidth) {
        textElement.style.fontSize = `${currentFontSize - 1}px`;
        currentFontSize -= 1;
    }
}
const equippedTowerTexts = document.querySelectorAll(".equippedTower div");
equippedTowerTexts.forEach((text) => {
    fitTextToContainer(text);
});

// Test for fitting text into tower thingys

// Hide and make inert
function hidert(menu) {
    menu.setAttribute("hidden", "");
    menu.setAttribute("inert", "");
}
// unhide and make active
function unhidert(menu) {
    menu.removeAttribute("hidden");
    menu.removeAttribute("inert");
}

// Rounds and other misc
// Code towers in rn
const equippedTowers = []; // Array to hold equipped towers
const equippedPerks = []; // Array to hold equipped perks
let currentGame = null;
let currentMenu = "main"; // Possible values: "main", "towers", "perks", "settings"
const canvas = gameCanvas;

// Main Game Loop (VERY IMPORTANT)

function gameLoop(timestamp) {
    // Updates the game values
    // Update is not causing the low framerate
    currentGame.update(timestamp);

    // Check if the game is over (basehp <= 0)
    if (currentGame.baseHp <= 0) {
        currentGame.baseHp = 0;
        currentGame.draw(); // Draw the final state of the game before reloading
        window.alert("Game Over! You ran out of HP. The page will now reload.");
        location.reload();
        return; // Stop the game loop if the game is over
    }

    // Draws all of the elements of the screen

    // Something in here is throttleing
    // but what...
    //
    currentGame.draw();

    // Request next frame (approx. 60 FPS)
    requestAnimationFrame(gameLoop);
}

// Other stuff such as event listeners and such

// On page load, hide the loading screen after a short delay to ensure all assets are loaded
window.addEventListener("DOMContentLoaded", () => {
    loadingText.textContent = "Done!";
    setTimeout(() => {
        loadingScreen.hidden = true;
        loadingScreen.setAttribute("inert", "");
    }, 900); // Adjust the delay as needed
});

// FULLY WORKS (returns the x and y based on the canvas)
canvas.addEventListener("mousemove", (e) => {
    if (!currentGame) {
        console.log("Game not started. Click 'Start Game' first.");
        return;
    }
    const rect = canvas.getBoundingClientRect();
    // 2. Calculate the mouse position relative to the canvas element (in CSS pixels)
    const cssX = e.clientX - rect.left;
    const cssY = e.clientY - rect.top;
    // 3. Scale the CSS coordinates to match the internal canvas resolution
    currentGame.cursorPos.x =
        Math.round((cssX / rect.width) * canvas.width) / currentGame.zoom;
    currentGame.cursorPos.y =
        Math.round((cssY / rect.height) * canvas.height) / currentGame.zoom;
});

canvas.addEventListener("click", (e) => {
    if (!currentGame) {
        console.log("Game not started. Click 'Start Game' first.");
        return;
    }
    currentGame.placingTowerEnd();
});
// Key listener for the game W A S and D for movement and - + for zoom
document.addEventListener("keydown", (e) => {
    if (!currentGame) return;
    if (e.key == "w") currentGame.dyOffset = 1;
    if (e.key == "s") currentGame.dyOffset = -1;
    if (e.key == "a") currentGame.dxOffset = 1;
    if (e.key == "d") currentGame.dxOffset = -1;
    if (e.key == "-") {
        if (currentGame.zoom > 0.5) {
            currentGame.zoom = Math.round((currentGame.zoom - 0.1) * 10) / 10; // Round to one decimal place
        } else {
            currentGame.zoom = 0.5;
        }
        currentGame.alert = `Zoom: ${currentGame.zoom}x`;
        currentGame.alertAlpha = 1;
    }
    if (e.key == "=") {
        if (currentGame.zoom < 2) {
            currentGame.zoom = Math.round((currentGame.zoom + 0.1) * 10) / 10; // Round to one decimal place
        } else {
            currentGame.zoom = 2;
        }
        currentGame.alert = `Zoom: ${currentGame.zoom}x`;
        currentGame.alertAlpha = 1;
    }
    console.log(e.key);
});

document.addEventListener("keyup", (e) => {
    if (!currentGame) return;
    if (e.key == "w") currentGame.dyOffset = 0;
    if (e.key == "s") currentGame.dyOffset = 0;
    if (e.key == "a") currentGame.dxOffset = 0;
    if (e.key == "d") currentGame.dxOffset = 0;
    if (e.key == "Escape") currentGame.placingTowerCancel();
});
glowSelector.addEventListener("change", (e) => {
    if (!currentGame) {
        window.alert("Game not started. Click 'Start Game' first.");
        return;
    } else {
        currentGame.glow = e.target.value;
    }
});

// Event listeners for menu stuffs
mapButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const mapId = button.id;
        console.log(`Map selected: ${mapId}`);
        button.setAttribute("disabled", ""); // Disable the button to prevent multiple clicks
        button.style.opacity = "0.5"; // Visual feedback for disabled button

        const bgImage = new Image();
        bgImage.src = `./assets/images/bg/${mapId}.png`;
        bgImage.onload = () => {
            hidert(mapMenuContainer);
            hidert(playerInfoContainer);
            hidert(sideContainer);
            unhidert(gameContainer);
            currentGame = new Game(
                document.getElementById("gameCanvas"),
                document.getElementById("bgCanvas"),
                document.getElementById("towerCanvas"),
                document.getElementById("hudCanvas"),

                maps[mapId],
                bgImage,
                ["blaster"],
                ["crimsonCatseyeRipoff"],
            );
            if (mapId !== "cemeterySeason") {
                currentGame.queueEnemies(enemyLayouts.normalEnemies);
            } else {
                currentGame.queueEnemies(enemyLayouts.cemeterySeasonEnemies);
            }
            currentGame.spawnEnemiesForRound(0);
            currentGame.roundTimes[0].start();
            requestAnimationFrame(gameLoop);
        };
    });
});

// When play button is clicked
playButton.addEventListener("click", () => {
    // Hide play button and show map selection
    hidert(playButton);
    unhidert(mapMenuContainer);
});

// On window resize, refit text inside the tower thingies
window.addEventListener("resize", () => {
    // So that it refits the text when the window is resized
    equippedTowerTexts.forEach((text) => {
        text.style.fontSize = "2rem";
        fitTextToContainer(text);
    });
});

// Event listener for the equipment button

equipmentButton.addEventListener("click", () => {
    // Toggle menu visibility
    if (equipmentMenuContainer.hasAttribute("hidden")) {
        unhidert(equipmentMenuContainer);
    } else {
        hidert(equipmentMenuContainer);
    }
});

equipmentCloseButton.addEventListener("click", () => {
    hidert(equipmentMenuContainer);
});

const towerButtons = document.querySelectorAll(".towerItem");
towerButtons.forEach((towerButton) => {
    towerButton.addEventListener("click", () => {
      if (equippedTowers.contains(towerButton.id)) {
        // If the tower is alr equipped, unequip it
        const index = equippedTowers.indexOf(towerButton.id);
        if (index > -1) {
          equippedTowers.splice(index, 1);
          towerButton.classList.remove("equipped");
          const targetSlotImg = document.getElementById(`equippedTower${index + 1}`);
          if (targetSlot) {
            
            targetSlotImg
          }
        }
      } else {
        // If the tower is not equipped, equip it
        equippedTowers.push(towerButton.id);
        towerButton.classList.add("equipped");
  
      }
      console.log("Equipped Towers:", equippedTowers);
    });
});
