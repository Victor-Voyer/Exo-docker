const start = document.getElementById('btn-start');


const game = document.getElementById('game');
const message = document.getElementById('message');

let winnableBtn;

start.addEventListener('click', () => {
  game.classList.remove('hidden');
  message.textContent = '';

  winnableBtn = Math.floor(Math.random() * 10) + 1;
  console.log(winnableBtn);
  

  for (let i = 1; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.textContent = 'BOUTON ' + i;

    btn.addEventListener('click', () => {
      if (i === winnableBtn) {
        message.textContent = 'Gagné !';
      } else {
        message.textContent = 'Perdu ...';
      }
    });
    game.appendChild(btn);
  }
});

