# `@jmcg/maybe-await`

Immediately execute a callback on a non‐thenable value, rather than always
enqueueing a `Promise` reaction job.

**maybeAwait** **(** _value_, _onFulfilled_, _onRejected_ **)**

This function performs the following steps when called:

1. If `onFulfilled` is neither a function nor `undefined`, throw a `TypeError`.
2. If `onRejected` is neither a function nor `undefined`, throw a `TypeError`.
3. If `value` is an object, then
   1. Let `then` be `value.then`.  (The property access may throw an error.)
   2. If `then` is a function, then
      1. Let `wrappedOnFulfilled` be
         1. `undefined`, if `onFulfilled` is not a function; otherwise
         2. a new function named `"onFulfilled"` which receives `returnedValue` as its only argument and returns the result of calling `onFulfilled(returnedValue, true)`.
      2. Let `wrappedOnRejected` be
         1. `undefined`, if `onRejected` is not a function; otherwise
         2. a new function named `"onRejected"` which receives `thrownValue` as its only argument and returns the result of calling `onRejected(thrownValue, true)`.
      3. Return the result of calling `then(wrappedOnFulfilled, wrappedOnRejected)` with `value` as `this`.
4. If `onFulfilled` is not a function, return `value`.
5. Try calling `onFulfilled(value, false)`.
6. If the invocation of `onFulfilled()` did not throw, return whatever value was returned.
7. Let `thrownValue` be the value thrown by the invocation of `onFulfilled()`.
8. If `onRejected` is not a function, throw `thrownValue`.
9. Return the result of calling `onRejected(thrownValue, false)`.

## License

This package is released under
[the Creative Commons Attribution 4.0 International (CC-BY-4.0) license](LICENSE.txt).
