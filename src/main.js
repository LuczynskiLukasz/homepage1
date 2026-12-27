const firstName ='Łukasz';
const age = 41;


console.log(`Mam na imię ${firstName} i mam ${age} lat`);

const header = document.querySelector('.page-header__heading');
console.log(header)



console.log(header.style)
header.style.color='red'

const contentJs = document.querySelector('.my-article__content--js');
contentJs.innerHTML= 'Jestem zadowoly z mojej strony 😊'

const deathStar = {
    diameter: 12000,
    fire: ( target) => {console.log (`${target} destroyed`)},
    isOperating: true,
    levels: 357,
    name: 'Death Star',
    population: 10000,
}
console.log (deathStar.name)
deathStar.fire('alderaan')

const button = document.querySelector('.page-header__button--js')
console.log(button)
const clickFunction = (e) => {
    const header = document.querySelector('.specjal')
    header.innerHTML = 'klik, klik';
}
button.addEventListener('click', clickFunction)

button.classList.add('testowa')


console.log(button.classList)

