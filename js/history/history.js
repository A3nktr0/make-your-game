export const launchHistory = (historyFunction, ctx) => {
    let index = 0;
    const gameArea = document.getElementById('game-area');
    let dialBox = document.createElement('div');
    dialBox.id = 'dialBox';
    dialBox.className = 'history';

    dialBox.addEventListener('click', (event) => {
        event.preventDefault();
        if ((ctx === 'intro' && index < 4) || (ctx !== 'intro' && index < 3)) {
            index++;
            if (index == 1) {
                if (ctx === 'intro') addInvader();
                else if (ctx === 'middle') addInvader();
                else if (ctx === 'boss') addBoss();
            }
            dial.textContent = `${loadDialog(index, ctx)}`;
        } else {
            removeIntro(historyFunction, ctx);
        }
    })

    let player = document.createElement('img');
    player.src = '../../assets/img/space-ship.svg';
    player.id = 'player-history';
    player.className = 'history';
    gameArea.appendChild(player);
    let dial = document.createElement('p');
    dial.textContent = `${loadDialog(index, ctx)}`;
    setTimeout(() => {
        dialBox.appendChild(dial);
    }, 1000)
    gameArea.appendChild(dialBox);
}

const loadDialog = (index, ctx) => {
    let dialogues;
    switch (ctx) {
        case 'intro':
            dialogues = [
                "Commander: Attention, space cadets! We are under attack!",
                "Pilot: What's the plan, Commander?",
                "Commander: We need to defend our planet from the invading aliens!",
                "Pilot: I'm ready for action! Let's show them what we're made of!",
                "Commander: Good luck, pilot. The fate of our planet is in your hands!"
            ];
            break;
        case 'middle':
            dialogues = [
                "Commander: Good job, pilot! You've defeated the first wave of invaders!",
                "Pilot: Thanks, Commander! I'll keep fighting!",
                "Commander: I'm counting on you, pilot. Good luck!",
                "Pilot: I won't let you down, Commander!"
            ];
            break;
        case 'boss':
            dialogues = [
                "Commander: Pilot, the alien mother is approaching!",
                "Pilot: I'm ready for action, Commander!",
                "Commander: Good luck, pilot. The fate of our planet is in your hands!",
                "Pilot: I will not fail you, Commander!"
            ];
            break;
        case 'end':
            dialogues = [
                "Commander: Congratulations, pilot! You've saved our planet!",
                "Pilot: Thanks, Commander! It was an honor to serve!",
                "Commander: You're a hero, pilot! The galaxy will never forget your name!",
                "Pilot: Thank you, Commander! I will never forget this day!",
            ];
            break;
        case 'lose':
            dialogues = [
                "Commander: We've been defeated, pilot!",
                "Pilot: I gave it my all, Commander...",
                "Commander: Don't worry, pilot. We'll regroup and come back stronger!",
                "Pilot: I won't give up, Commander! We'll win next time!"
            ];
            break;
        default:
            break;
    }
    return dialogues[index];
}

const addInvader = () => {
    const gameArea = document.getElementById('game-area');

    for (let i = 1; i <= 3; i++) {
        let invader = document.createElement('img');
        invader.src = `../../assets/img/invader${i}.svg`;
        invader.id = `invader${i}-history`;
        invader.className = 'history invaders-history';
        gameArea.appendChild(invader);
    }
}

const removeIntro = (historyFunction, ctx) => {
    const dialBox = document.getElementById('dialBox');
    const player = document.getElementById('player-history');
    const invaders = document.querySelectorAll('.invaders-history');

    const boss = document.getElementById('boss-history');
    if (boss) boss.remove();

    dialBox.remove();
    player.remove();
    invaders.forEach(invader => invader.remove());
    if (ctx === 'boss'){
        if (historyFunction) historyFunction(true);
    } else {
        if (historyFunction) historyFunction(false);
    }
}

const addBoss = () => {
    const gameArea = document.getElementById('game-area');
    let boss = document.createElement('img');
    boss.src = '../../assets/img/invader3.svg';
    boss.id = 'boss-history';
    boss.className = 'history';
    gameArea.appendChild(boss);
}