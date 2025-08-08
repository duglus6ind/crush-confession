const button = document.querySelector("button");
const container = document.querySelector(".container");
const messageBox = document.getElementById("message");
const input = document.getElementById("crushName");

// Make button jump randomly on hover
button.addEventListener("mouseenter", () => {
  const containerRect = container.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();

  const maxX = containerRect.width - buttonRect.width;
  const maxY = containerRect.height - buttonRect.height;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  button.style.left = `${randomX}px`;
  button.style.top = `${randomY}px`;
});

// Display confession on click
function confessLove() {
  const name = input.value.trim();

  if (name === "") {
    messageBox.textContent = "Please enter a name first! 💬";
  } else {
    messageBox.innerHTML = `
      <span class="heart">❤️</span>
      Hey <strong>${name}</strong>, I just wanted to say...<br>
      💖 I really like you! 💖
      <span class="heart">❤️</span>
    `;

    // Show message
    messageBox.classList.remove("hidden");
    messageBox.classList.add("message");

    // Trigger confetti party popper 🎉
    partyPopper();
  }
}
function partyPopper() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    // Random color
    confetti.style.backgroundColor = getRandomColor();

    // Random position and animation
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDelay = `${Math.random() * 1}s`;
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}

function getRandomColor() {
  const colors = ["#ff4081", "#e91e63", "#f44336", "#ff9800", "#ffc107", "#4caf50", "#2196f3", "#9c27b0"];
  return colors[Math.floor(Math.random() * colors.length)];
}