function showLetter() {
  document.getElementById("letter").style.display = "block";
}

setInterval(() => {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}, 500);

function toggleMode() {
  document.body.classList.toggle("dark");
}

// const messages = [
//   "وجودك في حياتي نعمة كبيرة 🤍",
//   "كل يوم معاك بحس إن الدنيا أهدى وأجمل 💖",
//   "ضحكتك بتفرق في يومي أكتر مما تتخيل ✨",
//   "ربنا يخليك لقلبي دايمًا 🌸"
// ];

// let index = 0;
// const letter = document.getElementById("letter");

// function showMessage() {
//   letter.innerText = messages[index];
// }

// function nextMessage() {
//   index = (index + 1) % messages.length;
//   showMessage();
// }

function prevMessage() {
  index = (index - 1 + messages.length) % messages.length;
  showMessage();
}

showMessage(); 