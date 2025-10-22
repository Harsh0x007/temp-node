const path = require('path')
console.log(path.sep)

const filepath = path.join(__dirname, '/somefilder/', 'text.text')

console.log(filepath)

const absolute = path.resolve(__dirname, 'somefilder', 'text.txt')
exports.absolute = absolute
