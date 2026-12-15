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

import Blaster from "./towerClasses/blasterClass.js";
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

// For the funny cause yes

function HelloWorld(print) {
    if (print === "print") {
        console.log("Hello World!");
    }
}

HelloWorld("print");

// spawnButton and the spawnInput dorpdown menu (I realized i misspelled dropdown)
// All of the DOM elements that i am using
const glowSelector = document.getElementById("glowSelector");

const gameContainer = document.getElementById("gameContainer");

const enemyCanvas = document.getElementById("enemyCanvas");
const hudCanvas = document.getElementById("hudCanvas");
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
const equippedTowers = {
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
}; // Array to hold equipped towers
const equippedPerks = []; // Array to hold equipped perks
let currentGame = null;
let currentMenu = "none";
const canvas = document.getElementById("menuCanvas"); // The topmost canvas receives HUD, slot, and map clicks

// Main Game Loop (VERY IMPORTANT)
//
function gameLoop(timestamp) {
    // one update before going into the difficulties
    currentGame.gameTick(timestamp);
    currentGame.updateScreen();
    if (currentGame.state === "choosingDiff") {
    }
    // Updates the game values
    // Basically is one game tick (without drawing)
    // Update is not causing the low framerate
    //
    currentGame.gameTick(timestamp);

    currentGame.updateScreen();

    // Check if the game is over (basehp <= 0)
    if (currentGame.baseHp <= 0) {
        currentGame.baseHp = 0;
        currentGame.updateScreen(); // Draw the final state of the game before reloading
        window.alert("Game Over! You ran out of HP. The page will now reload.");
        location.reload();
        return; // Stop the game loop if the game is over
    }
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
        currentGame.alert(`Zoom: ${currentGame.zoom}x`);
        currentGame.renderer.updateBg(
            currentGame.restrictedAreas,
            false,
            currentGame.zoom,
            currentGame.xOffset,
            currentGame.yOffset,
        );
    }
    if (e.key == "=") {
        if (currentGame.zoom < 2) {
            currentGame.zoom = Math.round((currentGame.zoom + 0.1) * 10) / 10; // Round to one decimal place
        } else {
            currentGame.zoom = 2;
        }
        currentGame.alert(`Zoom: ${currentGame.zoom}x`);
        currentGame.renderer.updateBg(
            currentGame.restrictedAreas,
            false,
            currentGame.zoom,
            currentGame.xOffset,
            currentGame.yOffset,
        );
    }
    console.log(e.key);
    currentGame.updateScreen();
    currentGame.renderer.updateTowers(
        currentGame.towers,
        currentGame.zoom,
        currentGame.xOffset,
        currentGame.yOffset,
    );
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
        currentGame.renderer.glow = e.target.value;
        currentGame.glow = e.target.value;
    }
    currentGame.updateScreen();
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
            hidert(equipmentMenuContainer);
            currentGame = new Game(
                document.getElementById("enemyCanvas"),
                document.getElementById("bgCanvas"),
                document.getElementById("projectileCanvas"),
                document.getElementById("towerCanvas"),
                document.getElementById("selectedTowerCanvas"),
                document.getElementById("hudCanvas"),
                document.getElementById("alertCanvas"),
                document.getElementById("menuCanvas"),
                maps[mapId],
                bgImage,
                ["blaster"],
                ["crimsonCatseyeRipoff"],
            );
            currentGame.renderer.updateBg(
                currentGame.restrictedAreas,
                false,
                currentGame.zoom,
                0,
                0,
            );
            currentGame.updateScreen();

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

// Tower Equipment Logic here \/
const towerButtons = document.querySelectorAll(".towerItem");
towerButtons.forEach((towerButton) => {
    towerButton.addEventListener("click", () => {
        if (Object.values(equippedTowers).includes(towerButton.id)) {
            // If the tower is alr equipped, unequip it
            const index = Object.values(equippedTowers).indexOf(towerButton.id);
            console.log(
                `Unequipping tower: ${towerButton.id} at index ${index}`,
            );
            if (index > -1) {
                equippedTowers[index] = null;
                towerButton.classList.remove("equipped");
                // Remove all inner HTML for that slot
                const targetSlot = document.getElementById(`towerSlot${index}`);
                targetSlot.innerHTML = "";
                console.log(`Unequipped tower: ${towerButton.id}`);
            }
        } else {
            // If the tower is not equipped, equip it
            if (Object.values(equippedTowers).indexOf(null) === -1) {
                console.log("Maximum number of equipped towers reached.");
                return;
            }
            console.log(`Equipping tower: ${towerButton.id}`);
            equippedTowers[Object.values(equippedTowers).indexOf(null)] =
                towerButton.id;
            console.log(`Equipped tower: ${towerButton.id}`);
            towerButton.classList.add("equipped");
            const index = Object.values(equippedTowers).indexOf(towerButton.id);

            // Makes the tower image element
            const imageElement = document.createElement("img");
            imageElement.src = `./assets/images/towerSprites/${towerButton.id}.webp`;
            imageElement.alt = towerButton.id;

            // Makes the cost element for that tower
            const costElement = document.createElement("span");
            costElement.classList.add("towerCost");
            costElement.id = `towerCost${index}`;
            costElement.textContent = `$${towerTemplates[towerButton.id]?.placementCost ?? "N/A"}`;

            // Makes the name container element for that tower
            const nameContainerElement = document.createElement("div");
            nameContainerElement.classList.add("towerNameContainer");
            nameContainerElement.id = `towerNameContainer${index}`;

            // Handles the tower name
            //              |
            //              |
            //              |
            // ALL OF THIS \/
            const towerName = towerButton.id;

            // returns uppercase and adds spaces between words e.g. "blasterTower" becomes ["Blaster", "Tower"]
            const towerNameArray = towerName
                .split(/(?=[A-Z])/)
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1));

            // Groups the words into pairs of two and joins them with a space and puts all groups into an array
            // e.g. ["Hi", "There", "How", "Are", "You"] becomes ["Hi There", "How Are", "You"]

            const groupedTowerNameArray = [];
            for (let i = 0; i < towerNameArray.length; i += 2) {
                const group = towerNameArray.slice(i, i + 2).join(" ");
                groupedTowerNameArray.push(group);
            }
            console.log("Grouped Tower Name Array:", groupedTowerNameArray);

            // Puts all of the grouped array texts into spans and appends them to a div element
            groupedTowerNameArray.forEach((text) => {
                const span = document.createElement("span");
                span.textContent = text;
                nameContainerElement.appendChild(span);
            });

            // Append everything to the target slot
            const targetSlot = document.getElementById(`towerSlot${index}`);
            console.log(`Appending elements to towerSlot${index}`);
            console.log("Target Slot:", targetSlot);
            console.log("Index:", index);
            targetSlot.innerHTML = ""; // Clear any existing content
            targetSlot.appendChild(costElement);
            targetSlot.appendChild(imageElement);
            targetSlot.appendChild(nameContainerElement);

            fitTextToContainer(nameContainerElement); // Fit the text to the container
        }
        console.log("Equipped Towers:", equippedTowers);
    });
});

canvas.addEventListener("click", () => {
    if (!currentGame) {
        console.log("Game not started. Click 'Start Game' first.");
        return;
    }
    console.log("click detected");
    if (
        currentGame.cursorPos.x > 10 / currentGame.zoom &&
        currentGame.cursorPos.x < 60 / currentGame.zoom &&
        currentGame.cursorPos.y > 660 / currentGame.zoom &&
        currentGame.cursorPos.y < 710 / currentGame.zoom
    ) {
        // Clicked on the first tower slot
        console.log("Clicked on tower slot 0");
        const towerId = currentGame.equippedTowers[0];
        console.log(`Tower ID in slot 0: ${towerId}`);
        if (towerId) {
            currentGame.placingTowerStart(new Blaster(0, 0, [""]));
        }
    } else if (
        currentGame.cursorPos.x < 595 / currentGame.zoom &&
        currentGame.cursorPos.x > 495 / currentGame.zoom &&
        currentGame.cursorPos.y > 150 / currentGame.zoom &&
        currentGame.cursorPos.y < 350 / currentGame.zoom
    ) {
        //
        currentGame.selectNormalDiff();
    } else if (
        currentGame.cursorPos.x < 705 / currentGame.zoom &&
        currentGame.cursorPos.x > 605 / currentGame.zoom &&
        currentGame.cursorPos.y > 150 / currentGame.zoom &&
        currentGame.cursorPos.y < 350 / currentGame.zoom)
        {
        currentGame.selectHardDiff();

    } else
         {
        currentGame.placingTowerEnd();
    }
});
