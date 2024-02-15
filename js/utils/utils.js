export const throttle = (f, delay, { leading = false, trailing = false } = {}) => {
    let flag = false;
    return (...args) => {
        if (!flag) {
            if (leading) f(...args);
            flag = true;
            setTimeout(() => {
                flag = false;
                if (trailing && !leading) f(...args);
            }, delay);
        }
    };
};

export const generateEnemiesMap = (rows, cols) => {
    let enemiesMap = [];
    for (let i = 0; i < rows; i++) {
        let row = [];
        for (let j = 0; j < cols; j++) {
            let randomEnemyType = Math.floor(Math.random() * 3) + 1;
            row.push(randomEnemyType);
        }
        enemiesMap.push(row);
    }
    return enemiesMap;
};

const updateURL = (name) => {
    const newURL = window.location.origin + '/html/scoreboard.html?name=' + encodeURIComponent(name);
    history.pushState(null, null, newURL);
    window.location.href = newURL;
};

export const sendData = (socket, gameState) => {
    let name = document.getElementById('score-handler-input').value;
    if (name.length === 4) {
        const minutes = Math.floor(gameState.clock / 60);
        const seconds = Math.floor(gameState.clock % 60);
        let time = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds.toFixed(0)}`;
        const data = {
            name: name,
            Rank: 0,
            Score: gameState.score,
            time: time
        };
        socket.send(JSON.stringify(data));
        updateURL(data.name);
    }
};

export const loadDatas = (scoreBoard, datas) => {
    let currentPage = 1;
    let displayNumber = 5;
    let totalPage = Math.ceil(datas.length / displayNumber);

    const reloadDatas = (scoreBoard, datas) => {
        const startIndex = (currentPage - 1) * displayNumber;
        const endIndex = currentPage * displayNumber;
        const rows = Array.from(scoreBoard.getElementsByTagName("tr"));
        rows.slice(1).forEach((row) => row.remove());
        datas.slice(startIndex, endIndex).forEach((data) => {
            createTableRow(scoreBoard, data);
        });
    }

    const createPagination = (scoreBoard, datas) => {
        const pagination = document.createElement("div");
        pagination.id = "pagination";
        const prevBtn = document.createElement("button");
        prevBtn.id = "prev-btn";
        prevBtn.textContent = "Prev";
        const pageNumbers = document.createElement("p");
        pageNumbers.id = "page-numbers";
        pageNumbers.textContent = `${currentPage} / ${totalPage}`;
        const nextBtn = document.createElement("button");
        nextBtn.id = "next-btn";
        nextBtn.textContent = "Next";
        pagination.appendChild(prevBtn);
        pagination.appendChild(pageNumbers);
        pagination.style.display = "flex";
        pagination.appendChild(nextBtn);
        document.getElementById("score-board-screen").appendChild(pagination);
        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage--;
                reloadDatas(scoreBoard, datas);
                pageNumbers.textContent = `${currentPage} / ${totalPage}`;
            }
        });
        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPage) {
                currentPage++;
                reloadDatas(scoreBoard, datas);
                pageNumbers.textContent = `${currentPage} / ${totalPage}`;
            }
        });
    }

    const createTableHeader = (scoreBoard) => {
        const headerRow = scoreBoard.insertRow(0);
        const headerDatas = ["Rank", "Name", "Score", "Time"];
        headerDatas.forEach((data) => {
            const cell = document.createElement("th");
            cell.innerHTML = data;
            headerRow.appendChild(cell);
        });
    }

    const createTableRow = (scoreBoard, data) => {
        const row = scoreBoard.insertRow();
        const cellRank = row.insertCell();
        const cellName = row.insertCell();
        const cellScore = row.insertCell();
        const cellTime = row.insertCell();
        cellRank.innerHTML = data.Rank;
        cellName.innerHTML = data.name;
        cellScore.innerHTML = data.Score;
        cellTime.innerHTML = data.time;
    }

    createTableHeader(scoreBoard);
    createPagination(scoreBoard, datas);
    reloadDatas(scoreBoard, datas);
};
