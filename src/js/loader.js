async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error(`Không tìm thấy ${filePath}`);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;

        // --- XỬ LÝ HEADER ---
        if (elementId === 'header-placeholder') {
            const script = document.createElement('script');
            // Đảm bảo đường dẫn này đúng với cấu trúc thư mục của bạn
            script.src = '../src/js/header.js'; 
            
            script.onload = () => {
                if (window.initHeaderScripts) {
                    window.initHeaderScripts();
                }
            };
            document.body.appendChild(script);
        }

        // --- XỬ LÝ FOOTER (Thêm đoạn này để Chat Widget chạy) ---
        if (elementId === 'footer-placeholder') {
            const script = document.createElement('script');
            // Đảm bảo đường dẫn này đúng với cấu trúc thư mục của bạn
            script.src = '../src/js/footer.js'; 
            
            script.onload = () => {
                if (window.initFooterScripts) {
                    window.initFooterScripts();
                }
            };
            document.body.appendChild(script);
        }

    } catch (error) {
        console.error('Lỗi:', error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("header-placeholder", "../src/components/header.html");
    loadComponent("footer-placeholder", "../src/components/footer.html");
});