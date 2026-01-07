const { getUser, createUser, updateUser, deleteUser } = require("../../helper/server");
const { hashPassword } = require("../../helper/helper_fuction");
class APIController {
  getUser = async (req, res) => {
    const data = await getUser();
    return res.status(200).json(data);
  };
  storeUser = async (req, res) => {
    try {
      let data = req.body;
      data.password = await hashPassword(data.password);
      data.image = req.file.filename;
      await createUser(data);
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log("Error creating user:", error);
      return res.status(500).json({ error: error.message });
    }
  };
  updateUser = async (req, res) => {
    try {
      let data = req.body;
      if(req.file){
        data.image = req.file.filename;
      }
      await updateUser(req.params.id,data);
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log("Error updating user:", error);
      return res.status(500).json({ error: error.message });
    }
  };
 
  deleteUser= async (req,res) =>{
    try{
      const data = {
        id :req.params.id,
      }

      await deleteUser(data);
      return res.status(200).json({ message: `delete user success ${data.id}` });
    }
    catch(e){
      console.log("Error deleting user:", e);
      return res.status(500).json({ error: e.message });
    }
  }
}

module.exports = new APIController();