var db=require('../config/connection')
var collection=require('../config/collections')
const bcrypt=require('bcrypt')
var obtId=require('mongodb').ObjectId


module.exports={

    doSignup:(userdata)=>{
        return new Promise(async(resolve,reject)=>{
            userdata.Password =await bcrypt.hash(userdata.Password,10)
            db.get().collection(collection.USER_COLLECTION).insertOne(userdata).then((data)=>{
            userdata._id = data.insertedId; 
            
            // 4. Resolve the WHOLE object (Name, Email, Password, and _id)
            resolve(userdata);
        })
        })

    },

    dologin:(userdata)=>{

        let loginstatus=false;
        let response={}

        return new Promise(async(resolve,reject)=>{
            let user= await db.get().collection(collection.USER_COLLECTION).findOne({Email:userdata.Email})
            if(user){
                console.log('user entered')
             bcrypt.compare(userdata.Password,user.Password).then((status)=>{
                if(status){
                    console.log("login success");
                    response.user=user;
                    response.status=status;
                    resolve(response)
                    
                }
                else{
                  console.log('login failed')
                  resolve({status:false})
                  
                }
             })
            }
            else{
                console.log("user not found")
                resolve({status:false})
            }
        })

    },
    addToCart:(proId,userId)=>{
        return new Promise(async(resolve,reject)=>{
        
            let usercart=await db.get().collection(collection.CART_COLLECTION).findOne({user:new obtId(userId)})
                if(usercart){

                }
                else{
                    let objectcart={
                        user:new obtId(userId),
                        product:[new obtId(proId)]
                    }
                    db.get().collection(collection.CART_COLLECTION).insertOne(objectcart).then((response)=>{
                        resolve();
                    })
                }
            
        })
    }
}