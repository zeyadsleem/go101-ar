---
title: "scope 1"
slug: scope-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

func f(n int) (r int) {
	a, r := n-1, n+1
	if a+a == r {
		c, r := n, n*n
		r = r - c
	}
	return r
}

func main() {
	println(f(3))
}
```

Choices:

- 4
- 6

<div class="note answer">

Answer: 4

Run it on [Go play](https://go.dev/play/p/YimtmACsxOP).

Key point:

- The `r` variable declared in the inner block is not a re-declaration of the one (the return result) declared in the function top block. It is totally a new declared variable. So the return result is not modified in the inner block.

</div>
