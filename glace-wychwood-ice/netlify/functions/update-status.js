const fs = require('fs');
const path = require('path');

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ message: 'Method Not Allowed' })
        };
    }

    try {
        const { status, message } = JSON.parse(event.body);

        // Validate input
        if (!status || !['open', 'closed'].includes(status)) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: 'Invalid status value' })
            };
        }

        // Prepare the new status data
        const statusData = {
            status,
            message: message || '',
            lastUpdated: new Date().toISOString()
        };

        // Update the status.json file
        const statusFilePath = path.join(process.cwd(), 'status.json');
        fs.writeFileSync(statusFilePath, JSON.stringify(statusData, null, 2));

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                message: 'Status updated successfully',
                data: statusData
            })
        };
    } catch (error) {
        console.error('Error updating status:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Internal Server Error: ' + error.message })
        };
    }
};
