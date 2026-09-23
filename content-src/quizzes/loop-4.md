---
title: "loop 4"
slug: loop-4
group: quizzes
lang: en
---
What does the following program print?

```go

package main

func main() {
	i, s := 9, []int{}

	for i = range s {}
	print(i)

	for i = 0; i < len(s); i++ {}
	print(i)

	s = append(s, 1, 2, 3, 4, 5)

	for i = range s {}
	print(i)

	for i = 0; i < len(s); i++ {}
	println(i)
}
```

Choices:

- 0055
- 9055
- 9045
- 0045

<div class="note answer">

Answer: 9045

Run it on [Go play](https://go.dev/play/p/muRnQApAInP).

Key point:

- A `for-range` loop never set the first iteration variable to an invalid index.

</div>
