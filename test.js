const form = document.getElementById("myform");
let gameOver = false;
let player1 = true;

function handelInput() {}

let board = Array(9).fill("");

const grid = document.createElement("div");
grid.style.cssText = `display:grid; grid-template-columns:repeat(3, 50px); gap:4px;`;

form.after(grid); // puts the grid below the form

function render() {
  grid.innerHTML = "";
  board.forEach((value, index) => {
    const div = document.createElement("div");
    div.dataset.id = index;
    div.style.cssText =
      "height:50px; border:1px solid; text-align:center; line-height:50px;";

    div.addEventListener("click", (event) => {
      if (gameOver) return;
      if (gameOver == false) {
        if (player1 == true) {
          event.target.textContent = "X";
          board[index] = "X";
        } else {
          event.target.textContent = "O";
          board[index] = "O";
        }
      }

      checkWin(board);
      player1 = !player1;
    });

    grid.appendChild(div);
  });
}
render();

function reset() {
  render();
  board.fill("");
  gameOver = false;
  console.log(board);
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
      console.log("you WINNNNNNN");
      gameOver = true;
      return "you win";
    } else {
      null;
    }
  }
}
