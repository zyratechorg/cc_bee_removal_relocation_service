/**
 * BeeSafe - Humane Bee Relocation & Safety
 * Dashboard Management System
 */

document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
});

function initSidebar() {
    const sidebar = document.getElementById('dashboard-sidebar');
    const toggle = document.getElementById('sidebar-toggle');

    if (toggle) {
        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close on link click mobile
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                sidebar.classList.remove('active');
            }
        });
    });
}

function switchTab(tabId) {
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(l => l.classList.remove('active'));
    
    // Highlight active link
    const activeLink = document.querySelector(`.sidebar-link[onclick="switchTab('${tabId}')"]`);
    if (activeLink) activeLink.classList.add('active');

    // Content Switch Logic
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
        content.classList.remove('animate-on-scroll'); // Reset animation
    });

    const activeTab = document.getElementById(`${tabId}-tab`);
    if (activeTab) {
        activeTab.style.display = 'block';
        setTimeout(() => {
            activeTab.classList.add('animate-on-scroll');
            activeTab.classList.add('active');
        }, 10);
    }

    // Optional: Smooth Scroll to top of content area
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Live tracking mock logic
setInterval(() => {
    const pins = document.querySelectorAll('.map-pin');
    pins.forEach(pin => {
        const top = parseFloat(pin.style.top);
        const left = parseFloat(pin.style.left);
        
        // Subtle drift movement
        pin.style.top = `${top + (Math.random() - 0.5) * 0.1}%`;
        pin.style.left = `${left + (Math.random() - 0.5) * 0.1}%`;
    });
}, 2000);
