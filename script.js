/**
 * Function here
 */

const count = document.getElementById("count");
const increment = document.getElementById("increment");
const reset = document.getElementById("reset");
const decrement = document.getElementById("decrement");

increment.addEventListener("click", () => {
  count.textContent = parseInt(count.textContent) + 1;
});

reset.addEventListener("click", () => {
  count.textContent = 0;
});

decrement.addEventListener("click", () => {
  if (count.textContent == 0) {
    return;
  }
  count.textContent = parseInt(count.textContent) - 1;
});
