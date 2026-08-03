const firstName ='Łukasz';
const age = 41;


console.log(`Mam na imię ${firstName} i mam ${age} lat`);

const header = document.querySelector('.page-header__heading');
console.log(header)

header.innerHTML = 'Hej!'

console.log(header.style)
header.style.color='red'

const contentJs = document.querySelector('.my-article__content--js');
contentJs.innerHTML= 'Jestem zadowoly z mojej strony 😊'