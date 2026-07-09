const usermodel = require("../../models/usermodel")
const bcrypt = require("bcrypt")
const StatusCodes = require("http-status-codes")
const jwt = require("jsonwebtoken")
// const { useruploads } = require("../middleware/useruplaod")
// const sendEmail = require("../middleware/sendEmail")
const Destination=require("../../models/destinationmodel")
const Contact = require("../../models/contactModel");

//registration
module.exports.registration = async (req, res) => {
    try {
        const { first_name, last_name, address, email, mobile ,password} = req.body;

        const finduser = await usermodel.findOne({ email })
        if (finduser) {
            return res.json({
                status: StatusCodes.BAD_REQUEST,
                message: "user already exist",
                success: false
            })
        }
      
        const saltRounds = 10;
        const hashpassword = await bcrypt.hash(password, saltRounds)




        const userData = {
            first_name: first_name,
            last_name: last_name,
            address: address,
            email: email,
            mobile: mobile,
            password: hashpassword,
            image: req.file?.filename || null
        }

        const adduser = await usermodel.create(userData)





        await adduser.save()
        if (adduser) {
            res.json({
                Status: StatusCodes.OK,
                success: true,
                message: "user register successfully",
                data: userData

            })


        }
        else {
            res.json({
                status: StatusCodes.BAD_REQUEST,
                success: false,
                message: "user not registered yet"
            })
        }
    } catch (error) {
        console.log("error", error)
        res.json({
            status: StatusCodes.INTERNAL_SERVER_ERROR,
            success: false,
            message: "error found"
        })
    }
}



//login


module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const findUser = await usermodel.findOne({ email ,status:true})  
        if (!findUser) {
            return res.json({
                status: StatusCodes.BAD_REQUEST,
                success: false,
                message:"User not registered"
            });

        }
        const isValidPassword = await bcrypt.compare(password, findUser.password)


        if (!isValidPassword) {
            return res.json({
                status: StatusCodes.BAD_REQUEST,
                success: false,
                message: "invalid password"
            });
        }




        const token = jwt.sign({ id: findUser._id, first_name: findUser.first_name, last_name: findUser.last_name, email: findUser.email }, process.env.JWT_SECRET, { expiresIn: '3d' });

        res.json({
            status: StatusCodes.OK,
            success: true,
            message: "user login successfully",
            data: findUser,
            token: token


        })
    } catch (error) {
        console.log("error", error)
        res.json({
            status: StatusCodes.INTERNAL_SERVER_ERROR,
            success: false,
            message: "error found"
        })
    }
}



//my profile

module.exports.myProfile = async (req, res) => {
    try {

       const { _id } = req.query

        const findUser = await usermodel.findById(_id);

        if (!findUser) {
            return res.json({
                success: false,
                message: "user not found",
                status: StatusCodes.BAD_REQUEST,
            });
        }

        const SITEURl = `${process.env.SITEURL}/uploads/users/`;
        const UserImage = SITEURl + findUser.image

        const userData = {
            _id:_id, 
            first_name: findUser.first_name,
            last_name:findUser.last_name,
            address:findUser.address,
            email: findUser.email,
            image: UserImage,
            mobile:findUser.mobile,
            password:findUser.password
        };

        return res.json({
            status: StatusCodes.OK,
            message: "user found successfully",
            success: true,
            data: userData
        });

    } catch (error) {
        console.log("error", error)
        res.json({
            status: StatusCodes.INTERNAL_SERVER_ERROR,
            success: false,
            message: "error found"
        })
    }
};






//EDIT PROFILE
module.exports.updateProfile = async (req, res) => {
    try {
        const _id = req.params.id;

        const { first_name,last_name, email ,address,mobile} = req.body;
        const SITEURL = `${process.env.SITEURL}/uploads/users/`;


        const findUser = await usermodel.findById(_id);
 
        if (!findUser) {
            return res.json({
                success: false,
                status: StatusCodes.BAD_REQUEST,
                message: "User not found"
            });
        }

        const userdata = {
            first_name:first_name,
            last_name:last_name,
            address:address,
            mobile:mobile,
            email: email,
            image: req.file?.filename
        };

        const updateProfile = await usermodel.updateOne({ _id:_id }, userdata);

        if (updateProfile) {
            res.json({
                success: true,
                status: StatusCodes.OK,
                message: "update user successfully",
                
            });
        }

    } catch (error) {
        console.log("error", error)
        res.json({
            status: StatusCodes.INTERNAL_SERVER_ERROR,
            success: false,
            message: "error found"
        })
    }
}





//change pwd
module.exports.ChangePassword = async (req, res) => {
    try {

        const { userId, oldpassword, newpassword } = req.body

        const user = await usermodel.findById(userId)
        if (!user) {
            return res.json({
                status: StatusCodes.NOT_FOUND,
                success: false,
                message: "user not found"
            })
        }



      

        const Matchpassword = await bcrypt.compare(oldpassword, user.password)
        if (!Matchpassword) {
            return res.json({
                status: StatusCodes.BAD_REQUEST,
                success: false,
                message: "old password is wrong"
            })
        }

        const saltRounds = 10
        const hashpassword = await bcrypt.hash(newpassword, saltRounds)

        user.password = hashpassword

     



        await user.save()


        res.json({
            status: StatusCodes.OK,
            success: true,
            message: "password changed successfully"
        })

    } catch (error) {
        console.log("error", error)
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}






module.exports.forgetPassword = async (req, res) => {
  try {
    const { email, resetString, newPassword } = req.body;

    const user = await usermodel.findOne({ email: email.trim() });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    // SEND CODE
    if (!resetString && !newPassword) {

      const code = Math.random().toString(36).substring(2, 8);

      user.resetString = code;
      await user.save();

      await sendEmail({
        email: user.email,
        subject: "Reset Code",
        html: `<h3>Your reset code: ${code}</h3>`
      });

      return res.json({
        success: true,
        message: "Code sent"
      });
    }

    // VERIFY CODE
    if (user.resetString !== resetString.trim()) {
      return res.json({
        success: false,
        message: "Invalid reset code"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetString = null;

    await user.save();

    return res.json({
      success: true,
      message: "Password updated successfully"
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Error"
    });
  }
};


//popular destinations

module.exports.getPopularDestinations = async (req, res) => {
  try {
    const data = await Destination.find();

    const SITEURL = `${req.protocol}://${req.get("host")}/uploads/destinations/`;

    const result = data.map((item) => ({
      _id: item._id,
      name: item.name,
      tag: item.tag,
      price: item.price,
      image: item.image ? SITEURL + item.image : ""
    }));

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

//contact-us


// 📩 Create Contact
exports.createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Message received successfully",
      data: contact,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};