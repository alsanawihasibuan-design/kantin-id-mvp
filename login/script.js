function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    
    toastMsg.innerHTML = message + ' <i class="ph ph-spinner animate-spin text-goldMain"></i>';
    toast.classList.remove('hidden');
    toast.classList.add('toast-enter');

    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('toast-enter');
    }, 2000);
}

function handleLogin(role) {
    // Role disimpan di sini, ini adalah kunci untuk navigasi halaman lain nanti!
    localStorage.setItem('userRole', role);
    
    if (role === 'worker') {
        showToast('Masuk sebagai Worker...');
        setTimeout(() => {
            window.location.href = '../dashboard/index.html';
        }, 1500);
    } else if (role === 'customer') {
        showToast('Masuk sebagai Customer...');
        setTimeout(() => {
            window.location.href = '../menu/index.html';
        }, 1500);
    }
}

function handleRegister() {
    showToast('Menuju halaman pendaftaran...');
    setTimeout(() => {
        window.location.href = '../register/index.html';
    }, 1500);
}