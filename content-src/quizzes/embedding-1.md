---
title: "embedding 1"
slug: embedding-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

type A struct {
	g int
}

func (A) m() int {
	return 1
}

type B int

func (B) g() {}

func (B) f() {}

type C struct{
	A
	B
}

func (C) m() int {
	return 9
}

func main() {
	var c interface{} = C{}
	_, bf := c.(interface{f()})
	_, bg := c.(interface{g()})
	i := c.(interface{m() int})
	println(bf, bg, i.m())
}
```

Choices:

- false false 9
- false true 9
- true false 9
- true true 9
- false false 1
- false true 1
- true false 1
- true true 1

<div class="note answer">

Answer: true false 9

Run it on [Go play](https://go.dev/play/p/8afpI_sARYh).

Key points:

- Field `C.A.g` and method `C.B.g` collide, so they are both not promoted.
- Method `C.B.f` gets promoted as `C.f`.
- Method `C.m` overrides `C.A.m`.

Please read [type embedding](/article/fundamentals/type-embedding) for more detailed explanations.

</div>
