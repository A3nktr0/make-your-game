export class Bullet {
    constructor(x, y, bulletsArr, isPlayer, gameArea) {
        this.gameArea = gameArea;
        this.bullet = null;
        this.x = x;
        this.y = y;
        this.isPlayer = isPlayer;
        this.width = this.height = this.isPlayer ? 5 : 10;
        this.speed = 5;
        this.bulletsArr = bulletsArr;
        this.svgNamespace = "http://www.w3.org/2000/svg";
        this.gameAreaHeight = this.gameArea.offsetHeight;
        this.bullet = document.createElementNS(this.svgNamespace, "svg");
        this.shape = document.createElementNS(this.svgNamespace, "circle");
        this.fragment = document.createDocumentFragment();
    }

    initBullet() {
        this.bullet.setAttribute("class", "bullet")
        this.bullet.setAttribute("width", `${this.width}`);
        this.bullet.setAttribute("height", `${this.height}`);

        this.shape.setAttribute("cx", `${this.width / 2}`);
        this.shape.setAttribute("cy", `${this.height / 2}`);
        this.shape.setAttribute("r", `${this.width / 2}`);
        this.shape.setAttribute("fill", this.isPlayer ? "yellow" : "red");

        this.bullet.appendChild(this.shape);
        this.bullet.style.zIndex = this.bulletsArr.length + 1;
        this.fragment.appendChild(this.bullet);
        this.draw();
    }

    draw() {
        this.bullet.style.transform = `translate(${this.x}px, ${this.y}px)`;
    }

    move() {
        this.y += this.isPlayer ? -this.speed : this.speed;
        this.draw();
    }

    update() {
        this.move();
        this.checkBoundary();
        this.draw();
    }

    checkBoundary() {
        if (this.y <= -45 || this.y + this.height + 45 > this.gameAreaHeight) {
            this.destroy();
        }
    }

    destroy() {
        this.bullet.remove();
        this.bulletsArr.splice(this.bulletsArr.indexOf(this), 1);
    }
}
