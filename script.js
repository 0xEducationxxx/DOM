function updateTotal() {
  let prices = document.querySelectorAll(".price");
  let quantities = document.querySelectorAll(".quantity");
  let total = 0;
  for (let i = 0; i < prices.length; i++) {
    total += parseFloat(prices[i].innerText) * quantities[i].innerText;
  }

  document.querySelector(".total-price").innerText = total + " $";
}
let plusButtons = document.querySelectorAll(".plus-btn");

plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.parentNode.querySelector(".quantity");
    quantity.innerText = parseInt(quantity.innerText) + 1;
    updateTotal();
  });
});
let minusButtons = document.querySelectorAll(".minus-btn")
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.parentNode.querySelector(".quantity");
    if (parseInt(quantity.innerText) > 1) {
      quantity.innerText = parseInt(quantity.innerText) - 1;
      updateTotal();
    }
  });
});
let deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.closest(".item").remove(); // remove item container
    updateTotal();
  });
});
let likeButtons = document.querySelectorAll(".like-btn");
likeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked"); // CSS: .liked { color: red; }
  });
});
