function janaSurat() {
    // 1. Ambil data daripada borang input
    const nama = document.getElementById('nama').value;
    const alamat = document.getElementById('alamat').value;
    const penerima = document.getElementById('penerima').value;
    const alamatPenerima = document.getElementById('alamatPenerima').value;
    const tajuk = document.getElementById('tajuk').value;
    const isi = document.getElementById('isi').value;
    
    // 2. Dapatkan tarikh hari ini dengan format Malaysia yang betul
    // PENTING: Guna 'long' (huruf kecil), bukan 'LONG'
    const hariIni = new Date();
    const pilihan = { day: 'numeric', month: 'long', year: 'numeric' };
    const tarikhDiformat = hariIni.toLocaleDateString('ms-MY', pilihan);

    // 3. Masukkan data ke dalam bahagian paparan surat
    document.getElementById('outputNama').innerText = nama;
    document.getElementById('outputAlamat').innerText = alamat;
    document.getElementById('outputPenerima').innerText = penerima + "\n" + alamatPenerima;
    document.getElementById('outputTarikh').innerText = "Tarikh: " + tarikhDiformat;
    document.getElementById('outputTajuk').innerText = tajuk;
    document.getElementById('outputIsi').innerText = isi;

    // 4. Paparkan kertas surat dan butang cetak
    document.getElementById('kertasSurat').style.display = 'block';
    document.getElementById('btnCetak').style.display = 'inline-block';
    
    // 5. Skrol skrin ke bawah supaya nampak surat yang dijana
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function cetakSurat() {
    window.print();
}
