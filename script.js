document.querySelectorAll('.stars').forEach(starContainer => {
  const rating = parseInt(starContainer.dataset.rating);
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('span');
    star.classList.add('star');
    if (i <= rating) star.classList.add('filled');
    star.textContent = '★';
    star.dataset.value = i;

    star.addEventListener('click', () => {
      const allStars = starContainer.querySelectorAll('.star');
      allStars.forEach((s, idx) => {
        s.classList.toggle('filled', idx < i);
      });
    });

    starContainer.appendChild(star);
  }
});