<script>
let cartCount = 0;

// get elements
const cartDisplay = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-to-cart");

// add click event to each button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++; // increase count
    cartDisplay.textContent = cartCount; // update UI
  });
});
</script>