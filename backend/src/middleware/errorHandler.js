// middleware/errorHandler.js
export function errorHandler(err, req, res, next) {
    console.error(err); // log chi tiết để debug
    res.status(500).json({ error: err.message || 'Internal Server Error' });
}

export default errorHandler;
