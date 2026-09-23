---
title: "switch 1"
slug: switch-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

func f() bool {
	return false
}

func main() {
	switch f() //
	{
	case true:
		println(1)
	case false:
		println(0)
	}
}
```

Choices:

- 0
- 1

<div class="note answer">

Answer: 1

Run it on [Go play](https://go.dev/play/p/vfpqxb6FY2L).

Key points:

- Go compilers will [insert semicolons automatically](/article/fundamentals/line-break-rules) for Go code in compiling.
- The default switch expression is `true` (of the builtin type `bool`).

The small details mentioned above are just two in about 100 ones collected in the [Go Details & Tips 101](/category/details-and-tips) book.

</div>
