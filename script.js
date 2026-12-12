
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

function startMusic() {
    music.play()
        .then(() => {
            musicButton.textContent = "TURN MUSIC OFF";
        })
        .catch(() => {
            musicButton.textContent = "PLAY MUSIC";
        });
}

// Attempt autoplay when the website opens
window.addEventListener("load", startMusic);

// If autoplay is blocked, start on the visitor's first interaction
document.addEventListener("click", function startOnInteraction() {
    if (music.paused) {
        startMusic();
    }
}, { once: true });

// Music control
musicButton.addEventListener("click", function () {
    if (music.paused) {
        startMusic();
    } else {
        music.pause();
        musicButton.textContent = "PLAY MUSIC";
    }
});
