'use strict';

let scores, activePlayer, roundScore, gameState;

init();

// Rolling dice
document.querySelector('.btn--roll').addEventListener('click', function () {  
    if (gameState) {
        document.querySelector('.dice').style.display = 'block';
        const diceImg = document.querySelector('.dice');

        const dice = Math.floor(Math.random() * 6) + 1;
        diceImg.src = 'dice-' + dice + '.png'; 

        if (dice !== 1) {
            roundScore += dice;
            document.querySelector('#current--' + activePlayer).textContent = roundScore;
        } else {
            nextPlayer();  
        }
    }
});

// Holding score
document.querySelector('.btn--hold').addEventListener('click', function () {
    if(gameState) {
        scores[activePlayer] += roundScore;
        document.querySelector('#score--' + activePlayer).textContent = scores[activePlayer];

        if (scores[activePlayer] >= 100) {
            gameState = false;
            let winner = document.querySelector('.player--' + activePlayer);
            winner.classList.add('player--winner');
        }
        nextPlayer();
    }
});

// New or restart game
document.querySelector('.btn--new').addEventListener('click', init);

// next player
function nextPlayer() {
    roundScore = 0;

    document.querySelector('#current--0').textContent = 0;
    document.querySelector('#current--1').textContent = 0;
    document.querySelector('.player--0').classList.toggle('player--active');
    document.querySelector('.player--1').classList.toggle('player--active');
    
    activePlayer = activePlayer === 0 ? 1 : 0;
}

// initialize game
function init() {
    scores = [0, 0];
    activePlayer = 0;
    roundScore = 0;
    gameState = true;

    document.querySelector('#score--0').textContent = 0;
    document.querySelector('#score--1').textContent = 0;
    document.querySelector('#current--0').textContent = 0;
    document.querySelector('#current--1').textContent = 0;
    document.querySelector('.dice').style.display = 'none';

    document.querySelector('.player--0').classList.remove('player--winner');
    document.querySelector('.player--1').classList.remove('player--winner');
    document.querySelector('.player--0').classList.remove('player--active');
    document.querySelector('.player--1').classList.remove('player--active');
    document.querySelector('.player--0').classList.add('player--active');
}





