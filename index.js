export default Object.freeze(Object.defineProperty(
  ((value, onFulfilled, onRejected) => {
    if (((typeof onFulfilled) !== "function") && ((typeof onFulfilled) !== "undefined")) throw new TypeError("‘onFulfilled’ is neither a function nor ‘undefined’.");
    if (((typeof onRejected) !== "function") && ((typeof onRejected) !== "undefined")) throw new TypeError("‘onRejected’ is neither a function nor ‘undefined’.");
    if ((value !== null) && (((typeof value) === "object") || ((typeof value) === "function"))) {
      const then = value.then;
      if ((typeof then) === "function") {
        return Reflect.apply(then, value, [
          (onFulfilled ? Object.freeze(Object.defineProperty(
            ((returnedValue) => onFulfilled(returnedValue, true)),
            "name",
            {
              configurable: false,
              enumerable: false,
              writable: false,
              value: "onFulfilled",
            }
          )) : undefined),
          (onRejected ? Object.freeze(Object.defineProperty(
            ((thrownValue) => onRejected(thrownValue, true)),
            "name",
            {
              configurable: false,
              enumerable: false,
              writable: false,
              value: "onRejected",
            }
          )) : undefined),
        ]);
      }
    }
    if (! onFulfilled) return value;
    try {
      return onFulfilled(value, false);
    } catch (thrownValue) {
      if (onRejected) return onRejected(thrownValue, false);
      throw thrownValue;
    }
  }),
  "name",
  {
    configurable: false,
    enumerable: false,
    writable: false,
    value: "maybeAwait",
  }
));
