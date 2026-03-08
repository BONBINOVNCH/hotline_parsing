// const password = document.querySelector("#password");
const rules = document.querySelector(".rules");
const btn = document.querySelector(".btn");
const lower = document.querySelector(".hasLower");
const upper = document.querySelector(".hasUpper");
const number = document.querySelector(".hasNumber");
const sumbol = document.querySelector(".hasSumbol");
const passlength = document.querySelector(".length");
const progress = document.querySelector(".progress");

function validataPassword(str) {
  rules.classList.add("show");

  const hasLower = /[a-z]/g.test(str);
  const hasUpper = /[A-Z]/g.test(str);
  const hasNumber = /\d/.test(str);
  const hasSumbol = /[!@$#%^&*()_+-=;:]/.test(str);
  const length = /^.{6,19}$/.test(str);

  sum = 0;

  if (!hasLower) {
    lower.style.display = "block";
    lower.style.color = "red";
  } else {
    lower.style.display = "block";
    lower.style.color = "green";
    sum += 20;
  }

  if (!hasUpper) {
    upper.style.display = "block";
    upper.style.color = "red";
  } else {
    upper.style.display = "block";
    upper.style.color = "green";
    sum += 20;
  }

  if (!hasNumber) {
    number.style.display = "block";
    number.style.color = "red";
  } else {
    number.style.display = "block";
    number.style.color = "green";
    sum += 20;
  }

  if (!hasSumbol) {
    sumbol.style.display = "block";
    sumbol.style.color = "red";
  } else {
    sumbol.style.display = "block";
    sumbol.style.color = "green";
    sum += 20;
  }

  if (!length) {
    passlength.style.display = "block";
    passlength.style.color = "red";
  } else {
    passlength.style.display = "block";
    passlength.style.color = "green";
    sum += 20;
  }

  progress.value = sum;

  console.log(
    `haslower: ${hasLower}; hasUpper: ${hasUpper}; hasNumber: ${hasNumber}; hasSumbol: ${hasSumbol}; length: ${length};`,
  );

  return hasLower && hasUpper && hasNumber && hasSumbol && length;
}

password.addEventListener("input", () => {
  validataPassword(password.value);
});

// button_auth.addEventListener("click", () => {
//   validataPassword(password.value);

//   if (!validataPassword(password.value)) {
//     rules.classList.add("show");
//   } else {
//     alert("Пароль надійний");
//   }
// });

// const regexp = /creator/gi;

// const str = "Creator IT academy Creator";

// console.log(regexp.test(str));
// console.log(str.match(regexp));

// let lorem =
//     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam culpa fugiat voluptatum veritatis. Mollitia architecto eius animi ut blanditiis tempora voluptatibus unde, beatae possimus enim ullam nesciunt odio modi. Sit.";

// console.log(lorem.match(/,/gi));

// //let newLorem = lorem.replace(/ /gi, "-");
// let newLorem = lorem.split(/\s/);
// console.log(newLorem);

// let str =
//     "Студент востаннє 20/05/2020 відвідував 20-05-2020 заняття 20.10.2022 і повідомив що буде 20,05,2020 відпочивати до 10.01.2023";

// let regexp = /\d\d-\d\d-\d{4}/g;
// console.log(str.match(regexp));

// let newStr = str.replace(/ /gi, "-");
// console.log(newStr);
