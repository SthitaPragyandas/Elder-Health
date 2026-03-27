// Elder Health Management Scripts - Mock Auth & Data

// Mock elder data for dashboard
const mockElderData = {
    id: 'ELD-001',
    name: 'John Doe',
    age: '78 years',
    bloodPressure: '120/80 mmHg',
    heartRate: '72 bpm',
    glucose: '110 mg/dL'
};

// Check if authenticated on load
document.addEventListener('DOMContentLoaded', function() {
    const isAuthenticated = localStorage.getItem('elderHealthAuth') === 'true';
    const currentPath = window.location.pathname.split('/').pop();

    if (currentPath === 'dashboard.html') {
        if (!isAuthenticated) {
            window.location.href = 'auth.html';
            return;
        }
        loadDashboard();
    } else if (currentPath === 'auth.html') {
        if (isAuthenticated) {
            window.location.href = 'dashboard.html';
        }
    }

    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageEl = document.getElementById('message');

            // Mock authentication - any non-empty credentials work
            if (email && password) {
                localStorage.setItem('elderHealthAuth', 'true');
                messageEl.textContent = 'Login successful! Redirecting...';
                messageEl.style.color = 'green';
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                messageEl.textContent = 'Please enter email and password.';
                messageEl.style.color = 'red';
            }
        });
    }

    // Logout handler
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('elderHealthAuth');
            window.location.href = 'auth.html';
        });
    }
});

function loadDashboard() {
    Object.keys(mockElderData).forEach(key => {
        const el = document.getElementById(key);
        if (el) {
            el.textContent = mockElderData[key];
        }
    });
}
