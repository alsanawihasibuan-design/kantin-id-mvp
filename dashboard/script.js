// PROTEKSI INSTAN (Tidak menunggu DOM load agar UI tidak sempat berkedip)
const userRole = localStorage.getItem('userRole');

// Jika kosong atau customer, langsung tendang seketika!
if (!userRole || userRole !== 'worker') {
    alert("Akses Terlarang! Halaman ini khusus untuk Worker.");
    
    // Menggunakan .replace() agar halaman dashboard tidak masuk ke riwayat (history) "Back" browser
    window.location.replace('../monitor/index.html'); 
}

/**
 * Fungsi untuk mempermudah navigasi antar folder halaman.
 */
function navigateTo(pageName) {
    window.location.href = `../${pageName}/index.html`;
}