---
title: "panic/recover 1"
slug: panic-recover-1
group: quizzes
lang: en
---
What does the following program print?

```go

package main

import "fmt"

func main() {
	defer func() {
		fmt.Print(recover())
	}()
	defer func() {
		defer fmt.Print(recover())
		defer panic(1)
		recover()
	}()
	defer recover()
	panic(2)
}
```

Choices:

- 21
- <nil>1
- <nil>2
- 1<nil>

<div class="note answer">

Answer: 21

Run it on [Go play](https://go.dev/play/p/SDN_OE_xAxz).

Key points:

- The two `recover` calls at line 14 and 12 are no-op.
- The `recover` calls at line 10 catches the panic `2`.
- The `recover` calls at line 7 catches the panic `1`.

Please read [Explain Panic/Recover Mechanism in Detail](/article/fundamentals/panic-and-recover-more) for details.

</div>
