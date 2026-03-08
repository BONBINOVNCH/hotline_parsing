//const axios = require("axios");

const url_form = document.querySelector(".url-form");

//auth

const username = document.querySelector("#login");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const button_auth = document.querySelector("#auth");
const button_login = document.querySelector("#log");

button_auth.addEventListener("click", async (event) => {
  event.preventDefault();

  validataPassword(password.value);

  if (!validataPassword(password.value)) {
    rules.classList.add("show");
  } else {
    alert("Пароль надійний");

    try {
      const data = {
        username: username.value,
        email: email.value,
        password: password.value,
      };
      const response = await axios.post("/api/registration", data);

      alert(response.data.message);
      if (response.data.allow) {
        axios.get("/main");
        localStorage.setItem("username", username.value);
        window.location.href = `/main/?username=${username.value}`;
      }
    } catch (err) {
      throw new Error(err.message);
    }
  }
});

button_login.addEventListener("click", async (event) => {
  event.preventDefault();
  try {
    const data = {
      username: username.value,
      email: email.value,
      password: password.value,
    };
    const response = await axios.post("/api/login", data);

    alert(response.data.message);
    if (response.data.allow) {
      axios.get("/main");
      localStorage.setItem("username", username.value);
      window.location.href = `/main/?username=${username.value}`;
    }
  } catch (err) {
    throw new Error(err.message);
  }
});
