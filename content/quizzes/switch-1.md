---
title: "العبارة switch 1"
slug: switch-1
group: quizzes
lang: ar
---
ماذا يطبع البرنامج التالي؟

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

الخيارات:

- 0
- 1

<div class="note answer">

الإجابة: 1

شغّله على [Go play](https://go.dev/play/p/vfpqxb6FY2L).

النقاط الأساسية:

- ستدرج المصرِّفات [الفواصل المنقوطة تلقائياً](/article/fundamentals/line-break-rules) لشيفرة Go أثناء التصريف.
- تعبير switch الافتراضي هو `true` (من النوع المدمج `bool`).

التفاصيل الصغيرة المذكورة أعلاه هي اثنان فقط من نحو 100 تفصيل جُمعت في كتاب [Go Details & Tips 101](/category/details-and-tips).

</div>
