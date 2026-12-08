"use strict";

const dummySprite = new Image();
dummySprite.src = "./assets/images/sprites/dummy.png";
import Enemy from "./enemyClass.js";
import Projectile from "./projectileClass.js";
import projectileTemplates from "./projectileTemplates.js";
import GameRenderer from "./gameUtilClasses/gameRendererClass.js";
import WaveManager from "./gameUtilClasses/waveManagerClass.js";
import waveTimer from "./gameUtilClasses/waveTimerClass.js";

let idCounter = 0;

// IMPLEMENT THIS
export default class Game {
    constructor(
        enemyCanvas,
        bgCanvas,
        projectileCanvas,
        towerCanvas,
        selectedTowerCanvas,
        hudCanvas,
        alertCanvas,
        menuCanvas,
        map,
        backgroundImage,
        equippedTowers,
        equippedPerks,
    ) {
        // This renderer replaces the drawing functions in this class.
        // It is used to draw the game in the class rather than in the game class

        this.renderer = new GameRenderer(
            enemyCanvas,
            bgCanvas,
            towerCanvas,
            selectedTowerCanvas,
            projectileCanvas,
            hudCanvas,
            menuCanvas,
            alertCanvas,
            backgroundImage,
        );

        this.bgImage = backgroundImage;

        // Initializing all of the canvases
        // The game canvas (updates a lot)
        this.enemyCanvas = enemyCanvas;
        this.ctx = enemyCanvas.getContext("2d");
        // Bg canvas (only update on zoom or offset change)
        this.bgCanvas = bgCanvas;
        this.bgCtx = bgCanvas.getContext("2d");
        //  Semi static canvas (updates when towers are placed or their animations are updated)
        this.towerCanvas = towerCanvas;
        this.towerCtx = towerCanvas.getContext("2d");
        // HUD canvas (updates on changes to the HUD like when a user selects a tower)
        this.hudCanvas = hudCanvas;
        this.hudCtx = hudCanvas.getContext("2d");

        // Alert canvas (updates on changes to the alert like when a user gets a new message)
        // This used to not exist, but now it does and bugs wont happen anymore due to me drawing the alerts on the enemy canvas
        this.alertCanvas = alertCanvas;
        this.alertCtx = alertCanvas.getContext("2d");

        // Projectile canvas (updates when projectiles are fired)
        this.projectileCanvas = projectileCanvas;
        this.projectileCtx = projectileCanvas.getContext("2d");

        // Menu canvas (updates when the user opens or)
        this.menuCanvas = menuCanvas;
        this.menuCtx = menuCanvas.getContext("2d");

        this.map = map;

        this.currentMenu = "difficultySelection";


        // all of the stuff that relates to the diff selection 
        // using wave timer because i am very lazy :D

        this.intermissionTimer = new waveTimer(20);
        this.intermissionTimer.start();

        // map.difficultyOptions is an object and i need to iterate through the n

        this.difficulties = Object.keys(map.difficultyOptions);

        // this is going to be like [0,0,1] if the user voted for the last difficulty in the respective ingame menu.
        this.difficultyVotes = Array(this.difficulties.length).fill(0);
        this.currentVoteIndex = null;    
    
        

        // Ok, Brainstorm, what should the wave manager be able to do in the game class?

        // 1. Queue the enemies

        // 2. also let the wave manager start new rounds

        // 3. Should it record time left in the wave? maybe

        // this.waves = new WaveManager(map.waveData);
        this.round = 0;
        this.timeleft = 0;

        this.queuedEnemies = [];
        this.roundTimes = [];
        this.currentEnemies = [];

        this.selectedTower = null;
        this.towers = [];

        this.projectiles = [];

        this.baseHp = 100;

        this.lastTime = null;
        this.deltaTime = null;
        this.gameComplete = false;

        this.cursorPos = { x: 0, y: 0 };

        this.money = 0;

        this.xOffset = 0;
        this.yOffset = 0;
        this.zoom = 1;
        this.dxOffset = 0;
        this.dyOffset = 0;

        this.alertMsg = "Choose A Difficulty";
        this.alertAlpha = 1;

        this.glow = "#ff0000";

        this.towerMenu = null;

        this.state = "choosingDiff";

        this.restrictedAreas = [...(map.obstacles ?? [])];

        this.showRestrictedAreas = false;

        this.equippedTowers = equippedTowers;
        this.equippedPerks = equippedPerks;
        this.towerSprites = [];
        equippedTowers.forEach((tower) => {
            const sprite = new Image();
            sprite.src = `./assets/images/towerSprites/${tower}.webp`;
            this.towerSprites.push(sprite);
        });
    }
    updateHUD() {
        this.hudCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.hudCtx.clearRect(
            0,
            0,
            this.hudCanvas.width,
            this.hudCanvas.height,
        );
        for (let i = 0; i < 5; i++) {
            this.hudCtx.roundRect(10 + 50 * i, 660, 40, 40, 5);
        }
    }

    gameTick(timestamp) {
        // Calculate deltaTime for the game

        if (this.lastTime === null) {
            this.lastTime = timestamp;
        }
        this.deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        // Calculate the camera offset
        this.xOffset += this.dxOffset * this.deltaTime;
        this.yOffset += this.dyOffset * this.deltaTime;

        // Update the alert
        // Make it fade out over time if it exists
        if (this.alert) {
            this.alertAlpha -= 0.01;
            if (this.alertAlpha <= 0) {
                this.alertMsg = null;
            }
        }

        // Make a timer for the current round
        const timer = this.roundTimes[this.round];
        // If the timer dosent exist, all the waves are over.
        if (!timer) {
            if (!this.gameComplete) {
                this.gameComplete = true;
                console.log("All waves complete");
            }
            return;
        }

        // update the timer for the intermission 
        if (this.state === "choosingDiff") {
            this.renderer.updateMenu("difficultySelection", {difficulties: this.difficulties, votes: this.difficultyVotes})
        }



        // Update the timer and check if the round is over
        timer.update();

        // If the timer ended, start the next rounds timer
        if (timer.getTime() <= 0) {
            this.round++;

            if (this.round < this.roundTimes.length) {
                this.spawnEnemiesForRound(this.round);
                this.roundTimes[this.round].start();
            } else {
                this.gameComplete = true;
                console.log("All waves complete");
            }
        }

        //Handles Enemy Damage (Attacks later)
        this.towers.forEach((tower) => {
            const attackableEnemies = this.currentEnemies.filter((enemy) =>
                tower.isInRange(enemy),
            );
            if (attackableEnemies.length > 0) {
                let targetEnemy;
                // Finds the target enemy based on its targeting
                switch (tower.targeting) {
                    case "first":
                        targetEnemy = attackableEnemies.reduce(
                            (first, enemy) => {
                                return enemy.totalDistance > first.totalDistance
                                    ? enemy
                                    : first;
                            },
                        );
                        break;
                    case "last":
                        targetEnemy = attackableEnemies.reduce(
                            (last, enemy) => {
                                return enemy.totalDistance < last.totalDistance
                                    ? enemy
                                    : last;
                            },
                        );
                        break;
                    case "strongest":
                        targetEnemy = attackableEnemies.reduce(
                            (strongest, enemy) => {
                                return enemy.health > strongest.health
                                    ? enemy
                                    : strongest;
                            },
                        );
                        break;
                    case "weakest":
                        targetEnemy = attackableEnemies.reduce(
                            (weakest, enemy) => {
                                return enemy.health < weakest.health
                                    ? enemy
                                    : weakest;
                            },
                        );
                        break;
                    default:
                        targetEnemy = attackableEnemies[0];
                }
                const targetEnemyHp =
                    this.currentEnemies[
                        this.currentEnemies.findIndex(
                            (enemy) => enemy.id === targetEnemy.id,
                        )
                    ].health;
                const newHealth = tower.attack(targetEnemy, this.deltaTime);
                if (newHealth < targetEnemyHp) {
                    console.log(
                        `Tower attacked enemy ${targetEnemy.id} for ${targetEnemyHp - newHealth} damage`,
                    );
                    targetEnemy.health = newHealth;
                    this.projectiles.push(
                        new Projectile(
                            projectileTemplates.bullet,
                            tower,
                            targetEnemy,
                        ),
                    );
                }
            }
        });

        // Updates projectiles
        this.projectiles.forEach((projectile) => {
            projectile.update(this.deltaTime);
        });
        // Removes projectiles that are marked for removal
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            if (this.projectiles[i].removal) {
                this.projectiles.splice(i, 1);
            }
        }

        // Handles death of enemies 
        for (let i = this.currentEnemies.length - 1; i >= 0; i--) {
            if (this.currentEnemies[i].health <= 0) {
                this.currentEnemies.splice(i, 1);
                console.log(`Enemy at index ${i} died`);
            }
        }
        if (this.currentEnemies.length === 0) {
            this.enemyCanvas
                .getContext("2d")
                .clearRect(
                    0,
                    0,
                    this.enemyCanvas.width,
                    this.enemyCanvas.height,
                );
        }

        // When the enemy reaches the base
        for (let i = this.currentEnemies.length - 1; i >= 0; i--) {
            if (i < 0) {
                console.log("No enemies");
                throw new Error("No enemies");
            }
            // Calculates the movement of the enemies
            this.currentEnemies[i].calcMovement(this.deltaTime);
            this.currentEnemies[i].checkTarget();

            // enemy reaches base
            if (
                this.currentEnemies[i].yPos ==
                    this.currentEnemies[i].finish.y &&
                this.currentEnemies[i].xPos == this.currentEnemies[i].finish.x
            ) {
                console.log(this.currentEnemies[i]);
                this.baseHp -= this.currentEnemies[i].health;

                // The renderer handles drawing the hp bar.
                this.renderer.updateHpBar(this.baseHp);

                console.log(
                    `deleted enemy at ${i} it had ${this.currentEnemies[i].health} hp`,
                );
                console.log(`you now have ${this.baseHp} hp left`);
                this.drawHud();
                this.currentEnemies.splice(i, 1);
            }
        }
    }
    // Clears canvas
    clearCanvas() {
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(
            0,
            0,
            this.enemyCanvas.width,
            this.enemyCanvas.height,
        );
        this.ctx.scale(this.zoom, this.zoom);
    }
    // Draws the bg image (1st layer)
    drawBGImage() {
        this.bgCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.bgCtx.clearRect(0, 0, this.bgCanvas.width, this.bgCanvas.height);
        this.bgCtx.scale(this.zoom, this.zoom);
        this.bgCtx.drawImage(
            this.bgImage,
            0 + this.xOffset,
            0 + this.yOffset,
            this.bgImage.width,
            this.bgImage.height,
        );
    }
    // Draws all enemies
    drawEnemies() {
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(
            0,
            0,
            this.enemyCanvas.width,
            this.enemyCanvas.height,
        );
        this.ctx.scale(this.zoom, this.zoom);
        this.currentEnemies.forEach((enemy) => {
            this.ctx.fillStyle = enemy.type;
            this.ctx.fillRect(
                enemy.xPos - 20 + this.xOffset,
                enemy.yPos - 20 + this.yOffset,
                40,
                40,
            );
            this.ctx.font = `${15}px UIFont`;
            this.ctx.lineWidth = 1;
            this.ctx.strokeText(
                enemy.health,
                enemy.xPos - 10 + this.xOffset,
                enemy.yPos - 10 + this.yOffset,
            );
            this.ctx.fillStyle = "#0000ff";
            this.ctx.fillText(
                enemy.health,
                enemy.xPos - 10 + this.xOffset,
                enemy.yPos - 10 + this.yOffset,
            );
        });
    }
    // Draws all placed towers
    drawPlacedTowers() {
        this.towerCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.towerCtx.clearRect(
            0,
            0,
            this.towerCanvas.width,
            this.towerCanvas.height,
        );
        this.towerCtx.scale(this.zoom, this.zoom);
        this.towers.forEach((tower) => {
            this.towerCtx.fillStyle = "#000000";
            this.towerCtx.fillRect(
                tower.xPos - 10 + this.xOffset,
                tower.yPos - 10 + this.yOffset,
                20,
                20,
            );
            this.towerCtx.strokeStyle = "#ffffff";
            this.towerCtx.lineWidth = 2;
            this.towerCtx.strokeRect(
                tower.xPos - 10 + this.xOffset,
                tower.yPos - 10 + this.yOffset,
                20,
                20,
            );
        });
    }
    drawSelectedTower() {
        // And its range
        if (this.selectedTower) {
            this.towerCtx.setTransform(1, 0, 0, 1, 0, 0);
            this.towerCtx.clearRect(
                0,
                0,
                this.towerCanvas.width,
                this.towerCanvas.height,
            );
            this.drawPlacedTowers();
            this.towerCtx.beginPath();
            this.towerCtx.arc(
                this.cursorPos.x,
                this.cursorPos.y,
                this.selectedTower.range +
                    (this.selectedTower.range * this.selectedTower.rangeBuff) /
                        100,
                0,
                2 * Math.PI,
            );
            this.towerCtx.strokeStyle = "#000000";
            this.towerCtx.lineWidth = 2;
            this.towerCtx.stroke();
            this.towerCtx.fillStyle = "rgba(11, 113, 223, 0.64)";
            this.towerCtx.fill();
            // And its Size
            this.towerCtx.fillStyle = "rgba(255, 40, 40, 0.64)";
            this.towerCtx.fillRect(
                this.cursorPos.x - this.selectedTower.placementSize * 50,
                this.cursorPos.y - this.selectedTower.placementSize * 50,
                this.selectedTower.placementSize * 100,
                this.selectedTower.placementSize * 100,
            );
            // Draw all other sizes
            // this.towerCtx.fillStyle = "rgba(255, 40, 40, 0.64)";
            // this.towers.forEach((tower) => {
            //     this.towerCtx.fillRect(
            //         tower.xPos - tower.placementSize * 50 + this.xOffset,
            //         tower.yPos - tower.placementSize * 50 + this.yOffset,
            //         tower.placementSize * 100,
            //         tower.placementSize * 100,
            //     );
            // });

            //Draw Selected Tower
            if (this.selectedTower) {
                this.towerCtx.fillStyle = "#000000";
                this.towerCtx.fillRect(
                    this.cursorPos.x - 10,
                    this.cursorPos.y - 10,
                    20,
                    20,
                );
            }
        }
    }
    // Draw all UI after this (stuff that dosent change pos)
    drawHpBar() {
        this.hudCtx.fillStyle = "#000000";
        this.hudCtx.fillRect(298, 0, 404, 40);
        this.hudCtx.fillStyle = "#00ff00";
        this.hudCtx.strokeStyle = "#000000";
        this.hudCtx.fillRect(300, 2, this.baseHp * 4, 36);
    }
    drawMiscText() {
        this.hudCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.hudCtx.clearRect(
            0,
            0,
            this.hudCanvas.width,
            this.hudCanvas.height,
        );
        this.drawHpBar();
        this.drawEquippedTowers();

        // New render
        this.renderer.updateAlert(this.alert, this.alertAlpha);
        // Draw HP Left
        this.hudCtx.font = "40px UIFont";
        this.hudCtx.textAlign = "left";
        this.hudCtx.textBaseline = "top";
        this.hudCtx.fillStyle = "#a007d8";
        this.hudCtx.fillText(this.baseHp, 300, 0);

        // draw time left
        const timer = this.roundTimes[this.round];
        const timeLeft = timer ? timer.getTime().toFixed(0) : "You Win!";
        if (timeLeft == "You Win!") {
            this.alertMsg = "You Win!";
        }
        this.renderer.updateTimeLeft(timeLeft);
    }
    drawHud() {
        this.hudCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.hudCtx.clearRect(
            0,
            0,
            this.hudCanvas.width,
            this.hudCanvas.height,
        );
        this.drawHpBar();
        this.drawMiscText();
        this.drawEquippedTowers();
        this.drawAlert();
    }
    drawProjectiles() {
        this.renderer.clear(
            this.projectileCtx,
            this.projectileCanvas,
            this.zoom,
        );
        // Removing projectiles here so that i dont have to use foreach
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            if (this.projectiles[i].removal) {
                this.projectiles.splice(i, 1);
            }
        }

        this.projectiles.forEach((projectile) => {
            //Saves the current state of the canvas
            this.projectileCtx.save();
            this.projectileCtx.translate(
                projectile.xPos + this.xOffset,
                projectile.yPos + this.yOffset,
            );

            this.projectileCtx.rotate(projectile.rotation);

            if (projectile.type === "rect") {
                this.projectileCtx.fillStyle = this.glow;
                this.projectileCtx.fillRect(
                    -projectile.width / 2,
                    -projectile.height / 2,
                    projectile.width / 2,
                    projectile.height / 2,
                );
            } else if (projectile.type === "circle") {
                this.projectileCtx.fillStyle = this.glow;
                this.projectileCtx.beginPath();
                this.projectileCtx.arc(0, 0, projectile.radius, 0, 2 * Math.PI);
                this.projectileCtx.fill();
            }
            this.projectileCtx.restore();
        });
    }
    drawAlert() {
        if (this.alertMsg) {
            this.ctx.font = "50px UIFont";
            this.ctx.fillStyle = `rgba(0, 0, 0, ${this.alertAlpha})`;
            this.ctx.fillText(this.alertMsg, 0, 670);
        }
    }
    // Draw the equipped towers
    drawEquippedTowers() {
        this.hudCtx.fillStyle = "#000000";
        for (let i = 0; i < 6; i++) {
            this.hudCtx.fillRect(10 + i * 55, 660, 50, 50);
            if (this.towerSprites[i]) {
                this.hudCtx.drawImage(
                    this.towerSprites[i],
                    10 + i * 55,
                    660,
                    40,
                    40,
                );
            }
        }
    }
    updateScreen() {
        // Checks for camera movement and updates the bg
        if (this.dyOffset !== 0 || this.dxOffset !== 0) {
            this.renderer.updateBg(
                this.restrictedAreas,
                this.showRestrictedAreas,
                this.zoom,
                this.xOffset,
                this.yOffset,
            );
        }

        // Checks for tower placement and updates the tower canvas if a tower is selected
        // Try to make wobbly placement by using a position savestate and calculating the distance from said savestate
        if (this.selectedTower) {
            // Render the selectedTowerCanvas
            this.renderer.updateSelectedTower(
                this.selectedTower,
                this.cursorPos,
                this.zoom,
            );
        } else {
            this.renderer.clear(
                this.renderer.selectedTowerCtx,
                this.renderer.selectedTowerCanvas,
                this.zoom,
            );
        }

        // Render Additional Text switch these to the renderer class
        // Probably will do that also next week
        this.drawMiscText();

        // Updates the enemies every frame unless there are no enemies to optimize performance
        if (this.currentEnemies.length > 0) {
            this.renderer.updateEnemies(
                this.currentEnemies,
                // zoom isnt working
                this.zoom,
                this.xOffset,
                this.yOffset,
            );
        }

        // Draws the hovered range of the tower if the cursor (somewhat) is over it
        // Can also be used for drawing the menu that shows up on hover like for upgrades and an option to sell
        // And also this can be used for drawing the name, level, and targeting
        this.towers.forEach((tower) => {
            if (
                Math.hypot(
                    this.cursorPos.x - tower.xPos - this.xOffset,
                    this.cursorPos.y - tower.yPos - this.yOffset,
                ) <= 20
            ) {
                this.renderer.drawHoveredRange(
                    tower,
                    this.xOffset,
                    this.yOffset,
                    this.zoom,
                );
            }
        });

        this.renderer.updateProjectiles(
            this.projectiles,
            this.zoom,
            this.xOffset,
            this.yOffset,
        );

        // Renders the towers if they exist and if the camera is moving
        if (
            this.towers.length > 0 &&
            (this.dxOffset !== 0 || this.dyOffset !== 0)
        ) {
            this.renderer.updateTowers(
                this.towers,
                this.zoom,
                this.xOffset,
                this.yOffset,
            );
        }

        // Render the alert message if it exists
        // This is not rendering the alert correctly, be
        if (this.alertMsg) {
            this.renderer.updateAlert(
                this.alertMsg,
                this.alertAlpha,
                this.zoom,
            );
        }

    }

    // Queues enemies for the specific round
    queueEnemies(enemies) {
        this.queuedEnemies.push(...enemies.enemies);
        this.roundTimes.push(...enemies.roundTimes);
    }
    spawnEnemiesForRound(round) {
        this.round = round;
        const roundEnemies = this.queuedEnemies.filter(
            (enemy) => enemy.round === round,
        );
        roundEnemies.forEach((enemy) => {
            setTimeout(() => {
                enemy.id = idCounter++;
                this.currentEnemies.push(enemy);
            }, enemy.sendTime * 1000);
        });
    }
    placingTowerStart(tower) {
        this.selectedTower = tower;
    }
    placingTowerCancel() {
        this.selectedTower = null;
    }
    placingTowerEnd() {
        if (this.selectedTower) {
            this.selectedTower.xPos = this.cursorPos.x - this.xOffset;
            this.selectedTower.yPos = this.cursorPos.y - this.yOffset;
            this.towers.push(this.selectedTower);
            this.selectedTower = null;
        }
        this.updateScreen();
        this.renderer.updateTowers(
            this.towers,
            this.zoom,
            this.xOffset,
            this.yOffset,
        );
    }

    alert(message) {
        // This sets an alert message and also sets the
        // alertAlpha to 1 so that it is able to be seen.
        // fades out over the course of 1 second
        console.log(`Alert: ${message}`);
        this.alertMsg = message;
        this.alertAlpha = 1;
    }
    selectNormalDiff() {
        if (this.state === "choosingDiff") {
            this.state = "playing";
            this.currentVoteIndex = this.difficulties.indexOf("normal");
            if (this.difficultyVotes[this.currentVoteIndex] !== 1) {
                this.difficultyVotes[this.currentVoteIndex]++;
            }
            this.renderer.updateMenu("difficultySelection", {difficulties: this.difficulties, votes: this.difficultyVotes})
            this.alert("Normal difficulty selected! Game starting in 3 seconds...");
            // Start game 3 secs after voting
            setTimeout(() => {
                this.state = "playing";
            // here
                this.spawnEnemiesForRound(0);
                this.roundTimes[0].start();
                
                this.renderer.updateMenu("none", {})
            }, 3000);
        } else {
            console.log("You have already selected a difficulty and this menu should not be shown");
            return;
        }
    }
}
