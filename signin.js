document.getElementById("signinForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = e.target.elements[0].value;
  const password = e.target.elements[1].value;

  // Placeholder logic — replace with real authentication
  if (email === "admin@suburb.dev" && password === "launchpad") {
    alert("✅ Welcome back to Suburb Maps!");
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Invalid credentials. Try again.");
  }
});
