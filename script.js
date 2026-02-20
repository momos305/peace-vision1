<script>
  const slides = document.querySelectorAll(".slide");
  let current = 0;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  setInterval(nextSlide, 3000); // 3 seconds


  const track = document.querySelector(".carousel-track");
  const cards = document.querySelectorAll(".carousel-card");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let index = 0;
  const cardWidth = cards[0].offsetWidth + 20; // card width + gap
  const total = cards.length;

  // Auto scroll
  function autoSlide() {
    index++;
    track.style.transform = `translateX(-${cardWidth * index}px)`;

    if (index >= total - 1) {
      setTimeout(() => {
        track.style.transition = "none";
        index = 0;
        track.style.transform = `translateX(0px)`;
      }, 500);
    }

    track.style.transition = "transform 0.5s ease-in-out";
  }

  let timer = setInterval(autoSlide, 2500);

  // Next & Prev buttons
  nextBtn.addEventListener("click", () => {
    clearInterval(timer);
    autoSlide();
    timer = setInterval(autoSlide, 2500);
  });

  prevBtn.addEventListener("click", () => {
    clearInterval(timer);
    index = Math.max(0, index - 1);
    track.style.transform = `translateX(-${cardWidth * index}px)`;
    timer = setInterval(autoSlide, 2500);
  });
</script>
