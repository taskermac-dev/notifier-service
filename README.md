# demo-node-mocks-main

A Node/Jest app whose **manual mocks and entry point are scanned as source at 0%**:

- `src/services/` — real business code (~80% covered)
- `src/services/__mocks__/` — Jest manual mocks (not excluded by the default rule)
- `src/main.js` — entry point (not unit-tested, not excluded)

The default `sonar-project.properties` excludes `__tests__/` and `*.test.*` but **not**
`__mocks__/` or `main.*`, so both count toward coverage and drag the number down.
