const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainContainer = document.getElementById('main-container');
const bgMusic = document.getElementById('bg-music');
const heartsContainer = document.querySelector('.hearts');

// Romantic lines with longer, heartfelt message
const romanticLines = [
  "Manisha, even though miles separate us, every beat of my heart belongs to you... 💓",
  "Whenever I think of you, it feels as if you are right here, smiling at me across the distance...",
  "Your laughter echoes in my soul, brightening even my loneliest days...",
  "I long for the day I can hold your hand, feel your warmth, and never let go...",
  "Until that moment comes, I promise to love you deeply, to cherish every message, every call, and every memory we create together...",
  "Distance cannot weaken us; if anything, it proves how strong and true my love for you is...",
  "I dream of the days when we’ll laugh, hug, and explore life side by side, creating a world that belongs only to us...",
  "Every sunrise and sunset reminds me of you, and no matter how far apart we are, you are always in my heart...",
  "Today, I want to tell you, with every fiber of my being, how much you mean to me...",
  "I love you endlessly, completely, and forever, Manisha ❤️"
];


// Play music from start
function playMusicFromStart() {
  bgMusic.pause();
  bgMusic.currentTime = 0;
  bgMusic.play().catch(() => console.log("Music blocked by browser"));
}

// Type each line slowly
function typeLine(line, callback) {
  mainContainer.innerHTML = ""; // clear previous line
  let index = 0;
  function typeLetter() {
    if (index < line.length) {
      mainContainer.innerHTML += line[index];
      index++;
      setTimeout(typeLetter, 120); // slower typing
    } else if (callback) {
      setTimeout(callback, 1500); // wait before next line
    }
  }
  typeLetter();
}

// Show all lines line by line
function showLinesLineByLine(lines) {
  let currentLine = 0;
  function nextLine() {
    if (currentLine < lines.length) {
      typeLine(lines[currentLine], nextLine);
      currentLine++;
    }
  }
  nextLine();
  createHearts();
}

// Yes button event
yesBtn.addEventListener('click', () => {
  playMusicFromStart();
  showLinesLineByLine(romanticLines);
});

// No button moves around
noBtn.addEventListener('mouseenter', () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  playMusicFromStart();
});

// Hearts animation
function createHearts() {
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.animationDuration = (2 + Math.random() * 3) + 's';
    heart.innerHTML = '❤️';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
}

// Continuous hearts if romantic lines are showing
setInterval(() => {
  if (mainContainer.innerHTML.includes("Manisha")) {
    createHearts();
  }
}, 500);
