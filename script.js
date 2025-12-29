let maxRound = 5;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let random = Math.floor(Math.random() * 3);
  let comchoice;
  //   console.log("Random", random);
  if (random === 0) {
    comchoice = "rock";
  } else if (random === 1) {
    comchoice = "paper";
  } else if (random === 2) {
    comchoice = "scissors";
  } else {
    comchoice = "rock";
  }
  //   console.log("Computer Choice - ", comchoice);
  return comchoice;
}

function getHumanChoice() {
  let answer = prompt("Enter your choice from Rock, Paper Or Scissors");
  let humchoice = answer.trim().toLowerCase();
  //   console.log("Human Choice - ", humchoice);
  return humchoice;
}

function playRound(humanChoice, computerChoice) {
  if (!humanChoice || !["rock", "paper", "scissors"].includes(humanChoice)) {
    return "Invalid choice! Round skipped.";
  }
  //   console.log("Computer Choice - ", computerChoice);
  //   console.log("Human Choice - ", humanChoice);
  let result;
  if (humanChoice === computerChoice) {
    result = `It's a tie! Both chose ${humanChoice}`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    result = `You win! ${humanChoice} beats ${computerChoice}.`;
    humanScore++;
  } else {
    result = `You Lost! ${computerChoice} beats ${humanChoice}.`;
    computerScore++;
  }
  //   console.log(result);
  return result;
}

function playGame(maxRound) {
  for (let i = 1; i <= maxRound; i++) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();
    const result = playRound(humanSelection, computerSelection);
    console.log("Result Of Round ", i);
    console.log("=============================");
    console.log("Computer Choice - ", computerSelection);
    console.log("Human Choice - ", humanSelection);
    console.log("Result Of Single Round ", result);
    console.log("User Score Of Single Round", humanScore);
    console.log("Computer Score Of Single Round", computerScore);
    console.log("=============================");
    if (humanScore >= 3) {
      console.log("\nGame ended early - User reached 3 wins!");
      break;
    }
    if (computerScore >= 3) {
      console.log("\nGame ended early - Computer reached 3 wins!");
      break;
    }
  }
  // Declare final winner
  console.log("\n=== FINAL RESULTS ===");
  console.log("Final User Score", humanScore);
  console.log("Final Computer Score", computerScore);
  let resultdeclare;
  if (humanScore > computerScore) {
    resultdeclare = "You won the game";
  } else if (computerScore > humanScore) {
    resultdeclare = "Computer won the game";
  } else {
    resultdeclare = "Match Tied";
  }
  console.log(resultdeclare);
  const resultDiv = document.getElementById("resultshow");
  if (resultDiv) {
    resultDiv.textContent = resultdeclare;
  }
  const playAgainDiv = document.getElementById("playagain");
  if (playAgainDiv) {
    playAgainDiv.style.display = "block";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const playAgainBtn = document.getElementById("plyagain");
  // Start first game automatically
  playGame(maxRound);

  // Setup play again button
  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", function () {
      console.log("Play Again button clicked");

      // Start new game
      console.clear();
      humanScore = 0;
      computerScore = 0;
      maxRound = 5;

      // Hide button immediately
      const playAgainDiv = document.getElementById("playagain");
      if (playAgainDiv) {
        playAgainDiv.style.display = "none";
      }

      // Update result text
      const resultDiv = document.getElementById("resultshow");
      if (resultDiv) {
        resultDiv.textContent = "Starting new game...";
      }

      playGame(maxRound);
    });
  } else {
    console.error("Play Again button not found!");
  }
});
