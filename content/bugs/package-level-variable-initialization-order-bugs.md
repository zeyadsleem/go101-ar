---
title: "بعض أخطاء ترتيب تهيئة المتغيرات على مستوى الحزمة المعروفة في إصدارات معيّنة من سلسلة أدوات Go"
slug: package-level-variable-initialization-order-bugs
group: bugs
lang: ar
---
## الحالة 1

بسبب [خطأ في تضمين الدوال](https://github.com/golang/go/issues/66585) (استدعاء الدالة `foo()` مُضمَّن هنا)، مع إصدارات سلسلة أدوات Go السابقة لـ v1.23، يطبع البرنامج التالي `1 0`، لكن ينبغي أن يطبع `1 1` وفق [القواعد](/article/fundamentals/evaluation-orders) المحددة في مواصفة Go.

تم إصلاح الخطأ منذ سلسلة أدوات Go v1.23.

```go

package main

var x = 0
var a = foo()
var b = x

func foo() int {
	x++
	return x
}

func main() {
	println(a, b)
}
```

## الحالة 2

بسبب [خطأ في تحسين المصرِّف](https://github.com/golang/go/issues/51913)، مع إصدارات سلسلة أدوات Go السابقة لـ v1.22، يطبع البرنامج التالي `true`، لكن ينبغي أن يطبع `false` وفق [القواعد](/article/fundamentals/evaluation-orders) المحددة في مواصفة Go.

تم إصلاح الخطأ منذ سلسلة أدوات Go v1.22.

```go

package main

var _ = func() int {
	a = false
	return 0
}()

var a = true
var b = a

func main() {
	println(b)
}
```

## الحالة 3

بسبب [خطأ في المصرِّف](https://github.com/golang/go/issues/22326)، مع إصدارات سلسلة أدوات Go السابقة لـ v1.12، يطبع البرنامج التالي `5 4`، لكن ينبغي أن يطبع `4 5` وفق [القواعد](/article/fundamentals/evaluation-orders) المحددة في مواصفة Go.

تم إصلاح الخطأ منذ سلسلة أدوات Go v1.13.

```go

package main

var (
  a = c
  b = f()
  c = f()
  d = 3
)

func f() int {
  d++
  return d
}

func main() {
	println(b, c)
}
```
