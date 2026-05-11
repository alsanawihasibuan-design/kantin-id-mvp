// PROTEKSI INSTAN (Mengeksekusi perlindungan sebelum halaman selesai dimuat)
const userRole = localStorage.getItem('userRole');

// Jika belum login, tendang ke halaman Login
if (!userRole) {
    window.location.replace('../login/index.html');
} 
// Jika yang mencoba masuk adalah Worker, tendang ke Dashboard
else if (userRole === 'worker') {
    alert("Akses Terlarang! Halaman Monitor ini khusus untuk Customer.");
    // Menggunakan .replace() agar tidak meninggalkan jejak di History browser
    window.location.replace('../dashboard/index.html');
}

/**
 * Fungsi untuk mempermudah navigasi antar folder halaman.
 * @param {string} pageName - Nama folder tujuan (misal: 'menu', 'profile', 'login')
 */
function navigateTo(pageName) {
    window.location.href = `../${pageName}/index.html`;
}