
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

function startMusic(unmute = false) {
    if (unmute) {
        music.muted = false;
    }

    music.play()
        .then(() => {
            musicButton.textContent = "TURN MUSIC OFF";
        })
        .catch(() => {
            musicButton.textContent = "PLAY MUSIC";
        });
}

// Attempt autoplay when the website opens
window.addEventListener("load", function () {
    startMusic(true);
});

// If autoplay is blocked, start on the visitor's first interaction
document.addEventListener("click", function startOnInteraction(event) {
    if (event.target.closest("#music-toggle")) {
        return;
    }

    startMusic(true);
}, { once: true });

// Music control
musicButton.addEventListener("click", function () {
    if (music.muted || music.paused) {
        startMusic(true);
    } else {
        music.pause();
        musicButton.textContent = "PLAY MUSIC";
    }
});
