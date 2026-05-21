document.addEventListener('DOMContentLoaded', () => {
    const whatsappBtns = document.querySelectorAll('.btn-whatsapp');
    const toast = document.getElementById('notification-toast');
    let toastTimeout;

    whatsappBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Button ka default click action rok dein taaki pehle notification dikh sake
            e.preventDefault();
            
            // CSS transition trigger karne ke liye 'show' class lagayein
            toast.classList.add('show');
            
            // Agar lagatar click kiya jaye toh pichle timer ko reset karein
            clearTimeout(toastTimeout);
            
            // 3.5 seconds baad toast ko wapas hide kar de
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 3500);

            // Button ka actual link aur target nikaalein
            const url = btn.getAttribute('href');
            const target = btn.getAttribute('target');

            // Agar link valid hai (sirf '#' nahi hai), toh 1.5 seconds baad open karein
            if (url && url !== '#') {
                setTimeout(() => {
                    if (target === '_blank') {
                        window.open(url, '_blank');
                    } else {
                        window.location.href = url;
                    }
                }, 1500); 
            }
        });
    });

    // Show All functionality
    const showAllBtn = document.getElementById('show-all-btn');
    const hiddenProducts = document.querySelectorAll('.product-card.hidden');

    if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
            hiddenProducts.forEach(product => {
                product.classList.remove('hidden');
                product.style.animation = 'fadeIn 0.5s ease forwards';
            });
            showAllBtn.parentElement.style.display = 'none'; // Hide button container after click
        });
    }

    // Catalog link click par saare products dikhana
    const catalogLink = document.querySelector('a[href="#catalog"]');
    if (catalogLink && showAllBtn) {
        catalogLink.addEventListener('click', () => {
            // Agar products hidden hain, toh button click trigger karo
            showAllBtn.click();
        });
    }
});
