import { loadDatas } from "./utils/utils.js";

window.onload = () => {
    const scoreBoardScreen = () => {
        let params = new URLSearchParams(window.location.search);
        let name = params.get('name');

        const scoreBoardScreen = document.createElement('div');
        scoreBoardScreen.id = 'score-board-screen';
        let msg = document.createElement('p');
        msg.id = 'score-board-msg';

        let scoreBoard = document.createElement('table');
        scoreBoard.id = 'score-board-table';

        fetch("../server/data/scores.json")
            .then(response => response.json())
            .then(datas => {
                loadDatas(scoreBoard, datas);
                scoreBoardScreen.appendChild(scoreBoard);
                document.body.appendChild(scoreBoardScreen);

                let position = datas.findIndex(player => player.name === name) + 1;
                let totalPlayers = datas.length;
                let percent = Math.round((position / totalPlayers) * 100);
                if (name !== null)
                    msg.innerHTML = `Congrats ${name}, you are in the top ${percent}%, on the ${position} position.`;
            });

        scoreBoardScreen.appendChild(msg);
        document.body.appendChild(scoreBoardScreen);
    };
    scoreBoardScreen();
};
