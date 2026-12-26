const dotenv = require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express')
const swaggerJSDoc = require('swagger-jsdoc')

// Declare routes
const userRoute = require('./routes/userRoute');
const roleRoute = require('./routes/roleRoute');
const permissionRoute = require('./routes/permissionRoute');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000; 

const errorHandle = require('./middleware/errorHandle');

// Expose API Document with swagger
const swaggerDoc = require('./swagger-output.json');


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.use('/api/users', userRoute);
app.use('/api/roles', roleRoute);
app.use('/api/permissions', permissionRoute);

// handle exception
app.use(errorHandle);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});