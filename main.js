onload = () => {
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(c);

        const audio = document.getElementById('bg-music');
        if (audio) {
            audio.muted = false;
            audio.play();
        }

    }, 1000);
};
setInterval(() => {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 3) + 's';
  document.querySelector('.hearts').appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 400);