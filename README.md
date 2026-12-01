# Jest lazy global repro

Reproduces a Jest 30.5.2 bug: tearing down a test file runs the getter of a global that the test never read.

## Run

Run it on Node 22 or 24:

```sh
npm ci
npm test
```

## What happens

`setup.js` defines a `lazyThing` global whose getter loads its value with `require()` on first read. The test never reads it.

When Jest tears down the test file, `clearMocksOnScope` in `jest-mock` reads every enumerable global and runs that getter. Jest no longer allows `require()` at that point, so the suite fails and Jest counts zero tests:

```text
FAIL ./never-reads.test.js
  ReferenceError: You are trying to `require` a file outside of the scope of the test code.
```

## Results

The [Repro workflow](.github/workflows/repro.yml) runs the test on each version:

| Node | Result |
| --- | --- |
| 22.23.5 | Fails with the `ReferenceError`. |
| 24.22.3 | Fails with the `ReferenceError`. |
| 26.10.0 | Passes. The getter still runs and `require()` still throws, but Node returns `undefined` to Jest instead of the error. |
| 26.13.1 | Passes. |
