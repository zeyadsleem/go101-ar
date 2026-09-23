---
title: "ثابت 4"
slug: const-4
group: quizzes
lang: ar
---
ما سلوك البرنامج التالي؟

```go

package main

import "unsafe"

const S = "go" // S[1]-S[0] == 8

func main() {
	var x *[8][8]byte
	println(unsafe.Sizeof((*x)[S[1]-S[0]][S[1]-S[0]]))
}
```

الخيارات:

- يطبع 1.
- يُصاب بـ panic في وقت التشغيل.
- يفشل في التصريف.

<div class="note answer">

الإجابة: يطبع 1.

شغِّله على [Go play](https://go.dev/play/p/ElskwAlPNxw).

النقاط الأساسية:

- بالنسبة إلى نص ثابت `S`، تُعامَل عبارة `S[i]` دائماً كقيمة غير ثابتة (يرجى قراءة مقال [النصوص في Go](/article/fundamentals/string) أو كتاب [تفاصيل ونصائح Go](/category/details-and-tips)). لذا يُصرَّف البرنامج.
- تُقيَّم استدعاءات `unsafe.Sizeof` في وقت التصريف. ولا تُستخدم في عمليات التقييم سوى معلومات النوع الخاصة بالمعطيات. ولا تُقيَّم التعبيرات `*x` و`S[1]-S[0]` وغيرها أبداً في وقت التشغيل. لذا لن يحدث أي panic من نوع "index out of range".

</div>
