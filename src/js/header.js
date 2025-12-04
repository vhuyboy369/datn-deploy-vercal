// Hàm này sẽ được gọi TỰ ĐỘNG sau khi loader.js tải xong Header
// (Bạn cần thêm dòng window.initHeaderScripts() vào loader.js - xem bước 3 bên dưới)

window.initHeaderScripts = function() {
    //console.log("Header đã tải xong, đang khởi tạo sự kiện...");

    // 1. Mobile Menu Logic
    const trigger = document.getElementById('mobile-menu-trigger');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-menu-drawer');
    const overlay = document.getElementById('mobile-menu-overlay');
    const body = document.body;

    function toggleMenu(show) {
        if (!drawer || !overlay) return; // Kiểm tra nếu phần tử tồn tại
        
        if (show) {
            drawer.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden', 'opacity-0');
            body.classList.add('overflow-hidden'); 
        } else {
            drawer.classList.add('-translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => {
                if(drawer.classList.contains('-translate-x-full')) {
                    overlay.classList.add('hidden');
                }
            }, 300);
            body.classList.remove('overflow-hidden');
        }
    }

    if (trigger) trigger.onclick = () => toggleMenu(true);
    if (closeBtn) closeBtn.onclick = () => toggleMenu(false);
    if (overlay) overlay.onclick = () => toggleMenu(false);

    // 2. Mobile Accordion Logic (Menu con)
    const submenuTriggers = document.querySelectorAll('.mobile-submenu-trigger');
    submenuTriggers.forEach(btn => {
        btn.onclick = function() {
            const submenu = this.nextElementSibling;
            const icon = this.querySelector('.bi-chevron-down');
            
            if (submenu.classList.contains('hidden')) {
                submenu.classList.remove('hidden');
                icon.style.transform = 'rotate(180deg)';
            } else {
                submenu.classList.add('hidden');
                icon.style.transform = 'rotate(0deg)';
            }
        };
    });
};