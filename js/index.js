let quotes = [
  "Be the change that you wish to see in the world.",
  "If you tell the truth, you don't have to remember anything.",
  "Be yourself. everyone else is already taken.",
  "So many books, so little time.",
  "A room without books is like a body without a soul.",
];
let owners = [
  "- Mahatma Gandhi -",
  "- Mark Twain -",
  "- Oscar Wilde -",
  "- Frank Zappa -",
  "- Marcus Tullius Cicero -",
];

let btn = document.getElementById("btn");

let lastNum = -1;

btn.addEventListener("click", function () {
  let num;

  for (;;) {
    num = Math.floor(Math.random() * quotes.length);
    if (num !== lastNum) {
      break;
    }
  }

  lastNum = num;

  document.getElementById("quote").textContent = quotes[num];
  document.getElementById("owner").textContent = owners[num];
});
