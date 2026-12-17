const form = document.getElementById("myform");
let gameOver = false;
let player1 = true;

let board = Array(9).fill("");

function players(name) {
  let score = Number(localStorage.getItem(name)) || 0;
  return {
    name,
    addScore() {
      score++;
    },
    getScore() {
      return score;
    },
    reset() {
      return (score = 0);
    },
  };
}
const p1 = new players("X");
const p2 = new players("O");
const scoreDisplay = document.getElementById("scoreDisplay");
function updateScore() {
  scoreDisplay.innerHTML = `
  <span>X : ${p1.getScore()}</span>
  <span class="divider">|</span>
  <span>O : ${p2.getScore()}</span>
`;
}
function resetScore() {
  p1.reset();
  p2.reset();
  updateScore();
}

const grid = document.createElement("div");
grid.style.cssText = `
  display: grid;
  grid-template-columns: repeat(3, 100px);
  grid-template-rows: repeat(3, 100px);
  gap: 10px;
  position: relative;
  width: fit-content;
`;
grid.id = "game-grid";
form.after(grid); // puts the grid below the form

function render() {
  grid.innerHTML = "";
  board.forEach((value, index) => {
    const div = document.createElement("div");
    div.dataset.id = index;

    div.classList.add("cell");

    div.addEventListener("click", (event) => {
      if (gameOver || board[index] !== "") return;
      if (gameOver == false) {
        if (player1 == true) {
          div.textContent = "X";
          div.style.color = "#bb5e5e";
          board[index] = "X";
        } else {
          div.textContent = "O";
          div.style.color = "#63a2d8";
          board[index] = "O";
        }
      }

      checkWin(board);
      player1 = !player1;
    });

    grid.appendChild(div);
  });
  const scoreCounter = document.createElement("p");
  scoreCounter.style.color = "white";
  scoreCounter.textContent = p1.getScore();
  form.appendChild(scoreCounter);
}
render();

function reset() {
  board.fill("");
  gameOver = false;
  player1 = true;
  document.getElementById("winMsg").textContent = "";
  render();
}

function checkWin(board) {
  const winCond = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of winCond) {
    if (board[a] && board[a] == board[b] && board[a] == board[c]) {
      document.getElementById("winMsg").textContent = `${board[a]} WINS! 🎉`;
      if (board[a] == "X") {
        p1.addScore();
        updateScore();
      } else {
        p2.addScore();
        updateScore();
      }
      drawLine(a, c);
      gameOver = true;
      return "you win";
    } else {
      null;
    }
  }
}

function drawLine(a, c) {
  const cells = grid.children;

  const first = cells[a].getBoundingClientRect();
  const last = cells[c].getBoundingClientRect();
  const parent = grid.getBoundingClientRect();

  const x1 = first.left + first.width / 2 - parent.left;
  const y1 = first.top + first.height / 2 - parent.top;

  const x2 = last.left + last.width / 2 - parent.left;
  const y2 = last.top + last.height / 2 - parent.top;

  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1);

  const line = document.createElement("div");
  line.classList.add("win-line");

  line.style.width = `${length}px`;
  line.style.left = `${x1}px`;
  line.style.top = `${y1}px`;
  line.style.transform = `rotate(${angle}rad)`;

  grid.appendChild(line);
}
