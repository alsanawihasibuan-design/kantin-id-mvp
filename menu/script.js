// Mengambil role dari LocalStorage
const userRole = localStorage.getItem('userRole') || 'worker';

// State produk: Diperbarui untuk ke-17 menu yang ada di folder assets
const products = {
    1: { title: 'FOOD 1', price: 21, qty: 0, image: '../assets/food1.jpg' },
    2: { title: 'FOOD 2', price: 16, qty: 2, image: '../assets/food2.jpg' },
    3: { title: 'FOOD 3', price: 23, qty: 0, image: '../assets/food3.avif' },
    4: { title: 'FOOD 4', price: 19, qty: 0, image: '../assets/food4.jpg' },
    5: { title: 'FOOD 5', price: 25, qty: 0, image: '../assets/food5.jpg' },
    6: { title: 'FOOD 6', price: 18, qty: 0, image: '../assets/food6.avif' },
    7: { title: 'FOOD 7', price: 27, qty: 0, image: '../assets/food7.png' },
    8: { title: 'FOOD 8', price: 24, qty: 0, image: '../assets/food8.jpg' },
    9: { title: 'FOOD 9', price: 15, qty: 0, image: '../assets/food9.jpg' },
    10: { title: 'FOOD 10', price: 22, qty: 0, image: '../assets/food10.png' },
    11: { title: 'FOOD 11', price: 20, qty: 0, image: '../assets/food11.webp' },
    12: { title: 'DRINK 1', price: 12, qty: 0, image: '../assets/drink1.jpg' },
    13: { title: 'DRINK 2', price: 14, qty: 0, image: '../assets/drink2.webp' },
    14: { title: 'DRINK 3', price: 10, qty: 0, image: '../assets/drink3.avif' },
    15: { title: 'DRINK 4', price: 15, qty: 0, image: '../assets/drink4.webp' },
    16: { title: 'DRINK 5', price: 18, qty: 0, image: '../assets/drink5.avif' },
    17: { title: 'SNACK 1', price: 8, qty: 0, image: '../assets/snack1.jpg' }
};

// Event saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    updateCartUI();
    setDynamicNavIcon();
});

// Fungsi untuk mengganti ikon tengah berdasarkan Role
function setDynamicNavIcon() {
    const navCenterIcon = document.getElementById('nav-center-icon');
    if (navCenterIcon) {
        if (userRole === 'worker') {
            navCenterIcon.className = 'ph-fill ph-chart-bar text-4xl mb-1 mt-1 md:m-0 md:text-3xl';
        } else {
            navCenterIcon.className = 'ph-fill ph-monitor text-4xl mb-1 mt-1 md:m-0 md:text-3xl';
        }
    }
}

function goToDashboardOrMonitor() {
    if (userRole === 'worker') {
        window.location.href = '../dashboard/index.html'; 
    } else {
        window.location.href = '../monitor/index.html'; 
    }
}

// Fungsi menambah/mengurangi keranjang
function updateCart(id, change) {
    let newQty = products[id].qty + change;
    if(newQty >= 0) {
        products[id].qty = newQty;
        updateCartUI(); 
    }
}

// Fungsi memperbarui UI keranjang (Tombol Menu + Sidebar Cart)
function updateCartUI() {
    let totalItems = 0;
    let totalPrice = 0;
    let desktopCartHTML = ''; 

    for(let id in products) {
        const item = products[id];
        
        // 1. UPDATE KARTU MENU
        document.getElementById('qty-' + id).innerText = item.qty;
        const card = document.getElementById('card-' + id);
        const plusBtn = document.getElementById('btn-plus-' + id);

        if(item.qty > 0) {
            plusBtn.classList.remove('bg-gray-500');
            plusBtn.classList.add('bg-goldMain');
            card.classList.remove('border-transparent');
            card.classList.add('border-goldMain');
            
            // 2. RAKIT HTML KERANJANG
            const itemTotal = item.qty * item.price;
            desktopCartHTML += `
                <div class="flex justify-between items-center bg-transparent py-3 border-b border-gray-600/50 last:border-0 first:pt-0">
                    <div class="flex gap-4 items-center">
                        <div class="w-12 h-12 bg-cardBg rounded-lg overflow-hidden shrink-0 shadow-sm border border-gray-600/30">
                            <img src="${item.image}" class="w-full h-full object-cover opacity-70">
                        </div>
                        <div>
                            <h4 class="font-bold text-sm tracking-wide text-white">${item.title}</h4>
                            <p class="text-[11px] text-textMuted">${item.price}k x ${item.qty}</p>
                        </div>
                    </div>
                    <span class="font-bold text-base text-white">${itemTotal}<span class="text-xs font-normal text-textMuted">k</span></span>
                </div>
            `;
        } else {
            plusBtn.classList.add('bg-gray-500');
            plusBtn.classList.remove('bg-goldMain');
            card.classList.add('border-transparent');
            card.classList.remove('border-goldMain');
        }

        totalItems += item.qty;
        totalPrice += (item.qty * item.price);
    }

    // 3. RENDER KERANJANG DESKTOP
    const cartContainer = document.getElementById('cart-items-desktop');
    if(totalItems === 0) {
        cartContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center text-textMuted opacity-40 mt-16 space-y-3">
                <i class="ph ph-shopping-cart text-5xl"></i>
                <p class="text-sm tracking-wide font-medium">Keranjang masih kosong</p>
            </div>
        `;
    } else {
        cartContainer.innerHTML = desktopCartHTML;
    }

    // 4. UPDATE TOTAL HARGA & ITEM
    document.getElementById('cart-total-items-mobile').innerText = totalItems;
    document.getElementById('cart-total-price-mobile').innerText = totalPrice;
    
    document.getElementById('cart-total-items-desktop').innerText = totalItems;
    document.getElementById('cart-total-price-desktop').innerText = totalPrice;
}

function confirmOrder() {
    const totalItems = parseInt(document.getElementById('cart-total-items-mobile').innerText);
    if(totalItems === 0) {
        alert("Silakan pilih menu terlebih dahulu.");
    } else {
        alert("Pesanan berhasil dikonfirmasi! Anda akan diarahkan ke layar Monitor.");
        window.location.href = '../monitor/index.html';
    }
}