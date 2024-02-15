
export const checkCollisions = (game, gameState, player, enemies, bullets) => {
    const handleBulletEnemyCollision = () => {
        let bulletIndex = -1;
        let enemyIndex = enemies.enemies.findIndex((enemy) => {
            bulletIndex = bullets.findIndex(bullet => isCollision(bullet, enemy));
            return bulletIndex !== -1;
        });

        if (bulletIndex !== -1 && enemyIndex !== -1) {
            gameState.score += 10;
            game.soundManager.loadSound("enemy-death", "../../assets/sounds/sounds_enemy-death.wav");
            game.soundManager.playSound("enemy-death");
            bullets[bulletIndex].destroy();
            if (enemies.enemies[enemyIndex].isBoss && enemies.enemies[enemyIndex].lives > 0) {
                enemies.enemies[enemyIndex].lives--
                console.log(enemies.enemies[enemyIndex].lives);
            }
            if ((enemies.enemies[enemyIndex].isBoss && enemies.enemies[enemyIndex].lives == 0)) {
                enemies.enemies[enemyIndex].bullets.forEach(bullet => bullet.destroy());
                game.soundManager.loadSound("boss-death", "../../assets/sounds/arcade-explosion-echo.wav");
                game.soundManager.playSound("boss-death");
                enemies.enemies[enemyIndex].destroy();
                enemies.enemies.splice(enemyIndex, 1);
                gameState.win()
            } else if (!enemies.enemies[enemyIndex].isBoss) {
                enemies.enemies[enemyIndex].bullets.forEach(bullet => bullet.destroy());
                enemies.enemies[enemyIndex].destroy();
                enemies.enemies.splice(enemyIndex, 1);
            }
        }
    };

    const handleEnemyBulletPlayerCollision = () => {
        let enemiesBulletIndex = -1;
        let enemiesIndex = enemies.enemies.findIndex((enemy) => {
            enemiesBulletIndex = enemy.bullets.findIndex((bullet) => isCollision(bullet, player));
            return enemiesBulletIndex !== -1;
        });

        if (enemiesBulletIndex !== -1 && enemiesIndex !== -1) {
            game.soundManager.loadSound("player-hit", "../../assets/sounds/arcade-explosion.wav");
            game.soundManager.playSound("player-hit");
            gameState.lives--;

            if (gameState.lives === 0) {
                gameState.lose();
                return;
            }
            enemies.enemies[enemiesIndex].bullets[enemiesBulletIndex].destroy();
        }
    };

    const handlePlayerEnemyCollision = () => {
        if (enemies.enemies.some(enemy => isCollision(player, enemy))) {
            gameState.lose();
        }
    };

    handleBulletEnemyCollision();
    handleEnemyBulletPlayerCollision();
    handlePlayerEnemyCollision();
};

const isCollision = (hitBox1, hitBox2) => {
    const xCollision = hitBox1.x < hitBox2.x + hitBox2.width && hitBox1.x + hitBox1.width > hitBox2.x;
    const yCollision = hitBox1.y < hitBox2.y + hitBox2.height && hitBox1.y + hitBox1.height > hitBox2.y;
    return xCollision && yCollision;
};