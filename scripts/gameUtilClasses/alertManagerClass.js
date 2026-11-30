export default class AlertManager {
    constructor(ctx) {
        this.ctx = ctx;
        this.alerts = [
            // {
            // alert: "A Summoner incoming!",
            // type: "message",
            // alpha: 1,
            // 
            // }
        ];

        this.alertDuration = 1000;
        // Example types are like "fade" for zoom and quick alerts while
        // "persistent" is for alerts that stay until they are dismissed
        // by another task
        // "message" is for alerts that have a scrolling effect and it fades
        // out after a certain time. (use for wave messages)
        // e.g. "A Summoner incoming!"
    }
    addAlert(alert, type) {
        let delay = 0;
        if (alert === "message") {
            delay = alert.length * 50; // Adjust the multiplier as needed for speed
        }
        this.alerts.push({ alert, type, alpha: 1, delay });
    }

    updateAlerts(deltaTime) {
        this.alerts.forEach((alertObj, index) => {
            if (alertObj.type === "fade") {
                alertObj.alpha -= deltaTime / this.alertDuration;
            } else if (alertObj.type === "message") {
                if (alertObj.delay > 0) {
                    alertObj.delay -= deltaTime;
                } else {
                    alertObj.alpha -= deltaTime / this.alertDuration;
                }
            } else if (alertObj.type === "persistent") {
                // Persistent alerts do not fade out automatically
                // They will stay until removed by another task
            }

            // Remove the alert if it has fully faded out
            if (alertObj.alpha <= 0) {
                this.alerts.splice(index, 1);
            }
        })
    }
    drawAlerts(canvas) {
        const ctx = canvas.getContext("2d");
        this.alerts.forEach((alertObj) => {
            if (alertObj.type === "fade") {
                ctx.font = "30px UIFont";
                ctx.fillStyle = `rgba(255, 255, 255, ${alertObj.alpha})`;
                ctx.fillText(alertObj.alert, 0, 670);
            } else if (alertObj.type === "message") {
                ctx.font = "17px UIFont";
                ctx.fillStyle = `rgba(255, 255, 255, ${alertObj.alpha})`;
                ctx.fillText(alertObj.alert, canvas.width / 2 - alertObj.alert.length * 20, canvas.height * (3 / 4));
            } else if (alertObj.type === "persistent") {
                ctx.font = "15px UIFont";
                ctx.fillStyle = `rgba(255, 255, 255, ${alertObj.alpha})`;
                ctx.fillText(alertObj.alert, canvas.width / 2 - alertObj.alert.length * 20, canvas.height * (3 / 4));
            }
        });
    }
}