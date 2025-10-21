export function loadNav(){

    const nav = document.querySelector('#navbar')

    const home = document.createElement('button')
    home.textContent='Home'
    home.id='home'

    const menu = document.createElement('button')
    menu.textContent='Menu'
    menu.id='menu'

    const about = document.createElement('button')
    about.textContent='About'
    about.id='about'
    nav.append(home,menu,about)
}