const username = localStorage.getItem("username");

if (!username) {
  window.location.replace("/");
}

const input = document.querySelector(".send_input");
const button = document.querySelector(".send_button");
const products_block = document.querySelector(".products");
const title = document.querySelector("h2");
const logout = document.querySelector("img");
const modal_button = document.querySelector(".modal_button");
const modal = document.querySelector(".modal");
const modal_body = document.querySelector(".modal-body");

async function getUserProducts() {
  const response = await axios.get("/api/products", {
    params: { username },
  });

  console.log(response.data);

  products_block.innerHTML = ``;
  for (let i = 0; i < response.data.length; i++) {
    const product = response.data[i];

    const prevPrice =
      product.priseHistory?.[product.priseHistory.length - 2]?.prise;
    lowOrUp = "НЕ ЗМІНИЛАСЬ";
    if (prevPrice < product.priseRange.min) {
      lowOrUp = "ЗБІЛЬШИЛАСЬ";
    } else if (prevPrice > product.priseRange.min) {
      lowOrUp = "ЗМЕНШИЛАСЬ";
    }

    products_block.innerHTML += `
  <div class="col">
    <div class="card h-100 shadow-sm product-card" id="${product._id}">
      <img src="${product.image}" class="card-img-top product_img" alt="${product.product}" style="object-fit: contain; height: 200px;">
      
      <div class="card-body">
        <h5 class="card-title">${product.product}</h5>
        <h6 class="card-subtitle mb-2 text-primary">${lowOrUp}</h6>
        
        <div class="card-text small text-muted">
          <p class="mb-1"><strong>Мін. ціна:</strong> ${product.priseRange.min}</p>
          <p class="mb-1"><strong>Макс. ціна:</strong> ${product.priseRange.max}</p>
          <p class="mb-3"><strong>Зміни:</strong> ${prevPrice ? prevPrice : "Нема змін"}</p>
        </div>

        <button
          type="button"
          class="btn btn-primary w-100 modal_button"
          data-bs-toggle="modal"
          data-bs-target="#staticBackdrop"
        >
          Детальніше
        </button>
      </div>
    </div>
  </div>
`;
  }
}

getUserProducts();

button.addEventListener("click", async (event) => {
  event.preventDefault();

  if (input.value) {
    try {
      const url = input.value;

      products_block.innerHTML = `
              <img
          class="loadig"
          src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTUyazFxemV5MHZzNG83NmtkamN0bHR4dDFlZGZhNmQ5djZsOHBrYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/sSgvbe1m3n93G/giphy.gif"
          alt=""
        />

    `;
      await axios.post("/api/products", { url, username });
      getUserProducts();
    } catch (err) {
      console.log("Помилка");
      throw new Error(err.message);
    }
  } else {
    alert("заповніть всі поля");
  }
});

title.innerHTML = `
    Hello ${username}!
`;

products_block.addEventListener("click", async (e) => {
  if (e.target.classList.contains("modal_button")) {
    const productCard = e.target.closest(".product-card");
    const productId = productCard.id;

    const response = await axios(`/api/products/${productId}`);
    console.log(response.data);

    const product = response.data;

    const prevPrice =
      product.priseHistory?.[product.priseHistory.length - 2]?.prise;

    let lowOrUp = "НЕ ЗМІНИЛАСЬ";
    if (prevPrice < product.priseRange.min) {
      lowOrUp = "ЗБІЛЬШИЛАСЬ";
    } else if (prevPrice > product.priseRange.min) {
      lowOrUp = "ЗМЕНШИЛАСЬ";
    }

    modal_body.innerHTML = `
  <div class="product-card" id="${product._id}">
    
    <h3>${product.product}</h3>

    <img class="product_img" src="${product.image}" alt="${product.product}">

    <p><strong>Статус ціни:</strong> ${lowOrUp}</p>

    <p><strong>Ціна Min:</strong> ${product.priseRange.min}</p>
    <p><strong>Ціна Max:</strong> ${product.priseRange.max}</p>

    <p><strong>Попередня ціна:</strong> ${
      prevPrice ? prevPrice : "Нема попередньої ціни"
    }</p>

    <p><strong>Останнє оновлення:</strong> 
      ${new Date(product.lastParsed).toLocaleString()}
    </p>

    <a href="${product.url}" target="_blank">
      Переглянути товар
    </a>

    <h4>Історія цін:</h4>
    <ul>
      ${
        product.priseHistory[0]
          ? product.priseHistory
              .map(
                (item) => `
          <li>
            ${item.prise} грн — 
            ${new Date(item.date).toLocaleDateString()}
          </li>
        `,
              )
              .join("")
          : "Нема історії"
      }
    </ul>

  </div>
`;
  }
});

logout.addEventListener("click", () => {
  localStorage.removeItem("username");
  window.location.replace("/");
});
