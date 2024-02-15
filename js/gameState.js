import { Player } from './entities/player.js'
import { EnemiesMap, Boss } from './entities/enemy.js'
import { checkCollisions } from './utils/collisionDetector.js'
import { generateEnemiesMap } from './utils/utils.js'
import { launchHistory } from './history/history.js'
import { generateMap } from './maps/maps.js'

export class GameState {
    constructor(game, renderer) {
        this.AREA_SIZE = 600
        this.game = game
        this.renderer = renderer
        this.gameArea = document.getElementById('game-area')
        this.gameArea.style.width = this.gameArea.style.height = `${this.AREA_SIZE}px`
        this.player = new Player(this.gameArea)

        this.checkCollisions = checkCollisions
        this.enemiesMap = generateEnemiesMap(5, 10)
        this.enemies = new EnemiesMap(this.gameArea)
        this.boss = new Boss(200, 20, 3)
        this.isBoss = false

        this.lives = 3;
        this.score = 0;
        this.level = 1;
        this.clock = 0;
        this.clockElement = document.getElementById("clock");
        this.livesElement = document.getElementById("lives-value");
        this.scoreElement = document.getElementById("score-value");
        this.levelElement = document.getElementById("level-value");
        this.mapIndex = 0
    }

    initialize(isBoss = false) {
        this.mapIndex++
        if (this.mapIndex > 3) {
            this.mapIndex = 1
        }
        generateMap(this.mapIndex)
        this.player.initPlayer()
        this.gameArea.appendChild(this.player.fragment);

        if (isBoss) {
            this.boss.initBoss()
            this.gameArea.appendChild(this.boss.fragment)
            this.enemies.enemies = [this.boss]
        } else {
            this.enemiesMap.forEach((row, rowIndex) => {
                row.forEach((enemyType, columnIndex) => {
                    this.enemies.addEnemy(50 + columnIndex * 50, rowIndex * 50, enemyType)
                })
            })
            this.enemies.enemies.forEach(enemy => {
                enemy.initEnemy()
                this.gameArea.appendChild(enemy.fragment)
            })
        }
    }

    update(isRunning, isHistory) {
        if (isRunning) {
            this.clock += 1 / 60;
            const minutes = Math.floor(this.clock / 60);
            const seconds = Math.floor(this.clock % 60);
            this.clockElement.innerHTML = `${minutes}:${seconds < 10 ? '0' : ''}${seconds.toFixed(0)}`;
            if (this.enemies.enemies.length === 0) this.levelUp(isHistory);
            this.player.update()
            this.enemies.update(this.game.soundManager);
            this.checkCollisions(this.game, this, this.player, this.enemies, this.player.bullets)
        }
        if (this.enemies.reachBottom()) this.lose();
        this.enemies.setRunning(isRunning);

        this.livesElement.innerHTML = this.lives;
        this.scoreElement.innerHTML = this.score;
        this.levelElement.innerHTML = this.level;


    }

    levelUp(isHistory) {
        this.game.isRunning = false;
        this.game.soundManager.playSound("coin");
        this.level++;
        this.player.bullets.forEach(bullet => bullet.destroy());
        this.player.bullets = [];
        const bullets = document.getElementsByClassName("bullet");
        while (bullets.length > 0) {
            bullets[0].parentNode.removeChild(bullets[0]);
        }
        this.player.destroy();

        if (isHistory && this.level === 2) {
            launchHistory(this.continueLevelUp.bind(this), 'middle')
        } else if (isHistory && this.level === 3) {
            launchHistory(this.continueLevelUp.bind(this), 'boss')
            this.isBoss = true;
        } else {
            this.isBoss = false;
            this.continueLevelUp();
        }
    }

    continueLevelUp() {
        this.renderer.updateLevelUpScreen(this.level);
        document.getElementById("level-up-msg").style.opacity = "1";

        setTimeout(() => {
            document.getElementById("level-up-msg").style.opacity = "0";
            this.enemiesMap = generateEnemiesMap(5, 10);
            this.enemies.upgrade(this.level);
            this.initialize(this.isBoss);
            this.game.isRunning = true;
        }, 2000);
    }

    win() {
        this.game.isRunning = false;
        this.player.bullets.forEach(bullet => bullet.destroy());
        this.player.bullets = [];
        const bullets = document.getElementsByClassName("bullet");
        while (bullets.length > 0) {
            bullets[0].parentNode.removeChild(bullets[0]);
        }
        setTimeout(() => {
            this.player.destroy();
            launchHistory(this.game.winEnd.bind(this.game), 'end')
        }, 2000);
    }

    lose() {
        if (!this.game.isHistory) {
            this.game.stop();
        } else {
            this.game.isRunning = false;
            this.player.bullets.forEach(bullet => bullet.destroy());
            this.player.bullets = [];
            const bullets = document.getElementsByClassName("bullet");
            while (bullets.length > 0) {
                bullets[0].parentNode.removeChild(bullets[0]);
            }
            this.player.destroy();
            this.enemies.destroy();
            launchHistory(this.game.stop.bind(this.game), 'lose')
        }
    }
}
