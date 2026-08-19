// const fetcher = require('./module')

// fetcher('ahmad')

// console.log(exports);

//                                                   path

// const path = require('path');

// const obj = path.parse(__filename);

// console.log(obj);

//                                                   os

// const os = require('os')

// const freeMemory = os.freemem();
// const totalMemory = os.totalmem();

// console.log(`Free memory is ${freeMemory}`);
// console.log(`Total memory is ${totalMemory}`);


//                                                   file system 

//                                                    sync

// const fs = require('fs')

// const file = fs.readdirSync('./')

// // console.log(file);

// //                                                    Async

// const file2 = fs.readdir('.$', (err, data) => {

//     if(err) console.log('Error Found',err);  //deliberate Error
//     // else console.log(data);
    
    

// })


//                                                    Events


const { Socket } = require('dgram')
const EventEmmiter = require('events')

// const emmiter = new EventEmmiter();

// emmiter.on('Logger', (arg) => {
//     console.log('Messege Logged',arg.id);
    
// })

// emmiter.emit('Logger', {'id' : 1 , 'url' : 'http://'})


//                                                  Exercise

// const inst = new EventEmmiter()

// inst.on('logging', (arg) => {

//     console.log('Triggered ',arg.name);
    

// })

// inst.emit('logging',{'name' : 'ahmad','rollNo' : 23})

//                                             LISTENING FROM DIFFERENT FILE


// NOW WE WANT TO RAISE EVENT IN ANOTHER FILE AND LISTEN HERE BUT HOW?

// FOR THAT WE WILL MAKE CLASS THAT HAVE ALL FUNCTIONALITY OF EventEmmiter() 

// BUT WITH THE ADDITIONAL FUNCTION THAT RAISE EVENT AND THEN WE WILL IMPORT IT IN OUR 

// FILE LETS BUILD IT....

// const Logger = require('./module')

// const login = new Logger()

// login.on('logging',(arg) => {
//     console.log('recieved',arg);
    
// })

// login.log('trigger')


//                                          HTTP


const http = require('http')

// const server = http.createServer() // support EventEmitter()

// server.on('connection',(Socket) => {

//     console.log('new connection...'); // it listen the emit by socket  and run 
    
// })

// server.listen(3000,() => {
//     console.log('Hello world'); /// this trigger 3000 port to listen  (internelly its emmiting )
    
// })


//                                      Now a little advance http server




 const server = http.createServer((req,res) => {
    if(req.url === '/') {
        res.write('Hello World')
        res.end()
    }
 })

 server.listen(3000)







