document.addEventListener('DOMContentLoaded', async () => {
    const profileForm = document.getElementById('profileForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const messageEl = document.getElementById('messageEl');
    const saveBtn = document.getElementById('saveBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    // Load current user data
    try {
        const user = await api.get('/auth/me');
        usernameInput.value = user.username;
        emailInput.value = user.email;
    } catch (err) {
        console.error('Profile fetch failed:', err);
        // If it's a 401, then we definitely need to login
        alert('Session expired or error: ' + err.message);
        window.location.href = 'login.html';
    }

    if (profileForm) {
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const username = usernameInput.value;
            const email = emailInput.value;
            const password = passwordInput.value;

            try {
                saveBtn.disabled = true;
                saveBtn.innerText = 'Saving...';
                messageEl.innerText = '';
                
                const updateData = { username, email };
                if (password) updateData.password = password;

                const response = await api.put('/auth/profile', updateData);
                
                // Update local storage username in case it changed
                localStorage.setItem('username', response.username);
                
                messageEl.style.color = '#2ed573';
                messageEl.innerText = 'Profile updated successfully! 🎉';
                
                if (password) passwordInput.value = ''; // clear password field
            } catch (err) {
                messageEl.style.color = '#ff4757';
                messageEl.innerText = err.message;
            } finally {
                saveBtn.disabled = false;
                saveBtn.innerText = 'Save Changes ✨';
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.clear();
            window.location.href = 'index.html';
        });
    }
});

// Update the api helper slightly to support PUT if needed, 
// but since I used POST for profile update in controller logic (oops, I'll fix controller to be PUT or just use POST)
// Let's check what I did in routes... I used PUT.
// So I should update api.js to support PUT or just use POST for simplicity.
// I'll update api.js to support any method.
