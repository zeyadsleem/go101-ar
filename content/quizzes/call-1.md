---
title: "استدعاء دالة 1"
slug: call-1
group: quizzes
lang: ar
---
ما سلوك البرنامج التالي؟

```go

package main

func f(vs ...interface{}) {
	print(len(vs))
}

func main() {
	f()
	f(nil)
	f(nil...)
}
```

الخيارات:

- يطبع: 0 0 0.
- يطبع: 0 1 0.
- يطبع: 0 1 1.
- يفشل في التصريف.

<div class="note answer">

الإجابة: يطبع `0 1 0`.

شغِّله على [Go play](https://go.dev/play/p/5CW6f2UatfF).

النقاط الأساسية:

- تُعامَل القيمة `nil` في `f(nil...)` كشريحة nil (من النوع `[]interface{}`).
- تُعامَل القيمة `nil` في `f(nil)` كعنصر داخل شريحة. فالاستدعاء `f(nil)` مكافئ لـ `f([]interface{}{nil}...)`.
- الاستدعاء `f()` مكافئ لـ `f(nil...)`.

</div>
