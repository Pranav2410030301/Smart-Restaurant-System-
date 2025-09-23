// JavaScript for order form validation and submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const item = this.item.value;
  const quantity = this.quantity.value;

  if (!name || !email || !item || quantity < 1) {
    alert('Please fill all fields correctly.');
    return;
  }

  // Simple email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.toLowerCase())) {
    alert('Please enter a valid email address.');
    return;
  }

  // Show confirmation message
  const message = `Thank you, ${name}! Your order for ${quantity} x ${item} has been received. We will contact you shortly at ${email}.`;
  document.getElementById('orderMessage').textContent = message;

  // Reset the form
  this.reset();
});
