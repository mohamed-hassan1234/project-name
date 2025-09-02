const multer = require("multer")

const storeImage =    multer.diskStorage({
    destination: (req,file,cb) =>{

        cb(null,"uploads")

    },
    filename: (req,file,cb)=>{
        cb(null,file.originalname)

    }
})

const Uploadimage = multer({
    storage:storeImage
})


module.exports =Uploadimage