export function loadAbout(){
    const content = document.querySelector('#content')
    const aboutDiv = document.createElement('div')

    const title = document.createElement('h1')
    title.textContent = 'About'

    const description = document.createElement('p')
    description.textContent='This is a description of our restaurant historyand this is boring'

    aboutDiv.append(title,description)
    content.appendChild(aboutDiv)
}