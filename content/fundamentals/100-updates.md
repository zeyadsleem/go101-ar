---
title: "سجل تحديثات Go (الأساسيات) 101"
slug: 100-updates
group: fundamentals
lang: ar
---
## v1.23.a (2024/Oct/16)

- إضافة قسم [المرور على الدوال (Range Over Functions)](/article/fundamentals/function).

## v1.22.a (2024/Mar/18)

- قدّمت Go 1.22 حلقات `for range Integer` وغيّرت دلالات كتل شيفرة حلقات for. وقد عُدّلت المقالات ذات الصلة وفقاً لذلك:
- [تدفقات التحكم الأساسية](/article/fundamentals/control-flows)
- [Goroutines واستدعاءات الدوال المؤجلة وPanic/Recover](/article/fundamentals/control-flows-more)
- [المصفوفات والشرائح والخرائط في Go](/article/fundamentals/container)

## v1.21.a (2023/Oct/11)

- أضافت Go 1.21 [دالة مدمجة `clear`](/article/fundamentals/container).
- منذ Go 1.21، [سيُنتج الاستدعاء `panic(nil)` حالة panic جديدة غير nil في وقت التشغيل](/article/fundamentals/panic-and-recover-use-cases).

## v1.20.a (2023/Feb/01)

- بدأت Go 1.20 [في دعم تحويلات الشريحة إلى مصفوفة](/article/fundamentals/container).
- أضافت Go 1.20 [ثلاث دوال جديدة في حزمة "unsafe"](/article/fundamentals/unsafe): `SliceData` و`String` و`StringData`.
- منذ Go 1.20، سيُهيَّأ مولّد الأرقام العشوائية العام في حزمة `math/rand` تلقائياً ببذرة.
- الإشارة إلى أن `-gcflags="-d=ssa/check_bce"` لا يعمل مع بعض الدوال العامة (generic functions) في فصل [إزالة فحص الحدود (Bounds Check Elimination)](/article/optimizations/5-bce).

## v1.19.a (2022/Aug/29)

- أضافت Go 1.19 [بعض الأنواع الذرّية (atomic types)](/article/fundamentals/concurrent-atomic-operation).
- حدّثت Go 1.19 [ضمانات ترتيب الذاكرة](/article/fundamentals/memory-model).

## v1.18.a (2022/Apr/06)

- أضافت Go 1.18 دعم الأجناس العامة المخصصة. وقد عُدّلت عدة مقالات في Go 101 وفقاً لذلك، وتشمل أساساً
- [الواجهات في Go](/article/fundamentals/interface)
- [نظرة عامة على نظام الأنواع في Go](/article/fundamentals/type-system-overview) (لاحظ أن مصطلح "النوع المسمّى" أُعيد إضافته).

## v1.17.b (2021/Sep/10)

- تحسين شروح التقييم الضمني لقيمة الطريقة. اقرأ [هذا](/article/fundamentals/method) و[هذا](/article/fundamentals/type-embedding) للتفاصيل.

## 1.16.b (2021/May/18)

- إضافة محتويات Go 1.17

## 1.16.a (2021/Feb/18)

- دعم ميزة التضمين في Go 1.16.

## 1.15.b (2020/Oct/09)

- وصف المزيد من التفاصيل المتعلقة بـ [reflect.DeepEqual](/article/fundamentals/details).
- إضافة [استثناء نحوي جديد](/article/fundamentals/exceptions).

## 1.15.a (2020/Aug/07)

- الإشارة إلى أنه منذ Go Toolchain 1.15، صار استخدام make+copy لنسخ الشرائح أكثر كفاءة دائماً من استخدام append للنسخ.

## 1.14.g (2020/Jun/12)

- إزالة التفصيل الجديد الذي أُضيف في 1.14.e: سلوك مقارنة قيم البنيات التي تحتوي حقولاً قابلة للمقارنة وأخرى غير قابلة للمقارنة، أو قيم المصفوفات التي تحتوي عناصر قابلة للمقارنة وأخرى غير قابلة للمقارنة، غير محدد. والسبب هو [أن السلوك سيُحدَّد](https://github.com/golang/go/issues/8606).
- إضافة [تفصيل جديد](/article/fundamentals/details): حول استعارضات (assertions) التحويل إلى واجهة المستحيلة التي يمكن كشفها في وقت التصريف.

## 1.14.f (2020/Jun/02)

- تغيير جميع استخدامات "Go SDK" إلى "Go Toolchain".

## 1.14.e (2020/May/06)

- إضافة [تفصيل جديد](/article/fundamentals/details): سلوك مقارنة قيم البنيات التي تحتوي حقولاً قابلة للمقارنة وأخرى غير قابلة للمقارنة، أو قيم المصفوفات التي تحتوي عناصر قابلة للمقارنة وأخرى غير قابلة للمقارنة، غير محدد.
- إضافة [تفصيل جديد](/article/fundamentals/details): في مقارنات قيم البنيات، ستُتجاهل الحقول الفارغة (blank fields).

## 1.14.d (2020/Apr/25)

- أُزيلت المحتويات المتعلقة بـ `runtime.KeepAlive` من مقال [المؤشرات غير الآمنة (Unsafe Pointers)](/article/fundamentals/unsafe). أعتذر عن نشر بعض المعلومات الخاطئة في هذا المقال سابقاً.

## 1.13.i (2019/Oct/31)

- إصلاح خطأ في شيفرة المثال في قسم [حذف مقطع من عناصر الشريحة](/article/fundamentals/container) من مقال "المصفوفات والشرائح والخرائط في Go".
- تصحيح الشروح في [لحظة تقييم قيم الدوال المؤجلة](/article/fundamentals/function).
- أُعيدت [تسمية](/article/fundamentals/panic-and-recover-more) مقال "الأماكن الصحيحة لاستدعاء الدالة المدمجة `recover`" إلى "شرح آلية Panic/Recover بالتفصيل". وقد أُعيدت كتابته بالكامل تقريباً.

## 1.13.h (2019/Oct/18)

- تصحيح الشروح الخاصة بقسم [ترتيبات التقييم والإسناد في جمل الإسناد](/article/fundamentals/evaluation-orders) في مقال "ترتيبات تقييم التعبيرات".
- إضافة [ملخّصين جديدين](/category/fundamentals).

## 1.13.e (2019/Oct/07)

- قررت سحب التصويب الأخير في 1.13.d. (أُعيد في 1.14.d)

## 1.13.d (2019/Sep/30)

- إضافة [حقيقة جديدة](/article/fundamentals/unsafe) إلى مقال "المؤشرات غير الآمنة من ناحية النوع" والإشارة إلى [خطأ جسيم](/article/fundamentals/unsafe) وقع في هذا المقال.

## 1.13.c (2019/Sep/25)

- إزالة القسم الذي يحتوي على خطأ شيفرة سخيف من مقال "الأماكن الصحيحة لاستدعاء الدالة recover".

## 1.13.b (2019/Sep/19)

- إزالة الوصف غير الدقيق "عنوان المتغير لن يتغير أبداً"

## 1.13.a (2019/Sep/05)

- Go 1.13 جاهزة.
- إضافة حالتين في مقال [كيفية إغلاق القنوات بسلاسة](/article/fundamentals/channel-closing).
- أُعيدت [مصطلحات "النوع المسمّى" و"النوع غير المسمّى"](/article/fundamentals/type-system-overview)، لكنها صارت مكافئة لـ "النوع المعرّف" و"النوع غير المعرّف" الآن.

## 1.12.d (2019/May/18)

- إثراء قسم [ترتيب تهيئة المتغيرات على مستوى الحزمة](/article/fundamentals/evaluation-orders).

## 1.12.c (2019/April/09)

- إزالة مصطلحي "النوع المسمّى" و"النوع غير المسمّى".
- تعديل بعض الأوصاف في [تضمين الأنواع](/article/fundamentals/type-embedding).

## 1.12.b (2019/April/06)

- إضافة قسم [ترتيب تهيئة المتغيرات على مستوى الحزمة](/article/fundamentals/evaluation-orders).

## 1.12.a (2019/March/02)

- Go 1.12 جاهزة.

## 1.11.f (2019/Jan/02)

- إزالة "المتغيرات غير المستخدمة" من [الاستثناءات النحوية/الدلالية في Go](/article/fundamentals/exceptions).

## 1.11.g (2018/Dec/27)

- صُحّح للتو خطأ جسيم في هذا الكتاب. كان الكتاب يقول سابقاً إن فهرس البداية في صيغة الشريحة الفرعية لا يمكن أن يكون أكبر من طول الشريحة الأساسية. هذا خطأ. يرجى قراءة [القسم المصحّح](/article/fundamentals/container) مرة أخرى للتفاصيل.

## 1.11.f (2018/Nov/09)

- إعادة ترتيب [تفاصيل Go 101](/article/fundamentals/details)، مع إضافة المزيد من التفاصيل.

## 1.11.e (2018/Oct/26)

- نشر [ترتيبات التقييم](/article/fundamentals/evaluation-orders).
- تعديل بعض الأوصاف الخاصة بـ [ترتيب تهيئة موارد البرنامج](/article/fundamentals/packages-and-imports)

## 1.11.d (2018/Oct/18)

- إزالة "مقارنة قيم الواجهات" من [الاستثناءات النحوية/الدلالية في Go](/article/fundamentals/exceptions).
- إضافة "المقارنات 2" إلى [الاستثناءات النحوية/الدلالية في Go](/article/fundamentals/exceptions).
- تعديل بعض الأوصاف الخاصة بـ
- [قواعد المقارنة](/article/fundamentals/value-conversions-assignments-and-comparisons)
- [التسلسل الهرمي للحزم](/article/fundamentals/packages-and-imports)

## 1.11.c (2018/Sep/22)

- إضافة نصيحة جديدة [كيف تجعل نوع بنية غير قابل للمقارنة؟](/article/fundamentals/tips).
- إضافة نصيحة جديدة [حاول إعادة ضبط المؤشرات في عناصر الشريحة المحرَّرة](/article/fundamentals/tips).
- إضافة نصيحة جديدة [أجرِ تحسينات باستخدام BCE](/article/fundamentals/tips).
- إزالة "أسبقيات المعاملات الأحادية" من [الاستثناءات النحوية/الدلالية في Go](/article/fundamentals/exceptions).

## 1.11.b (2018/Sep/09)

- نشر [نصائح Go 101](/article/fundamentals/tips).

## 1.11.a (2018/Sep/01)

- الإشارة إلى GOARCH الجديد `wasm` في 1.11 في [المزيد من المعارف المتعلقة بـ Go](/article/fundamentals/more).
- الإشارة إلى أمر `go mod` الجديد في 1.11 في [سلسلة أدوات Go](/article/fundamentals/go-toolchain).

## 1.10.g (2018/Jun/02)

- نشر [حول Go 101](/article/fundamentals/101-about).
- نشر [شكر وتقدير](/article/fundamentals/acknowledgements).

## 1.10.f (2018/May/15)

- نشر [الانعكاس في Go](/article/fundamentals/reflection).
- إضافة حالة استخدام للقنوات: [تحديد المعدل](/article/fundamentals/channel-use-cases).

## 1.10.e (2018/Apr/28)

- إضافة تفصيل جديد: [إنهاء برنامج باستدعاء الدالة `os.Exit` وإنهاء goroutine باستدعاء الدالة `runtime.Goexit`.](/article/fundamentals/details).

## 1.10.d (2018/Apr/18)

- إضافة تفصيل جديد: [أسماء الطرق وأسماء حقول البنيات غير المصدَّرة من حزم مختلفة تُعتبر أسماء مختلفة.](/article/fundamentals/details).
- إضافة سؤال في الأسئلة الشائعة: [ماذا تعني رسالة خطأ المصرِّف `declared and not used`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [ما الفرق بين استدعاء الدالة `time.Sleep(d)` وعملية الاستقبال من القناة `<-time.After(d)`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [ما الفرق بين الأرقام العشوائية التي تنتجها الحزمة القياسية `math/rand` والحزمة القياسية `crypto/rand`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [ما الفروق بين الدالتين `fmt.Print` و`fmt.Println`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [ما الفروق بين الدالتين المدمجتين `print`/`println` ودوال الطباعة المقابلة لهما في الحزمتين القياسيتين `fmt` و`log`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [لماذا لا توجد دالة `math.Round`؟](/article/fundamentals/unofficial-faq)
- إضافة سؤال في الأسئلة الشائعة: [ماذا تعني كلمة gopher في مجتمع Go؟](/article/fundamentals/unofficial-faq)

## 1.10.c (2018/Apr/14)

- إنهاء مقال [بعض أخطاء البرمجة التزامنية الشائعة](/article/fundamentals/concurrent-common-mistakes).
- نشر [تفاصيل Go 101](/article/fundamentals/details).
- إظهار [الأسئلة الشائعة في Go 101](/article/fundamentals/unofficial-faq).

## 1.10.b (2018/Apr/06)

- إضافة [مثال مثير للاهتمام على تضمين الأنواع](/article/fundamentals/type-embedding)
- الإشارة إلى [أن القنوات المستقبِلة فقط لا يمكن إغلاقها](/article/fundamentals/channel)
- الإشارة إلى [أن الفهارس في القيم الحرفية المركّبة للمصفوفات والشرائح يجب أن تكون ثوابت](/article/fundamentals/container)

## 1.10.a (2018/Mar/31)

الإصدار الأول، مع أن بعض المقالات لم تكتمل بعد.
