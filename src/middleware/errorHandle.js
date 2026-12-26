const ApiResponse = require("../utils/ApiResponse");


const prismaError = {
    P2002: [409, 'The value is already exist'],
    P2003: [400, 'Relate record not exist'],
    P2025: [404, 'Record Not found']
}
const errorHandle = (err, req, res, next) => {
    console.error(err);

    if(err.code == 'ZodError'){
        const error = err.issues.map(i => `${i.path.join('.')}: ${i.message}`).join(', ');
        return ApiResponse.sendError(res, 400, 'Validation failed', error);
    }

    if (err.name === 'PrismaClientValidationError') {
        return ApiResponse.sendError(res, 400, 'Invalid data. Check your fields and types');
    }

    if(prismaError[err.code]){
        return ApiResponse.sendError(res, ...prismaError[err.code])
    }

    const status = err.status || 500;
    const message = status < 500 ? err.message : 'Someting went wrong';
    ApiResponse.sendError(res, status, message)
}
module.exports = errorHandle;