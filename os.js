
const os = require('os')
const { uptime } = require('process')


const current ={
    platform :os.platform(),
    release: os.release(),
    name : os.type(),
    uptime : os.uptime(),
    totalmem : os.totalmem(),
    freemem: os.freemem()
   
}

console.log(current)
