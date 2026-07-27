const express = require('express');
const app = express();
const port = 3000;

// app.use(express.static('public'));
// app.use(express.static('files'));
//app.get or app.post or app.put or app.delete(path,handler)

app.use(express.static("public"))

let students = [
    { id: 1, name: "Aniket", age: 20, course: "IT" },
    { id: 2, name: "Rahul", age: 21, course: "CSE" }
];


app.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

// GET method route
app.get('/students', (req, res) => {
  res.send('Students ');
});

// POST method route
app.post('/students', (req, res) => {
  res.send('Students having to Post');
});

app.put('/students', (req, res) => {
  console.log("Students having the put to update the value ")
  res.send('Students is having update')
});


app.delete('/students', (req, res) => {
  console.log("Students having the delete ")
  res.send('Students is having Delete')
});


// app.get('/index', (req, res) => {
//   console.log("Hey its a index")
//   res.send('Hi is index in boy cut')
// })



app.get('/api',(req,res) =>{
  res.json({a:1,b:2,c:3, name:["Aniket","Kharad"]})
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.all('/secret', (req, res, next) => {
  console.log('Accessing the secret section ...');
  next(); // pass control to the next handler
});

// app.get('/api', (req, res) => {
//   res.json({ a: 1, b: 2, c: 3, d: 4 })
// });



// // app.get('/blog/man-forse', (req, res) => {
// //   //logic to fetch {slug} from db
// //   res.send('hello${}');
// // });

// // app.get('/blog/:slug/:second', (req, res) => {
// //   //logic to fetch {slug} from db
// //   // res.send('hello ${req.params.slug} and ${req.params.second}')
// //   console.log(res,params)
// //   console.log(res,query)

// //   res.send('hello ${res.params.slug}')


// // });

// // app.listen(port, () => {
// //   console.log(`Example app listening on port ${port}`);
// // });

// const express = require('express');
// const app = express();
// const port = 3000;
// const fs = require("fs")


// // app.get(express.static("public"))

// // //Middleware 1
// // app.get((req, res,next) => {
// //   console.log(req.headers)
// //   req.Aniket = "i am Aniket"
// //   fs.apppendFileSync("longs.txt",'${Date.now()} is a ${req.method}\n')
// //   console.log('${Date.now()} is a ${req.method}')
// //   //res.send('Hacked Middleware 56');
// //   next()
// // });

// //Middleware 2
// // app.use('/', (req, res,next) => {
// //   res.send('m2');
// //   req.Aniket = "I Am Aniket";
// //   next()
// // });


// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });

// app.get('/about', (req, res) => {
//   res.send('Hello about!');
// });

// app.get('/contact', (req, res) => {
//   res.send('Hello contact!');
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });