
const startBtn = document.getElementById("startBtn");
const surpriseArea = document.getElementById("surpriseArea");

// SHOW SURPRISE COLLECTION

startBtn.addEventListener("click", () => {

    surpriseArea.classList.add("show");

    startBtn.style.display = "none";

    setTimeout(() => {

        surpriseArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 150);

});


// INDIVIDUAL SURPRISE REVEALS

const unlockButtons = document.querySelectorAll(".unlock");

unlockButtons.forEach(button => {

    button.addEventListener("click", () => {

        const targetId = button.dataset.target;

        const content = document.getElementById(targetId);

        content.classList.add("show");

        button.textContent = "Opened ✓";
        button.disabled = true;

        button.style.opacity = "0.65";

        setTimeout(() => {

            content.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 200);

    });

});


// BIRTHDAY COUNTDOWN

const birthday = new Date(2026, 11, 28, 0, 0, 0).getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthday - now;

    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "<h2>It's your special day, Noor!</h2>";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);



