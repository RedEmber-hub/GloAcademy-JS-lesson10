const booksContainer = document.querySelector('.books');
const books = document.getElementsByClassName('book');
const ad = document.querySelector('.adv');
const body = document.querySelector('body');

function sortBooksByNumber(collection) {
  return Array.from(collection)
    .map(book => {
      const text = book.textContent;
      const match = text.match(/Книга (\d+)/);
      const order = match ? parseInt(match[1]) : 0;
      
      return { element: book, order };
    })
    .sort((a, b) => a.order - b.order)
    .map(item => item.element);
}

function sortChapterByNumber(collection) {
  Array.from(collection).forEach(book => {
    const items = Array.from(book.querySelectorAll('ul li'));
    const ul = book.querySelector('ul');
    const arr = ['Введение', 'Предисловие', 'Глава 1', 'Глава 2', 'Глава 3', 'Глава 4', 'Глава 5', 'Глава 6', 'Глава 7','Приложение A', "Приложение B", "Приложение C","Приложение D"];
    
    const sorted = items.sort((a, b) => {
      const textA = a.textContent;
      const textB = b.textContent;
      
      // регулярка: первое слово + пробел + вторая часть (цифры/буквы)
      const matchA = textA.match(/^([А-Яа-я]+)\s*([A-ZА-Яа-я\d]+)?/);
      const matchB = textB.match(/^([А-Яа-я]+)\s*([A-ZА-Яа-я\d]+)?/);
      
      const keyA = matchA ? matchA[1] + (matchA[2] ? ' ' + matchA[2] : '') : textA;
      const keyB = matchB ? matchB[1] + (matchB[2] ? ' ' + matchB[2] : '') : textB;
      
      const indexA = arr.findIndex(word => keyA.includes(word));
      const indexB = arr.findIndex(word => keyB.includes(word));
      
      return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
    });
    
    ul.innerHTML = '';
    sorted.forEach(item => ul.appendChild(item));
  });
}

const sortedBooks = sortBooksByNumber(books);
const sortedChapterBook = sortChapterByNumber(books);

sortedBooks.forEach(book => booksContainer.appendChild(book));

body.style.backgroundImage = "url('image/you-dont-know-js.jpg')";

document.querySelectorAll('.book h2 a')[2].textContent = "Книга 3. this и Прототипы Объектов";

ad.remove();


const sixthBook = sortedBooks[5];
const ul = sixthBook.querySelector('ul');
const chapters = Array.from(ul.children);

const chapter7Index = chapters.findIndex(chapter => chapter.textContent.includes('Глава 7'));

if (chapter7Index !== -1) {
  const newChapter = document.createElement('li');
  newChapter.textContent = 'Глава 8: За пределами ES6';

  ul.insertBefore(newChapter, chapters[chapter7Index + 1] || null);
}



