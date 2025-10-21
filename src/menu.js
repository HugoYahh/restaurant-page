export function loadMenu(){
    const content=document.querySelector('#content');
    const menuDiv = document.createElement('div');
    menuDiv.classList.add('Menu')

    const title = document.createElement('h1')
    title.textContent='Menu';

    const item1 = document.createElement('p')
    item1.textContent='Lasagnes'

    const item2 = document.createElement('p')
    item2.textContent='Pâtes'

    menuDiv.append(title,item1,item2)
    content.appendChild(menuDiv)


}