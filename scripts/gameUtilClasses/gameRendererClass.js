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
    }

    // Clears the updating canvas and sets up the zoom
    clear(ctx, canvas, zoom) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height,
        );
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
            enemy.draw(
                this.enemyCtx,
                zoom,
                offsetX,
                offsetY,
            );
        });
    }
    // Not rn
    // updateProjectiles(projectiles, zoom, offsetX, offsetY, projectileDrawFunction) {
    //     this.clear(this.projectileCtx, this.projectileCanvas, zoom);
    //     projectileDrawFunction();
    //     projectiles.forEach((projectile) => {
    //         projectile.draw(
    //             this.projectileCtx,
    //             zoom,
    //             offsetX + projectile.xPos,
    //             offsetY + projectile.yPos,
    //         );
    //     });
    // }
    // Add Later
    // updateHUD(hud) {
    //     this.clear(this.hudCtx, this.hudCanvas);
    // }
}
