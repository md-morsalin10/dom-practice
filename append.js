const mainContainer = document.getElementById('main-container');
// console.log(mainContainer)

const newSection = document.createElement('section')
const h1 = document.createElement('h1')
h1.innerText = "Blog places"
newSection.appendChild(h1)

const ul = document.createElement("ul")
const li1 = document.createElement('li')
li1.innerText = "Dhaka"

const li2 = document.createElement('li')
li2.innerText = 'Ranpur'

ul.appendChild(li2)

ul.appendChild(li1);
newSection.appendChild(ul)

mainContainer.appendChild(newSection)