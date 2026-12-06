// Tell the CSS that JavaScript is working (scroll-reveal hides things only then)
document.body.classList.add("js");

// 1. Mobile menu: the Menu button shows and hides the links
const menuButton = document.getElementById("menu-button");
const menuLinks = document.getElementById("menu-links");

menuButton.addEventListener("click", function () {
    menuLinks.classList.toggle("open");
});

// 2. Loading screen (home page only): blocks fill up, then the screen fades away
const loader = document.getElementById("loader");

if (loader !== null) {
    const loaderBlocks = document.querySelectorAll(".loader-bar span");
    const loaderText = document.getElementById("loader-text");
    const loaderMessages = ["Warming up", "Loading the plates", "Chalking up", "Let's lift"];
    let loadPercent = 0;
    let loaderFinished = false;

    setInterval(function () {
        if (loadPercent < 100) {
            loadPercent += 5;
            const filled = Math.floor(loadPercent / 10);
            for (let i = 0; i < filled; i++) {
                loaderBlocks[i].classList.add("on");
            }
            const messageIndex = Math.min(Math.floor(loadPercent / 25), 3);
            loaderText.textContent = `${loaderMessages[messageIndex]}... ${loadPercent}%`;
        } else if (loaderFinished === false) {
            loaderFinished = true;
            loader.classList.add("done");
            // after the fade, remove the screen completely
            setTimeout(function () {
                loader.classList.add("hidden");
            }, 700);
        }
    }, 70);
}

// 3. Rotating word in the hero (home page only)
const rotatingWord = document.getElementById("rotating-word");
const words = ["Discipline", "Consistency", "Community", "Strength", "Energy"];
let wordIndex = 0;

if (rotatingWord !== null) {
    setInterval(function () {
        // % sends the index back to 0 after the last word
        wordIndex = (wordIndex + 1) % words.length;
        rotatingWord.textContent = words[wordIndex];
    }, 2500);
}

// 4. Daily motivation quote: fades out, changes, fades back in
const dailyQuote = document.getElementById("daily-quote");
const quotes = [
    "Stronger than yesterday.",
    "Chose discipline over doubt.",
    "Dream big, act bigger.",
    "Why me? Why not?",
    "Small steps every day."
];
let quoteIndex = 0;

if (dailyQuote !== null) {
    setInterval(function () {
        dailyQuote.classList.add("fade");
        setTimeout(function () {
            quoteIndex = (quoteIndex + 1) % quotes.length;
            dailyQuote.textContent = quotes[quoteIndex];
            dailyQuote.classList.remove("fade");
        }, 450);
    }, 3500);
}

// 5. Counting numbers: each one starts when you scroll to it
function startCounter(counter) {
    const target = parseInt(counter.getAttribute("data-count"));
    let current = 0;

    setInterval(function () {
        if (current < target) {
            current += Math.ceil(target / 40);
            if (current > target) {
                current = target;
            }
            counter.textContent = current;
        }
    }, 60);
}

// 6. Scroll effects: progress bar, lifter, fade-in and counters
const progress = document.getElementById("progress");
const lifter = document.getElementById("lifter");
const lifterText = document.getElementById("lifter-text");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");

function updateScroll() {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    let percent = 0;

    if (total > 0) {
        percent = Math.round((scrolled / total) * 100);
    }

    // top progress bar
    progress.style.width = percent + "%";

    // lifter: 6 levels (0 to 5), the bar goes higher as you scroll down
    let level = Math.floor(percent / 17);
    if (level > 5) {
        level = 5;
    }
    for (let i = 0; i < 6; i++) {
        lifter.classList.remove("lift-" + i);
    }
    lifter.classList.add("lift-" + level);

    if (percent >= 97) {
        lifterText.textContent = "NEW PR!";
    } else if (percent > 3) {
        lifterText.textContent = `Lift: ${percent}%`;
    } else {
        lifterText.textContent = "Scroll to lift!";
    }

    // fade in items that have come into view
    for (const item of revealItems) {
        if (item.getBoundingClientRect().top < window.innerHeight - 60) {
            item.classList.add("show");
        }
    }

    // start counters that have come into view (only once each)
    for (const counter of counters) {
        if (counter.getBoundingClientRect().top < window.innerHeight && counter.classList.contains("started") === false) {
            counter.classList.add("started");
            startCounter(counter);
        }
    }
}

window.addEventListener("scroll", updateScroll);
updateScroll();

// 7. Services list: click a row to open its explanation (only one open at a time)
const serviceRows = document.querySelectorAll(".service-row");

for (const row of serviceRows) {
    row.addEventListener("click", function (e) {
        const panel = e.currentTarget.nextElementSibling;
        const wasClosed = panel.classList.contains("hidden");

        // close every service first
        for (const otherRow of serviceRows) {
            otherRow.nextElementSibling.classList.add("hidden");
            otherRow.lastElementChild.textContent = "+";
        }

        // then open this one if it was closed
        if (wasClosed) {
            panel.classList.remove("hidden");
            e.currentTarget.lastElementChild.textContent = "-";
        }
    });
}

// 8. Goal finder on the programs page
const goalButtons = document.querySelectorAll(".goal-button");
const goalResult = document.getElementById("goal-result");

for (const goalButton of goalButtons) {
    goalButton.addEventListener("click", function (e) {
        const goal = e.currentTarget.getAttribute("data-goal");
        let advice = "";

        if (goal === "muscle") {
            advice = "Start with Strength & Weight Training. Add Personal Training if you want a plan made just for you.";
        } else if (goal === "lose") {
            advice = "Mix Cardio & Endurance with CrossFit / Functional workouts. Try a group class for fun.";
        } else if (goal === "fun") {
            advice = "Join a Zumba or dance class in the studio, then play pickleball with other members.";
        } else {
            advice = "Train Hyrox and CrossFit, and use Personal Training to sharpen your plan.";
        }

        goalResult.textContent = advice;
        goalResult.classList.remove("hidden");
    });
}

// 9. FAQ: clicking a question shows or hides the answer below it
const faqButtons = document.querySelectorAll(".faq-question");

for (const button of faqButtons) {
    button.addEventListener("click", function (e) {
        const answer = e.currentTarget.nextElementSibling;
        answer.classList.toggle("hidden");
    });
}

// 10. Gallery: one listener on each grid (event delegation)
const galleryGrids = document.querySelectorAll(".gallery-grid");

for (const galleryGrid of galleryGrids) {
    galleryGrid.addEventListener("click", function (e) {
        if (e.target.classList.contains("gallery-img")) {
            e.target.classList.toggle("enlarged");
        }
    });
}

// 11. Testimonials filter: show only videos, reviews or photos
const filterButtons = document.querySelectorAll(".filter-button");
const stories = document.querySelectorAll(".story");

for (const filterButton of filterButtons) {
    filterButton.addEventListener("click", function (e) {
        const filter = e.currentTarget.getAttribute("data-filter");

        for (const story of stories) {
            if (filter === "all" || story.classList.contains("t-" + filter)) {
                story.classList.remove("hidden");
            } else {
                story.classList.add("hidden");
            }
        }
    });
}

// 12. Booking form: build a WhatsApp message from the form before it is sent
const bookingForm = document.getElementById("booking-form");

if (bookingForm !== null) {
    bookingForm.addEventListener("submit", function () {
        const name = document.getElementById("fullname").value;
        const session = document.querySelector("input[name='session']:checked").value;
        const message = `Hi FIT7! My name is ${name}. I would like to book: ${session}.`;

        // The hidden box named "text" is what WhatsApp reads from the link
        document.getElementById("message-box").value = message;
    });
}
