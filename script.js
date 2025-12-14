onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
    const universe = document.querySelector('.universe');
window.onload = () => {
  setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const audio = document.getElementById("bgSound");

    audio.play();

    // trik unmute otomatis
    setTimeout(() => {
      audio.muted = false;
      audio.volume = 0.7;
    }, 500);

  }, 1000);
};

for(let i = 0; i < 120; i++){
  const star = document.createElement('div');
  star.style.position = 'absolute';
  star.style.width = '2px';
  star.style.height = '2px';
  star.style.background = 'white';
  star.style.opacity = Math.random();
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  universe.appendChild(star);
}
  };