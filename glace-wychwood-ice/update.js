// Fetch and display the current status
async function loadStatus() {
    try {
        const response = await fetch('./status.json');
        const data = await response.json();
        displayStatus(data);
    } catch (error) {
        console.error('Error loading status:', error);
        document.getElementById('status').innerHTML = '<p>Unable to load status</p>';
    }
}

function displayStatus(data) {
    const statusDiv = document.getElementById('status');
    const statusClass = data.status === 'open' ? 'open' : 'closed';
    const statusText = data.status === 'open' ? 'OPEN' : 'CLOSED';
    
    statusDiv.className = 'status ' + statusClass;
    statusDiv.innerHTML = `
        <h2>${statusText}</h2>
        <p>${data.message || 'No message'}</p>
        <small>Last updated: ${new Date(data.lastUpdated).toLocaleString()}</small>
    `;
}

// Load status when page loads and refresh every 30 seconds
document.addEventListener('DOMContentLoaded', () => {
    loadStatus();
    setInterval(loadStatus, 30000);
});
