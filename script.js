function janaSurat() {
    // Ambil input
    const nama = document.getElementById('nama').value;
    const alamat = document.getElementById('alamat').value;
    const penerima = document.getElementById('penerima').value;
    const alamatPenerima = document.getElementById('alamatPenerima').value;
    const tajuk = document.getElementById('tajuk').value;
    const isi = document.getElementById('isi').value;
    
    // Dapatkan tarikh hari ini
    const hariIni = new Date();
    const tarikhDiformat = hariIni.getDate() + ' ' + hariIni.toLocaleString('ms-MY', { month: 'LONG' }) + ' ' + hariIni.getFullYear();

    // Masukkan ke dalam HTML
    document.getElementById('outputNama').innerText = nama;
    document.getElementById('outputAlamat').innerText = alamat;
    document.getElementById('outputPenerima').innerText = penerima + "\n" + alamatPenerima;
    document.getElementById('outputTarikh').innerText = "Tarikh: " + tarikhDiformat;
    document.getElementById('outputTajuk').innerText = tajuk;
    document.getElementById('outputIsi').innerText = isi;

    // Tampilkan surat & butang cetak
    document.getElementById('kertasSurat').style.display = 'block';
    document.getElementById('btnCetak').style.display = 'inline-block';
    
    // Skrol ke bawah secara automatik
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function cetakSurat() {
    window.print();
}
