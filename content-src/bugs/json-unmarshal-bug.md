---
title: "The json.Unmarshal function doesn't match object keys exactly when it should"
slug: json-unmarshal-bug
group: bugs
lang: en
---
Please the read [the detail](/article/details-and-tips/json-unmarshal-is-case-insensitive) collected in [Go Details & Tips 101](/category/details-and-tips).

Beside this bug, there are several pitfalls in the current (v1) implementation of the `encoding/json` package. This bug and those pitfalls might be removed in [the v2 implementation](https://github.com/golang/go/discussions/63397).
