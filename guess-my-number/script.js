// 'use strict';

// const number = Math.trunc(Math.random() * 20 + 1);
// const messageText = document.querySelector('.message');
// const scoreText = document.querySelector('.score');
// let guessInput = document.querySelector('.guess');
// const againBtn = document.querySelector('.again');

// let score = 20;
// let highScore = 0;

// document.querySelector('.check').addEventListener('click', function() {
//   const guessValue = Number((guessInput).value);
//   if (!guessValue) {
//   displayMessage('No number!');
//  } else if (guessValue !== number) {
//   if (score > 1 ) {
//     messageText.textContent = guessValue > number ? displayMessage('Too high') : displayMessage('Too low');
//     score--;
//     scoreText.textContent = score;
//   }
//  } else if (guessValue === number) {
//   displayMessage('Well done!');
//   document.querySelector('body').style.backgroundColor = '#60b347';
//   document.querySelector('.number').style.width = '30rem';
//   document.querySelector('.number').textContent = number;

//   if (score > highScore) {
//     highScore = score;
//     document.querySelector('.highscore').textContent = highScore;
//   }
//  }
// scoreText.textContent = score;

//  clearInput(guessInput);
//  guessInput.textContent = '';
// }); 

// function clearInput(input) {
//   input.value = '';
// }

// againBtn.addEventListener('click', startAgain);

// function startAgain() {
//   document.querySelector('body').style.backgroundColor = '#222';
//   displayMessage('Start guessing...');
//   scoreText.textContent = '20';
//   document.querySelector('.number').textContent = '?';
// }

// function displayMessage(message) {
//   messageText.textContent = message;
// }

let secretNum = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let hightScore = 0;

const displayMessage = function(selector, message) {
  document.querySelector(selector).textContent = message;
};

const checkNum = function(guessValue, secretValue) {
  const message = guessValue > secretValue ? '📈 The number is too high' : '📈 The number is too low';
  return message;
};

document.querySelector('.check').addEventListener('click', function() {
  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    displayMessage('.message', '⛔️ No number!');

  } else if (guess === secretNum) {
    displayMessage('.message', '✅ Correct number!');
    document.querySelector('body').style.backgroundColor = ' #60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > hightScore) {
      hightScore = score;
      displayMessage('.highscore', hightScore);
    }

  } else if (guess !== secretNum) {
    if (score > 1) {
      score -= 1;
      displayMessage('.message', checkNum(guess, secretNum));
      displayMessage('.score', score);
    } else {
      displayMessage('.message', '😢 You lost');
      displayMessage('.score', 0);
    }
  }
});

document.querySelector('.again').addEventListener('click', function() {
  secretNum = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  displayMessage('.score', score);
  displayMessage('.message', 'Start guessing...')
  displayMessage('.number', '?');
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
});
 