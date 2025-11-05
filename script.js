document.addEventListener('DOMContentLoaded', function() {
    // 1. Fungsi untuk menambah efek interaktif pada kartu saat di-hover
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        // Efek saat kursor masuk (mouse enter)
        card.addEventListener('mouseenter', function() {
            // Mengubah style kartu saat di-hover (bisa ditambahkan style lain di CSS)
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 15px rgba(0,0,0,0.2)';
            this.style.transition = 'transform 0.3s, box-shadow 0.3s';
        });

        // Efek saat kursor keluar (mouse leave)
        card.addEventListener('mouseleave', function() {
            // Mengembalikan style kartu ke kondisi awal
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        });
    });

    // 2. Efek Fade-in untuk Card Container (Rekomendasi Sayuran)
    const cardContainer = document.querySelector('.card-container');
    if (cardContainer) {
        // Set awal: sembunyikan container (gunakan CSS property opacity)
        cardContainer.style.opacity = '0';
        // Tampilkan container setelah sedikit jeda
        setTimeout(() => {
            cardContainer.style.transition = 'opacity 1s ease-in';
            cardContainer.style.opacity = '1';
        }, 300); // Jeda 300ms
    }

    // 3. Menampilkan pesan sapaan di konsol
    console.log("Website SayurSehat.id berhasil dimuat! Selamat Mencoba Fitur Interaktif.");

    // Tambahan: Contoh interaksi sederhana untuk tombol "Mulai Rekomendasi"
    const btnRekomendasi = document.querySelector('.hero-text .btn');
    if (btnRekomendasi) {
        btnRekomendasi.addEventListener('click', function(event) {
            // Menampilkan alert saat tombol diklik
            alert('Anda akan diarahkan ke halaman rekomendasi sayuran. Selamat memilih!');
            // Jika Anda ingin mencegah perpindahan halaman, gunakan event.preventDefault() di sini:
            // event.preventDefault();
        });
    }

    let keranjang = JSON.parse(localStorage.getItem("keranjangSayur")) || [];

function tambahKeranjang(namaSayur) {
  keranjang.push(namaSayur);
  localStorage.setItem("keranjangSayur", JSON.stringify(keranjang));
  document.getElementById("keranjangList").innerHTML = "Keranjang: " + keranjang.join(", ");
}

function checkout() {
  document.getElementById("formContainer").style.display = "block";
}

function kirimOrder() {
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const nohp = document.getElementById("nohp").value;
  const catatan = document.getElementById("catatan").value;

  if (!nama || !alamat || !nohp) {
    alert("Harap isi data dengan lengkap");
    return;
  }

  const nomorWA = "6281228572513"; // ganti dengan nomor kamu
  const daftarSayur = keranjang.join("%0A- ");

  const pesan =
`Halo, saya ingin memesan sayuran:%0A- ${daftarSayur}
%0A
Nama: ${nama}
Alamat: ${alamat}
No HP: ${nohp}
Catatan: ${catatan}`;

  window.open(`https://wa.me/${nomorWA}?text=${pesan}`);
}


})