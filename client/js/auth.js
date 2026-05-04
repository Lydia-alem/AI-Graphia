document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorEl = document.getElementById('loginError');
            const btn = document.getElementById('loginBtn');

            try {
                btn.disabled = true;
                btn.innerText = 'Wait a second...';
                
                const data = await api.post('/auth/login', { email, password });
                
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', data.username);
                
                window.location.href = 'dashboard.html';
            } catch (err) {
                errorEl.innerText = err.message;
                btn.disabled = false;
                btn.innerText = "Let's Go!";
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorEl = document.getElementById('signupError');
            const btn = document.getElementById('signupBtn');

            try {
                btn.disabled = true;
                btn.innerText = 'Creating account...';
                
                const data = await api.post('/auth/signup', { username, email, password });
                
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', data.username);
                
                window.location.href = 'dashboard.html';
            } catch (err) {
                errorEl.innerText = err.message;
                btn.disabled = false;
                btn.innerText = "Start Adventure!";
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.href = 'index.html';
        });
    }
});
