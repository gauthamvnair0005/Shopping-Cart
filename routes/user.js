var express = require('express');
var router = express.Router();
var producthelpers=require('../helpers/product-helpers');
var userhelper=require('../helpers/user-helper');
const { response } = require('../app');
const { log } = require('handlebars');

const verifyLogin = (req, res, next) => {
  if (req.session.loggedIn) {
    next(); // User is logged in, proceed to the page
  } else {
    res.redirect('/login'); // User not logged in, send to login
  }
};


/* GET home page. */
router.get('/', function(req, res, next) {

  let user=req.session.user

  producthelpers.getAllProducts().then((products) => {
      // Convert to plain objects to ensure Handlebars can read them
      const plainProducts = products.map(product => ({...product})); 
      res.render('user/view-products', { products: plainProducts ,user});
    });
  


});


router.get('/login', (req, res) => {
  // Clear the cache so the "back" button forces a fresh request to the server
  res.header('Cache-Control', 'no-cache, private, no-store, must-revalidate, max-stale=0, post-check=0, pre-check=0');

  if (req.session.loggedIn) {
    res.redirect('/');
  } else {
    res.render('user/login',{"logginErr":req.session.loggedErr});
    req.session.loggedErr=false
  }
});

router.get('/signup',(req,res)=>{
  res.render('user/signup')
})

router.post('/signup',(req,res)=>{

  userhelper.doSignup(req.body).then((response)=>{
    console.log(response);
    req.session.loggedIn=true;
    req.session.user=response
    res.redirect('/')
   
  })

})

router.post('/login',(req,res)=>{

  userhelper.dologin(req.body).then((response)=>{
    if(response.status){
      
      req.session.loggedIn=true
      req.session.user=response.user 

      res.redirect('/')
    }
    else{
      req.session.loggedErr="invalid username or password"
      res.redirect('/login')
    }
  })

})

router.get('/logout',(req,res)=>{
   
  req.session.destroy();
  res.redirect('/login');

})

router.get('/cart',verifyLogin,(req,res)=>{

  res.render('user/cart');
})

router.get('/add-to-cart/:id',verifyLogin,((req,res)=>{

  userhelper.addToCart(req.params.id,req.session.user.id).then(()=>{
    console.log("product add to cart");
    
    res.redirect('/')
  })
}))

module.exports = router;
