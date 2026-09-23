---
title: "operator 2"
slug: operator-2
group: quizzes
lang: en
---
What does the following program print?

```go

package main

func main() {
	count := 0
	for i := range [256]struct{}{} {
		if n := byte(i); n == -n {
			count++
		}
	}
	println(count)
}
```

Choices:

- 0
- 1
- 2
- 3

<div class="note answer">

Answer: 2

Run it on [Go play](https://go.dev/play/p/qbtozNmX-Pv).

Key points:

- In Go, for a `byte` (a.k.a. `uint8`) non-constant non-zero value `x`, `-x` overflows the range of type `byte` and is wrapped as `(-x + 256) % 256`.
- For a variable `x` of type `byte`, `x == -x` happens only when `x` is `0` or `128`.

</div>
