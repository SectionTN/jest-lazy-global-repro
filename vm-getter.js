// Reads a throwing getter on a vm context's global, from outside and from inside the context
const vm = require('node:vm');

const context = vm.createContext({});
const contextGlobal = vm.runInContext('this', context);
vm.runInContext(
  "Object.defineProperty(globalThis, 'x', {enumerable: true, configurable: true, get() { throw new Error('boom'); }})",
  context,
);

try {
  console.log('outside read: no error, got', contextGlobal.x);
} catch (error) {
  console.log('outside read: threw', error.message);
}

try {
  vm.runInContext('x', context);
  console.log('inside read: no error');
} catch (error) {
  console.log('inside read: threw', error.message);
}
