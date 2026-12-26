    const API_URL = 'http://localhost:5000/api';

    const api = {
    // Get token from localStorage
    getToken: () => localStorage.getItem('token'),

    // Headers with auth
    headers: () => ({
        'Content-Type': 'application/json',
        ...(api.getToken() && { Authorization: `Bearer ${api.getToken()}` })
    }),

    // Generic request
    request: async (endpoint, options = {}) => {
        const response = await fetch(`${API_URL}${endpoint}`, {
        headers: api.headers(),
        ...options
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Request failed');
        return data;
    },

    // GET
    get: (endpoint) => api.request(endpoint),

    // POST
    post: (endpoint, body) => api.request(endpoint, {
        method: 'POST',
        body: JSON.stringify(body)
    }),

    // PUT
    put: (endpoint, body) => api.request(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body)
    }),

    // DELETE
    delete: (endpoint) => api.request(endpoint, { method: 'DELETE' })
    };

    export default api;
