// METHOD  : Code siap pakai, berfungsi untuk manipulasi data

// STRING METHODS
// Slice
// .slice(startIndex, endIndex)
const description = 'Lorem ipsum dolor amet';
console.log(description.slice(0, 5)); // slice index ke-0 sampai ke-4 ---> 'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke-6 ---> 'em '
console.log(description.slice(8, 4)); // Output nya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000));

// Substring
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrograman';
console.log(title.substring(0, 5)); // slice index ke-0 sampai index ke-4
console.log(title.substring(5, 0)); // Direverse .substring(0, 5)
console.log(title.substring(1000, 0));

// Replace
// .replace(findText, newText)
const desc = 'Belajar pemrograman Javascript dan Javascript';
console.log(desc.replace('Javascript', 'Typescript'));

// ToUpperCase & ToLowerCase
// .toUpperCase -> Mengkonversi menjadi huruf besar
// .toLowerCase -> Mengkonversi menjadi huruf kecil
const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

// IndexOf & LastIndexOf
// .indexOf -> Mencari index suatu data
// .lastIndexOf -> Mencari index suatu data

const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

// Search
// .search(findText) -> Mencari suatu karakter, outputnya berupa boolean
const Description = 'Belajar Web Development'; 
console.log(Description.search('W')); 









/*
CHALLENGE: Hide the Last 3 Digits of a Phone Number

Description:
Buatlah code untuk menyembunyikan (masking) 3 digit terakhir dari nomor HP Indonesia.
Nomor HP Indonesia yang digunakan dalam challenge ini memiliki ketentuan:
- Nomor menggunakan kode negara 62 di awal
- Jumlah digit nomor HP adalah 10–13 digit, tidak termasuk kode negara 62
- Tiga digit terakhir harus diganti dengan karakter `***`
- Digit lainnya harus tetap ditampilkan

Examples:

Input   :6287822114455
Output  :'6287822114***'

Input   :6287822113
Output  :'6287822***'

Input   : 62812345678901
Output  : '62812345678***'
*/

// Step-01 Deklarasi input
const phoneNumber = 62878221144551; 

// Step-02 Konversi ke string 
const phoneNumberToString = phoneNumber.toString(); 

// Step-03 Ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(0, phoneNumberToString.length-3); 

console.log(`${showPhoneNumber}***`);