//form utama
const form = document.getElementById('messageForm');
//hasil tampil
const resultBox = document.getElementById('result-box');
//elemen waktu
const time = document.getElementById('time');

//Menampilkan waktu saat ini ke elemen time
function updateTime() {
    const now = new Date(); 
    time.innerText = now.toLocaleTimeString(); 
}

//Jalankan fungsi saat pertama kali 
updateTime();

//Untuk menangani saat form disubmit
form.addEventListener('submit', function(event) {
    event.preventDefault(); //tidak melakukan reload halaman

    //ambil data dari isian form
    const name = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const pesan = document.getElementById('pesan').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value || 'Tidak ada';

    //tampilkan data
    console.log({ name, tanggal, pesan, gender });

    //tampilkan hasil
    resultBox.innerHTML = `
        <p><strong>Current Time:</strong> ${time.innerText}</p>
        <p><strong>Nama:</strong> ${name}</p>
        <p><strong>Tanggal:</strong> ${tanggal}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;
    });