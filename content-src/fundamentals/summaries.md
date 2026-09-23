---
title: "Some Simple Summaries"
slug: summaries
group: fundamentals
lang: en
---
Index:

- [Types whose values may have indirect underlying parts](#type-with-underlyings).
- [Types which values can be used as arguments of built-in `len` function (and `cap`, `close`, `delete`, `make` functions)](#have-length-types).
- [Comparison of built-in container types](#container-types).
- [Types which values can be represented with composite literals (`T{...}`)](#composite-literals-types).
- [Value sizes of all kinds of types](#type-sizes).
- [Types which zero values can be represented with `nil`](#nil-zero-value-types).
- [Types we can implement methods for](#types-can-have-methods).
- [Types which can be embedded in struct types](#types-can-be-embedded).
- [Functions whose calls will/may be evaluated at compile time](#compile-time-evaluation).
- [Values that can't be taken addresses](#not-addressable).
- [Types which don't support comparisons](#not-comparable).
- [Which code elements are allowed to be declared but not used](#declared-but-unused).
- [Named source code elements which can be declared together within `()`](#groupable-elements).
- [Named source code elements which can be declared both inside functions and outside any functions](#declaration-places).
- [Expressions which evaluation results may contain optional additional values](#additional-return).
- [Ways to block the current goroutine forever by using the channel mechanism](#block-forever).
- [Ways to concatenate strings](#concatenate-strings).
- [Optimizations made by the standard Go compiler](#compiler-optimizations).
- [Run-time panic and crash cases](#panic-cases).

## Types whose values may have indirect underlying parts

Types whose values may have indirect underlying parts:

- string types
- function types
- slice types
- map types
- channel types
- interface types

The answer is based on the implementation of the standard Go compiler/runtime. In fact, whether or not function values may have indirect underlying parts is hard to prove, and string values and interface values should be viewed as values without indirect underlying parts in logic. Please read [value parts](/article/fundamentals/value-part) for details.

## Types which values can be used as arguments of built-in `len` function (and `cap`, `close`, `delete`, `make` functions)

|  | len | cap | close | delete | make |
| --- | --- | --- | --- | --- |
| string | Yes |  |  |  |  |
| array
(and array pointer) | Yes | Yes |  |  |  |
| slice | Yes | Yes |  |  | Yes |
| map | Yes |  |  | Yes | Yes |
| channel | Yes | Yes | Yes |  | Yes |

Values of above types can also be ranged over in for-range loops.

Types which values can be used as arguments of built-in function `len` can be called container types in broad sense.

## Comparison of built-in container types

| Type | Can New Elements Be Added into Values? | Are Elements of Values Replaceable? | Are Elements of Values Addressable? | Will Element Accesses Modify Value Lengths? | May Values Have Underlying Parts |
| --- | --- | --- | --- | --- | --- |
| string | No | No | No | No | Yes<sup>(1)</sup> |
| array | No | Yes<sup>(2)</sup> | Yes<sup>(2)</sup> | No | No |
| slice | No<sup>(3)</sup> | Yes | Yes | No | Yes |
| map | Yes | Yes | No | No | Yes |
| channel | Yes<sup>(4)</sup> | No | No | Yes | Yes |

<sup>(1)</sup> For the standard Go compiler/runtime.
<sup>(2)</sup> For addressable array values only.
<sup>(3)</sup> Generally, a slice value are modified by assigned another slice value to it by overwriting it. Here, such cases are not viewed as "add new elements". In fact, slice lengths can also be modified separately by calling the `reflect.SetLen` function. Increase the length of a slice by this way is kind of adding new elements into the slice. But the `reflect.SetLen` function is slow, so it is rarely used.
<sup>(4)</sup> For buffered channels which are still not full.

## Types which values can be represented with composite literals (`T{...}`)

Values of the following four kinds of types can be represented with composite literals:

| Type (`T`) | Is `T{}` a Zero Value of `T`? |
| --- | --- |
| struct | Yes |
| array | Yes |
| slice | No
(zero value is `nil`) |
| map | No
(zero value is `nil`) |

## Value sizes of all kinds of types

Please read [value copy cost](/article/fundamentals/value-copy-cost) for details.

## Types which zero values can be represented with `nil`

The zero values of the following types can be represented with `nil`.

| Type (`T`) | Size of `T(nil)` |
| --- | --- |
| pointer | 1 word |
| slice | 3 words |
| map | 1 word |
| channel | 1 word |
| function | 1 word |
| interface | 2 words |

The above listed sizes are for the standard Go compiler. One word means 4 bytes on 32-bit architectures and 8 bytes on 64-bit architectures. and [the indirect underlying parts](/article/fundamentals/value-part) of a value don't contribute to the size of the value.

The size of a zero value of a type is the same as any other values of the same type.

## Types we can implement methods for

Please read [methods in Go](/article/fundamentals/method) for details.

## Types which can be embedded in struct types

Please read [which types can be embedded](/article/fundamentals/type-embedding#embeddable-types) for details.

## Functions whose calls will/may be evaluated at compile time

If a function call is evaluated at compile time, its return results must be constants.

| Function | Return Type | Are Calls Always Evaluated at Compile Time? |
| --- | --- | --- |
| unsafe.Sizeof | `uintptr` | Yes, always.     But please note that the result of such a call is not viewed as a constant if the argument type of the call is a [type parameter](/article/generics/555-type-constraints-and-parameters). |
| unsafe.Alignof |
| unsafe.Offsetof |
| len | `int` | Not always.     From [Go specification](https://golang.org/ref/spec#Length_and_capacity):     the expression `len(s)` is constant if `s` is a string constant.     the expressions `len(s)` and `cap(s)` are constants if the type of `s` is an array or pointer to an array and the expression `s` does not contain channel receives or (non-constant) function calls.      Please note that, even if such a function call is evaluated at compile-time, the evaluation result is not viewed as a constant if the argument type of the call is a [type parameter](/article/generics/555-type-constraints-and-parameters). |
| cap |
| real | The result is an untyped value. Its default type is `float64`. | Not always.     From [Go spec](https://golang.org/ref/spec#Constants): the expressions `real(s)` and `imag(s)` are constants if `s` is a complex constant. |
| imag |
| complex | The result is an untyped value. Its default type is `complex128`. | Not always.     From [Go spec](https://golang.org/ref/spec#Constants): the expression `complex(sr, si)` is constant if both `sr` and `si` are numeric constants. |

## Addressable and unaddressable values

Please read [this FAQ item](/article/fundamentals/unofficial-faq#unaddressable-values) to get which values are addressable or unaddressable.

## Types which don't support comparisons

Please read [this FAQ item](/article/fundamentals/unofficial-faq#incomparable-types) to get which values are addressable or unaddressable.

## Which code elements are allowed to be declared but not used

|  | Allowed to Be Declared but Not Used? |
| --- |
| import | No |
| type | Yes |
| variable | Yes for package-level variables.
No for local variables (for the standard compiler). |
| constant | Yes |
| function | Yes |
| label | No |

## Named source code elements which can be declared together within `()`

Following source code elements (of the same kind) can be declared together within `()`:

- import
- type
- variable
- constant

Functions can't be declared together within `()`. Also labels.

## Named source code elements which can be declared both inside functions and outside any functions

Following named source code elements can be declared both inside functions and outside any functions:

- type
- variable
- constant

Imports must be declared before declarations of other elements (and after the package clause). Functions can only be declared outside any functions. Anonymous functions can be defined inside other function bodies, but such definitions are not function declarations. Labels must be declared inside functions.

## Expressions which evaluation results may contain optional additional values

The evaluation results of the following expressions may contain optional additional values:

|  | Syntax | Meaning of The Optional Value (`ok` in the syntax examples) | Will Omitting the Optional Result Affect Program Behavior? |
| --- | --- | --- |
| map element access | `e, ok = aMap[key]` | whether or not the accessed key is present in the map | No |
| channel value receive | `e, ok = <- aChannel` | whether or not the received value was sent before the channel was closed | No |
| type assertion | `v, ok = anInterface.(T)` | whether or not the dynamic type of the interface value matches the asserted type | Yes
(when the optional bool result is omitted, a panic occurs if the assertion fails.) |

## Ways to block the current goroutine forever by using the channel mechanism

Without importing any package, we can use the following ways to make the current goroutine ‎enter (and stay in) blocking state forever:

1. send a value to a channel which no ones will receive values from ```go

make(chan struct{}) <- struct{}{}
// or
make(chan<- struct{}) <- struct{}{}
```
2. receive a value from a never-closed channel which no values have been and will be sent to ```go

<-make(chan struct{})
// or
<-make(<-chan struct{})
// or
for range make(<-chan struct{}) {}
```
3. receive a value from (or send a value to) a nil channel ```go

chan struct{}(nil) <- struct{}{}
// or
<-chan struct{}(nil)
// or
for range chan struct{}(nil) {}
```
4. use a bare select block ```go

select{}
```

## Ways to concatenate strings

Please read [strings in Go](/article/fundamentals/string#string-concatenation) for details.

## Optimizations made by the standard Go compiler

Please read the [Go Optimizations 101](/category/optimizations) book.

## Run-time panic and crash cases

Please read [the Go 101 wiki article](https://github.com/go101/go101/wiki/Panic-and-crash-cases) for this summary.

todo: kinds of control flow blocks control flow statements return, break, fallthrough, continue, goto which control flow statements can be followed a label. which control flow statements can appear in which control flow blocks
