// const testDivElement = document.getElementById("test-div");

// console.log(testDivElement.textContent);

// testDivElement.style.color = "red";
// testDivElement.style.fontSize = "24px";

// testDivElement.remove()

// const againDiv = document.getElementById("test-div");


// console.log(againDiv);

// const colorChangeBtnElement = document.getElementById("color-change-btn");

// const bodyElement = document.body;

// const colors = ["red", "blue", "black", "green", "cyan"];

// colorChangeBtnElement.addEventListener("mouseenter", function () {
//     const randomIndex = Math.round(Math.random() * 10) % colors.length;
//     const selectedColor = colors[randomIndex];

//     bodyElement.style.backgroundColor = selectedColor;
// })

// 1. Get btn element (Done)
// 2. Listen Click event ()
// 3. Select a random color
// 4. Get the body element
// 5. Change the color of body


// const newButtonElement = document.createElement("button");

// newButtonElement.textContent = "New Button";
// newButtonElement.id = "new-button";
// newButtonElement.classList.add("btn-class");

// newButtonElement.addEventListener("click", function () {
//     console.log("clicked!!!")
// })

// document.body.appendChild(newButtonElement);

// const colorChangeBtnElementByClass = document.querySelectorAll(".btn-class");
// const colorChangeBtnElementById = document.querySelector("#color-change-btn");

// console.log("colorChangeBtnElementById", colorChangeBtnElementById);
// console.log("colorChangeBtnElementByClass", colorChangeBtnElementByClass);

// const bodyElement = document.body;

// const colors = ["red", "blue", "black", "green", "cyan"];

// colorChangeBtnElement.addEventListener("click", function () {
//     const randomIndex = Math.round(Math.random() * 10) % colors.length;
//     const selectedColor = colors[randomIndex];

//     bodyElement.style.backgroundColor = selectedColor;
// })



const formElement = document.querySelector("#login-form");
const passwordElement = document.querySelector("#user-password-input");
const passwordErrorElement = document.getElementById("password-error-text");
const submitBtnElement = document.getElementById("submit-btn");

passwordElement.addEventListener("input", function (event) {
    const password = event.target.value;

    if (password.length < 8) {
        passwordElement.style.border = "2px solid red";
        passwordElement.style.outline = "none";

        passwordErrorElement.textContent = "Password must be of 8 characters"
        submitBtnElement.disabled = true;
    } else {
        passwordElement.style.border = "1px solid black";

        passwordErrorElement.textContent = "";
        submitBtnElement.disabled = false;
    }
})

formElement.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(formElement);
    
    console.log(formData.get("username-test"))
    console.log(formData.get("userPassword-test"))
})














