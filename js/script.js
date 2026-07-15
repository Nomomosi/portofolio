const track = document.querySelector(".offer-track");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

const cardWidth = 375;

nextBtn.addEventListener("click", () => {

    const maxIndex = 2;

    if(currentIndex < maxIndex){

        currentIndex++;

        track.style.transform =
            `translateX(-${currentIndex * cardWidth}px)`;

    }

});

prevBtn.addEventListener("click", () => {

    if(currentIndex > 0){

        currentIndex--;

        track.style.transform =
            `translateX(-${currentIndex * cardWidth}px)`;

    }

});

function openPopup(){

document.getElementById("popup").classList.add("show");

}

function closePopup(){

document.getElementById("popup").classList.remove("show");

}

// Klik area gelap untuk menutup popup
window.addEventListener("click", function(e){

const popup = document.getElementById("popup");

if(e.target === popup){

popup.classList.remove("show");

}

});