const app = require('./app');
const connectDB = require('./config/db');
const colors = require('colors');

// 1. Connect to the Database
connectDB();

const PORT = process.env.PORT || 5000;

// 2. Start the Server
const server = app.listen(PORT, () => {
    console.log(
        `🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
            .yellow.bold
    );
});

// 3. Handle Global Unhandled Rejections
// This catches things like wrong DB passwords or connection timeouts
process.on('unhandledRejection', (err, promise) => {
    console.log(`❌ Unhandled Rejection: ${err.message}`.red.bold);
    
    // Close server & exit process with failure (1)
    server.close(() => process.exit(1));
});