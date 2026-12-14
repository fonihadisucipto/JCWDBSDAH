// Object: ditujukan untuk menampung berbagai macam data yang saling berkaitan.
// Jika array tiap datanya beralamat index, maka object beralamat label property/field.

interface IProduct {
  nama: string;
  harga: number;
  stock: number;
  isReady: boolean;
}

const Product: IProduct = {
  nama: "Apple",
  harga: 13000,
  stock: 12,
  isReady: true,
};

// Mengakses data dari property object
console.log(Product.nama);
console.log(Product["harga"]);

// ARRAY of Object

const ProductsData: IProduct[] = [
  {
    nama: "Apple",
    harga: 13000,
    stock: 12,
    isReady: true,
  },
  {
    nama: "Mangga",
    harga: 12000,
    stock: 50,
    isReady: true,
  },

  {
    nama: "Semangka",
    harga: 10000,
    stock: 0,
    isReady: false,
  },
];

console.log(ProductsData[2].nama);

//CLASS OBJECT: digunakan untuk mencetak Object seperti blue-print
//menyiapkan cetakan yang dibutuhkan

class ProductBluePrint {
  nama: string;
  harga: number;
  stok: number;

  constructor(_nama: string, _harga: number, _stok: number) {
    this.nama = _nama;
    this.harga = _harga;
    this.stok = _stok;
  }

  //function brekdown

  productDisplay = () => {
    return `Product ${this.nama} dijual dengan harga ${this.harga}`;
  };
}

const productB: ProductBluePrint = new ProductBluePrint("Sepatu", 45000, 12);
const productC: ProductBluePrint = new ProductBluePrint("Baju", 65000, 10);

console.log(productB.productDisplay());
console.log(productC.productDisplay());
console.log(productC.nama);
