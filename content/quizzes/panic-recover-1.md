---
title: "panic/recover 1"
slug: panic-recover-1
group: quizzes
lang: ar
---
ماذا يطبع البرنامج التالي؟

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

الخيارات:

- 21
- <nil>1
- <nil>2
- 1<nil>

<div class="note answer">

الإجابة: 21

شغِّله على [Go play](https://go.dev/play/p/SDN_OE_xAxz).

النقاط الأساسية:

- نداءا `recover` في السطرين 14 و12 بلا تأثير.
- نداء `recover` في السطر 10 يلتقط حالة panic `2`.
- نداء `recover` في السطر 7 يلتقط حالة panic `1`.

يُرجى قراءة [شرح آلية panic/recover بالتفصيل](/article/fundamentals/panic-and-recover-more) للتفاصيل.

</div>
