const marquees = document.querySelectorAll('.marquee__track');
const SPEED = 0.8;

marquees.forEach(track => {
  // Elementlarni nusxalash (uzluksiz effekti uchun)
  const items = Array.from(track.children);
  items.forEach(item => track.appendChild(item.cloneNode(true)));

  let x = 0;

  function animate() {
    x -= SPEED;
    // Chapga surish
    track.style.transform = `translateX(${x}px)`;

    // Agar x birinchi elementning uzunligidan oshib ketgan bo‘lsa, x ni 0 ga qaytaramiz
    const firstWidth = items[0].offsetWidth + 60; 
    if (Math.abs(x) >= firstWidth * items.length) {
      x = 0;
    }

    requestAnimationFrame(animate);
  }

  animate();
});
