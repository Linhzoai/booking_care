const { getUser, getUserById, updateUser,deleteUser,storeUser } = require("../../helper/server");
class homeController {
  getHomePage = async (req, res) => {
    try {
      const users = await getUser();
      res.render("users/list-user", { users });
    } catch (error) {
      console.log(error);
    }
  };
  createUser = async (req, res) => {
    res.render("users/create-user");
  };
  updateUser = async (req, res) => {
    const userId = req.params.userId;
    const user = await getUserById(userId);
    res.render("users/update-user", { user });
  };
   updateUserPost = async (req,res)=>{
    try {
        const userId = req.params.userId;
        let data =req.body;
        if(req.file){
          data.image = req.file.filename;
        }
        await updateUser(userId,data);
        res.redirect("/");
    } catch (error) {
        console.log(error);
    }
  }
  deleteUser = async (req, res) =>{
    try{
      const data = {
        id: req.params.userId,
      }
      await deleteUser(data);
      res.redirect("/");
    }
    catch(e){
      console.log(e);
    }
  }
  storeUser = async (req,res) => {
    try{
      let data = req.body;
      if(req.file){
        data.image = req.file.filename;
      };
      await storeUser(data);
      res.redirect("/");
    }
    catch(e){
      console.log(e);
    }
  }
}
module.exports = new homeController();
