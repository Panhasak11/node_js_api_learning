
const prisma = require('../lib/prisma');
const {createUserDto, userRespone, updateUserDto} = require('../models/UserModel');
const ApiResponse = require('../utils/ApiResponse');

const getAllUsers = async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
};

const createUser = async(req, res) => {
    const data = createUserDto.parse(req.body);
    const user = await prisma.user.create({data});

    return ApiResponse.sendSuccess(res, userRespone, user, 'User created successfully', 201 );
}

const getById = async (req, res) =>{
    const {id} = req.params;
    const user = await prisma.user.findUnique({
        where: {id: parseInt(id)},
    });
    // throw error if user not found 
    if(!user) throw new AppError('User not found', 404);

    return ApiResponse.sendSuccess(res, userRespone, user, 200)
};

const updateUser = async (req, res) => {

    const data = updateUserDto.parse(req.body);

    const findUser = await prisma.user.findUnique({ where: {id: parseInt(data.id)} });
    if(!findUser){
        return sendError(res, 404, "User not forund");
    }
    const user = await prisma.user.update({
        where: {id: parseInt(data.id)},
        data: data,
    })
    return ApiResponse.sendSuccess(res, userRespone, user, 'Updated Successfully');
};

const deleteUser = async (req, res) => {
    const {id} = req.params;
    findUser = await prisma.user.findUnique({ where: {id: parseInt(id)} });
    if(!findUser){
        return ApiResponse.sendError(res, "User not forund", 404);
    }
    await prisma.user.delete({ where: {id: parseInt(id)} });
    return ApiResponse.sendSuccess(res,'Deleted Successfully');

}



module.exports = { getAllUsers, createUser, getById, updateUser, deleteUser };