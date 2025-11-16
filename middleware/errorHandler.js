const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.message);
    console.error('Stack:', err.stack);
    
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'Terjadi kesalahan pada server'
    });
};

module.exports = errorHandler;
