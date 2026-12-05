// The phrases to cycle through. Edit these to change what appears after "currently".
const lines = [
    "learning C++.",
    "doing my homework.",
    "snoozing.",
    "taking a walk.",
    "working on my research project.",
    "hanging out with friends.",
    "listening to Lorde.",
    "listening to Charli XCX.",
    "listening to Gracie Abrams.",
    "listening to Ahn Ye Eun.",
    "learning how to crochet.",
    "preparing for Christmas.",
    "doing Advent of Code.",
];

// Shuffle in place so the order is different on every page load.
// Walk from the end, swapping each item with a random earlier (or same) position.
for (let k = lines.length - 1; k > 0; k--) {
    const r = Math.floor(Math.random() * (k + 1));
    [lines[k], lines[r]] = [lines[r], lines[k]];
}

// The <span id="typed"> element that displays the text
const el = document.getElementById("typed");

// i   = index of the phrase currently being typed or deleted
// j   = number of characters of that phrase currently visible
// del = true while deleting, false while typing
let i = 0, j = 0, del = false;

// Named, self-invoking function: runs once immediately, then re-schedules itself
(function tick() {
  const word = lines[i];

  // Show only the first j characters of the current phrase
  el.textContent = word.slice(0, j);

  // Finished typing the full phrase: pause 1.5s, then start deleting.
  // "return" stops this run so the delayed tick() takes over.
  if (!del && j === word.length) { del = true; return setTimeout(tick, 1500); }

  // Finished deleting: switch to typing and move to the next phrase,
  // wrapping back to the first after the last (the % does the wrapping)
  if (del && j === 0) { del = false; i = (i + 1) % lines.length; }

  // Move one character forward (typing) or backward (deleting)
  j += del ? -1 : 1;

  // Schedule the next frame: deleting is faster (30ms) than typing (70ms)
  setTimeout(tick, del ? 30 : 70);
})();