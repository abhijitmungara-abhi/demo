// var express = require('express');
// var STUDENT = require('../module/student');
// var router = express.Router();



// /* GET home page. */
// router.get('/', async function(req, res, next) {
//   let data = await STUDENT.find()
//   res.render('index', { title: 'Express',data:data });
// });


// router.post('/add', async function(req, res, next) {
//  console.log(req.body);
//  await STUDENT.create(req.body)
//   res.render('index', { title: 'Express' });
// });

// module.exports = router;


var express = require('express');
var STUDENT = require('../moduel/student');
var router = express.Router();



/* GET home page. */
router.get('/', async function(req, res, next) {
  let data = await STUDENT.find()
  res.render('index', { title: 'Express',data:data });
});


router.post('/add', async function(req, res, next) {
 console.log(req.body);
 await STUDENT.create(req.body)
  res.render('index', { title: 'Express' });
});

module.exports = router;
