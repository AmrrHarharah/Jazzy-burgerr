let burger1 = document.getElementById("burger1");
let burger2 = document.getElementById("burger2");
let burger3 = document.getElementById("burger3");
let burger4 = document.getElementById("burger4");

window.addEventListener("scroll", () => {
  let value = window.scrollY;
  console.log(value);
  if (value <= 752) {
    burger1.style.top = value * 0.001 + "px";
    burger1.style.right = value * 0.55 + "px";
    burger2.style.top = value * 0.04 + "px";
    burger2.style.right = value * 0.55 + "px";
    burger3.style.top = value * 0.14 + "px";
    burger3.style.right = value * 0.55 + "px";
    burger4.style.top = value * 0.24 + "px";
    burger4.style.right = value * 0.55 + "px";
  }
  else {
    burger1.style.position = "";
  }
});

const dots = document.querySelectorAll(
  ".dot1, .dot2, .dot3, .dot4 ,.jazzyburger"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.5,
  }
);

dots.forEach((dot) => observer.observe(dot));
