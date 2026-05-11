function showToast(message, isSuccess = false) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    
    if(isSuccess) {
        toastMsg.innerHTML = message + ' <i class="ph-fill ph-check-circle text-green-500 text-lg"></i>';
    } else {
        toastMsg.innerHTML = message + ' <i class="ph ph-spinner animate-spin text-goldMain"></i>';
    }
    
    toast.classList.remove('hidden');
    toast.classList.add('toast-enter');

    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('toast-enter');
    }, 2500);
}

function handleSignUp() {
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const errorMsg = document.getElementById('error-msg');

    errorMsg.classList.add('hidden');

    if (!username || !password || !confirm) {
        errorMsg.innerText = "Semua kolom harus diisi!";
        errorMsg.classList.remove('hidden');
        return;
    }

    if (password !== confirm) {
        errorMsg.innerText = "Password tidak cocok!";
        errorMsg.classList.remove('hidden');
        return;
    }

    showToast('Akun berhasil dibuat!', true);
    setTimeout(() => {
        window.location.href = '../login/index.html';
    }, 2000);
}

function goToLogin() {
    showToast('Membuka halaman Login...');
    setTimeout(() => {
        window.location.href = '../login/index.html';
    }, 1000);
}