"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let namaSaya = "Adoleo";
let umurSaya = 25;
let jomblo = false;
// array biasa
let sahabat;
sahabat = ["Alwi", "Dewa", "Alex", "Taufiq"];
// array tuple
let alamatSaya;
alamatSaya = ["Jl. Watashi", 123, true];
let mobilSaya = {
    merk: "Honda",
    tahunKeluaran: 1990,
    // isMatic: false
};
// FUNCTION STANDARD:
// function tanpa tipe data
function hewanPeliharaan1() {
    return "anjing";
}
// function dengan tipe data strinng
function hewanPeliharaan2() {
    return "kucing";
}
// function dengan  tipe data number
function hewanPeliharaan3() {
    return 1;
}
// ARROW FUNCTION:
const hewanPeliharaan4 = () => "singa";
const result = hewanPeliharaan4();
// FUNCTION DGN VOID:
function variableVoid() {
    let a = 1;
    let b = 2;
    let z = a + b;
    // console.log ("hayaidesu" + z);
}
// FUNCTION DGN VOID CONTOH 2:
function add(x, y) {
    const z = x + y;
    // console.log ("lalala" + z);
}
add(20, 10);
// FUNCTION DGN VOID CONTOH 3:
function add2(x, y) {
    const z = x + y;
    // console.log ("hasilnya adalah " + z);
}
add2(90, 10);
// FUNCTION DENGAN EKSPETASI TIPE DATA (NUMBER):
function add3(x, y) {
    const hasil = x + y;
    // console.log ("hasilnya adalah " + hasil);
    return hasil;
}
;
add3(80, 90);
// FUNCTION DENGAN EKSPETASI TIPE DATA (STRING):
function add4(x, y) {
    return `${x} ditambah ${y} adalah ${x + y}`;
}
const hasilnya = add4(80, 90);
function createIphone(hp) {
    console.log(`Ini adalah spesifikasi lengkap hp ${hp.brand} keluaran terbaru:
    ----
    tipe hp: ${hp.type}
    kapasitas ram: ${hp.ram}
    kapasitas rom: ${hp.rom}
    fitur icloud: ${hp.icloud}
    negara produksi: ${hp.country}
    `);
}
function createAndroid(hp) {
    console.log(`Ini adalah spesifikasi lengkap hp ${hp.brand} keluaran terbaru:
    ----
    tipe hp: ${hp.type}
    kapasitas ram: ${hp.ram}
    kapasitas rom: ${hp.rom}
    fitur icloud: ${hp.gdrive}
    negara produksi: ${hp.country}
    `);
}
// isian variabel iphone17 dengan object type: iphone
const iphone17 = {
    brand: "iphone",
    type: "17 pro max",
    ram: 12,
    rom: 512,
    icloud: true,
    country: 1,
}; // bisa juga pakai "satisfies iphone" disini, untuk pengganti object type yang jelas sprti diatas!
// isian variabel samsungS25 dengan object type: android
const samsungS25 = {
    brand: "Samsung",
    type: "S25 Ultra",
    ram: 12,
    rom: 512,
    gdrive: true,
    country: "China",
}; // bisa juga pakai "satisfies android" disini, untuk pengganti object type yang jelas sprti diatas!
createIphone(iphone17);
createAndroid(samsungS25);
//  PEMANGGILAN OBJECT:
// console.log ({ namaSaya });
// console.log ({ umurSaya });
// console.log ({ jomblo });
// console.log ({ sahabat });
// console.log ({ alamatSaya });
// PEMANGGILAN FUNCTION
// console.log ({mobilSaya});
// console.log (hewanPeliharaan1());
// console.log (hewanPeliharaan2());
// console.log (hewanPeliharaan3());
// console.log (result);
//# sourceMappingURL=index.js.map