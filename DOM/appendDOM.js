document.title = "introDOM"
const body = document.body

const h1 = document.createElement('h1')
h1.textContent = "Coding is fun as fuck!" // text content atau innerText tidak dapat menggunakan komponen html

const myName = document.createElement('p')
myName.innerHTML = "Software Engineer wanna be :p" //innerHTML bisa menggunakan komponen html seperti <marquee>

const yourName = document.createElement('b')
yourName.innerText = "Bwewewew ^.^"

body.append(h1)
body.append(myName)
body.append(yourName)