
// Change this to your special password
const secretPassword = "ILOVEYOU";

// Unlock the romantic page
function unlockLove() {

    const password = document.getElementById("password").value;

    if (password === secretPassword) {

        document.getElementById("loginPage").classList.add("hidden");

        document.getElementById("lovePage").classList.remove("hidden");

        document.getElementById("error").innerText = "";

        createHearts();

    } else {

        document.getElementById("error").innerText =
            "Oops! That is not our special password. Try again ❤️";

    }
}

// When she forgives you
function forgiveMe() {

    document.getElementById("response").innerHTML =
        "You just made my heart smile! ❤️ I promise to keep learning, listening, and loving you. I love you so much, my queen! 💍";

    celebrateLove();

}

// When she needs a hug
function sendHug() {

    document.getElementById("response").innerHTML =
        "Sending you the biggest, warmest hug in the world! 🤗❤️";

    createHearts();

}

// Floating hearts animation
function createHearts() {

    const heartsContainer = document.getElementById("hearts");

    const heartSymbols = ["❤️", "💕", "💖", "💗", "💘"];

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.innerHTML =
                heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            heartsContainer.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 7000);

        }, i * 150);

    }
}

// Extra celebration
function celebrateLove() {

    createHearts();

}
