import { GameState } from './gameState.js';
import { InputHandler } from './utils/inputHandler.js'
import { SoundManager } from './utils/soundManager.js'
import { Renderer } from './renderer.js';

import { sendData } from './utils/utils.js';
import { launchHistory } from './history/history.js';

let frameCount = 0;
let lastUpdateTime = performance.now();
let fpsElement = document.getElementById('fps');

export class Game {
    constructor() {
        this.soundManager = new SoundManager();
        this.soundManager.loadSound("game-over", "../assets/sounds/arcade-explosion-echo.wav");
        this.FRAMERATE = 1000 / 60;
        this.renderer = new Renderer(this);
        this.gameState = new GameState(this, this.renderer);
        this.inputHandler = new InputHandler(this, this.gameState)
        this.isRunning = false;
        this.isLaunch = false;
        this.delta = 0
        this.lastime = 0;
        this.gameOver = false;
        this.isHistory = false
    }

    launch() {
        if (!this.isLaunch) {
            const launchScreen = document.createElement('div');
            launchScreen.id = 'launch-screen';
            let msg = document.createElement('p');
            msg.id = 'launch-msg';
            msg.innerHTML = `Press 'ENTER' to start`
            launchScreen.appendChild(msg);
            document.getElementById('game-area').appendChild(launchScreen);
        }
        this.renderer.createPauseScreen();
        this.renderer.createGameOverScreen();
        this.renderer.createLevelUpScreen();
        this.renderer.createSelectModeScreen();
    }

    historyMode(){
        this.isHistory = true;
        this.soundManager.loadSound("theme", "../../assets/sounds/Space_Invaders_Music.ogg");
        this.soundManager.playSound("theme");
        this.isRunning = true;
        this.gameState.initialize()
        this.gameLoop()
    }

    start() {
        document.getElementById('select-mode-screen').style.opacity = '1';
        document.getElementById('arcade-mode-btn').addEventListener('click', (event) => {
            event.preventDefault();
            document.getElementById('select-mode-screen').remove();
            this.soundManager.loadSound("theme", "../../assets/sounds/Space_Invaders_Music.ogg");
            this.soundManager.playSound("theme");
            this.isRunning = true;
            this.gameState.initialize()
            this.gameLoop()
        })
        document.getElementById('history-mode-btn').addEventListener('click', (event) => {
            event.preventDefault();
            document.getElementById('select-mode-screen').remove();
            launchHistory(this.historyMode.bind(this), 'intro');
        })
    }

    gameLoop(timestamp) {
        let now = performance.now();
        let delta = now - lastUpdateTime;
        if (delta >= 1000) {
            fpsElement.textContent = `${frameCount} FPS`;
            frameCount = 0;
            lastUpdateTime = now;
        }
        const deltaTime = timestamp - this.lastime;
        if (deltaTime >= this.FRAMERATE) {
            this.lastime = timestamp;
            this.gameState.update(this.isRunning, this.isHistory);
            frameCount++;
        }
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }

    stop() {
        if (this.isRunning || this.isHistory) {
            this.soundManager.stopSound("theme");
            this.soundManager.playSound("game-over");
            document.getElementById('game-over-screen').style.opacity = `1`;
            this.isRunning = false;
            this.gameOver = true;
        }
    }

    pause() {
        this.soundManager.loadSound("notifier", "../assets/sounds/retro-notification.wav")
        this.soundManager.playSound("notifier");
        this.soundManager.stopSound("theme");
        this.isRunning = false;
        document.getElementById('pause-screen').style.opacity = `1`;
    }

    resume() {
        this.soundManager.loadSound("notifier", "../assets/sounds/retro-notification.wav")
        this.soundManager.playSound("notifier");
        this.soundManager.playSound("theme");
        this.isRunning = true;
        document.getElementById('pause-screen').style.opacity = `0`;
    }

    restart() {
        window.location.reload();
    }

    winEnd(){
        this.gameOver = true;
        this.renderer.createWinScreen();
        this.soundManager.stopSound("theme");
        this.soundManager.loadSound("win", "../assets/sounds/arcade-interface.wav")
        this.soundManager.playSound("win");
    }

    scoreHandling() {
        document.getElementById('game-over-screen').style.opacity = '0';
        this.renderer.createScoreScreen();
        document.getElementById('score-handler-screen').style.opacity = '1';
        const socket = new WebSocket('ws://127.0.0.1:8080/ws');

        document.getElementById('score-handler-btn').addEventListener('click', (event) => {
            event.preventDefault();
            sendData(socket, this.gameState)
        });
    }
}
