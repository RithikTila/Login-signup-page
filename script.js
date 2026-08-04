const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const slider = document.getElementById("slider");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
loginBtn.onclick = () => {
  slider.style.left = "0%";
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
};
signupBtn.onclick = () => {
  slider.style.left = "50%";
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
};
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let error = document.getElementById("loginError");
  if (!email.includes("@")) {
    error.innerText = "Invalid email!";
  } else if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
  } else {
    error.innerText = "Login successful!";
    error.style.color = "lightgreen";
  }
});
signupForm.addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  let confirm = document.getElementById("confirmPassword").value;
  let error = document.getElementById("signupError");
  if (name.length < 3) {
    error.innerText = "Name too short";
  } else if (!email.includes("@")) {
    error.innerText = "Invalid email";
  } else if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
  } else if (password !== confirm) {
    error.innerText = "Passwords do not match";
  } else {
    error.innerText = "Signup successful!";
    error.style.color = "lightgreen";
  }
});