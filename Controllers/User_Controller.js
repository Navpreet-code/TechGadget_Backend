import { user_model} from "../Models/User_Model.js";
import jwt from 'jsonwebtoken'
import bcryptjs from "bcryptjs";
import nodemailer from 'nodemailer'
import { Otp_model } from "../Models/OTP_Model.js";

// Register (User_Model)
export const Register=async (req,resp)=>{
    const {name,email,password}=req.body;

    try{
        let user = await user_model.findOne({name,email,password})
        if(user){
            return resp.json({Message:"User Already Registered",success:false})
        }

        else{
            const hash_pass=await bcryptjs.hash(password,10)
            let user_data= await new user_model({name,email,password:hash_pass})
            await user_data.save();
            resp.json({Message:"User Register Successfully",success:true})
            console.log(user_data);
        }
    }
    catch(err){
        resp.json({Message:"Get Error",success:false})
        console.log("get error")
    }
}
 
// Login (User_Model)
export const Login=async(req,resp)=>{
    const {email,password}= req.body;

    try{
        //Await The Result of FindOne
        let user=await user_model.findOne({email});

        //Check if user exists
        if (!user){
            return resp.json({Message: "User Not Found", success:false});
        }

        //Validate the Password
        const valid_pass= await bcryptjs.compare(password,user.password);
        if (!valid_pass)
        return resp.json({Message: "Invalid Credentials", success: false});

        const token = jwt.sign({userId:user._id}, "TechGadget",{
        expiresIn:'365d'
        })
        

        // Return Success Response
        resp.json({Message:`Welcome ${user.name}`, token ,success:true});

    } catch (err){
        //Handle and log errors
        console.error(`Error: ${err.message}`);  //Improved Logging
        resp.status(500).json ({Message: "An Error Occurred", success: false});
        }
};


// All Users Data (Register,Login) (User_Model)
export const AllUsers = async (req,resp)=>{
    try{
        let allusers= await user_model.find()
        resp.json(allusers)
    }
    catch(err){
        resp.json({Message:err.msg})
    }
}

//Get Profile
export const Profile = async (req,resp) =>{
    console.log("hello")
    const UserId = req.User;
    console.log(UserId)
    resp.json({User:req.User})
}

export const mailer = (email,otp)=>{
    const transporter = nodemailer.createTransport(
        {
            service:"gmail",
            secure: false,
            port:587,
            auth:{
                user: "navpreetsmartxstream@gmail.com",
                pass:"xysu ubco qqml bacv"
            }
        }
    )
    console.log("Define Variables")
    const mail_options={
        from:`navpreetsmartxstream@gmail.com`,
        to:email,
        subject:"Sending Email From TechGadgets",
        text:`Thankyou Sir!! Your OTP is: ${otp}`
    }
    console.log("Mail Option", mail_options)
    return transporter.sendMail(mail_options);
}

export const send_email = async (req,resp)=>{
    console.log(req.body.email)
    let data = await user_model.findOne({email: req.body.email});
    console.log("Data")

    if (data){
        console.log("enter If")
        let otp_code=Math.floor((Math.random()*10000) + 1);
        console.log(otp_code)
        let otp_data = new Otp_model({
            email: req.body.email,
            code: otp_code,
            expiresIn: new Date().getTime() +200*1000
        })
        console.log("OTP Data is:",otp_data)
        await otp_data.save()

        const x =mailer(req.body.email,otp_code)
        console.log("X",x)
        if (x){
            resp.status(200).json({Msg: 'Please Check Your Email Id', success:true});
        }
        else{
            resp.status(400).json({Msg: 'Something Went Wrong', success:false});
        }
    }
}
// Forgot Password (User_Model)
export const ForgotPassword = async (req, resp) => {
  try {
    const { email } = req.body;
    const user = await user_model.findOne({ email });

    if (!user) {
      return resp.status(404).json({
        success: false,
        message: "User not found with this email.",
      });
    }

    return resp.status(200).json({
      success: true,
      message: "Password Reset link sent successfully to your email.",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return resp.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Change Password
export const ChangePassword = async (req,resp) =>{
    const data = await Otp_model.find({email: req.body.email, code: req.body.otp_code});
    if (data){
        const currentTime = new Date().getTime();
        const diff = data.expireIn - currentTime;
        if (diff<0){
            resp.status(400).json({Msg:'token expire', success:false});
        }
        else{
            let user = await user_model.findOne({email:req.body.email})
            user.password = await bcryptjs.hash(req.body.password,10);
            user.save()
            resp.json({Msg:'Password Successfully Changed', success:true})
        }
    }
        else{
            resp.json({msg:'Invalid OTP', success:false})
        }
    }

// User Password (Change Password)
export const UserPassword = async (req, res) => {
  try {
    const { email, oldPassword, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !oldPassword || !password) {
      return res.status(400).json({
        success: false,
        message: "Email, old password, and new password are required.",
      });
    }

    // 2️⃣ Find user by email
    const user = await user_model.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // 3️⃣ Check old password
    const isMatch = await bcryptjs.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Old password is incorrect.",
      });
    }

    // 4️⃣ Hash new password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // 5️⃣ Update password in DB
    user.password = hashedPassword;
    await user.save();

    // 6️⃣ Success response
    res.status(200).json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (error) {
    console.error("Error in UserPassword controller:", error);
    res.status(500).json({
      success: false,
      message: "Server error while changing password.",
    });
  }
};
