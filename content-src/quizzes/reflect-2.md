---
title: "reflect 2"
slug: reflect-2
group: quizzes
lang: en
---
What does the following program print?

```go

package main

import "reflect"

type T struct{
  A int
  b int
}

func (T) M() {}
func (T) m() {}

func main() {
	v := reflect.ValueOf(T{})
	println(v.NumField(), v.NumMethod())
}
```

Choices:

- 1 1
- 1 2
- 2 1
- 2 2

<div class="note answer">

Answer: 2 1

Run it on [Go play](https://go.dev/play/p/bvWfO-zkRxF).

Key point:

- the `reflect.Value.NumMethod` method only counts exported methods for non-interface types/values.
- the `reflect.Value.NumField` method counts both exported and unexported fields.

</div>
