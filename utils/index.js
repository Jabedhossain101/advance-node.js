const {add}= require('./add')
const { subs } = require('./sub')
console.log(add(4,3),subs(7,2));

module.exports = { add, subs };
