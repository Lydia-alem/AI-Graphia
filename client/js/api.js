const API_BASE_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') 
    ? (window.location.port === '5000' ? '/api' : 'http://localhost:5000/api')
    : (window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api');

const api = {
    async post(endpoint, data, isFormData = false) {
        return this.request('POST', endpoint, data, isFormData);
    },

    async put(endpoint, data, isFormData = false) {
        return this.request('PUT', endpoint, data, isFormData);
    },

    async get(endpoint) {
        return this.request('GET', endpoint);
    },

    async request(method, endpoint, data, isFormData = false) {
        const headers = {};
        const token = localStorage.getItem('token');
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        if (!isFormData) {
            headers['Content-Type'] = 'application/json';
        }

        const options = {
            method: method,
            headers: headers
        };

        if (method !== 'GET' && data) {
            options.body = isFormData ? data : JSON.stringify(data);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || 'Something went wrong');
            }
            return result;
        } else {
            const text = await response.text();
            throw new Error(`Server returned non-JSON response: ${text.substring(0, 100)}...`);
        }
    }
};

function checkAuth() {
    const token = localStorage.getItem('token');
    const path = window.location.pathname;
    
    // Pages that DON'T need a token
    const publicPages = ['login.html', 'signup.html', 'index.html'];
    const isPublicPage = publicPages.some(page => path.includes(page)) || path === '/' || path === '';

    if (!token && !isPublicPage) {
        console.log('No token found, redirecting to login...');
        window.location.href = 'login.html';
    }
}

document.addEventListener('DOMContentLoaded', checkAuth);
