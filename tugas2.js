let keranjang = ["Beras" , "Jagung", "Kangkung"];
console.log("Isi awal keranjang : ", keranjang);
keranjang.push("Susu");
console.log("Setelah push : ", keranjang);
keranjang.pop("");
console.log("Setelah dihapus: ", keranjang);
keranjang.unshift("Mangga");
console.log("Setelah unshift : ", keranjang);
keranjang.shift();
console.log("Setelah shift : ", keranjang);
 
for(let i = 0; i < keranjang.length; i++) {
    console.log(`Keranjang ke- ${i+1} : ${keranjang[i]}`);
}

const produk = [
{nama: "Beras", harga: 15000},
{nama: "Jagung", harga: 6000},
{nama: "Kangkung", harga: 5000}
];

produk.push({nama: "Susu", harga: 20000});
console.table(produk);
produk.pop();
console.table(produk);

function tambahProduk(nama, harga){
    produk.push({nama, harga});
    console.log(`Produk ${nama} ditambahkan`);
}

function hitungTotal(){
    let total = 0;
    for (let p of produk){
        total += p.harga;
    }
    return total;
}

if (produk.length > 0){
    console.log("Produk tersedia");
} else {
    console.log("Produk kosong");
}

let kodeHari = new Date().getDay();
switch (kodeHari) {
    case 0: console.log("Minggu"); break;
    case 1: console.log("Senin"); break;
    case 2: console.log("Selasa"); break;
    case 3: console.log("Rabu"); break;
    case 4: console.log("Kamis"); break;
    case 5: console.log("Jumat"); break;
    case 6: console.log("Minggu"); break;
    default: console.log("Kode hari tidak valid");
}


