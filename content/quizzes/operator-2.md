---
title: "معامل 2"
slug: operator-2
group: quizzes
lang: ar
---
ماذا يطبع البرنامج التالي؟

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

الخيارات:

- 0
- 1
- 2
- 3

<div class="note answer">

الإجابة: 2

شغِّله على [Go play](https://go.dev/play/p/qbtozNmX-Pv).

النقاط الأساسية:

- في Go، بالنسبة إلى قيمة `x` من نوع `byte` (أي `uint8`) غير ثابتة وغير صفرية، يتجاوز `-x` نطاق النوع `byte` ويُلَفّ على هيئة `(-x + 256) % 256`.
- بالنسبة إلى متغير `x` من النوع `byte`، لا يحدث `x == -x` إلا عندما تكون `x` تساوي `0` أو `128`.

</div>
