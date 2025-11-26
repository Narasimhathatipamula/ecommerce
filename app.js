// Theme Toggle
const toggleButton = document.getElementById("toggleTheme");
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleButton.textContent =
    document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Simple Form Validation
document.getElementById("newsletterForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Thank you for subscribing!");
  this.reset();
});

// Handle Add to Cart button click
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    alert("Item added to your cart!");
  });
});

