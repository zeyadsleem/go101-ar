---
title: "reflect 1"
slug: reflect-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

import "reflect"

type I interface {
	foo()
	Bar()
}

type T struct {}

func (T) foo() {}
func (T) Bar() {}

func main() {
	var t T
	var i I = t
	var x = reflect.ValueOf(t)
	var y = reflect.ValueOf(&i).Elem()
	println(x.NumMethod(), y.NumMethod())
}
```

Choices:

- 1 1
- 1 2
- 2 1
- 2 2

<div class="note answer">

Answer: 1 2

Run it on [Go play](https://go.dev/play/p/f8V9JXl4Das).

Key point:

- the `reflect.Value.NumMethod` method counts unexported methods for interface types/values, but only counts exported methods for non-interface types/values.

</div>
