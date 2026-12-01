Object.defineProperty(globalThis, 'lazyThing', {
  configurable: true,
  enumerable: true,
  get() {
    const value = require('./lazy-value');
    Object.defineProperty(globalThis, 'lazyThing', {value, configurable: true, enumerable: true, writable: true});
    return value;
  },
});
