let links = document.querySelectorAll(".links ul li");

let linkArray = Array.from(links);

let contents = document.querySelectorAll(".content div");

let contentArray = Array.from(contents);

linkArray.forEach((link) => {
  link.addEventListener("click", function (e) {
    linkArray.forEach((link) => {
      link.classList.remove("active");
    });
    e.currentTarget.classList.add("active");

    contentArray.forEach((content) => {
      content.style.display = "none";
    });

document.querySelector(e.currentTarget.dataset.tab).style.display = "block";
  });
});
