fetch("./program.json")  
  .then(response => response.json())
  .then(data => {
    console.log(data.program);
    console.log(data.people);

    document.title = data.program.title;
    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-details").textContent = data.program.details;
    document.querySelector("#programUrl").innerHTML =
      `<a href="${data.program.programUrl}" target="_blank"><br>${data.program.programUrl}</a>`;

    document.querySelector("#people-list").innerHTML = data.people
      .map(person => `
        <div>
          <img src="${person.photo}" alt="${person.alt}">
          <p class="margin_01rem">${person.role}</p>
          <h6>${person.name}</h6>
          <p class="margin_01rem">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          <a href="${person.siteUrl}" target="_blank">Ссылка на страницу, сайт или репозиторий</a>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные о программе:", error));

