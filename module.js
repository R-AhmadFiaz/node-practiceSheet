
// console.log(__filename);
// console.log(__dirname);
// console.log(exports);

const EventEmmiter = require('events')

class Logger extends EventEmmiter{

   log(params) {

    console.log(params);

    this.emit('logging',{'id' : 1 , 'url' : 'http://'})
    
    

   }
}


module.exports = Logger