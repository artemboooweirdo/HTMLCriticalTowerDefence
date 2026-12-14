import Enemy from "./enemyClass.js"; // Imports the enemy class
import templates from "./enemyTemplates.js"; // Imports enemy templates
import maps from "./mapTemplates.js"; // Imports map templates
import waveTimer from "./gameUtilClasses/waveTimerClass.js" // Imports the wave timer class

const enemyLayouts = {
  normalEnemies: {
    enemies: [
      new Enemy(templates.dummy, maps.grassland, [1, 0]),
      new Enemy(templates.dummy, maps.grassland, [1, 1]),
      new Enemy(templates.dummy, maps.grassland, [1, 2]),
      new Enemy(templates.dummy, maps.grassland, [1, 3]),
      new Enemy(templates.bigDummy, maps.grassland, [2, 0]),
      new Enemy(templates.dummy, maps.grassland, [2, 1]),
      new Enemy(templates.dummy, maps.grassland, [2, 2]),
      new Enemy(templates.dummy, maps.grassland, [2, 3]),
      new Enemy(templates.dummy, maps.grassland, [2, 4]),
      new Enemy(templates.dummy, maps.grassland, [2, 5]),
      new Enemy(templates.dummy, maps.grassland, [2, 6]),
      new Enemy(templates.speedy, maps.grassland, [3, 0]),
      new Enemy(templates.speedy, maps.grassland, [3, 1]),
      new Enemy(templates.speedy, maps.grassland, [3, 2]),
      new Enemy(templates.speedy, maps.grassland, [3, 3]),
      new Enemy(templates.speedy, maps.grassland, [3, 4]),
      new Enemy(templates.speedy, maps.grassland, [3, 5]),
      new Enemy(templates.speedy, maps.grassland, [3, 6]),
      new Enemy(templates.dummy, maps.grassland, [4, 0]),
      new Enemy(templates.dummy, maps.grassland, [4, 1]),
      new Enemy(templates.dummy, maps.grassland, [4, 2]),
      new Enemy(templates.dummy, maps.grassland, [4, 3]),
      new Enemy(templates.dummy, maps.grassland, [4, 4]),
      new Enemy(templates.speedy, maps.grassland, [4, 5]),
      new Enemy(templates.speedy, maps.grassland, [4, 6]),
      new Enemy(templates.speedy, maps.grassland, [4, 7]),
      new Enemy(templates.slow, maps.grassland, [5, 0]),
      new Enemy(templates.slow, maps.grassland, [5, 1]),
      new Enemy(templates.slow, maps.grassland, [5, 2]),
      new Enemy(templates.slow, maps.grassland, [5, 3]),
      new Enemy(templates.dummy, maps.grassland, [6, 1]),
      new Enemy(templates.dummy, maps.grassland, [6, 2]),
      new Enemy(templates.dummy, maps.grassland, [6, 3]),
      new Enemy(templates.dummy, maps.grassland, [6, 4]),
      new Enemy(templates.slow, maps.grassland, [6, 5]),
      new Enemy(templates.slow, maps.grassland, [6, 6]),
      new Enemy(templates.slow, maps.grassland, [6, 7]),
      new Enemy(templates.slow, maps.grassland, [6, 8]),
      new Enemy(templates.slow, maps.grassland, [6, 9]),
      new Enemy(templates.dummy, maps.grassland, [7, 1]),
      new Enemy(templates.dummy, maps.grassland, [7, 2]),
      new Enemy(templates.dummy, maps.grassland, [7, 3]),
      new Enemy(templates.dummy, maps.grassland, [7, 4]),
      new Enemy(templates.dummy, maps.grassland, [7, 5]),
      new Enemy(templates.dummy, maps.grassland, [7, 6]),
      new Enemy(templates.dummy, maps.grassland, [7, 7]),
      new Enemy(templates.speedy, maps.grassland, [7, 8]),
      new Enemy(templates.speedy, maps.grassland, [7, 9]),
      new Enemy(templates.speedy, maps.grassland, [7, 10]),
      new Enemy(templates.speedy, maps.grassland, [7, 11]),
      new Enemy(templates.speedy, maps.grassland, [7, 12]),
      new Enemy(templates.speedy, maps.grassland, [7, 13]),
      new Enemy(templates.speedy, maps.grassland, [7, 15]),
      new Enemy(templates.speedy, maps.grassland, [7, 16]),
      new Enemy(templates.speedy, maps.grassland, [7, 17]),
      new Enemy(templates.rusher, maps.grassland, [8, 1]),
      new Enemy(templates.rusher, maps.grassland, [8, 2]),
      new Enemy(templates.rusher, maps.grassland, [8, 3]),
      new Enemy(templates.rusher, maps.grassland, [8, 4]),
      new Enemy(templates.rusher, maps.grassland, [8, 5]),
      new Enemy(templates.rusher, maps.grassland, [8, 6]),
      new Enemy(templates.dummy, maps.grassland, [9, 1]),
      new Enemy(templates.dummy, maps.grassland, [9, 2]),
      new Enemy(templates.dummy, maps.grassland, [9, 3]),
      new Enemy(templates.dummy, maps.grassland, [9, 4]),
      new Enemy(templates.slow, maps.grassland, [9, 5]),
      new Enemy(templates.slow, maps.grassland, [9, 6]),
      new Enemy(templates.slow, maps.grassland, [9, 7]),
      new Enemy(templates.rusher, maps.grassland, [9, 8]),
      new Enemy(templates.rusher, maps.grassland, [9, 9]),
      new Enemy(templates.rusher, maps.grassland, [9, 10]),
      new Enemy(templates.rusher, maps.grassland, [9, 11]),
      new Enemy(templates.rusher, maps.grassland, [9, 12]),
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
  cemeterySeasonEnemies: {
    enemies: [
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [1, 0]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [1, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [1, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [1, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 4]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 5]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [2, 6]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 0]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 1]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 2]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 3]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 4]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 5]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [3, 6]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [4, 0]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [4, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [4, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [4, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [4, 4]),
      new Enemy(templates.speedy, maps.cemeterySeasonP2, [4, 5]),
      new Enemy(templates.speedy, maps.cemeterySeasonP2, [4, 6]),
      new Enemy(templates.speedy, maps.cemeterySeasonP2, [4, 7]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [5, 0]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [5, 1]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [5, 2]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [5, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [6, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [6, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [6, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP2, [6, 4]),
      new Enemy(templates.slow, maps.cemeterySeasonP2, [6, 5]),
      new Enemy(templates.slow, maps.cemeterySeasonP2, [6, 6]),
      new Enemy(templates.slow, maps.cemeterySeasonP2, [6, 7]),
      new Enemy(templates.slow, maps.cemeterySeasonP2, [6, 8]),
      new Enemy(templates.slow, maps.cemeterySeasonP2, [6, 9]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 4]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 5]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 6]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [7, 7]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 8]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 9]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 10]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 11]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 12]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 13]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 15]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 16]),
      new Enemy(templates.speedy, maps.cemeterySeasonP1, [7, 17]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 1]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 2]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 3]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 4]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 5]),
      new Enemy(templates.rusher, maps.cemeterySeasonP2, [8, 6]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [9, 1]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [9, 2]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [9, 3]),
      new Enemy(templates.dummy, maps.cemeterySeasonP1, [9, 4]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [9, 5]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [9, 6]),
      new Enemy(templates.slow, maps.cemeterySeasonP1, [9, 7]),
      new Enemy(templates.rusher, maps.cemeterySeasonP1, [9, 8]),
      new Enemy(templates.rusher, maps.cemeterySeasonP1, [9, 9]),
      new Enemy(templates.rusher, maps.cemeterySeasonP1, [9, 10]),
      new Enemy(templates.rusher, maps.cemeterySeasonP1, [9, 11]),
      new Enemy(templates.rusher, maps.cemeterySeasonP1, [9, 12]),
      new Enemy(templates.bigDummy, maps.cemeterySeasonP1, [9, 13]),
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
    ]
  },
  hardEnemies: {
    enemies: {
      new Enemy(templates.)
    }
  }
};
export default enemyLayouts;
