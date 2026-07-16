const track = document.querySelector(".offer-track");
const cards = document.querySelectorAll(".offer-card");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
const gap = 25;

// Desktop only
function updateSlider() {

    if (window.innerWidth <= 768) {
        track.style.transform = "translateX(0)";
        return;
    }

    const cardWidth = cards[0].offsetWidth + gap;

    track.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;

}

nextBtn.addEventListener("click", () => {

    if (window.innerWidth <= 768) return;

    const visibleCards = 3;
    const maxIndex = cards.length - visibleCards;

    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
    }

});

prevBtn.addEventListener("click", () => {

    if (window.innerWidth <= 768) return;

    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }

});

window.addEventListener("resize", updateSlider);

updateSlider();


// ===========================
// POPUP
// ===========================

function openPopup() {
    document.getElementById("popup").classList.add("show");
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}

window.addEventListener("click", function(e){

    const popup = document.getElementById("popup");

    if(e.target === popup){
        popup.classList.remove("show");
    }

});