# Hard JavaScript Interview Practice Sheet: 50 Full Detailed Problems
### Sorted by Topic & Difficulty (Easy → Hard)


# Index: Original → New Order

| Original # | Problem Title | New # | Topic | Difficulty |
|---|---|---|---|---|
| 25 | Fix the var + setTimeout Bug | 1 | Core JS & Closures | Easy |
| 23 | Private Variables Using Closures | 2 | Core JS & Closures | Easy |
| 21 | Implement once(fn) | 3 | Core JS & Closures | Easy |
| 22 | Implement memoize(fn) | 4 | Core JS & Closures | Medium |
| 24 | Rate Limiter Using Closure | 5 | Core JS & Closures | Medium |
| 26 | Implement Currying | 6 | Core JS & Closures | Medium |
| 28 | Function Logger Wrapper | 7 | Core JS & Closures | Medium |
| 27 | Infinite Currying Sum | 8 | Core JS & Closures | Hard |
| 15 | Polyfill Function.prototype.call | 9 | Function Polyfills | Easy |
| 16 | Polyfill Function.prototype.apply | 10 | Function Polyfills | Easy |
| 17 | Polyfill Function.prototype.bind | 11 | Function Polyfills | Medium |
| 19 | Polyfill Array.prototype.filter | 12 | Array & Object Polyfills | Easy |
| 20 | Polyfill Object.create | 13 | Array & Object Polyfills | Easy |
| 18 | Polyfill Array.prototype.reduce | 14 | Array & Object Polyfills | Medium |
| 13 | Polyfill Promise.race | 15 | Promise Polyfills | Easy |
| 11 | Polyfill Promise.all | 16 | Promise Polyfills | Medium |
| 14 | Polyfill Promise.allSettled | 17 | Promise Polyfills | Medium |
| 12 | Polyfill Promise.any | 18 | Promise Polyfills | Hard |
| 7 | Manual Promise Chaining | 19 | Promise Polyfills | Hard |
| 4 | Event Loop Output Prediction | 20 | Async Control Flow | Easy |
| 8 | Promise Timeout Wrapper | 21 | Async Control Flow | Easy |
| 2 | Retry with Exponential Backoff | 22 | Async Control Flow | Medium |
| 9 | Debounced Async Function | 23 | Async Control Flow | Medium |
| 10 | Throttled Async Function | 24 | Async Control Flow | Medium |
| 6 | Sequential Async Task Queue | 25 | Async Control Flow | Medium |
| 1 | Promise Pool (Concurrency Limiter) | 26 | Async Control Flow | Hard |
| 3 | Promise.all with Concurrency Control | 27 | Async Control Flow | Hard |
| 5 | Implement async/await Using Generators | 28 | Async Control Flow | Hard |
| 35 | Implement pick(obj, keys) | 29 | Objects & Data Structures | Easy |
| 36 | Implement omit(obj, keys) | 30 | Objects & Data Structures | Easy |
| 50 | Implement groupBy | 31 | Objects & Data Structures | Easy |
| 49 | Flatten a Deeply Nested Array | 32 | Objects & Data Structures | Easy |
| 31 | Flatten an Object | 33 | Objects & Data Structures | Medium |
| 32 | Unflatten an Object | 34 | Objects & Data Structures | Medium |
| 34 | Deep Merge Objects | 35 | Objects & Data Structures | Medium |
| 30 | Deep Equality Check | 36 | Objects & Data Structures | Hard |
| 33 | Object Diff | 37 | Objects & Data Structures | Hard |
| 29 | Deep Clone with Circular References | 38 | Objects & Data Structures | Hard |
| 39 | Prototype Lookup Reasoning | 39 | Prototypes & Inheritance | Easy |
| 37 | Implement the new Operator | 40 | Prototypes & Inheritance | Easy |
| 38 | Manual Prototypal Inheritance | 41 | Prototypes & Inheritance | Medium |
| 41 | Method Overriding & super Simulation | 42 | Prototypes & Inheritance | Medium |
| 40 | Class-Based Inheritance with Mixins | 43 | Prototypes & Inheritance | Hard |
| 44 | Observer Pattern | 44 | Design Patterns & LLD | Easy |
| 42 | Singleton Pattern | 45 | Design Patterns & LLD | Easy |
| 43 | Factory Pattern | 46 | Design Patterns & LLD | Medium |
| 45 | Build Your Own EventEmitter | 47 | Design Patterns & LLD | Medium |
| 46 | Pub-Sub System | 48 | Design Patterns & LLD | Medium |
| 47 | Implement an LRU Cache | 49 | Design Patterns & LLD | Hard |
| 48 | Priority-Based Task Scheduler | 50 | Design Patterns & LLD | Hard |



---

# TOPIC 1: Core JavaScript & Closures

## ⬜ Easy

---

### Problem 1: Fix the var + setTimeout Bug *(originally #25)*

**Interview Framing**

Explain why all values are the same and provide multiple fixes.

**Problem Statement**

Given:

```js
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

Answer:

1. What prints and why?
2. Fix it using `let`.
3. Fix it using IIFE.
4. Fix it using a helper function.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 2: Private Variables Using Closures *(originally #23)*

**Interview Framing**

Simulate private state without classes using closures.

**Problem Statement**

Implement `createBankAccount(initialBalance)`.

Return an object with:

* `deposit(amount)`
* `withdraw(amount)`
* `getBalance()`

**Requirements**

* Balance must not be directly accessible.
* Reject invalid withdrawals.

**Function Signature**

```js
function createBankAccount(initialBalance) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 3: Implement once(fn) *(originally #21)*

**Interview Framing**

Create a helper that only allows one execution.

**Problem Statement**

Implement `once(fn)`.

**Requirements**

* First call executes `fn`.
* Later calls return first result without re-executing.
* Preserve `this` and args.

**Function Signature**

```js
function once(fn) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 4: Implement memoize(fn) *(originally #22)*

**Interview Framing**

Cache expensive function calls.

**Problem Statement**

Implement `memoize(fn)`.

**Requirements**

* Cache based on arguments.
* Return cached result for repeated calls.
* Document limitations of your keying strategy.

**Function Signature**

```js
function memoize(fn) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 5: Rate Limiter Using Closure *(originally #24)*

**Interview Framing**

Allow only `n` calls in a rolling time window.

**Problem Statement**

Implement `rateLimit(fn, limit, windowMs)`.

**Requirements**

* Calls beyond limit should be blocked or rejected in a documented way.
* Preserve `this` and args.
* Use closure for internal timestamps.

**Function Signature**

```js
function rateLimit(fn, limit, windowMs) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 6: Implement Currying *(originally #26)*

**Interview Framing**

Transform a function so arguments can be supplied gradually.

**Problem Statement**

Implement `curry(fn)`.

**Requirements**

* If original function arity is 3, allow:

  * `curried(1,2,3)`
  * `curried(1)(2)(3)`
  * `curried(1,2)(3)`
* Return final result only when enough args are collected.

**Function Signature**

```js
function curry(fn) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 7: Function Logger Wrapper *(originally #28)*

**Interview Framing**

Wrap any function so calls are logged for debugging or analytics.

**Problem Statement**

Implement `withLogging(fn)`.

**Requirements**

* Log function name, args, return value, and thrown errors.
* Preserve original `this`.
* Return the same final result or rethrow.

**Function Signature**

```js
function withLogging(fn) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Hard

---

### Problem 8: Infinite Currying Sum *(originally #27)*

**Interview Framing**

Implement a chainable function that ends when called with no arguments.

**Problem Statement**

Support:

```js
sum(1)(2)(3)(4)() // 10
```

**Requirements**

* Keep accumulating until empty call.
* Bonus: support `sum(1,2)(3)(4,5)()`.

**Function Signature**

```js
function sum(...args) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 2: Function Polyfills

## ⬜ Easy

---

### Problem 9: Polyfill Function.prototype.call *(originally #15)*

**Interview Framing**

Implement your own `call`.

**Problem Statement**

Add `myCall` to `Function.prototype`.

**Requirements**

* Accept context and individual args.
* Invoke function with provided `this`.
* Handle `null` and `undefined` by defaulting to global object.
* Use basic temporary property approach.

**Function Signature**

```js
Function.prototype.myCall = function (context, ...args) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 10: Polyfill Function.prototype.apply *(originally #16)*

**Interview Framing**

Implement your own `apply`.

**Problem Statement**

Add `myApply` to `Function.prototype`.

**Requirements**

* Accept context and array-like args.
* Handle missing args list.
* Preserve return value.

**Function Signature**

```js
Function.prototype.myApply = function (context, argsArray) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 11: Polyfill Function.prototype.bind *(originally #17)*

**Interview Framing**

Implement `bind`, including partial application.

**Problem Statement**

Add `myBind` to `Function.prototype`.

**Requirements**

* Return a new function.
* Bind `this` permanently.
* Support preset args.
* Bonus: handle constructor usage with `new`.

**Function Signature**

```js
Function.prototype.myBind = function (context, ...presetArgs) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 3: Array & Object Polyfills

## ⬜ Easy

---

### Problem 12: Polyfill Array.prototype.filter *(originally #19)*

**Interview Framing**

Implement `filter` from scratch.

**Problem Statement**

Add `myFilter` to `Array.prototype`.

**Requirements**

* Return a new array of elements passing callback test.
* Callback receives `(value, index, array)`.

**Function Signature**

```js
Array.prototype.myFilter = function (callback) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 13: Polyfill Object.create *(originally #20)*

**Interview Framing**

Implement a simplified version of `Object.create`.

**Problem Statement**

Write `myObjectCreate(proto)`.

**Requirements**

* Return a new object whose prototype is `proto`.
* Bonus: reject invalid prototype values.

**Function Signature**

```js
function myObjectCreate(proto) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 14: Polyfill Array.prototype.reduce *(originally #18)*

**Interview Framing**

Implement `reduce` with correct accumulator initialization.

**Problem Statement**

Add `myReduce` to `Array.prototype`.

**Requirements**

* Support optional initial value.
* Throw for empty array without initial value.
* Callback gets `(acc, current, index, array)`.

**Function Signature**

```js
Array.prototype.myReduce = function (callback, initialValue) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 4: Promise Polyfills

## ⬜ Easy

---

### Problem 15: Polyfill Promise.race *(originally #13)*

**Interview Framing**

Implement `Promise.race`.

**Problem Statement**

Write `myPromiseRace(iterable)`.

**Requirements**

* Settle with the first settled input.
* Handle plain values.
* Empty iterable should remain pending or follow your chosen documented behavior.

**Function Signature**

```js
function myPromiseRace(items) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 16: Polyfill Promise.all *(originally #11)*

**Interview Framing**

Implement `Promise.all` from scratch.

**Problem Statement**

Write `myPromiseAll(iterable)`.

**Requirements**

* Resolve when all succeed.
* Reject immediately on first rejection.
* Preserve input order.
* Handle plain values.
* Empty input should resolve to `[]`.

**Function Signature**

```js
function myPromiseAll(items) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 17: Polyfill Promise.allSettled *(originally #14)*

**Interview Framing**

Implement `Promise.allSettled`.

**Problem Statement**

Write `myPromiseAllSettled(iterable)`.

**Requirements**

* Wait for all inputs to settle.
* Return array of `{ status, value }` or `{ status, reason }`.
* Never reject due to input rejection.

**Function Signature**

```js
function myPromiseAllSettled(items) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Hard

---

### Problem 18: Polyfill Promise.any *(originally #12)*

**Interview Framing**

Implement `Promise.any`.

**Problem Statement**

Write `myPromiseAny(iterable)`.

**Requirements**

* Resolve as soon as one promise fulfills.
* Reject only if all reject.
* Return aggregate reasons structure of your choice or `AggregateError` if supported.

**Function Signature**

```js
function myPromiseAny(items) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 19: Manual Promise Chaining *(originally #7)*

**Interview Framing**

Implement a simplified promise-like structure supporting chained `then` calls.

**Problem Statement**

Build a `MyPromise` with:

* constructor executor
* `then`
* `catch`
* basic chaining support

**Requirements**

* `then` returns a new promise-like object.
* Returned values flow to next `then`.
* Thrown errors flow to rejection path.
* Support async executor settlement.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 5: Async Control Flow

## ⬜ Easy

---

### Problem 20: Event Loop Output Prediction *(originally #4)*

**Interview Framing**

Predict the output and explain the ordering in terms of call stack, microtasks, and macrotasks.

**Problem Statement**

Given:

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

Answer:

1. What is the output?
2. Why?
3. What changes if the promise chain is nested?

**Requirements**

* Explain the exact ordering.
* Mention when the microtask queue is drained.

---

**✏️ Your Answer:**

```
// Write your answer here
```

---

### Problem 21: Promise Timeout Wrapper *(originally #8)*

**Interview Framing**

Wrap a promise so it rejects if it takes too long.

**Problem Statement**

Implement `withTimeout(promise, ms)`.

* Resolve with original value if completed in time.
* Reject with timeout error if exceeded.
* Ensure only first settlement wins.

**Function Signature**

```js
function withTimeout(promise, ms) {}
```

---

**✏️ Your Answer:**

```js
function settime(ms) {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Promise Rejected"))
        }, ms);
    })
}
function withTimeout(promise, ms) {
    return Promise.race([
        promise,
        settime(ms)
    ])
}
```

---

## ⬜ Medium

---

### Problem 22: Retry with Exponential Backoff *(originally #2)*

**Interview Framing**

A flaky external API fails intermittently. Implement a retry helper with exponential backoff.

**Problem Statement**

Implement `retryWithBackoff(fn, retries, delay)`.

* `fn` is a function returning a promise.
* Retry up to `retries` times after failures.
* Wait `delay`, then `delay * 2`, then `delay * 4`, and so on.
* Resolve as soon as one attempt succeeds.
* Reject with the last error if all attempts fail.

**Function Signature**

```js
async function retryWithBackoff(fn, retries, delay) {}
```

**Requirements**

* `retries` means additional attempts after the first try.
* Delay should grow exponentially.
* No retries after success.

---

**✏️ Your Answer:**

```js
async function retryWithBackoff(fn, retries, delay) {
    let currentDelay = delay;
    for (let i = 0; i <= retries; i++) {
        try {
            await fn();
        }
        catch (e) {
            if (i == retries) throw e;
        }
        await new Promise(resolve => setTimeout(resolve, currentDelay));
        currentDelay *= 2;
    }
}

```

---

### Problem 23: Debounced Async Function *(originally #9)*

**Interview Framing**

A search API should only be called after the user stops triggering requests for a while.

**Problem Statement**

Implement `debounceAsync(fn, delay)`.

* Returned function delays execution until no calls happen for `delay` ms.
* Only latest call should execute.
* Earlier pending calls should reject or resolve in a documented way.

**Requirements**

* Decide and document cancellation behavior.
* Preserve `this` and arguments.

**Function Signature**

```js
function debounceAsync(fn, delay) {}
```

---

**✏️ Your Answer:**

```js
function debounceAsync(fn, delay) {
    let timer;
    let lastCancel;

    return function (...args) {
        if (lastCancel) {
            lastCancel(new Error('Debounced function call cancelled'));
        }
        clearTimeout(timer);
        return new Promise((resolve, reject) => {
            lastCancel = reject;

            timer = setTimeout(() => {
                fn.apply(this, args).then(resolve).catch(reject);
            }, delay);
        });
    }
}
```

---

### Problem 24: Throttled Async Function *(originally #10)*

**Interview Framing**

An analytics endpoint must not be called too frequently.

**Problem Statement**

Implement `throttleAsync(fn, interval)`.

* Allow at most one execution per `interval`.
* Decide whether to drop or queue the last call.
* Preserve context and args.

**Function Signature**

```js
function throttleAsync(fn, interval) {}
```

---

**✏️ Your Answer:**

```js
function throttleAsync(fn, interval) {
    let timer;
    let lastTime = 0;
    let PendingCall;

    return function (...args) {
        const now = Date.now();
        let context = this;

        return new Promise((resolve, reject) => {
            if (now - lastTime >= interval) {
                lastTime = now;
                Promise.resolve(fn.apply(context, args)).then(resolve).catch(reject);
            }
            else {
                let PendingCall = { args, context, resolve, reject }
                if (!timer) {
                    let remainingTime = interval - (now - lastTime);
                    timer = setTimeout(() => {
                        let { args, context, resolve, reject } = PendingCall;
                        PendingCall = null;
                        lastTime = Date.now();
                        Promise.resolve(fn.apply(context, args)).then(resolve).catch(reject);
                        timer = null;
                    }, remainingTime)
                }
            }
        })
    }
}


```

---

### Problem 25: Sequential Async Task Queue *(originally #6)*

**Interview Framing**

Create an object that accepts async tasks and ensures they run one at a time in insertion order.

**Problem Statement**

Implement `createSequentialQueue()` returning an object with:

* `add(taskFn)`

Each added task starts only after the previous task settles.

**Requirements**

* Preserve order.
* Continue queue even if one task fails.
* Each `add` returns a promise for that task's result.

**Function Signature**

```js
function createSequentialQueue() {}
```

---

**✏️ Your Answer:**

```js
function createSequentialQueue() {
    const current = Promise.resolve();

    return {
        add(taskFn) {
            const value = current.then(() => taskFn())
            const error = value.catch((err) => {
                console.error('Task failed:', err);
            });

            return value;
        }

    }
}
```

---

## ⬜ Hard

---

### Problem 26: Promise Pool (Concurrency Limiter) *(originally #1)*

**Interview Framing**

You are given an array of async tasks. Each task is a function that returns a promise. Run at most `k` tasks at the same time and return all results in input order.

**Problem Statement**

Implement `promisePool(tasks, limit)`.

* `tasks` is an array of functions, where each function returns a promise.
* `limit` is the maximum number of tasks that may run concurrently.
* Return a promise that resolves with an array of results in the same order as `tasks`.
* If any task rejects, the returned promise should reject immediately.

**Requirements**

* Preserve input order.
* Never run more than `limit` tasks at once.
* Start the next task as soon as one finishes.
* Handle `limit <= 0` as invalid input.

**Function Signature**

```js
function promisePool(tasks, limit) {}
```

**Example**

```js
const tasks = [
  () => Promise.resolve(1),
  () => new Promise(r => setTimeout(() => r(2), 100)),
  () => Promise.resolve(3)
];
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 27: Promise.all with Concurrency Control *(originally #3)*

**Interview Framing**

You need `Promise.all`, but the system should not overwhelm downstream services.

**Problem Statement**

Implement `limitedPromiseAll(taskFns, limit)`.

* `taskFns` is an array of functions returning promises.
* Return results in input order.
* Never run more than `limit` tasks at the same time.
* Reject immediately if any task fails.

**Function Signature**

```js
function limitedPromiseAll(taskFns, limit) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 28: Implement async/await Using Generators *(originally #5)*

**Interview Framing**

Build a tiny runner that executes generator functions yielding promises.

**Problem Statement**

Implement `run(generatorFn)` so that code like async/await can be simulated with generators.

**Function Signature**

```js
function run(generatorFn) {}
```

**Requirements**

* Support `yield` of promises.
* Resume generator with resolved value.
* Propagate rejection into generator via `throw`.
* Return a promise for the final result.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 6: Objects & Data Structures

## ⬜ Easy

---

### Problem 29: Implement pick(obj, keys) *(originally #35)*

**Interview Framing**

Extract only required fields for API payloads.

**Problem Statement**

Implement `pick(obj, keys)`.

**Requirements**

* Return new object with only requested keys.
* Bonus: support nested paths.

**Function Signature**

```js
function pick(obj, keys) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 30: Implement omit(obj, keys) *(originally #36)*

**Interview Framing**

Remove sensitive or irrelevant fields from objects.

**Problem Statement**

Implement `omit(obj, keys)`.

**Requirements**

* Return new object excluding provided keys.
* Bonus: support nested paths.

**Function Signature**

```js
function omit(obj, keys) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 31: Implement groupBy *(originally #50)*

**Interview Framing**

Group records by a key or mapping function.

**Problem Statement**

Implement `groupBy(items, keyOrFn)`.

**Requirements**

* If `keyOrFn` is a string, group by that property.
* If `keyOrFn` is a function, group by returned key.
* Return object mapping group key to array of items.

**Function Signature**

```js
function groupBy(items, keyOrFn) {}
```

**Example**

```js
groupBy(users, 'age');
groupBy(users, user => user.age >= 18 ? 'adult' : 'minor');
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 32: Flatten a Deeply Nested Array *(originally #49)*

**Interview Framing**

Normalize nested API payload arrays.

**Problem Statement**

Implement `flattenArray(arr)`.

**Requirements**

* Convert `[1, [2, [3, [4]]]]` to `[1, 2, 3, 4]`.
* Do not use `.flat(Infinity)`.
* Provide recursive solution.
* Bonus: provide iterative stack-based solution.

**Function Signature**

```js
function flattenArray(arr) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 33: Flatten an Object *(originally #31)*

**Interview Framing**

Normalize nested configuration into dot-path keys.

**Problem Statement**

Convert:

```js
{ a: { b: 2 }, c: 3 }
```

into:

```js
{ 'a.b': 2, c: 3 }
```

**Requirements**

* Flatten nested plain objects.
* Decide how to handle arrays and document it.

**Function Signature**

```js
function flattenObject(obj, prefix = '', result = {}) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 34: Unflatten an Object *(originally #32)*

**Interview Framing**

Reconstruct nested structure from dot-path keys.

**Problem Statement**

Convert:

```js
{ 'a.b': 2, c: 3 }
```

into:

```js
{ a: { b: 2 }, c: 3 }
```

**Function Signature**

```js
function unflattenObject(obj) {}
```

**Requirements**

* Build nested objects progressively.
* Handle multiple sibling paths.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 35: Deep Merge Objects *(originally #34)*

**Interview Framing**

Merge layered configuration files.

**Problem Statement**

Implement `deepMerge(target, source)`.

**Requirements**

* Merge nested objects recursively.
* Decide overwrite behavior for arrays.
* Do not mutate inputs unless documented.

**Function Signature**

```js
function deepMerge(target, source) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Hard

---

### Problem 36: Deep Equality Check *(originally #30)*

**Interview Framing**

Determine whether two values are structurally equal.

**Problem Statement**

Implement `isEqual(a, b)`.

**Requirements**

* Compare primitives, arrays, and plain objects deeply.
* Handle nested data.
* Bonus: handle circular references.

**Function Signature**

```js
function isEqual(a, b) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 37: Object Diff *(originally #33)*

**Interview Framing**

Compare two state snapshots and report changed fields.

**Problem Statement**

Implement `diffObjects(oldObj, newObj)`.

**Requirements**

* Return changed keys and their old/new values.
* Support nested comparison.
* Decide output format, for example:

```js
{
  'user.name': { oldValue: 'A', newValue: 'B' }
}
```

**Function Signature**

```js
function diffObjects(oldObj, newObj) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 38: Deep Clone with Circular Reference Handling *(originally #29)*

**Interview Framing**

Clone complex objects safely, including self-references.

**Problem Statement**

Implement `deepClone(value)`.

**Requirements**

* Handle objects and arrays.
* Preserve circular references.
* Do not use `JSON.stringify`.
* Bonus: handle `Date`, `Map`, `Set`.

**Function Signature**

```js
function deepClone(value, seen = new Map()) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 7: Prototypes & Inheritance

## ⬜ Easy

---

### Problem 39: Prototype Lookup Reasoning *(originally #39)*

**Interview Framing**

Explain prototype chain behavior for deleted properties.

**Problem Statement**

Given:

```js
function A() {}
A.prototype.x = 10;

const a = new A();
delete a.x;
console.log(a.x);
```

Answer:

1. What prints?
2. Why?
3. What if `a.x = 20` before deletion?
4. What if `delete A.prototype.x`?

---

**✏️ Your Answer:**

```
// Write your answer here
```

---

### Problem 40: Implement the new Operator *(originally #37)*

**Interview Framing**

Simulate what happens when JavaScript executes `new`.

**Problem Statement**

Implement `myNew(Constructor, ...args)`.

**Requirements**

* Create a new object.
* Link it to `Constructor.prototype`.
* Invoke constructor with the new object as `this`.
* Return explicit object return if constructor returns one, else return created object.

**Function Signature**

```js
function myNew(Constructor, ...args) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 41: Manual Prototypal Inheritance *(originally #38)*

**Interview Framing**

Set up inheritance between constructor functions without using classes.

**Problem Statement**

Implement `inherit(Child, Parent)`.

**Requirements**

* Child prototype should inherit from Parent prototype.
* Reset constructor reference.
* Demonstrate parent and child method access.

**Function Signature**

```js
function inherit(Child, Parent) {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 42: Method Overriding and super Simulation (Without class) *(originally #41)*

**Interview Framing**

Implement parent-child constructor relationships manually.

**Problem Statement**

Using constructor functions only, implement:

* `Animal(name)` with `speak()`
* `Dog(name)` overriding `speak()`
* Dog's `speak()` should call parent `speak()` first, then add custom behavior

**Requirements**

* No `class` syntax.
* Use prototype inheritance.
* Simulate `super` manually.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Hard

---

### Problem 43: Class-Based Inheritance with Mixins *(originally #40)*

**Interview Framing**

Compose reusable behaviors into classes.

**Problem Statement**

Create:

* class `Vehicle`
* mixins `canFly`, `canSail`
* classes such as `Plane`, `Boat`

**Requirements**

* Use inheritance for base data.
* Use mixins for shared optional behavior.
* Avoid duplicating method bodies.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

# TOPIC 8: Design Patterns & LLD

## ⬜ Easy

---

### Problem 44: Observer Pattern *(originally #44)*

**Interview Framing**

A state store should notify subscribers whenever state changes.

**Problem Statement**

Implement a basic observer system with:

* `subscribe(listener)`
* `unsubscribe(listener)`
* `notify(data)`

**Requirements**

* Multiple subscribers.
* Unsubscribe should stop future notifications.
* Preserve notification order.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 45: Singleton Pattern *(originally #42)*

**Interview Framing**

Ensure only one instance of a config manager exists.

**Problem Statement**

Implement `ConfigManager` as a singleton.

**Requirements**

* Multiple instantiations should return same instance.
* Store global config values.
* Avoid polluting outer scope more than necessary.

**Bonus**

Implement both function-based and class-based versions.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Medium

---

### Problem 46: Factory Pattern *(originally #43)*

**Interview Framing**

Create users of different roles without exposing construction details.

**Problem Statement**

Implement `createUser(type, data)`.

**Requirements**

* Support roles such as `admin`, `customer`, `moderator`.
* Return objects/classes with role-specific methods.
* Keep creation logic centralized.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 47: Build Your Own EventEmitter *(originally #45)*

**Interview Framing**

Implement a Node-style event system.

**Problem Statement**

Create `EventEmitter` with:

* `on(event, listener)`
* `off(event, listener)`
* `emit(event, ...args)`
* `once(event, listener)`

**Requirements**

* Multiple listeners per event.
* `once` auto-removes after first invocation.
* Emitting unknown event should be safe.

**Function Signature**

```js
class EventEmitter {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 48: Pub-Sub System *(originally #46)*

**Interview Framing**

Create a topic-based messaging bus.

**Problem Statement**

Implement `PubSub` with:

* `subscribe(topic, listener)`
* `publish(topic, payload)`
* unsubscribe function returned from `subscribe`

**Requirements**

* Topic isolation.
* Multiple subscribers per topic.
* Publishing without listeners should be safe.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

## ⬜ Hard

---

### Problem 49: Implement an LRU Cache *(originally #47)*

**Interview Framing**

Design an LRU cache supporting `get` and `put` in efficient time.

**Problem Statement**

Implement `LRUCache(capacity)`.

**Requirements**

* `get(key)` returns value or `-1`/`undefined`.
* `put(key, value)` inserts or updates.
* Least recently used item is evicted when full.
* Aim for `O(1)` average operations.

**Hint**

Use `Map` cleverly or implement hash map + doubly linked list.

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---

### Problem 50: Priority-Based Task Scheduler *(originally #48)*

**Interview Framing**

Tasks enter a scheduler with priorities. Higher-priority tasks should run first.

**Problem Statement**

Implement `TaskScheduler` with:

* `add(taskFn, priority)`
* `runNext()`
* `runAll()`

**Requirements**

* Higher priority runs first.
* Stable ordering within same priority.
* Tasks may be sync or async.

**Function Signature**

```js
class TaskScheduler {}
```

---

**✏️ Your Answer:**

```js
// Write your answer here
```

---
