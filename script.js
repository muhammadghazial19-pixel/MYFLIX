// LOADER
window.addEventListener('load', () => {

    const loader =
    document.getElementById('loader');

    setTimeout(() => {

        loader.style.opacity = '0';

        setTimeout(() => {

            loader.style.display = 'none';

            // PLAY MUSIC
            document
            .getElementById('bgMusic')
            .play();

        }, 1000);

    }, 2500);

});


// NAVBAR EFFECT
window.addEventListener('scroll', () => {

    const navbar =
    document.querySelector('.navbar');

    if(window.scrollY > 50){

        navbar.style.background =
        'rgba(0,0,0,0.75)';

        navbar.style.backdropFilter =
        'blur(20px)';

    } else {

        navbar.style.background =
        'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)';
    }

});


// BACKGROUND SLIDESHOW
const slides =
document.querySelectorAll('.bg-slide');

let currentSlide = 0;

setInterval(() => {

    slides[currentSlide]
    .classList.remove('active');

    currentSlide =
    (currentSlide + 1) % slides.length;

    slides[currentSlide]
    .classList.add('active');

}, 5000);


// TRAILER POPUP
function openTrailer(videoSrc){

    const popup =
    document.getElementById('trailerPopup');

    const video =
    document.getElementById('trailerVideo');

    popup.classList.add('active');

    video.src = videoSrc;

    video.play();

}

function closeTrailer(){

    const popup =
    document.getElementById('trailerPopup');

    const video =
    document.getElementById('trailerVideo');

    popup.classList.remove('active');

    video.pause();

    video.currentTime = 0;

}


// SEARCH MOVIE
const searchInput =
document.getElementById('searchInput');

const movieCards =
document.querySelectorAll('.movie-card');

searchInput.addEventListener('keyup', () => {

    const value =
    searchInput.value.toLowerCase();

    movieCards.forEach(card => {

        const title =
        card.innerText.toLowerCase();

        if(title.includes(value)){

            card.style.display = 'block';

        } else {

            card.style.display = 'none';

        }

    });

});