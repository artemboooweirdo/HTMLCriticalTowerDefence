export default class WaveManager {
    constructor() {
        this.waveLayout = null;
        // this.waveData = waveData;

        // Handles the waves
        this.currentWaveIndex = 0;
        this.currentWave = null;
        this.timeSinceLastSpawn = 0;
        this.enemiesToSpawn = [];
        this.gameStarted = false;

        // These properties handle the timers for the game
        this.waveTimer = null;
        this.roundTimes = null;
    }
    gameStart(difficulty) {

        // Gets the info from the difficulty and starts the game 

        this.waveLayout = difficulty.enemies;
        this.roundTimes = difficulty.roundTimes;
        this.gameStarted = true;
    }
    waveEnd() {
        this.currentWaveIndex++;
    }
    getCurrentTime() {
        return this.waveTimer.getTime();
    }
    
}