// Запрашиваем и загружаем данные о товарах
fetch("./shop.json")
  .then(response => response.json())
  // Параметр массив объектов-товаров 
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.price))
    console.log(data.map(abc => abc.title + abc.price).join())
    console.log(data.map(abc => abc.title + abc.price).join(""))

    // Находим фрагмент на странице shop.html, в который нужно добавить товары.
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="col-12 col-sm-6 col-md-4">
          <div class="card h-100 p-3 text-center d-flex flex-column">
            <img src="${product.img}" alt="${product.title}" class="img-fluid mx-auto mb-2" style="max-height: 150px; object-fit: contain;">
            <h6>${product.title}</h6>
            <p class="margin_01rem">${product.description}. Цена <strong>${product.price} р.</strong></p>
            <input type="hidden" name="vendor_code" value="${product.vendor_code}">
            <div class="mt-auto pt-2">
              <label class="margin_01rem">
                Заказать <input type="number" name="amount" value="0" min="0" class="form-control d-inline-block text-center" style="width: 75px;">
              </label>
            </div>
          </div>
        </li>
      `)
      // Объединяем массив шаблонов и убираем запятые.
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));
