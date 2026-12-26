const hamburger = document.querySelector('.hamburger--js')
console.log(hamburger)
hamburger.addEventListener('click' , () => {
     const navigation = document.querySelector('.navigation--js');
    navigation.classList.toggle('navigation--open')
   
} )