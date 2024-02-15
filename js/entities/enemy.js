import { Bullet } from './bullet.js';

export class Enemy {
    constructor(x, y, enemyType) {
        this.gameArea = document.getElementById('game-area');
        this.enemy = null;
        this.x = x;
        this.y = y;
        this.width = this.height = 46;
        this.enemyType = enemyType;
        this.speed = 1;
        this.bullets = [];
        this.bulletPoolSize = 1;
        this.lastShot = Date.now() + 2000;
        this.coolDown = Math.random() * 30;
        this.shootLimit = 10000;
        this.pauseTime = null;
        this.svgNamespace = "http://www.w3.org/2000/svg";
        this.enemy = document.createElementNS(this.svgNamespace, "svg");
        this.image = document.createElementNS(this.svgNamespace, "image");
        this.fragment = document.createDocumentFragment();
        this.isBoss = false;

        this.initEnemy();
    }

    initEnemy() {
        this.enemy.setAttribute("width", "46");
        this.enemy.setAttribute("height", "46");
        this.enemy.setAttribute("class", "invader");

        this.image.setAttribute("href", `../../assets/img/invader${this.enemyType}.svg`);
        this.image.setAttribute("width", "46");
        this.image.setAttribute("height", "46");
        this.image.setAttribute("x", "0");
        this.image.setAttribute("y", "0");
        this.image.setAttribute("preserveAspectRatio", "xMidYMid meet");

        this.enemy.appendChild(this.image);
        this.fragment.appendChild(this.enemy);
        this.draw();
    }

    draw() {
        requestAnimationFrame(() => {
            if (this.enemy) {
                this.enemy.style.transform = `translate(${this.x}px, ${this.y}px)`;
            }
        });
    }

    shoot(soundManager) {
        const now = Date.now();
        if (this.pauseTime !== null) {
            this.lastShot = this.pauseTime;
            this.pauseTime = null;
        }
        if (now - this.lastShot > this.coolDown * this.shootLimit) {
            this.lastShot = now;
            if (this.bullets.length < this.bulletPoolSize) {
                const bullet = new Bullet(this.x, this.y + 50, this.bullets, false, this.gameArea);
                bullet.initBullet();
                this.bullets.push(bullet);
                this.gameArea.appendChild(bullet.fragment);
                soundManager.loadSound("enemy-shoot", "../../assets/sounds/sounds_enemy-shoot.wav");
                soundManager.playSound("enemy-shoot");
                this.coolDown = Math.random() * 20;
            }
        }
    }

    pause() {
        this.pauseTime = Date.now();
    }

    update() {
        this.bullets.forEach(bullet => bullet.update());
    }

    destroy() {
        if (this.enemy) this.enemy.remove();
    }
}

export class EnemiesMap {
    constructor(gameArea) {
        this.gameArea = gameArea;
        this.enemies = [];
        this.reverse = false;
        this.enemiesBullets = [];
        this.velocity = 0.6;
        this.fall = 10;
        this.isRunning = false;

        this.draw();
    }

    addEnemy(x, y, type, row) {
        const enemy = new Enemy(x, y, type, row);
        this.enemies.push(enemy);
    }

    draw() {
        requestAnimationFrame(() => {
            this.enemies.forEach(enemy => enemy.draw());
        });
    }

    move() {
        const atEdge = this.enemies.some(enemy => enemy.x + enemy.width >= this.gameArea.offsetWidth || enemy.x <= 0);
        if (atEdge) {
            this.reverse = !this.reverse;
            this.enemies.forEach(enemy => {
                if (!enemy.isBoss) enemy.y += this.fall;
                this.reverse ? enemy.x -= this.velocity : enemy.x += this.velocity;
            });
        } else {
            this.enemies.forEach(enemy => {
                this.reverse ? enemy.x -= this.velocity : enemy.x += this.velocity;
            });
        }
        this.draw();
    }

    reachBottom() {
        return this.enemies.some(enemy => enemy.y + enemy.height >= this.gameArea.offsetHeight - enemy.height);
    }

    upgrade(level) {
        if (level % 5 === 0) {
            this.velocity += 0.1;
            this.fall += 0.2;
            this.enemies.forEach(enemy => {
                enemy.shootLimit -= 1000;
            });
        }
        if (level % 2 === 0) {
            this.velocity += 0.1;
        }
    }

    update(soundManager) {
        this.move();
        this.enemies.forEach(enemy => {
            if (!this.isRunning) {
                enemy.pause();
            } else {
                enemy.shoot(soundManager);
                enemy.update();
            }
        });
    }

    setRunning(isRunning) {
        this.isRunning = isRunning;
    }

    destroy(){
        this.enemies.forEach(enemy => enemy.destroy());
    }
}

export class Boss extends Enemy {
    constructor(x, y, enemyType) {
        super(x, y, enemyType);
        this.bulletPoolSize = 5;
        this.shootLimit = 100;
        this.coolDown = 0.1;
        this.velocity = 2;
        this.width = 200;
        this.height = 150;
        this.isBoss = true;
        this.lives = 100;
    }

    initBoss() {
        this.enemy.setAttribute("width", "200");
        this.enemy.setAttribute("height", "160");
        this.enemy.id = "boss";
        this.image.setAttribute("width", "200");
        this.image.setAttribute("height", "150");
        this.image.setAttribute("x", "0");
        this.image.setAttribute("y", "10");
        this.image.setAttribute("preserveAspectRatio", "xMidYMid meet");
        this.healthBar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        this.healthBar.setAttribute("width", "200");
        this.healthBar.setAttribute("height", "10");
        this.healthBar.setAttribute("x", "0");
        this.healthBar.setAttribute("y", "0");
        this.healthBar.setAttribute("fill", "red"); 

        this.enemy.appendChild(this.healthBar);
        this.enemy.appendChild(this.image);
        this.fragment.appendChild(this.enemy);
        this.draw();
    }

    shoot(soundManager) {
        const now = Date.now();
        if (this.pauseTime !== null) {
            this.lastShot = this.pauseTime;
            this.pauseTime = null;
        }
        if (now - this.lastShot > this.coolDown * this.shootLimit) {
            this.lastShot = now;
            if (this.bullets.length < this.bulletPoolSize) {
                const bullet = new Bullet(this.x + 100, this.y+150, this.bullets, false, this.gameArea);
                bullet.initBullet();
                this.bullets.push(bullet);
                this.gameArea.appendChild(bullet.fragment);
                soundManager.loadSound("enemy-shoot", "../../assets/sounds/sounds_enemy-shoot.wav");
                soundManager.playSound("enemy-shoot");
                this.coolDown = Math.random() * 20;
            }
        }
    }

    update() {
        this.bullets.forEach(bullet => bullet.update());
        this.healthBar.setAttribute("width", `${this.lives * 2}`);
    }
}