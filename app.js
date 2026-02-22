const lodash = require('lodash')

const array = [1, [2,[3, [4]]]]


const items = lodash.flattenDeep(array)

console.log(items)