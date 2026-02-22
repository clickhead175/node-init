const fs = require('fs')

const readfile = fs.readFileSync('text.txt', 'utf8')

console.log(readfile)


const writefile = fs.writeFileSync('dir.txt', "This is you file which in created with the name of dir.name")
console.log(`File created ${writefile}`)