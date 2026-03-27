// btn.addEventListener('mouseover', movebutton);

function movebutton() {
    let btn = document.getElementById("btn");

    let maxX = window.innerWidth - btn.offsetWidth
    let maxY = window.innerHeight - btn.offsetHeight
    let x = Math.random() * maxX;
    let y = Math.random() * maxY;
    btn.style.left = x + "px"
    btn.style.top = y + "px"
}

// function yes() {
//     alert("I know you love me")
// }