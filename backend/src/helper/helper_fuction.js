const bcrypt = require("bcrypt");
const saltRounds = 10;
module.exports = {
  sum: (a,b) => a+b,
  eq: (a, b) => a === b,
  imageFilter: (req, file, cb) => {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error("Only images files are allowed!"), false);
    }
    cb(null, true);
  },
  hashPassword: (password) =>{
    return new Promise( async(resolve, reject) =>{
      await bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
          reject(err);
        }
        resolve(hash);
      });
    })
  }
};
