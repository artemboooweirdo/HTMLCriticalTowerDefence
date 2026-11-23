export default class GameRenderer {
    constructor(updatingCanvas, bgCanvas, staticCanvas, hudCanvas, bgImg) {

        // The updating canvas is the canvas that shows enemies and projectiles
        this.updatingCanvas = updatingCanvas;
        this.ctx = updatingCanvas.getContext("2d");

        // The bg canvas updates the bg
        this.bgImg = bgImg;
        this.bgCanvas = bgCanvas;
        this.bgCtx = bgCanvas.getContext("2d");

        // the static canvas
        this.staticCanvas = staticCanvas;
        this.staticCtx = staticCanvas.getContext("2d");

        // HUD canvas
        this.hudCanvas = hudCanvas;
        this.hudCtx = hudCanvas.getContext("2d");
    }

    // Clears the updating canvas
    clear() {
        this.ctx.clearRect(0, 0, this.updatingCanvas.width, this.updatingCanvas.height);
    }

    updateBg(restrictedAreas, showRestrictedAreas, zoom, offsetX, offsetY) {
        this.bgCtx.clearRect(0, 0, this.bgCanvas.width, this.bgCanvas.height);
        this.bgCtx.drawImage(this.bgImg, 0, 0, this.bgCanvas.width, this.bgCanvas.height);
        if (showRestrictedAreas) {
            restrictedAreas.forEach((area) => {
                this.bgCtx.fillStyle = "rgba(255, 0, 0, 0.3)";
                this.bgCtx.fillRect(
                    area.x * zoom + offsetX,
                    area.y * zoom + offsetY,
                    area.width * zoom,
                    area.height * zoom
                );
            });
        }
    }

    drawTowers(towers, zoom, offsetX, offsetY) {
        towers.forEach((tower) => {
            tower.draw(this.ctx, zoom, offsetX + tower.xPos, offsetY + tower.yPos);
        });
    }
    drawEnemies(enemies, zoom, offsetX, offsetY) {
        enemies.forEach((enemy) => {
            enemy.draw(this.ctx, zoom, offsetX + enemy.xPos, offsetY + enemy.yPos);
        });
    }
    drawProjectiles(projectiles, zoom, offsetX, offsetY) {
        projectiles.forEach((projectile) => {
            projectile.draw(this.ctx, zoom, offsetX + projectile.xPos, offsetY + projectile.yPos);
        });
    }
    render(currentGame) {
        this.clear();
        this.drawBackground();
        this.drawTowers(currentGame.towers, currentGame.zoom, currentGame.offsetX, currentGame.offsetY);
        this.drawEnemies(currentGame.enemies, currentGame.zoom, currentGame.offsetX, currentGame.offsetY);
        this.drawProjectiles(currentGame.projectiles, currentGame.zoom, currentGame.offsetX, currentGame.offsetY);
    }
}