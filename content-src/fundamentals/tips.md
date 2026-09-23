---
title: "Go Tips 101"
slug: tips
group: fundamentals
lang: en
---
Index

- [How to force package users to use struct composite literals with field names?](#force-to-use-keyed-struct-literals)
- [How to make a struct type incomparable?](#make-struct-type-incomparable)
- [Don't use value assignments with expressions interacting with each other.](#dont-use-assignments-with-expression-dependencies)
- [How to simulate `for i in 0..N` in some other languages?](#simulate-loop-from-0-to-n)
- [We should reset the pointers in the element slots which are freed up in all kinds of slice manipulations to avoid memory leaking if we can't make sure if the freed-up element slots will be reused later.](#reset-pointers-for-dead-elements)
- [Values of some types in standard packages are not expected to be copied.](#avoid-copying-values-of-some-types)
- [We can use the memclr optimization to reset some contiguous elements in an array or slice.](#memclr)
- [How to check if a value has a method without importing the `reflect` package?](#check-method-existence)
- [How to efficiently and perfectly clone a slice?](#clone-slice-efficiently-and-perfectly)
- [We should use the three-index subslice form at some scenarios.](#use-three-index-subslice-form)
- [Use anonymous functions to make some deferred function calls be executed earlier.](#execute-deferred-calls-earlier)
- [Make sure and show a custom defined type implements a specified interface type.](#assert-implementation)
- [Some compile-time assertion tricks.](#assert-at-compile-time)
- [How to declare maximum int and uint constants?](#declare-max-int-uint)
- [How to detect native word size at compile time?](#detect-word-size-at-compile-time)
- [How to guarantee that the 64-bit value operated by a 64-bit atomic function call is always 64-bit aligned on 32-bit architectures?](#_64bit-alignment-guarantee)
- [Avoid boxing large-size values into interface values.](#avoid-boxing-large-size-values)
- [Make optimizations by using BCE (bounds check elimination).](#make-use-of-bce)

## How to force package users to use struct composite literals with field names?

Package developers can put a non-exported zero-size field in a struct type definition, so that compilers will forbid package users using composite literals with some field items but without field names to create values of the struct type.

An example:

```go

// foo.go
package foo

type Config struct {
	_    [0]int
	Name string
	Size int
}
```

```go

// main.go
package main

import "foo"

func main() {
	//_ = foo.Config{[0]int{}, "bar", 123} // error
	_ = foo.Config{Name: "bar", Size: 123} // compile ok
}
```

Please try not to place the zero-size non-exported field as the last field in the struct, for [doing so might enlarge the size of the struct type](/article/fundamentals/unofficial-faq#final-zero-size-field).

## How to make a struct type incomparable?

Sometimes, we want to avoid a custom struct type being used a map key types, then we can put a field of a non-exported zero-size incomparable type in a struct type to make the struct type incomparable. For example:

```go

package main

type T struct {
	dummy        [0]func()
	AnotherField int
}

var x map[T]int // compile error: invalid map key type T

func main() {
	var a, b T
	_ = a == b // compile error: invalid operation:
}
```

## Don't use value assignments with expressions interacting with each other.

Currently (Go 1.25), there are [some evaluation orders in a multi-value assignment are unspecified](https://github.com/go101/go101/wiki/Some-evaluation-orders-in-multi-value-assignments-are-unspecified) when the expressions involved in the multi-value assignment interact with each other. So try to split a multi-value assignment into multiple single value assignments if there are, or you can't make sure whether or not there are, dependencies between the involved expressions.

In fact, in some bad-written single-value assignments, there are also expression evaluation order ambiguities. For example, the following program might print `[7 0 9]`, `[0 8 9]`, or `[7 8 9]`, depending on compiler implementations.

```go

package main

import "fmt"

var a = &[]int{1, 2, 3}
var i int
func f() int {
	i = 1
	a = &[]int{7, 8, 9}
	return 0
}

func main() {
	// The evaluation order of "a", "i"
	// and "f()" is unspecified.
	(*a)[i] = f()
	fmt.Println(*a)
}
```

In other words, a function call in a value assignment may the evaluation results of the non-function-call expressions in the same assignment. Please read [evaluation orders in Go](/article/fundamentals/evaluation-orders) for details.

## How to simulate `for i in 0..N` in some other languages?

We can range over an array with zero-size element or a nil array pointer to simulate such a loop. For example:

```go

package main

import "fmt"

func main() {
	const N = 5

	for i := range [N]struct{}{} {
		fmt.Println(i)
	}
	for i := range [N][0]int{} {
		fmt.Println(i)
	}
	for i := range (*[N]int)(nil) {
		fmt.Println(i)
	}
}
```

Note, since Go 1.22, we can just use `for i = range N`.

```go

package main

import "fmt"

func main() {
	const N = 5

	for i := range N {
		fmt.Println(i)
	}
}
```

## We should reset the pointers in the element slots which are freed up in all kinds of slice manipulations to avoid memory leaking if we can't make sure if the freed-up element slots will be reused later.

Please read how to [delete slice elements](/article/fundamentals/container#delete-slice-elements) and [kind-of memory leaking caused by not resetting pointers in dead slice elements](/article/fundamentals/memory-leaking#dead-slice-elements) for details.

## Values of some types in standard packages are not expected to be copied.

Values of the `bytes.Buffer` type, `strings.Builder` type and the types in the `sync` standard package are not recommended to be copied. (They really should not be copied, though it is no problems to copy them under some specified circumstances.)

The implementation of `strings.Builder` will detect invalid `strings.Builder` value copies. Once such a copy is found, panic will occur. For example:

```go

package main

import "strings"

func main() {
	var b strings.Builder
	b.WriteString("hello ")
	var b2 = b
	b2.WriteString("world!") // panic here
}
```

Copying values of the types in the `sync` standard package will be warned by the `go vet` command provided in Go Toolchain.

```go

// demo.go
package demo

import "sync"

func f(m sync.Mutex) { // warning
	m.Lock()
	defer m.Unlock()
	// do something ...
}
```

```

$ go vet demo.go
./demo.go:5: f passes lock by value: sync.Mutex
```

Copying `bytes.Buffer` values will never be detected at run time nor by the `go vet` command. Just be careful not to do this.

## We can use the memclr optimization to reset some contiguous elements in an array or slice.

Please read [the `memclr` optimization](/article/fundamentals/container#memclr) for details.

## How to check if a value has a method without importing the `reflect` package?

Use the way in the following example. (Assume the method needed to be checked is `M(int) string`.)

```go

package main

import "fmt"

type A int
type B int
func (b B) M(x int) string {
	return fmt.Sprint(b, ": ", x)
}

func check(v interface{}) bool {
	_, has := v.(interface{M(int) string})
	return has
}

func main() {
	var a A = 123
	var b B = 789
	fmt.Println(check(a)) // false
	fmt.Println(check(b)) // true
}
```

## How to efficiently and perfectly clone a slice?

Please read [this wiki article](https://github.com/go101/go101/wiki/How-to-perfectly-clone-a-slice%3F) and [this wiki article](https://github.com/go101/go101/wiki/How-to-efficiently-clone-a-slice%3F) for details.

## We should use the three-index subslice form at some scenarios.

Assume a package provides a `func NewX(...Option) *X` function, and the implementation of this function will merge the input options with some internal default options, then the following implementation is not recommended.

```go

func NewX(opts ...Option) *X {
	options := append(opts, defaultOpts...)
	// Use the merged options to build and return a X.
	// ...
}
```

The reason why the above implementation is not recommended is the `append` call may modify the underlying `Option` sequence of the argument `opts`. For most scenarios, it is not a problem. But for some special scenarios, it may cause some unexpected results.

To avoid modifying the underlying `Option` sequence of the input argument, we should use the following way instead.

```go

func NewX(opts ...Option) *X {
	opts = append(opts[:len(opts):len(opts)], defaultOpts...)
	// Use the merged options to build and return a X.
	// ...
}
```

On the other hand, for the callers of the `NewX` function, it is not a good idea to think and rely on the `NewX` function will not modify the underlying elements of the passed slice arguments, so it is best to pass these arguments with the three-index subslice form.

Another scenario at which we should use three-index subslice form is mentioned in [this wiki article](https://github.com/go101/go101/wiki/The-capacity-of-the-result-byte-%28or-rune%29-slice-of-a-conversion-from-a-string-is-undefined).

One drawback of three-index subslice forms is they are some verbose. In fact, I ever made [a proposal](https://github.com/golang/go/issues/25638) to make it less verbose, but it was declined.

## Use anonymous functions to make some deferred function calls be executed earlier.

Please read [this article](/article/fundamentals/defer-more#kind-of-resource-leaking) for details.

## Make sure and show a custom defined type implements a specified interface type.

We can assign a value of the custom defined type to a variable of type of the specified interface type to make sure the custom type implements the specified interface type, and more importantly, to show the custom type is intended to implement which interface types. Sometimes, writing docs in runnable code is much better than in comments.

```go

package myreader

import "io"

type MyReader uint16

func NewMyReader() *MyReader {
	var mr MyReader
	return &mr
}

func (mr *MyReader) Read(data []byte) (int, error) {
	switch len(data) {
	default:
		*mr = MyReader(data[0]) << 8 | MyReader(data[1])
		return 2, nil
	case 2:
		*mr = MyReader(data[0]) << 8 | MyReader(data[1])
	case 1:
		*mr = MyReader(data[0])
	case 0:
	}
	return len(data), io.EOF
}

// Any of the following three lines ensures
// type *MyReader implements io.Reader.
var _ io.Reader = NewMyReader()
var _ io.Reader = (*MyReader)(nil)
func _() {_ = io.Reader(nil).(*MyReader)}
```

## Some compile-time assertion tricks.

Besides the above one, there are more compile-time assertion tricks.

Several ways to guarantee a constant `N` is not smaller than another constant `M` at compile time:

```go

// Any of the following lines can guarantee N >= M
func _(x []int) {_ = x[N-M]}
func _(){_ = []int{N-M: 0}}
func _([N-M]int){}
var _ [N-M]int
const _ uint = N-M
type _ [N-M]int

// If M and N are guaranteed to be positive integers.
var _ uint = N/M - 1
```

One more way which is stolen from [@lukechampine](https://x.com/lukechampine/status/1026695476811390976). It makes use of the rule that [duplicate constant keys can't appear in the same composite literal](/article/fundamentals/container#value-literals).

```go

var _ = map[bool]struct{}{false: struct{}{}, N>=M: struct{}{}}
```

The above way looks some verbose but it is more general. It can be used to assert any conditions. It can be less verbose but needs a little more (negligible) memory:

```go

var _ = map[bool]int{false: 0, N>=M: 1}
```

Similarly, ways to assert two integer constants are equal to each other:

```go

var _ [N-M]int; var _ [M-N]int
type _ [N-M]int; type _ [M-N]int
const _, _ uint = N-M, M-N
func _([N-M]int, [M-N]int) {}

var _ = map[bool]int{false: 0, M==N: 1}

var _ = [1]int{M-N: 0} // the only valid index is 0
var _ = [1]int{}[M-N]  // the only valid index is 0

var _ [N-M]int = [M-N]int{}
```

Ways of how to assert a constant string is not blank:

```go

type _ [len(aStringConstant)-1]int
var _ = map[bool]int{false: 0, aStringConstant != "": 1}
var _ = aStringConstant[:1]
var _ = aStringConstant[0]
const _ = 1/len(aStringConstant)
```

The last line is stolen from Jan Mercl's [clever idea](https://groups.google.com/d/msg/golang-nuts/w1-JQMaH7c4/qzBFSPImBgAJ).

Sometimes, to avoid package-level variables consuming too much memory, we can put assertion code in a function declared with the blank identifier. For example,

```go

func _() {
	var _ = map[bool]int{false: 0, N>=M: 1}
	var _ [N-M]int
}
```

## How to declare maximum int and uint constants?

```go

const MaxUint = ^uint(0)
const MaxInt = int(^uint(0) >> 1)
```

## How to detect native word size at compile time?

This tip is Go unrelated.

```go

const Is64bitArch = ^uint(0) >> 63 == 1
const Is32bitArch = ^uint(0) >> 63 == 0
const WordBits = 32 << (^uint(0) >> 63) // 64 or 32
```

## How to guarantee that the 64-bit value operated by a 64-bit atomic function call is always 64-bit aligned on 32-bit architectures?

Please read [Go value memory layouts](/article/fundamentals/memory-layout) for details.

## Avoid boxing large-size values into interface values.

When a non-interface value is assigned to an interface value, a copy of the non-interface value will be boxed into the interface value. The copy cost depends on the size of the non-interface value. The larger the size, the higher the copy cost. So please try to avoid boxing large-size values into interface values.

In the following example, the costs of the latter two print calls are much lower than the former two.

```go

package main

import "fmt"

func main() {
	var a [1000]int

	// This cost of the two lines is high.
	fmt.Println(a)                   // a is copied
	fmt.Printf("Type of a: %T\n", a) // a is copied

	// The cost of the two lines is low.
	fmt.Printf("%v\n", a[:])
	fmt.Println("Type of a:", fmt.Sprintf("%T", &a)[1:])
}
```

About value sizes of different types, please read [value copy costs in Go](/article/fundamentals/value-copy-cost).

## Optimize Go code by making use of BCE (bounds check elimination).

Please read [this article](/article/optimizations/5-bce) to get what is BCE and how well BCE is supported by the standard Go compiler now.
