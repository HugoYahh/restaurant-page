import restaurantImage from './images/restaurant.jpg';


export function loadHome(){
    const contentDiv = document.querySelector('#content')
    const homeDiv = document.createElement('div')
    homeDiv.classList.add('home')

    const img = document.createElement('img');
    img.src=restaurantImage;

    const title = document.createElement('h1');
    title.textContent='AZERTYUIOOIJHGFDSDFGHJKUYTRERTYFDDFDDYFRDTYUDRTTYRDTRRTDRDYDGFJFGYJDGDFJHGDGFFFGXGFXFFFGDHFDSGHSGDFDGSFDSGFJDHFDDFHHDSFDSFGDHFDHYDHJYFFYD'

    const description = document.createElement('p');
    description.textContent='azertyuioojhgfdsdfhjkliuytrezertyuihgfdfhjgfdfghjkhgfizuhflubhruvzhulifhlnuzehuiezhifnuihnuiezvhifuziufhvzihfiuznfhizuhvfuinhzevuhfuizvneihvfiuniuzevhuinezvfihezfine'

    homeDiv.append(title,description,img)
    contentDiv.append(homeDiv)
}