const allSection = document.querySelectorAll('section')
// console.log(allSection);
for(const all of allSection){
    // console.log(all)
    all.style.backgroundColor = 'pink'
    all.style.border = "2px solid green"
    all.style.margin = "20px"
    all.style.padding = "20px"
    all.style.borderRadius = "10px"
}


const newWorldClass = document.createElement('li')
newWorldClass.innerText = "Rolando"

const worldClass = document.getElementById('world-class-player');

worldClass.appendChild(newWorldClass)