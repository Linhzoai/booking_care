const db = require("../../models/index");

const getUser = ()=>{
    return new Promise(async (resolve, reject) =>{
        try{
            const data = await db.User.findAll({raw:true});
            resolve(data);
        }
        catch(e){
            reject(e);
        }
    })
}

const createUser = (data) =>{
    return new Promise(async (resolve,reject)=>{
        try{
            await db.User.create(data);
            resolve(true);
        }
        catch(e){
            reject(e);
        }
    })
}

const deleteUser =(data) =>{
    return new Promise(async (resolve, reject) =>{
        try{
            await db.User.destroy({
                where:data
            })
            resolve(true);
        }
        catch(e){
            reject(e);
        }
    })
}
const updateUser = (id, data) =>{
    return new Promise(async(resolve, reject)=>{
        try{
            await db.User.update(data, {where:{id:id}});
            resolve(true);
        }
        catch(e){
            reject(e);
        }
    })
}

const getUserById = (id)=>{
    return new Promise(async (resolve, reject) =>{
        try{
            const data = await db.User.findByPk(id, {raw:true});
            resolve(data);
        }
        catch(e){
            reject(e);
        }
    })
}

const storeUser = (data) =>{
    return new Promise (async (resolve, reject) => {
        try{
            await db.User.create(data);
            resolve(true);
        }
        catch(e){
            reject(e);
        }
    })
}
module.exports = {
    getUser,
    createUser,
    deleteUser,
    updateUser,
    getUserById,
    storeUser
}