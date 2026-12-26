class ApiResponse{

    static sendSuccess = (res, schema, data, message = 'Success', status = 200) => {
        const toResponse = (item) =>{
            const result = schema.safeParse(item);
            if(!result.success) throw new Error(result.error.message);
            return result.data;
        };
        res.status(status).json({
            success: true,
            message,
            data: Array.isArray(data) ? data.map(toResponse) : toResponse(data),
        })
    }
    
    static sendError = (res, status, message, error = []) =>{
        res.status(status).json({
            success: false,
            message,
            error
        })
    };

}

module.exports = ApiResponse;