const { version } = require('react')

const swaggerAutoGen = require('swagger-autogen')({openapi: '3.0.0'})

const PORT = process.env.PORT || 3000; 

const doc = {
    info:{ 
        title: 'My Node API learing',
        version: '1.0.0',
    },
    servers:[
        {
            url : `http://localhost:${PORT}`
        }
    ],
};

swaggerAutoGen('./swagger-output.json', ['./app.js'], doc);
