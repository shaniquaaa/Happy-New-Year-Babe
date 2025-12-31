const PASSWORD = "220825";

function checkPassword() {
    const input = document.getElementById("password").value;
    if (input === PASSWORD) {
        passwordScreen.style.display = "none";
        welcome.style.display = "flex";
    } else {
        document.getElementById("error").style.display = "block";
    }
}

function startExploring() {
    playMusic(); 

    welcome.style.display = "none";
    main.style.display = "block";
    showSection("love");
}


function showSection(id) {
    ["love", "gallery", "notes"].forEach(sec => {
        document.getElementById(sec).style.display =
            sec === id ? "block" : "none";
    });

    // 💖 LOVE ZONE INTERACTION
    if (id === "love") {
        heartBurst();
    }
}


function showLoveNote() {
    document.getElementById("loveGreeting").style.display = "block";
    document.getElementById("loveNote").style.display = "block";
}

const notes = [
    " Don't forget to drink water, my love 💧",
    " Take a deep breath — everything will be okay babe 🍃",
    " I'm proud of you, always 🌸",
    " You are doing better than you think 🤍",
    " No matter what happens, I'm always with you 💕",
    " Jangan Join/Ambil Banyak Proker Lagi Semester Depan 😇"
];

function showRandomNote() {
    const container = document.getElementById("notesContainer");
    container.innerHTML = ""; // bersihin container

    notes.forEach(text => {
        const note = document.createElement("div");
        note.className = "note-card";
        note.innerText = text;
        container.appendChild(note);
    });

    // tombol cuma bisa dipencet sekali
    document.querySelector(".notes-btn").disabled = true;
    document.querySelector(".notes-btn").innerText = "💖";
}



function showNotes() {
    document.querySelectorAll(".section").forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById("notes").style.display = "block";
}

function heartBurst() {
    for (let i = 0; i < 6; i++) {
        setTimeout(spawnHeart, i * 120);
    }
}

let musicHeartInterval;

function startMusicHearts() {
    stopMusicHearts(); // jaga-jaga

    musicHeartInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "music-heart";
        heart.innerText = "❤️";
        heart.style.left = (5 + Math.random() * 90) + "vw";

        heart.style.animationDuration = (6 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 400);
}

function stopMusicHearts() {
    clearInterval(musicHeartInterval);
}

function playMusic() {
    const music = document.getElementById("bgMusic");
    if (music && music.paused) {
        music.volume = 0.6;
        music.play().catch(() => {});
    }
}
