document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const phone = document.getElementById("phone");
    const course = document.getElementById("course");

    clearErrors();

    if (name.value === "") {
        showError(name, "Name is required");
        valid = false;
    }

    if (!email.value.includes("@")) {
        showError(email, "Invalid email format");
        valid = false;
    }

    if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters");
        valid = false;
    }

    if (phone.value === "") {
        showError(phone, "Phone number is required");
        valid = false;
    }

    if (course.value === "") {
        showError(course, "Course is required");
        valid = false;
    }

    if (valid) {
        alert("Registration successful!");
    }
});

function showError(input, message) {
    input.nextElementSibling.innerText = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
}
const addBtn = document.getElementById("addFieldBtn");
const extraFields = document.getElementById("extraFields");

addBtn.addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Extra information";
  input.required = true;

  extraFields.appendChild(input);
})
