export default class GameRenderer {
    constructor(
        enemyCanvas,
        bgCanvas,
        towerCanvas,
        projectileCanvas,
        hudCanvas,
        bgImg,
    ) {
        // The enemy canvas is the canvas that shows enemies
        this.enemyCanvas = enemyCanvas;
        this.enemyCtx = enemyCanvas.getContext("2d");

        // The bg canvas updates the bg
        this.bgImg = bgImg;
        this.bgCanvas = bgCanvas;
        this.bgCtx = bgCanvas.getContext("2d");

        // the tower canvas
        this.towerCanvas = towerCanvas;
        this.towerCtx = towerCanvas.getContext("2d");

        // the projectile canvas
        this.projectileCanvas = projectileCanvas;
        this.projectileCtx = projectileCanvas.getContext("2d");
        // the hud canvas
        this.hudCanvas = hudCanvas;
        this.hudCtx = hudCanvas.getContext("2d");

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
            0,
            0,
            this.bgCanvas.width,
            this.bgCanvas.height,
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
        this.clear(this.towerCtx, this.towerCanvas, zoom);
        towers.forEach((tower) => {
            tower.draw(
                this.towerCtx,
                zoom,
                offsetX + tower.xPos,
                offsetY + tower.yPos,
            );
        });
    }

    updateEnemies(enemies, zoom, offsetX, offsetY) {
        this.enemyCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.clear(this.enemyCtx, this.enemyCanvas, zoom);
        this.enemyCtx.scale(zoom, zoom);
        enemies.forEach((enemy) => {
            enemy.draw(this.enemyCtx, zoom, offsetX, offsetY);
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
    updateDifficultySelectionMenu(difficulties) {
        const numOfDiffs = difficulties.length;
        let counter = 0;
        difficulties.forEach((difficulty) => {
            this.hudCtx.fillStyle = "rgba(0, 150, 0, 1)";
            this.hudCtx.fillRect(
                50 + counter * 100 - (numOfDiffs * 100) / 2,
                150,
                100,
                200,
            );
            this.hudCtx.fillStyle = "rgba(255, 255, 255, 1)";
            this.hudCtx.font = "20px UIFont";
            this.hudCtx.fillText(
                difficulty,
                100 + counter * 100 - (numOfDiffs * 100) / 2,
                150,
                100,
            );
            // Set up for the next diff box cause why not
            counter++;
        });
    }
    updateHpBar(hp) {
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
        this.hudCtx.font = "14px UIFont";
        this.hudCtx.fillStyle = "#000000";
        this.hudCtx.clearRect(300, 40, 200, 20);
        this.hudCtx.fillText(`Time left: ${timeLeft}`, 300, 40);
    }
}
