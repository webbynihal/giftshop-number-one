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
                }, 1500); // 1.5 seconds ka delay jisse user ko toast padhne ka time mil jaye
            }
        });
    });
});
