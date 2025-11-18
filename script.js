function updateTotal() {
  let items = document.querySelectorAll(".card");
  let total = 0;

  items.forEach((item) => {
    let price = Number(item.querySelector(".unit-price").innerText);
    let quantity = Number(item.querySelector(".quantity").innerText);
    total += price * quantity;
  });

  document.getElementById("total").innerText = total;
}

document.querySelectorAll(".plus").forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.previousElementSibling;
    quantity.innerText = Number(quantity.innerText) + 1;
    updateTotal();
  });
});

document.querySelectorAll(".minus").forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.nextElementSibling;
    if (Number(quantity.innerText) > 1) {
      quantity.innerText = Number(quantity.innerText) - 1;
      updateTotal();
    }
  });
});

document.querySelectorAll(".like").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.parentElement.remove();
    updateTotal();
  });
});

updateTotal();
