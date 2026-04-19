var db=require('../config/connection')
var collection=require('../config/collections')
var obtId=require('mongodb').ObjectId




module.exports={

    addproduct:(product,callback)=>{
       
        db.get().collection('product').insertOne(product).then((data)=>{
            console.log(data)
        callback(data.insertedId)
        })
    },
    getAllProducts:()=>{

        return new Promise(async(resolve,reject)=>{

            let products= await db.get().collection(collection.PRODUCT_COLLECTION).find().toArray()
            resolve(products)
        })

    },


    deleteProducts:(proId)=>{
        return new Promise((resolve,reject)=>{
        db.get().collection(collection.PRODUCT_COLLECTION).deleteOne({_id:new obtId(proId)}).then((response)=>{
            resolve(response)
        })
    })
        },

        getProductdetails:(proId)=>{
            return new Promise((resolve,reject)=>{
               db.get().collection(collection.PRODUCT_COLLECTION).findOne({_id:new obtId(proId)}).then((product)=>{
                resolve(product)
               })
            })
        },

        updateProduct:(proId,product)=>{
            return new Promise((resolve,reject)=>{
                db.get().collection(collection.PRODUCT_COLLECTION).updateOne({_id:new obtId(proId)},
            {
                $set:{
                      Name:product.Name,
                      Category:product.Category,
                      Price:product.Price,
                      Description:product.Description
                }
            }).then((response)=>{
                resolve(response)
            })
            })
        }
        

}