const { a: x } = require('./file1'); //name alias use hoyeche
const { a: y } = require('./file3');

// const { add } = require('./utils/add');

// const { subs } = require('./utils/sub');
// console.log(x,y);
const { add, subs } = require('./utils');

const addition = add(4, 3);
console.log(add(23, 54));

console.log(subs(x, a));
console.log(addition);

const { a } = require('./file3');
