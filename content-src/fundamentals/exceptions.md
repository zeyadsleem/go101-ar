---
title: "Syntax/Semantics Exceptions in Go"
slug: exceptions
group: fundamentals
lang: en
---
This article will list all kinds of syntax/semantics exceptions in Go. Some of these exceptions are syntactic sugars to make programming convenient, some are caused built-in generic privileges, some exists for history reasons, and some exists for other reasons in logic.

## Nested function calls

The basic rule:

<div class="note">

<div class="note">

If the number of the return results of a function call is not zero, and the return results can be used as the whole arguments of another function call, then the former function call can be nested in the latter function call, the former nested call can't mix up with other arguments of the latter nesting call.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

If a function call returns exactly one result, then the function call can be always be used as a single-value argument in other function calls, the single-result function call can mix up with other arguments of the nesting function calls.

</div>

</div>

Example:

```go

package main

import (
	"fmt"
)

func f0() float64 {return 1}
func f1() (float64, float64) {return 1, 2}
func f2(float64, float64) {}
func f3(float64, float64, float64) {}
func f4()(x, y []int) {return}
func f5()(x map[int]int, y int) {return}

type I interface {m()(float64, float64)}
type T struct{}
func (T) m()(float64, float64) {return 1, 2}

func main() {
	// These lines compile okay.
	f2(f0(), 123)
	f2(f1())
	fmt.Println(f1())
	_ = complex(f1())
	_ = complex(T{}.m())
	f2(I(T{}).m())

	// These lines don't compile.
	/*
	f3(123, f1())
	f3(f1(), 123)
	*/

	// This line compiles okay only since
	// Go Toolchain 1.15.
	println(f1())

	// The following 3 lines compile okay
	// only since Go Toolchain 1.13.
	copy(f4())
	delete(f5())
	_ = complex(I(T{}).m())
}
```

## Select struct fields

The basic rule:

<div class="note">

<div class="note">

Pointer values have no fields.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

We can select the fields of a struct value through pointers of the struct value.

</div>

</div>

Example:

```go

package main

type T struct {
	x int
}

func main() {
	var t T
	var p = &t

	p.x *= 2
	// The above line is a sugar of the following line.
	(*p).x *= 2
}
```

## Receiver arguments of method calls

The basic rule:

<div class="note">

<div class="note">

The methods explicitly declared for type `*T` are not methods of type `T` for sure.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

Although the methods explicitly declared for type `*T` are not methods of type `T`, addressable values of type `T` can be used as the receiver arguments of calls to these methods.

</div>

</div>

Example:

```go

package main

type T struct {
	x int
}

func (pt *T) Double() {
	pt.x *= 2
}

func main() {
	// T{3}.Double() // This line fails to compile.

	var t = T{3}

	t.Double() // t.x == 6 now
	// The above line is a sugar of the following line.
	(&t).Double() // t.x == 12 now
}
```

## Take addresses of composite literal values

The basic rule:

<div class="note">

<div class="note">

Literal values are unaddressable and unaddressable values can't be taken addresses.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

Although composite literal values are not addressable, they can be taken addresses explicitly.

</div>

</div>

Please read [structs](/article/fundamentals/struct#take-composite-literal-address) and [containers](/article/fundamentals/container#take-composite-literal-address) for details.

## Selectors on named one-Level pointers

The basic rule:

<div class="note">

<div class="note">

Generally, selectors can't be used on values of [named](/article/fundamentals/type-system-overview#underlying-type) pointer types.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

If `x` is a value of a named one-level pointer type, and selector `(*x).f` is a legal selector, then the `x.f` is also a legal selector, it can be viewed as a shorthand of `(*x).f`.

</div>

</div>

Selectors can never be used on values of multi-level pointer types, no matter whether the multi-level pointer types are named or not.

Exception of the sugar:

<div class="note">

<div class="note">

The sugar is only valid if `f` denotes a struct field, it is not valid if `f` denotes a method.

</div>

</div>

Example:

```go

package main

type T struct {
	x int
}

func (T) y() {
}

type P *T
type PP **T // a multi-level pointer type

func main() {
	var t T
	var p P = &t
	var pt = &t   // type of pt is *T
	var ppt = &pt // type of ppt is **T
	var pp PP = ppt
	_ = pp

	_ = (*p).x // legal
	_ = p.x    // also legal (for x is a field)

	_ = (*p).y // legal
	// _ = p.y // illegal (for y is a method)

	// Following ones are all illegal.
	/*
	_ = ppt.x
	_ = ppt.y
	_ = pp.x
	_ = pp.y
	*/
}
```

## The addressability of a container and its elements

The basic rule:

<div class="note">

<div class="note">

If a container is addressable, then its elements are also addressable.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Elements of a map are always unaddressable, even if the map itself is addressable.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

Elements of a slice are always addressable, even if the slice itself is not addressable.

</div>

</div>

Example:

```go

package main

func main() {
	var m = map[string]int{"abc": 123}
	_ = &m // okay

	// The exception:
	// p = &m["abc"] // error: map elements are unaddressable

	// The sugar:
	f := func() []int { // return results are unaddressable
		return []int{0, 1, 2}
	}
	// _ = &f() // error: f() is unaddressable
	_ = &f()[2] // okay
}
```

## Modify unaddressable values

The basic rule:

<div class="note">

<div class="note">

Unaddressable values can't be modified. In other words, unaddressable values shouldn't appear in assignments as destination values.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Although map element values are unaddressable, they can be modified and appear in assignments as destination values. (But map elements can't be modified partially, they can only be overwritten wholly, a.k.a., replaced.)

</div>

</div>

Example:

```go

package main

func main() {
	type T struct {
		x int
	}

	var mt = map[string]T{"abc": {123}}
	// Map elements are unaddressable.
	// _ = &mt["abc"] // error
	// Partial modification is not allowed.
	// mt["abc"].x = 456 // error
	// It is ok to replace a map element as a whole.
	mt["abc"] = T{x: 789}
}
```

## Function Parameters

The basic rule:

<div class="note">

<div class="note">

Each parameter is a value of some type.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The first parameters of the built-in `make` and `new` functions are types.

</div>

</div>

## Function names in one package

The basic rule:

<div class="note">

<div class="note">

Names of declared functions can't be duplicated in one package.

</div>

</div>

Exception:

<div class="note">

<div class="note">

There can be multiple functions declared with names as `init` (and types as `func()`).

</div>

</div>

## Function calls

The basic rule:

<div class="note">

<div class="note">

Functions whose names are not the blank identifier can be called in user code.

</div>

</div>

Exception:

<div class="note">

<div class="note">

`init` functions can't be called in user code.

</div>

</div>

## Functions being used as values

The basic rule:

<div class="note">

<div class="note">

Declared functions can be used as function values.

</div>

</div>

Exception:

<div class="note">

<div class="note">

`init` functions can not be used as function values.

</div>

</div>

Example:

```go

package main

import "fmt"
import "unsafe"

func init() {}

func main() {
	// These ones are okay.
	var _ = main
	var _ = fmt.Println

	// This one fails to compile.
	var _ = init
}
```

## The manners of type argument passing

The basic rule:

<div class="note">

<div class="note">

In a type argument list, all type arguments are enclosed in square brackets and they are separated by commas in the list.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The manners of type argument lists passed to built-in generic type instantiations vary in different forms. Each key type argument of instantiated map types is individually enclosed in square brackets. Other type arguments are not enclosed. The type argument of an instantiation of built-in `new` generic function is enclosed in parentheses. The type argument of an instantiation of the built-in `make` generic function is mixed with value arguments and these type and value arguments are enclosed in parentheses.

</div>

</div>

## Discard return values of function calls

The basic rule:

<div class="note">

<div class="note">

The return values of a function call can be discarded altogether.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The return values of calls to the built-in functions which are documented in the `builtin` and `unsafe` standard packages, can't be discarded, if the called function has return results.

</div>

</div>

Exception in exception:

<div class="note">

<div class="note">

The return values of a call to the built-in `copy` and `recover` functions can be all discarded, even if the two functions have return results.

</div>

</div>

## Declared variables

The basic rule:

<div class="note">

<div class="note">

Declared variables are always addressable.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The [predeclared `nil`](https://golang.org/pkg/builtin/#pkg-variables) variable is not addressable.

</div>

</div>

So, `nil` is an immutable variable.

## Argument passing

The basic rule:

<div class="note">

<div class="note">

An argument can be passed to the corresponding function parameter only if the argument is assignable to the corresponding function parameter type.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

If the first slice argument of a `copy` and `append` function call is a byte slice, then the second argument can be a string, whereas a string value is not assignable to the second parameter type (also a byte slice). (For an `append` call, assume the second argument is passed with the form `arg...`.)

</div>

</div>

Example:

```go

package main

func main() {
	var bs = []byte{1, 2, 3}
	var s = "xyz"

	copy(bs, s)
	// The above line is a sugar (and an optimization)
	// for the following line.
	copy(bs, []byte(s))

	bs = append(bs, s...)
	// The above line is a sugar (and an optimization)
	// for the following line.
	bs = append(bs, []byte(s)...)
}
```

## Comparisons

The basic rule:

<div class="note">

<div class="note">

Map, slice and function types don't support comparison.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Map, slice and function values can be compared to the predeclared untyped `nil` identifier.

</div>

</div>

Example:

```go

package main

func main() {
	var s1 = []int{1, 2, 3}
	var s2 = []int{7, 8, 9}
	//_ = s1 == s2 // error: slice values can't be compared
	_ = s1 == nil // ok
	_ = s2 == nil // ok

	var m1 = map[string]int{}
	var m2 = m1
	// _ = m1 == m2 // error: map values can't be compared
	_ = m1 == nil
	_ = m2 == nil

	var f1 = func(){}
	var f2 = f1
	// _ = f1 == f2 // error: functions can't be compared
	_ = f1 == nil
	_ = f2 == nil
}
```

## Comparisons 2

The basic rule:

<div class="note">

<div class="note">

If a value can be implicitly converted to a comparable type, then the value can be compared to the values of the comparable type.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The values of a non-interface incomparable type can't be compared to values of an interface type, even if the non-interface incomparable type implements the interface type (so values of the non-interface incomparable type can be implicitly converted to the interface type).

</div>

</div>

Please read [comparison rules](/article/fundamentals/value-conversions-assignments-and-comparisons#comparison-rules) for examples.

## Blank composite literals

The basic rule:

<div class="note">

<div class="note">

If the values of a type `T` can be represented with composite literals, then `T{}` is its zero value.

</div>

</div>

Exception:

<div class="note">

<div class="note">

For a map or a slice type `T`, `T{}` isn't its zero value. Its zero value is represented with `nil`.

</div>

</div>

Example:

```go

package main

import "fmt"

func main() {
	// new(T) returns the address of a zero value of type T.

	type T0 struct {
		x int
	}
	fmt.Println( T0{} == *new(T0) ) // true
	type T1 [5]int
	fmt.Println( T1{} == *new(T1) ) // true

	type T2 []int
	fmt.Println( T2{} == nil ) // false
	type T3 map[int]int
	fmt.Println( T3{} == nil ) // false
}
```

## Container element iterations

The basic rule:

<div class="note">

<div class="note">

Only container values can be ranged, the iterated values are container elements. The element key/index will also be returned alongside of each iterated element.

</div>

</div>

Exception 1:

<div class="note">

<div class="note">

The iterated values are runes if the ranged containers are strings, instead of the byte elements of strings.

</div>

</div>

Exception 2:

<div class="note">

<div class="note">

The element index (order) will not be returned alongside of each iterated element when iterating channels.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

Array pointers can also be ranged to iterate array elements, though pointers are not containers.

</div>

</div>

## Methods of built-in types

The basic rule:

<div class="note">

<div class="note">

Generally, built-in types have no methods.

</div>

</div>

Exception:

<div class="note">

<div class="note">

The built-in `error` type has a `Error() string` method.

</div>

</div>

## Types of values

The basic rule:

<div class="note">

<div class="note">

Each value has either a type or a default type.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Untyped `nil` has neither a type nor a default type.

</div>

</div>

## Constant values

The basic rule:

<div class="note">

<div class="note">

Constant values never change. Constants can be assigned to variables.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Predeclared `iota` is a built-in constant which is bound with `0`, but its value is not constant. Its value will start from `0` and increase one constant specification by constant specification in a constant declaration, though the increments happen at compile time.

</div>

</div>

Exception 2:

<div class="note">

<div class="note">

`iota` can only be used within constant declarations. It can't be assigned to variables in variable declarations.

</div>

</div>

## Behavior change caused by discarding the optional evaluation results of expressions

The basic rule:

<div class="note">

<div class="note">

Whether or not the optional evaluation result of an expression presents will not affect program behavior.

</div>

</div>

Exception:

<div class="note">

<div class="note">

Missing the optional result value in a type assertion will make current goroutine panic if the type assertion fails.

</div>

</div>

Example:

```go

package main

func main() {
	var ok bool

	var m = map[int]int{}
	_, ok = m[123] // will not panic
	_ = m[123]     // will not panic

	var c = make(chan int, 2)
	c <- 123
	close(c)
	_, ok = <-c // will not panic
	_ = <-c     // will not panic

	var v interface{} = "abc"
	_, ok = v.(int) // will not panic
	_ = v.(int)     // will panic!
}
```

## `else` keyword followed by a code block

The basic rule:

<div class="note">

<div class="note">

The `else` keyword must be followed by an explicit code block `{...}`.

</div>

</div>

Sugar:

<div class="note">

<div class="note">

The `else` keyword may be followed by a `if` code block (which is implicit).

</div>

</div>

For example, in the following code, function `foo` compiles okay, but function `bar` doesn't.

```go

func f() []int {
	return nil
}

func foo() {
	if vs := f(); len(vs) == 0 {
	} else if len(vs) == 1 {
	}

	if vs := f(); len(vs) == 0 {
	} else {
		switch {
		case len(vs) == 1:
		default:
		}
	}

	if vs := f(); len(vs) == 0 {
	} else {
		for _, _ = range vs {
		}
	}
}

func bar() {
	if vs := f(); len(vs) == 0 {
	} else switch { // error
	case len(vs) == 1:
	default:
	}

	if vs := f(); len(vs) == 0 {
	} else for _, _ = range vs { // error
	}
}
```
