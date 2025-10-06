document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = e.target.elements[0].value;
  const email = e.target.elements[1].value;
  const password = e.target.elements[2].value;
  const confirmPassword = e.target.elements[3].value;

  if (password !== confirmPassword) {
    alert("❌ Passwords do not match.");
    return;
  }

  // Placeholder logic — replace with real backend integration
  alert(`✅ Welcome to Suburb, ${name}!`);
  window.location.href = "dashboard.html";
});
