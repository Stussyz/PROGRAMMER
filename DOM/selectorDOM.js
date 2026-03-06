document.title = "DOM!"
const body = document.body;
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const defaultText = "Watashi Button 3";
btn3.innerText = defaultText;

const textRandom = document.createElement('p');
textRandom.textContent = "Watashi Ado Desu!";

// styling button
btn1.style.border = 'none';
btn1.style.background = 'lightblue';
btn1.style.padding = '10px 20px';
btn1.style.fontSize = '20px';

btn3.style.border = 'none';
btn3.style.background = 'lightgreen';
btn3.style.padding = '10px 20px';
btn3.style.fontSize = '20px';

// function button 3
function onClick() {
    btn3.style.background = 'grey';
    const newText = document.createElement('p');
    newText.textContent= "Barusan kamu klik aku!";
    body.append(newText);
}

function ubahText() {
    btn3.innerText = "Textnya berubah";
}

function oriText() {
    btn3.innerText = defaultText;
}

// function button 2
function munculText() {
    // const printTextnya = document.createElement('p');
    // printTextnya.textContent = "Kamu mengarahkan mouse ke Button 2";
    body.append(textRandom);
}

function gantiWarnaText() {
    // const gantiWarnanya = document.createElement('p');
    // gantiWarnanya.style.color = 'red';
    // gantiWarnanya.textContent = "Kamu mengarahkan mouse ke Button 2";
    textRandom.style.color = 'red';
    body.append(textRandom);
}

function reset() {
    textRandom.style.color = 'black';
    body.append(textRandom);
}