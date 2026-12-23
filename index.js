const books = [
  {
    id: 1,

    title: "JavaScript для початківців",

    author: "Іван Петренко",

    year: 2021,

    description:
      "Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.",
  },

  {
    id: 2,

    title: "Сучасний JavaScript",

    author: "Олена Коваль",

    year: 2020,

    description:
      "Посібник з сучасних можливостей JavaScript та прикладів їх використання.",
  },

  {
    id: 3,

    title: "Веб-розробка з нуля",

    author: "Андрій Мельник",

    year: 2019,

    description:
      "Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.",
  },
];

const root = document.querySelector("#root");

const mainHeader = document.createElement("h1");
mainHeader.textContent = "Books list";
root.prepend(mainHeader);

const container = document.createElement("div");
container.classList.add("container");
root.append(container);

const booksSection = document.createElement("div");
booksSection.classList.add("books-section");
container.append(booksSection);

const detailsSection = document.createElement("div");
detailsSection.classList.add("details-section");
container.append(detailsSection);

const booksList = document.createElement("ul");
booksList.classList.add("books-list");
booksSection.prepend(booksList);

const booksTitles = books
  .map(
    ({ id, title }) =>
      `<li data-id=${id}><p>${title}</p><button type="button">View Details</button></li>`,
  )
  .join("");

console.log(booksTitles);

booksList.insertAdjacentHTML("afterbegin", booksTitles);
console.log(root);
