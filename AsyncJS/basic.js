function satu() {
    console.log("satu");
}

//function dua adalah fungsi asyncronous
function dua() {
    console.log("proses eksekusi dua dimulai");
    setTimeout(() => {
        console.log("dua");
    }, 2000);
}

function tiga() {
    console.log("tiga");
}

satu();
dua();
tiga();