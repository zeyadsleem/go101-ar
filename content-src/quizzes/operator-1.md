---
title: "operator 1"
slug: operator-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

var x, y = true, false

func o(b bool) bool {
	print(b)
	return !b
}

func main() {
	_ = x || o(x)
	_ = y && o(y)
}
```

Choices:

- true
- false
- truefalse
- (It prints nothing)

<div class="note answer">

Answer: (It prints nothing)

Run it on [Go play](https://go.dev/play/p/N4RCHuFudY-).

Key points:

- When evaluating `a || b`, the expression `a` is evaluated firstly and the expression `b` will be only evaluated if `a` is evaluated as `false`.
- When evaluating `a && b`, the expression `a` is evaluated firstly and the expression `b` will be only evaluated if `a` is evaluated as `true`.

</div>
