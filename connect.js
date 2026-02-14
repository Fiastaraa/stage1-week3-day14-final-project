const https = require('https');

const url = 'https://stage1-final-project.vercel.app/';

console.log(`Connecting to ${url}...`);

https.get(url, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    console.log(`Headers:`, res.headers);
    
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('\n--- Response Data (first 1000 characters) ---');
        console.log(data.substring(0, 1000));
        console.log('\n--- Connection Successful ---');
        console.log(`Total data received: ${data.length} characters`);
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
