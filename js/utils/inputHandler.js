import { throttle } from './utils.js';
export class InputHandler {

    constructor(game, gameState) {
        this.game = game;
        this.player = gameState.player;
        this.gameState = gameState;
        this.throttleShoot = throttle(() => {
            this.player.shoot();
            this.game.soundManager.loadSound("shoot", "../../assets/sounds/sounds_shoot.wav");
            this.game.soundManager.playSound("shoot");
        }, 200, { leading: true, trailing: false })
        document.addEventListener('keydown', this.handleKeyDown.bind(this));
        document.addEventListener('keyup', this.handleKeyUp.bind(this));

        this.acceptInput = true;
    }

    handleKeyDown(event) {
        if (event.key === "Enter" && !this.game.isLaunch) {
            this.game.soundManager.loadSound("coin", "../../assets/sounds/coin.wav");
            this.game.soundManager.playSound("coin");
            document.getElementById('launch-screen').remove();
            setTimeout(() => {
                this.game.isLaunch = true;
                this.game.start();
            }, 1000)
        }
        if (this.game.isLaunch) {
            switch (event.key.toLowerCase()) {
                case 'arrowleft':
                    if (this.game.isRunning) this.player.movePlayer('left');
                    break;
                case 'arrowright':
                    if (this.game.isRunning) this.player.movePlayer('right');
                    break;
                case ' ':
                    if (this.game.isRunning) this.throttleShoot();
                    break;
                case 'p':
                    if (this.game.isRunning) this.game.pause();
                    break;
                case 'r':
                    if (!this.game.isRunning && this.acceptInput) this.game.resume();
                    break;
                case 'a':
                    if (!this.game.isRunning && this.game.gameOver && this.acceptInput && !this.game.isHistory) {
                        this.acceptInput = false;
                        this.game.scoreHandling()
                    }
                    if (!this.game.isRunning && (!this.game.gameOver || this.game.isHistory) && this.acceptInput) this.game.restart();
                    break;
                case 'm':
                    if (this.game.isRunning) {
                        if (this.game.soundManager.sounds.get("theme").paused)
                            this.game.soundManager.playSound("theme");
                        else
                            this.game.soundManager.stopSound("theme");
                    }
                    break;
                case 'q':
                    if (this.game.isRunning && !this.game.isHistory) this.game.stop();
                    if (this.game.isRunning && this.game.isHistory) this.gameState.lose();
                    break
                case '!':
                    if (this.game.isRunning && this.game.isHistory) {
                        this.gameState.enemies.enemies.forEach(enemy => enemy.destroy());
                        this.gameState.enemies.enemies = [];
                        this.gameState.levelUp(true);
                    }
                default:
                    break;
            }
        }
    }

    handleKeyUp(event) {
        switch (event.key.toLowerCase()) {
            case 'arrowleft':
                this.player.movingLeft = false;
                break;
            case 'arrowright':
                this.player.movingRight = false;
                break;
            default:
                break;
        }
    }
}