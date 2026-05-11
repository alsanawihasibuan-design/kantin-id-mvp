// PROTEKSI DASAR: Cegah akses jika belum login
const userRole = localStorage.getItem('userRole');

if (!userRole) {
    window.location.replace('../login/index.html');
}

// Menjalankan layout sesuai Role saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    applyRoleLayout(userRole);
});

// FUNGSI UTAMA: Mengganti Blok Tampilan
function applyRoleLayout(role) {
    const workerView = document.getElementById('worker-view');
    const customerView = document.getElementById('customer-view');
    const navCenterIcon = document.getElementById('nav-center-icon');

    if (role === 'worker') {
        // Tampilkan Blok Khusus Worker, Sembunyikan Customer
        workerView.classList.remove('hidden');
        customerView.classList.add('hidden');
        
        // Ubah Ikon Navigasi Tengah jadi Dashboard
        if (navCenterIcon) navCenterIcon.className = 'ph-fill ph-chart-bar text-4xl mb-1 mt-1 md:m-0 md:text-3xl';
    } else {
        // Tampilkan Blok Khusus Customer, Sembunyikan Worker
        customerView.classList.remove('hidden');
        workerView.classList.add('hidden');
        
        // Ubah Ikon Navigasi Tengah jadi Monitor
        if (navCenterIcon) navCenterIcon.className = 'ph-fill ph-monitor text-4xl mb-1 mt-1 md:m-0 md:text-3xl';
    }
}

// Fungsi Navigasi Cerdas
function goToDashboardOrMonitor() {
    if (userRole === 'worker') {
        window.location.href = '../dashboard/index.html';
    } else {
        window.location.href = '../monitor/index.html';
    }
}

// Fungsi Bantuan Navigasi
function navigateTo(pageName) {
    window.location.href = `../${pageName}/index.html`;
}

// FUNGSI PREVIEW: Untuk Anda mengetes perubahan langsung dari tombol atas
function setPreviewRole(role) {
    localStorage.setItem('userRole', role); // Ubah role sementara di localstorage
    applyRoleLayout(role); // Panggil fungsi ganti layout
}

// Fungsi Logout
function handleLogout() {
    localStorage.removeItem('userRole'); // Hapus sesi
    window.location.href = '../login/index.html';
}