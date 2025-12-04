// src/js/footer.js

window.initFooterScripts = function() {
    console.log("Footer đã tải xong, đang khởi tạo sự kiện...");

    // 1. BACK TO TOP (Đã chuyển sang trái)
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { 
                // Hiện nút
                backToTopBtn.classList.remove('opacity-0', 'invisible', 'translate-y-4'); 
            } else { 
                // Ẩn nút
                backToTopBtn.classList.add('opacity-0', 'invisible', 'translate-y-4'); 
            }
        });
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 2. CHAT WIDGET (Sửa lỗi click)
    const chatToggleButton = document.getElementById('chatToggleButton');
    const chatMenuCloseBtn = document.getElementById('chatMenuCloseBtn');
    const chatMenu = document.getElementById('chatMenu');
    
    if (chatToggleButton && chatMenuCloseBtn && chatMenu) {
        
        // Hàm bật/tắt chat
        function toggleChat(show) {
            if (show) {
                // Ẩn nút tròn, hiện menu
                chatToggleButton.classList.add('opacity-0', 'invisible', 'scale-90');
                chatMenu.classList.remove('opacity-0', 'invisible', 'translate-y-5', 'scale-95');
            } else {
                // Hiện nút tròn, ẩn menu
                chatToggleButton.classList.remove('opacity-0', 'invisible', 'scale-90');
                chatMenu.classList.add('opacity-0', 'invisible', 'translate-y-5', 'scale-95');
            }
        }
        
        chatToggleButton.onclick = () => toggleChat(true);
        chatMenuCloseBtn.onclick = () => toggleChat(false);
    }

    // 3. PARTNER SLIDER (Khởi tạo Swiper)
    // Kiểm tra xem thư viện Swiper đã load chưa trước khi chạy
    if (typeof Swiper !== 'undefined') {
        const partnerSwiper = new Swiper('.partner-swiper', {
            loop: true,
            grabCursor: true,
            spaceBetween: 20,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: { slidesPerView: 2, spaceBetween: 15 },
                768: { slidesPerView: 4, spaceBetween: 20 },
                1200: { slidesPerView: 6, spaceBetween: 30 }
            }
        });
    }

    // // 4. GLOBAL LOGIN MODAL LOGIC
    // const modalOverlay = document.getElementById('global-login-required-modal');
    // const cartLinks = document.querySelectorAll('a[href*="cart.html"], a[href*="gio-hang"]');
    // // Giả lập chưa đăng nhập
    // const isUserLoggedIn = false; 

    // if (modalOverlay && cartLinks.length > 0 && !isUserLoggedIn) {
    //     const closeModal = () => {
    //         modalOverlay.classList.remove('flex', 'opacity-100'); // Flex để hiển thị
    //         modalOverlay.classList.add('hidden', 'opacity-0');
    //     };
    //     const openModal = () => {
    //         modalOverlay.classList.remove('hidden', 'opacity-0');
    //         modalOverlay.classList.add('flex', 'opacity-100');
    //     };

    //     cartLinks.forEach(link => {
    //         link.addEventListener('click', function(event) {
    //             event.preventDefault();
    //             openModal();
    //         });
    //     });

    //     const closeBtn = modalOverlay.querySelector('.global-login-modal-close-btn');
    //     if(closeBtn) closeBtn.addEventListener('click', closeModal);
        
    //     modalOverlay.addEventListener('click', (e) => {
    //         if (e.target === modalOverlay) closeModal();
    //     });
    // }
};