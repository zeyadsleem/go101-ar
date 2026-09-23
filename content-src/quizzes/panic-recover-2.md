---
title: "panic/recover 2"
slug: panic-recover-2
group: quizzes
lang: en
---
What does the following program print?

```go

package main

func main() {
	defer func() {
		println(recover().(int))
	}()
	defer func() {
		defer func() {
			recover()
		}()
		defer recover()
		panic(3)
	}()
	defer func() {
		defer func() {
			defer func() {
				recover()
			}()
		}()
		defer recover()
		panic(2)
	}()
	panic(1)
}
```

Choices:

- 1
- 2
- 3
- <nil>

<div class="note answer">

Answer: 2

Run it on [Go play](https://go.dev/play/p/xawck_2YOWz).

Key points:

- Except the two `recover` calls at line 9 and 5, the other ones are all no-op.
- The `recover` calls at line 9 recovers the panic `3`.
- The `recover` calls at line 5 recovers the panic `2`.
- The the panic `1` is never recovered, but it is suppressed by the panic `2`.

Please read [Explain Panic/Recover Mechanism in Detail](/article/fundamentals/panic-and-recover-more) for details.

</div>
