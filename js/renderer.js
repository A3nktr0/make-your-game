
import { loadDatas } from './utils/utils.js';
export class Renderer {
    constructor() {
        this.gameArea = document.getElementById('game-area');
    }

    createPauseScreen = () => {
        const pauseScreen = document.createElement('div');
        pauseScreen.id = 'pause-screen';
        let msg = document.createElement('p');
        msg.id = 'pause-msg';
        let options = document.createElement('p');
        msg.innerHTML = 'Pause'
        options.innerHTML += `<br>Press 'R' to resume<br>Press 'A' to restart`
        pauseScreen.appendChild(msg);
        pauseScreen.appendChild(options);
        pauseScreen.style.opacity = `0`;
        this.gameArea.appendChild(pauseScreen);
    }

    createGameOverScreen = () => {
        const gameOverScreen = document.createElement('div');
        gameOverScreen.id = 'game-over-screen';
        let msg = document.createElement('p');
        msg.id = 'game-over-msg';
        let options = document.createElement('p');
        msg.innerHTML = 'Game Over'
        options.innerHTML += `<br>Press 'A' to restart`
        gameOverScreen.appendChild(msg);
        gameOverScreen.appendChild(options);
        gameOverScreen.style.opacity = `0`;
        this.gameArea.appendChild(gameOverScreen);
    }

    createLevelUpScreen = () => {
        const levelUpMsg = document.createElement("div");
        levelUpMsg.id = "level-up-msg";
        levelUpMsg.textContent = `Level ${this.level}`;
        levelUpMsg.style.opacity = `0`;
        this.gameArea.appendChild(levelUpMsg);
    }

    updateLevelUpScreen = (level) => {
        document.getElementById("level-up-msg").textContent = `Level ${level}`;
    }

    createScoreScreen = () => {
        const scoreHandlerScreen = document.createElement('div');
        scoreHandlerScreen.id = 'score-handler-screen';
        let msg = document.createElement('p');
        msg.id = 'score-handler-msg';
        msg.innerHTML = `Enter your name`
        let input = document.createElement('input');
        input.id = 'score-handler-input';
        input.type = 'text';
        input.maxLength = '4';
        input.placeholder = '_ _ _ _';
        let btn = document.createElement('button');
        btn.id = 'score-handler-btn';
        btn.type = 'button'
        btn.innerHTML = 'Submit';
        scoreHandlerScreen.appendChild(msg);
        scoreHandlerScreen.appendChild(input);
        scoreHandlerScreen.appendChild(btn);
        scoreHandlerScreen.style.opacity = '0';
        this.gameArea.appendChild(scoreHandlerScreen);
    }

    createSelectModeScreen = () => {
        const selectModeScreen = document.createElement('div');
        selectModeScreen.id = 'select-mode-screen';
        let msg = document.createElement('p');
        msg.id = 'select-mode-msg';
        msg.innerHTML = `Select Mode`;
        let arcade = document.createElement('button');
        arcade.id = 'arcade-mode-btn';
        arcade.type = 'button'
        arcade.innerHTML = 'Arcade';
        let history = document.createElement('button');
        history.id = 'history-mode-btn';
        history.type = 'button'
        history.innerHTML = 'History';
        selectModeScreen.appendChild(msg);
        selectModeScreen.appendChild(arcade);
        selectModeScreen.appendChild(history);
        selectModeScreen.style.opacity = '0';
        this.gameArea.appendChild(selectModeScreen);
    }

    createWinScreen(){
        const winScreen = document.createElement('div');
        winScreen.id = 'win-screen';
        let msg = document.createElement('p');
        msg.id = 'win-msg';
        msg.innerHTML = `You Win!`;
        let options = document.createElement('p');
        options.innerHTML += `<br>Press 'A' to restart`
        winScreen.appendChild(msg);
        winScreen.appendChild(options);
        winScreen.style.opacity = '1';
        this.gameArea.appendChild(winScreen);
    }
}
