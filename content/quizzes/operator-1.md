---
title: "معامل 1"
slug: operator-1
group: quizzes
lang: ar
---
ماذا يطبع البرنامج التالي؟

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

الخيارات:

- true
- false
- truefalse
- (لا يطبع شيئًا)

<div class="note answer">

الإجابة: (لا يطبع شيئًا)

شغِّله على [Go play](https://go.dev/play/p/N4RCHuFudY-).

النقاط الأساسية:

- عند تقييم `a || b`، يُقيَّم التعبير `a` أولًا، ولن يُقيَّم التعبير `b` إلا إذا قُيِّم `a` على أنه `false`.
- عند تقييم `a && b`، يُقيَّم التعبير `a` أولًا، ولن يُقيَّم التعبير `b` إلا إذا قُيِّم `a` على أنه `true`.

</div>
