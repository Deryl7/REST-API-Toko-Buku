const validateBook = (req, res, next) => {
    const { title, author } = req.body;
    
    if (!title || !author) {
        return res.status(400).json({
            error: 'Validasi gagal',
            message: 'Field title dan author wajib diisi'
        });
    }
    
    if (typeof title !== 'string' || typeof author !== 'string') {
        return res.status(400).json({
            error: 'Validasi gagal',
            message: 'Field title dan author harus berupa string'
        });
    }
    
    if (title.trim() === '' || author.trim() === '') {
        return res.status(400).json({
            error: 'Validasi gagal',
            message: 'Field title dan author tidak boleh kosong'
        });
    }
    
    next();
};

module.exports = validateBook;
