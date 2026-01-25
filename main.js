const menu = document.querySelector('.nav__list')
const menuBtn = document.querySelector('#menuToggle')
const bodylock = document.body

if (menu && menuBtn) {
    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('active')
        menuBtn.classList.toggle('active')
        bodylock.classList.toggle('lock')
    })
    menu.querySelectorAll('.menu__link').forEach(link=>{
        link.addEventListener('click', () => {
            menu.classList.remove('active')
            menuBtn.classList.remove('active')
            bodylock.classList.remove('lock')
        })
    })
}


const btn = document.querySelector('.scrollToUp');

btn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' 
    });
});

/* -------------------------------------------------------------------------- */

window.addEventListener('scroll', trackScroll)

function trackScroll(){
    const offset = window.pageYOffset
    const coords = document.documentElement.clientHeight
    if(offset > coords){
        btn.classList.add('go-top-show')
    } else{
        btn.classList.remove('go-top-show')
    }
    
}



