const canvas = document.getElementById('game');

  if (player.y + player.size >= ground.y) {
    player.y = ground.y - player.size;
    player.velY = 0;
    player.jumping = false;
    player.rotation = 0;
  } else {
    player.rotation += 0.15;
  }

  // Draw player
  ctx.save();
  ctx.translate(player.x + player.size / 2, player.y + player.size / 2);
  ctx.rotate(player.rotation);
  ctx.fillStyle = '#00e5ff';
  ctx.fillRect(-player.size / 2, -player.size / 2, player.size, player.size);
  ctx.restore();

  // Spikes
  ctx.fillStyle = '#ff0055';

  spikes.forEach((spike, index) => {
    if (gameStarted) spike.x -= 8;

    ctx.beginPath();
    ctx.moveTo(spike.x, spike.y + spike.height);
    ctx.lineTo(spike.x + spike.width / 2, spike.y);
    ctx.lineTo(spike.x + spike.width, spike.y + spike.height);
    ctx.closePath();
    ctx.fill();

    // Collision
    if (
      player.x < spike.x + spike.width &&
      player.x + player.size > spike.x &&
      player.y < spike.y + spike.height &&
      player.y + player.size > spike.y
    ) {
      gameOver = true;
      startText.style.display = 'block';
      startText.innerHTML = '💀 Ты проиграл<br>Нажми для рестарта';
    }

    // Recycle spike
    if (spike.x + spike.width < 0) {
      spikes.splice(index, 1);
      createSpike();
      score++;
      scoreEl.textContent = score;
    }
  });

  requestAnimationFrame(update);
}

update();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ground.y = canvas.height - 120;
});
