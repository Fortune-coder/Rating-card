const rating = document.querySelectorAll(".item");

const submitBtn = document.querySelector(".submit");

const ratingCard = document.querySelector(".main");
const thankYouCard = document.querySelector(".thank-you");

const selectedText = document.querySelector(".text2");

let clickedRating = null;

rating.forEach((el) => {
  el.addEventListener("click", function () {
    rating.forEach((btn) => btn.classList.remove("item-active"));

    el.classList.add("item-active");

    clickedRating = el.innerText;
  });
});

submitBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (!clickedRating) {
    alert("No rating clicked!");
    return;
  }

  ratingCard.style.display = "none";
  thankYouCard.style.display = "block";

  selectedText.textContent = `You selected ${clickedRating} out of 5`;
});

const backBtn = document.querySelector(".back-btn a");

backBtn.addEventListener("click", function (e) {
  e.preventDefault();

  thankYouCard.style.display = "none";

  ratingCard.style.display = "block";

  clickedRating = null;
  rating.forEach((btn) => btn.classList.remove("item-active"));
});
