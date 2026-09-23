---
title: "const 4"
slug: const-4
group: quizzes
lang: en
---
What is the behavior of the following program?

```go

package main

import "unsafe"

const S = "go" // S[1]-S[0] == 8

func main() {
	var x *[8][8]byte
	println(unsafe.Sizeof((*x)[S[1]-S[0]][S[1]-S[0]]))
}
```

Choices:

- It prints 1.
- It panics at run time.
- It fails to compile.

<div class="note answer">

Answer: it prints 1.

Run it on [Go play](https://go.dev/play/p/ElskwAlPNxw).

Key points:

- For a constant string `S`, the expression `S[i]` is always treated as a non-constant (please read the [strings in Go](/article/fundamentals/string) article or [Go Details and Tips](/category/details-and-tips) book). So the program compiles.
- `unsafe.Sizeof` calls are evaluated at compile time. In the evaluations, only the type information of the arguments are used. The expressions `*x` and `S[1]-S[0]` etc are never evaluated at run time. So no "index out of range" panics will occur.

</div>
