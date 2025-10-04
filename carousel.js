const images = [
    { src: "A futuristic citysca.png", alt: "Image 1" },
    { src: "A spiral timeline st.png", alt: "Image 2" },
    { src: "A surreal digital la.png", alt: "Image 3" }
];

let currentIndex = 0;
const imgElement = document.getElementById('carouselImg');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showImage(index) {
    imgElement.src = images[index].src;
    imgElement.alt = images[index].alt;
    imgElement.classList.add('rotate-in');
    setTimeout(() => {
        imgElement.classList.remove('rotate-in');
    }, 600);
}

prevBtn.onclick = function() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
};

nextBtn.onclick = function() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
};