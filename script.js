let grow = 0;
let btn = document.querySelector("button");
let inner = document.querySelector(".inner");
let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");

btn.addEventListener("click", () => {
  btn.style.pointerEvents = "none";

  let num = Math.floor(Math.random() * 50) + 50;

  let int = setInterval(() => {
    grow++;
    inner.style.width = grow + "%";
    h2.innerHTML = grow + "%";
  }, num);

  setTimeout(() => {
    clearInterval(int);
    h3.innerHTML = `Download Complete✅ in ${num/10}seconds`;
    btn.innerHTML = "Downloaded";
    btn.style.opacity = 0.5;
    btn.style.cursor = "not-allowed";
  }, num * 100);

  console.log(num);
});
