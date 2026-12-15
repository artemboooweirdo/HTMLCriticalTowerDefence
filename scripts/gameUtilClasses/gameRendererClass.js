// Remember that the canvases are fixed in terms of width and height
// Also, keep in mind that the canvases are layered
// One hour to go so ima work on adding an input handler for the difficulty buttons

export default class GameRenderer {
    constructor(
        enemyCanvas,
        bgCanvas,
        towerCanvas,
        selectedTowerCanvas,
        projectileCanvas,
        hudCanvas,
        menuCanvas,
        alertCanvas,
        bgImg,
    ) {
        // The enemy canvas is the canvas that shows enemies
        this.enemyCanvas = enemyCanvas;
        this.enemyCtx = enemyCanvas.getContext("2d");

        // The bg canvas updates the bg
        this.bgImg = bgImg;
        this.bgCanvas = bgCanvas;
        this.bgCtx = bgCanvas.getContext("2d");

        // The selected tower canvas is the canvas that shows the selected tower
        this.selectedTowerCanvas = selectedTowerCanvas;
        this.selectedTowerCtx = selectedTowerCanvas.getContext("2d");

        // the tower canvas
        this.towerCanvas = towerCanvas;
        this.towerCtx = towerCanvas.getContext("2d");

        // the projectile canvas
        this.projectileCanvas = projectileCanvas;
        this.projectileCtx = projectileCanvas.getContext("2d");
        // the hud canvas
        this.hudCanvas = hudCanvas;
        this.hudCtx = hudCanvas.getContext("2d");

        // the menu canvas (for the different menus in my game right now.)
        this.menuCanvas = menuCanvas;
        this.menuCtx = menuCanvas.getContext("2d");

        // the alert canvas
        this.alertCanvas = alertCanvas;
        this.alertCtx = alertCanvas.getContext("2d");

        this.glow = "rgba(255, 0, 0, 1)";
    }

    // Clears the updating canvas and sets up the zoom
    clear(ctx, canvas, zoom) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.scale(zoom, zoom);
    }

    updateBg(restrictedAreas, showRestrictedAreas, zoom, offsetX, offsetY) {
        this.clear(this.bgCtx, this.bgCanvas, zoom);
        this.bgCtx.drawImage(
            this.bgImg,
            0 + offsetX,
            0 + offsetY,
            this.bgImg.width,
            this.bgImg.height,
        );
        if (showRestrictedAreas) {
            restrictedAreas.forEach((area) => {
                this.bgCtx.fillStyle = "rgba(255, 0, 0, 0.3)";
                this.bgCtx.fillRect(
                    area.x * zoom + offsetX,
                    area.y * zoom + offsetY,
                    area.width * zoom,
                    area.height * zoom,
                );
            });
        }
    }

    updateTowers(towers, zoom, offsetX, offsetY) {
        this.towerCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.towerCtx.clearRect(
            0,
            0,
            this.towerCanvas.width,
            this.towerCanvas.height,
        );
        this.towerCtx.scale(zoom, zoom);
        towers.forEach((tower) => {
            this.towerCtx.fillStyle = "#000000";
            this.towerCtx.fillRect(
                tower.xPos - 10 + offsetX,
                tower.yPos - 10 + offsetY,
                20,
                20,
            );
            this.towerCtx.strokeStyle = "#ffffff";
            this.towerCtx.lineWidth = 2;
            this.towerCtx.strokeRect(
                tower.xPos - 10 + offsetX,
                tower.yPos - 10 + offsetY,
                20,
                20,
            );
        });
    }

    updateEnemies(enemies, zoom, offsetX, offsetY) {
        this.enemyCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.enemyCtx.clearRect(
            0,
            0,
            this.enemyCanvas.width,
            this.enemyCanvas.height,
        );
        // Scales enemy context
        this.enemyCtx.scale(zoom, zoom);

        enemies.forEach((enemy) => {
            this.enemyCtx.fillStyle = enemy.type;
            this.enemyCtx.fillRect(
                enemy.xPos - 20 + offsetX,
                enemy.yPos - 20 + offsetY,
                40,
                40,
            );
            this.enemyCtx.font = `${15 * zoom}px UIFont`;
            this.enemyCtx.lineWidth = 1;
            this.enemyCtx.strokeText(
                enemy.health,
                enemy.xPos - 10 + offsetX,
                enemy.yPos - 10 + offsetY,
            );
            this.enemyCtx.fillStyle = "#0000ff";
            this.enemyCtx.fillText(
                enemy.health,
                enemy.xPos - 10 + offsetX,
                enemy.yPos - 10 + offsetY,
            );
        });
    }

    updateProjectiles(projectiles, zoom, offsetX, offsetY, g) {
        this.clear(this.projectileCtx, this.projectileCanvas, zoom);
        projectiles.forEach((projectile) => {
            if (projectile.type === "rect") {
                this.projectileCtx.fillStyle = this.glow;
                this.projectileCtx.save();
                this.projectileCtx.translate(
                    projectile.xPos + offsetX,
                    projectile.yPos + offsetY,
                );
                this.projectileCtx.rotate(projectile.rotation);
                this.projectileCtx.fillRect(
                    -projectile.width / 2,
                    -projectile.height / 2,
                    projectile.width,
                    projectile.height,
                );
                this.projectileCtx.restore();
            } else if (projectile.type === "circle") {
                this.projectileCtx.fillStyle = this.glow;
                this.projectileCtx.beginPath();
                this.projectileCtx.arc(
                    projectile.xPos + offsetX,
                    projectile.yPos + offsetY,
                    projectile.radius,
                    0,
                    Math.PI * 2,
                );
                this.projectileCtx.fill();
            }
        });
    }

    // this method might be replaced with an updateMenu method that will handle the menu changes in the actual game.
    updateDifficultySelectionMenu(difficulties, votes) {
        // Things shouldnt overflow so thats good
        const numOfDiffs = difficulties.length;
        difficulties.forEach((difficulty, index) => {
            const x = this.menuCanvas.width / 2 - 50 * numOfDiffs + index * 110;
            this.menuCtx.fillStyle = "rgba(0, 150, 0, 1)";
            this.menuCtx.fillRect(x, 150, 100, 200);
            this.menuCtx.fillStyle = "rgba(255, 255, 255, 1)";
            this.menuCtx.font = "20px UIFont";
            //
            this.menuCtx.fillText(difficulty, x + 1, 170);
            this.menuCtx.font = "50px UIFont";
            // This should work
            this.menuCtx.fillText(votes[index], x + 36, 350);
        });
    }
    updateHpBar(hp) {
        // Draws the HP bar
        this.hudCtx.clearRect(298, 0, 404, 40);
        this.hudCtx.fillStyle = "#000000";
        this.hudCtx.fillRect(298, 0, 404, 40);
        this.hudCtx.fillStyle = "#00ff00";
        this.hudCtx.strokeStyle = "#000000";
        this.hudCtx.fillRect(300, 2, hp * 4, 36);

        // Draw HP Left
        this.hudCtx.font = "40px UIFont";
        this.hudCtx.textAlign = "left";
        this.hudCtx.textBaseline = "top";
        this.hudCtx.fillStyle = "#a007d8";
        this.hudCtx.fillText(hp, 300, 0);
    }

    updateTimeLeft(timeLeft) {
        this.hudCtx.font = "15px UIFont";
        this.hudCtx.fillStyle = "#000000";
        this.hudCtx.clearRect(300, 40, 200, 20);
        this.hudCtx.fillText(`Time left: ${timeLeft}`, 300, 40);
    }

    updateSelectedTower(tower, cursorPos, zoom) {
        // This method draws the selected tower and its necessary info like the range and placement hitbox.
        // Call this method when there is a selected tower that is currently being place

        // Prepares canvas for drawing tower
        this.selectedTowerCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.selectedTowerCtx.clearRect(
            0,
            0,
            this.selectedTowerCanvas.width,
            this.selectedTowerCanvas.height,
        );
        this.selectedTowerCtx.scale(zoom, zoom);

        // Draws the tower placement range
        this.selectedTowerCtx.beginPath();
        const cursorX = cursorPos.x;
        const cursorY = cursorPos.y;
        this.selectedTowerCtx.arc(
            cursorX,
            cursorY,
            tower.range,
            0,
            Math.PI * 2,
        );
        this.selectedTowerCtx.fillStyle = "rgba(0, 0, 255, 0.6)";
        this.selectedTowerCtx.fill();
        this.selectedTowerCtx.closePath();

        // Draws the tower placement range outline
        this.selectedTowerCtx.beginPath();
        this.selectedTowerCtx.arc(
            cursorX,
            cursorY,
            tower.range,
            0,
            Math.PI * 2,
        );
        this.selectedTowerCtx.strokeStyle = "rgba(0, 0, 0, 1)";
        this.selectedTowerCtx.stroke();
        this.selectedTowerCtx.closePath();

        // Placement hitbox
        this.selectedTowerCtx.fillStyle = "rgba(255, 0, 0, 0.2)";
        this.selectedTowerCtx.fillRect(
            cursorX - tower.size / 2,
            cursorY - tower.size / 2,
            tower.size,
            tower.size,
        );

        // Draw the tower itself
        this.selectedTowerCtx.fillStyle = tower.color;
        this.selectedTowerCtx.fillRect(
            cursorX - tower.size / 10,
            cursorY - tower.size / 10,
            tower.size / 5,
            tower.size / 5,
        );
    }
    updateAlert(alert, alpha) {
        this.alertCtx.clearRect(
            0,
            0,
            this.alertCanvas.width,
            this.alertCanvas.height,
        );
        this.alertCtx.font = ` ${50}px UIFont`;
        this.alertCtx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
        this.alertCtx.fillText(alert, 0, 670);
    }

    // Draws the rande of the tower that is currently being hovered over
    drawHoveredRange(tower, offsetX, offsetY, zoom) {
        this.selectedTowerCtx.clearRect(
            0,
            0,
            this.selectedTowerCanvas.width,
            this.selectedTowerCanvas.height,
        );
        this.selectedTowerCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.selectedTowerCtx.clearRect(
            0,
            0,
            this.selectedTowerCanvas.width,
            this.selectedTowerCanvas.height,
        );
        this.selectedTowerCtx.scale(zoom, zoom);
        this.selectedTowerCtx.beginPath();
        this.selectedTowerCtx.arc(
            tower.xPos + offsetX,
            tower.yPos + offsetY,
            tower.range,
            0,
            Math.PI * 2,
        );
        this.selectedTowerCtx.fillStyle = "rgba(0, 0, 255, 0.6)";
        this.selectedTowerCtx.fill();
        this.selectedTowerCtx.strokeStyle = "rgba(0, 0, 0, 1)";
        this.selectedTowerCtx.stroke();
        this.selectedTowerCtx.closePath();
    }

    updateMenu(menu, data) {
        // Clears current menu
        this.menuCtx.clearRect(
            0,
            0,
            this.menuCanvas.width,
            this.menuCanvas.height,
        );
        // Menu should be a string while data should be of type object.
        // Example: ("difficultySelection", { difficultymenu: {difficulties: [normal], votes: [1]}}, towerMenu: {damage: 4, atkSpd: 0.3, range: 19, level: })
        if (menu === "difficultySelection") {
            // Only one important menu which is the difficulty selection menu
            this.updateDifficultySelectionMenu(data.difficulties, data.votes);
        } else if (menu === "settings") {
        } else if (menu === "statistics") {
        } else if (menu === "tower") {
        } else if (menu === "none") {
            console.log("Closed menu!");
        } else {
            console.error("Not a valid menu!");
        }
    }
}
