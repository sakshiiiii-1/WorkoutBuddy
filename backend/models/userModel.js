const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const validator=require('validator')

const Schema=mongoose.Schema

const userSchema=new Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }

})

//static signup method
userSchema.statics.signup=async function(email,password){
//validation
    if(!email || !password){
        throw Error('all fields must be filled')
    }

    if(!validator.isEmail(email)){
        throw Error('email not valid')
    }
    if(!validator.isLength(password, { min: 8 })){
        throw Error('password must be at least 8 characters long')
    }

    const exists=await this.findOne({email})
    if(exists){
        throw Error('email already in use')
    }
//mypassword hashing
//mypasswordj87w2h3r
//mypassword$2b$10$wq
    const salt=await bcrypt.genSalt(10)
    const hash=await bcrypt.hash(password,salt)

    const user=await this.create({email,password:hash})

    return user
}
//sttatic login method
userSchema.statics.login=async function(email,password){
    if(!email || !password){
        throw Error('all fields must be filled')
    }
    const user=await this.findOne({email})      
    if(!user){
        throw Error('incorrect email')
    }  

    const match=await bcrypt.compare(password,user.password)
    if(!match){
        throw Error('incorrect password')
    }

    return user
}
module.exports=mongoose.model('User',userSchema)