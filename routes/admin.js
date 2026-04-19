var express = require('express');
var router = express.Router();
var producthelpers=require('../helpers/product-helpers');

/* GET users listing. */
router.get('/', function(req, res, next) {
  producthelpers.getAllProducts().then((products) => {
    // Convert to plain objects to ensure Handlebars can read them
    const plainProducts = products.map(product => ({...product})); 
    res.render('admin/view-products', { admin: true, products: plainProducts });
  });
});

router.get('/add-products', function(req, res) {
    res.render('admin/add-products'); // or whatever your logic is
});

router.post('/add-product',function(req,res){
  console.log(req.body)
 
  producthelpers.addproduct(req.body,(result)=>{
    let image=req.files.Image
    image.mv('./public/product-image/'+result+'.png',(err)=>{
      if(!err){
               res.redirect("/admin")
      }
      else{
        console.log(err)
      }

    })
    console.log('hi im entered')
  })
})

router.get('/delete-product/:id',(req,res)=>{
   let proId=req.params.id
   console.log(proId)
   producthelpers.deleteProducts(proId).then((response)=>{
    res.redirect('/admin')
   })
})

router.get('/edit-products/:id',async(req,res)=>{
    let products=await producthelpers.getProductdetails(req.params.id)
      console.log(products)


    res.render('admin/edit-products',{products})

})

router.post('/edit-product/:id',(req,res)=>{
 
  producthelpers.updateProduct(req.params.id,req.body).then(()=>{
   res.redirect('/admin')
 })

 if(req.files.Image){
  let image=req.files.Image
  image.mv('./public/product-image/'+req.params.id+'.png')
 }

})



module.exports = router;
