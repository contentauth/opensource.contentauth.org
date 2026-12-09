---
id: shared-js-libs
title: Supporting JavaScript libraries
---

The JavaScript-based packages use these supporting libraries:

- [**c2pa-types**](./sdk-repos/c2pa-js/packages/c2pa-types/README.md): Exports TypeScript types that are auto-generated from structs in the [Rust library, c2pa-rs](./sdk-repos/c2pa-rs/).  Used by both c2pa-web and c2pa-node. 
- [**c2pa-utilities**](./sdk-repos/c2pa-js/packages/c2pa-utilities/README.md): Shared utilities and libraries used by both c2pa-web and c2pa-node.
- [**c2pa-wasm**](./sdk-repos/c2pa-js/packages/c2pa-wasm/README.md): WebAssembly wrapper for c2pa-rs built with [wasm-bindgen](https://github.com/wasm-bindgen/wasm-bindgen), used by c2pa-web.