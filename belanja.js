function hitungHargaAkhir(totalbelanja) {
    // Validasi input
    if (typeof totalbelanja !== 'number' || totalbelanja < 0) {
        throw new Error('Total belanja harus berupa angka positif');
    }
    
    let diskon = 0;
    
    // Aturan diskon
    if (totalbelanja > 1000000) {
        diskon = 0.15; // 15% diskon
    } else if (totalbelanja > 500000) {
        diskon = 0.10; // 10% diskon
    }
    
    // Hitung harga akhir
    const hargaAkhir = totalbelanja - (totalbelanja * diskon);
    
    return hargaAkhir;
}

// Contoh penggunaan:
console.log(hitungHargaAkhir(300000));   // 300000 (tidak ada diskon)
console.log(hitungHargaAkhir(600000));   // 540000 (diskon 10%)
console.log(hitungHargaAkhir(1200000));  // 1020000 (diskon 15%)
console.log(hitungHargaAkhir(500000));   // 500000 (tidak ada diskon)
