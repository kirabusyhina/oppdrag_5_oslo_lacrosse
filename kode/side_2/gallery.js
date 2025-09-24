const images = [
  "pics/pic1.jpg",
  "pics/pic2.jpg",
  "pics/pic3.jpg",
  "pics/pic4.jpg",
  "pics/pic5.jpg",
  "pics/pic6.jpg",
  "pics/pic7.jpg",
  "pics/pic8.jpg",
  "pics/pic9.jpg"
];

let currentIndex = 0;

const imgElement = document.getElementById("galleryImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  imgElement.src = images[currentIndex];
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  imgElement.src = images[currentIndex];
});