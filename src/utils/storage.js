const STORAGE_KEY = 'ai_consultancy_requests';

export const saveRequest = (request) => {
    try {
        const existingRequests = getRequests();
        const newRequest = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'Pending',
            ...request
        };
        const updatedRequests = [newRequest, ...existingRequests];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRequests));
        return { success: true, data: newRequest };
    } catch (error) {
        console.error('Error saving request:', error);
        return { success: false, error: error.message };
    }
};

export const getRequests = () => {
    try {
        const requests = localStorage.getItem(STORAGE_KEY);
        return requests ? JSON.parse(requests) : [];
    } catch (error) {
        console.error('Error getting requests:', error);
        return [];
    }
};

export const deleteRequest = (id) => {
    try {
        const requests = getRequests();
        const updatedRequests = requests.filter(req => req.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRequests));
        return { success: true };
    } catch (error) {
        console.error('Error deleting request:', error);
        return { success: false, error: error.message };
    }
};
