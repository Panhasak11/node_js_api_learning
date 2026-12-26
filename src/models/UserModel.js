const z = require('zod');

const createUserDto = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(3),
    roleId: z.coerce.number().int().positive(),
})

const userRespone = z.object({  
    name: z.string().min(1),
    email: z.email(),
    roleId: z.coerce.number().int().positive(),
})

const updateUserDto = z.object({
    id: z.coerce.number().int().positive(),
    name: z.string().min(1),
    email: z.email().optional(),
    roleId: z.coerce.number().int().positive(),
})


module.exports = {createUserDto, updateUserDto, userRespone};