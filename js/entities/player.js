import { Bullet } from './bullet.js';

export class Player {
    constructor(gameArea) {
        // this.gameArea = document.getElementById('game-area');
        this.gameArea = gameArea
        this.player = null;
        this.width = this.height = 50;
        this.x = 275;
        this.y = 540 - this.height;
        this.movingLeft = false;
        this.movingRight = false;
        this.bullets = [];
        this.bulletPoolSize = 10;
        this.gameAreaWidth = this.gameArea.offsetWidth;
        this.player = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        this.image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        this.fragment = document.createDocumentFragment();
    }

    initPlayer() {
        this.player.setAttribute("width", "50");
        this.player.setAttribute("height", "50");
        this.player.setAttribute("id", "player");

        this.image.setAttribute("href", `../../assets/img/space-ship.svg`);
        this.image.setAttribute("width", "50");
        this.image.setAttribute("height", "50");
        
        this.player.appendChild(this.image);
        this.fragment.appendChild(this.player);
        this.draw()
    }

    draw() {
        this.x = Math.max(0, Math.min(this.x, this.gameAreaWidth - this.width));
        this.player.style.transform = `translate(${this.x}px, ${this.y}px)`;
    }

    movePlayer(direction) {
        direction === 'left' ? this.moveLeft() : this.moveRight();
    }

    moveLeft() {
        if (!this.movingLeft) {
            this.movingLeft = true;
            requestAnimationFrame(this.moveLeftFrame.bind(this));
        }
    }

    moveLeftFrame() {
        if (this.movingLeft) {
            this.x -= 2;
            this.draw();
            requestAnimationFrame(this.moveLeftFrame.bind(this));
        }
    }

    moveRight() {
        if (!this.movingRight) {
            this.movingRight = true;
            requestAnimationFrame(this.moveRightFrame.bind(this));
        }
    }

    moveRightFrame() {
        if (this.movingRight) {
            this.x += 2;
            this.draw();
            requestAnimationFrame(this.moveRightFrame.bind(this));
        }
    }

    shoot() {
        if (this.bullets.length < this.bulletPoolSize) {
            const bullet = new Bullet(this.x + 23, this.y, this.bullets, true, this.gameArea);
            bullet.initBullet();
            this.gameArea.appendChild(bullet.fragment);
            this.bullets.push(bullet);
        }
    }

    update() {
        this.bullets.forEach(bullet => bullet.update());
    }

    destroy() {
        this.player.remove();
    }
}
