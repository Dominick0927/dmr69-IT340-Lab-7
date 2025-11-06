const express = require('express');
const cors = require('cors')
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/Hello MEAN Stack!', (_req, res) => {
 res.json({ message: `Hello from Express at ${new Date().toISOString()}` });
});

app.listen(3000, () => console.log('Server is running on port 3000'));
