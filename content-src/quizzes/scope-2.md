---
title: "scope 2"
slug: scope-2
group: quizzes
lang: en
---
What does the following program print?

```go

package main

var f = func(x int) {}

func Bar() {
	f := func(x int) {
		if x >= 0 {
			print(x)
			f(x - 1)
		}
	}
	f(2)
}

func Foo() {
	f = func(x int) {
		if x >= 0 {
			print(x)
			f(x - 1)
		}
	}
	f(2)
}

func main() {
	Bar()
	print(" | ")
	Foo()
}
```

Choices:

- 2 | 2
- 2 | 210
- 210 | 2
- 210 | 210

<div class="note answer">

Answer: 2 | 210

Run it on [Go play](https://go.dev/play/p/eOaoWXNUKJ2).

Key points:

- In the `Bar` function, the second `f` (the one in the call `f(x - 1)`) is the package-level `f`.
- In the `Foo` function, all three `f` are the package-level `f`.

Please read [code blocks and identifier scopes](/article/fundamentals/blocks-and-scopes) for more detailed explanations.

</div>
