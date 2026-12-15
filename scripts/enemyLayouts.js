import Enemy from "./enemyClass.js"; // Imports the enemy class
import templates from "./enemyTemplates.js"; // Imports enemy templates
import maps from "./mapTemplates.js"; // Imports map templates
import waveTimer from "./gameUtilClasses/waveTimerClass.js"; // Imports the wave timer class

const enemyLayouts = {
    normalEnemies: {
        enemies: [
            new Enemy(templates.dummy, [1, 0]),
            new Enemy(templates.dummy, [1, 1]),
            new Enemy(templates.dummy, [1, 2]),
            new Enemy(templates.dummy, [1, 3]),
            new Enemy(templates.dummy, [2, 1]),
            new Enemy(templates.dummy, [2, 2]),
            new Enemy(templates.dummy, [2, 3]),
            new Enemy(templates.dummy, [2, 4]),
            new Enemy(templates.dummy, [2, 5]),
            new Enemy(templates.speedy, [3, 0]),
            new Enemy(templates.speedy, [3, 1]),
            new Enemy(templates.speedy, [3, 2]),
            new Enemy(templates.speedy, [3, 3]),
            new Enemy(templates.speedy, [3, 4]),
            new Enemy(templates.speedy, [3, 5]),
            new Enemy(templates.dummy, [4, 0]),
            new Enemy(templates.dummy, [4, 1]),
            new Enemy(templates.dummy, [4, 2]),
            new Enemy(templates.dummy, [4, 3]),
            new Enemy(templates.dummy, [4, 4]),
            new Enemy(templates.speedy, [4, 5]),
            new Enemy(templates.speedy, [4, 6]),
            new Enemy(templates.speedy, [4, 7]),
            new Enemy(templates.slow,  [5, 0]),
            new Enemy(templates.slow,  [5, 1]),
            new Enemy(templates.slow,  [5, 2]),
            new Enemy(templates.slow,  [5, 3]),
            new Enemy(templates.dummy, [6, 1]),
            new Enemy(templates.dummy, [6, 2]),
            new Enemy(templates.dummy, [6, 3]),
            new Enemy(templates.dummy, [6, 4]),
            new Enemy(templates.slow, [6, 5]),
            new Enemy(templates.slow, [6, 6]),
            new Enemy(templates.slow, [6, 7]),
            new Enemy(templates.slow, [6, 8]),
            new Enemy(templates.slow, [6, 9]),
            new Enemy(templates.dummy, [7, 1]),
            new Enemy(templates.dummy, [7, 2]),
            new Enemy(templates.dummy, [7, 3]),
            new Enemy(templates.dummy, [7, 4]),
            new Enemy(templates.dummy, [7, 5]),
            new Enemy(templates.dummy, [7, 6]),
            new Enemy(templates.dummy, [7, 7]),
            new Enemy(templates.speedy, [7, 8]),
            new Enemy(templates.speedy, [7, 9]),
            new Enemy(templates.speedy, [7, 10]),
            new Enemy(templates.speedy, [7, 11]),
            new Enemy(templates.speedy, [7, 12]),
            new Enemy(templates.speedy, [7, 13]),
            new Enemy(templates.speedy, [7, 15]),
            new Enemy(templates.speedy, [7, 16]),
            new Enemy(templates.speedy, [7, 17]),
            new Enemy(templates.rusher, [8, 1]),
            new Enemy(templates.rusher, [8, 2]),
            new Enemy(templates.rusher, [8, 3]),
            new Enemy(templates.rusher, [8, 4]),
            new Enemy(templates.rusher, [8, 5]),
            new Enemy(templates.rusher, [8, 6]),
            new Enemy(templates.dummy, [9, 1]),
            new Enemy(templates.dummy, [9, 2]),
            new Enemy(templates.dummy, [9, 3]),
            new Enemy(templates.dummy, [9, 4]),
            new Enemy(templates.slow, [9, 5]),
            new Enemy(templates.slow, [9, 6]),
            new Enemy(templates.slow, [9, 7]),
            new Enemy(templates.rusher, [9, 8]),
            new Enemy(templates.rusher, [9, 9]),
            new Enemy(templates.rusher, [9, 10]),
            new Enemy(templates.rusher, [9, 11]),
            new Enemy(templates.rusher, [9, 12]),
        ],
        roundTimes: [
            new waveTimer(10), // Wave 0
            new waveTimer(35), // Wave 1
            new waveTimer(35), //   |
            new waveTimer(35), //   |
            new waveTimer(35), //   |
            new waveTimer(35), // Wave 5
            new waveTimer(35), //   |
            new waveTimer(35), //   |
            new waveTimer(35), //   |
            new waveTimer(35), // Wave 9
        ],
    },
    hardEnemies: {
        enemies: [
            new Enemy(templates.dummy, [0, 0]),
            new Enemy(templates.feeble, [0, 6]),
            new Enemy(templates.sturdy, [0, 12]),
            new Enemy(templates.speedy, [0, 18]),

            new Enemy(templates.quick, [1, 0]),
            new Enemy(templates.greenMutation, [1, 6]),
            new Enemy(templates.transparentDummy, [1, 12]),
            new Enemy(templates.shadowDummy, [1, 18]),

            new Enemy(templates.blueMutation, [2, 0]),
            new Enemy(templates.slow, [2, 6]),
            new Enemy(templates.rusher, [2, 12]),
            new Enemy(templates.blight, [2, 18]),

            new Enemy(templates.strong, [3, 0]),
            new Enemy(templates.tough, [3, 6]),
            new Enemy(templates.feebleBoss, [3, 12]),
            new Enemy(templates.moltenDummy, [3, 18]),

            new Enemy(templates.frozenDummy, [4, 0]),
            new Enemy(templates.eliteRusher, [4, 6]),
            new Enemy(templates.lightning, [4, 12]),
            new Enemy(templates.dummyBoss, [4, 18]),

            new Enemy(templates.sturdyBoss, [5, 0]),
            new Enemy(templates.redMutation, [5, 6]),
            new Enemy(templates.dummymancer, [5, 12]),
            new Enemy(templates.moltenBoss, [5, 18]),

            new Enemy(templates.transparentBoss, [6, 0]),
            new Enemy(templates.shadowBoss, [6, 6]),
            new Enemy(templates.speedyBoss, [6, 12]),
            new Enemy(templates.slowBoss, [6, 18]),

            new Enemy(templates.frozenBoss, [7, 0]),
            new Enemy(templates.zMechaIV, [7, 10]),
            new Enemy(templates.brute, [7, 20]),

            new Enemy(templates.dummymancerBoss, [8, 0]),
            new Enemy(templates.toughBoss, [8, 10]),
            new Enemy(templates.lightningAlpha, [8, 20]),

            new Enemy(templates.bigDummy, [9, 0]),
            new Enemy(templates.volt, [9, 10]),
            new Enemy(templates.superDummy, [9, 20]),
        ],
        roundTimes: [
            new waveTimer(10), // Wave 0
            new waveTimer(35), // Wave 1
            new waveTimer(35), // Wave 2
            new waveTimer(35), // Wave 3
            new waveTimer(35), // Wave 4
            new waveTimer(35), // Wave 5
            new waveTimer(35), // Wave 6
            new waveTimer(35), // Wave 7
            new waveTimer(35), // Wave 8
            new waveTimer(35), // Wave 9
        ],
    },
};
export default enemyLayouts;
