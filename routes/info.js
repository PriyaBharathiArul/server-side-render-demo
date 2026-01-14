import express from 'express';
var router = express.Router();

// GET /info
router.get('/', (req, res) => {
  res.send('This is the info route');
});

// GET /info/details
router.get('/details', (req, res) => {
  res.json({
    app: 'express-starter',
    course: 'INFO 441',
    status: 'running',
  });
});


router.get('/details/hello', (req, res) => {
  res.send('please add name after hello in the url:/info/details/hello/name ');
});

// GET /info/details/hello/:name
router.get('/details/hello/:name', (req, res) => {
  const name = req.params.name;
  res.send(`Hello ${name}! Welcome to class,Enjoy class`);
});

export default router;
