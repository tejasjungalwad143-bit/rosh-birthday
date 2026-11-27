const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const replayButton = document.getElementById("replayButton");

const floatingHearts = document.getElementById("floatingHearts");
const heartAnimation = document.getElementById("heartAnimation");

const cakeContainer = document.getElementById("cakeContainer");
const cutCakeButton = document.getElementById("cutCakeButton");
const cakeMessage = document.getElementById("cakeMessage");


// BACKGROUND FLOATING HEARTS

function createFloatingHeart() {
    const heart = document.createElement("span");

    heart.className = "float-heart";

    heart.textContent = ["♡", "♥", "💗", "💕"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createFloatingHeart, 450);


// HEART EXPLOSION

function heartExplosion() {
    heartAnimation.innerHTML = "";

    const hearts = ["❤️", "💗", "💕", "💖", "💘"];

    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("span");

        heart.className = "explosion-heart";

        heart.textContent = hearts[
            Math.floor(Math.random() * hearts.length)
        ];

        const angle = (Math.PI * 2 * i) / 18;
        const distance = 100 + Math.random() * 70;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        heart.style.setProperty("--x", x + "px");
        heart.style.setProperty("--y", y + "px");

        heartAnimation.appendChild(heart);

        setTimeout(() => heart.remove(), 1600);
    }
}


// MUSIC

async function startMusic() {
    try {
        await music.play();

        musicLabel.textContent = "Pause music";

        musicButton.setAttribute(
            "aria-label",
            "Pause background music"
        );

    } catch (error) {
        musicLabel.textContent = "Tap to play";
    }
}


// OPEN SURPRISE

openButton.addEventListener("click", async () => {

    intro.classList.add("hidden");
    surprise.classList.remove("hidden");

    heartExplosion();

    await startMusic();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// MUSIC BUTTON

musicButton.addEventListener("click", async () => {

    if (music.paused) {
        await startMusic();
    } else {
        music.pause();

        musicLabel.textContent = "Play music";

        musicButton.setAttribute(
            "aria-label",
            "Play background music"
        );
    }

});


// CAKE CUTTING BUTTON

cutCakeButton.addEventListener("click", function () {

    if (cakeContainer.classList.contains("cut")) {
        return;
    }

    cakeContainer.classList.add("cut");

    cutCakeButton.disabled = true;
    cutCakeButton.textContent = "Cake Cut! 💗";

    cakeMessage.textContent =
        "Happy Birthday, Rosh! Make a beautiful wish! 🎂💕";

});


// REPLAY BUTTON

replayButton.addEventListener("click", () => {

    surprise.classList.add("hidden");
    intro.classList.remove("hidden");

    // Reset cake animation for replay
    cakeContainer.classList.remove("cut");

    cutCakeButton.disabled = false;
    cutCakeButton.textContent = "Cut the Cake 🎂";

    cakeMessage.textContent = "Happy Birthday, Rosh! 💕";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});