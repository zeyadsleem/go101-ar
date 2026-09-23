const a="100-updates",e="fundamentals",n="سجل تحديثات Go (الأساسيات) 101",l=[{depth:2,id:"v123a-2024oct16",text:"v1.23.a (2024/Oct/16)"},{depth:2,id:"v122a-2024mar18",text:"v1.22.a (2024/Mar/18)"},{depth:2,id:"v121a-2023oct11",text:"v1.21.a (2023/Oct/11)"},{depth:2,id:"v120a-2023feb01",text:"v1.20.a (2023/Feb/01)"},{depth:2,id:"v119a-2022aug29",text:"v1.19.a (2022/Aug/29)"},{depth:2,id:"v118a-2022apr06",text:"v1.18.a (2022/Apr/06)"},{depth:2,id:"v117b-2021sep10",text:"v1.17.b (2021/Sep/10)"},{depth:2,id:"116b-2021may18",text:"1.16.b (2021/May/18)"},{depth:2,id:"116a-2021feb18",text:"1.16.a (2021/Feb/18)"},{depth:2,id:"115b-2020oct09",text:"1.15.b (2020/Oct/09)"},{depth:2,id:"115a-2020aug07",text:"1.15.a (2020/Aug/07)"},{depth:2,id:"114g-2020jun12",text:"1.14.g (2020/Jun/12)"},{depth:2,id:"114f-2020jun02",text:"1.14.f (2020/Jun/02)"},{depth:2,id:"114e-2020may06",text:"1.14.e (2020/May/06)"},{depth:2,id:"114d-2020apr25",text:"1.14.d (2020/Apr/25)"},{depth:2,id:"113i-2019oct31",text:"1.13.i (2019/Oct/31)"},{depth:2,id:"113h-2019oct18",text:"1.13.h (2019/Oct/18)"},{depth:2,id:"113e-2019oct07",text:"1.13.e (2019/Oct/07)"},{depth:2,id:"113d-2019sep30",text:"1.13.d (2019/Sep/30)"},{depth:2,id:"113c-2019sep25",text:"1.13.c (2019/Sep/25)"},{depth:2,id:"113b-2019sep19",text:"1.13.b (2019/Sep/19)"},{depth:2,id:"113a-2019sep05",text:"1.13.a (2019/Sep/05)"},{depth:2,id:"112d-2019may18",text:"1.12.d (2019/May/18)"},{depth:2,id:"112c-2019april09",text:"1.12.c (2019/April/09)"},{depth:2,id:"112b-2019april06",text:"1.12.b (2019/April/06)"},{depth:2,id:"112a-2019march02",text:"1.12.a (2019/March/02)"},{depth:2,id:"111f-2019jan02",text:"1.11.f (2019/Jan/02)"},{depth:2,id:"111g-2018dec27",text:"1.11.g (2018/Dec/27)"},{depth:2,id:"111f-2018nov09",text:"1.11.f (2018/Nov/09)"},{depth:2,id:"111e-2018oct26",text:"1.11.e (2018/Oct/26)"},{depth:2,id:"111d-2018oct18",text:"1.11.d (2018/Oct/18)"},{depth:2,id:"111c-2018sep22",text:"1.11.c (2018/Sep/22)"},{depth:2,id:"111b-2018sep09",text:"1.11.b (2018/Sep/09)"},{depth:2,id:"111a-2018sep01",text:"1.11.a (2018/Sep/01)"},{depth:2,id:"110g-2018jun02",text:"1.10.g (2018/Jun/02)"},{depth:2,id:"110f-2018may15",text:"1.10.f (2018/May/15)"},{depth:2,id:"110e-2018apr28",text:"1.10.e (2018/Apr/28)"},{depth:2,id:"110d-2018apr18",text:"1.10.d (2018/Apr/18)"},{depth:2,id:"110c-2018apr14",text:"1.10.c (2018/Apr/14)"},{depth:2,id:"110b-2018apr06",text:"1.10.b (2018/Apr/06)"},{depth:2,id:"110a-2018mar31",text:"1.10.a (2018/Mar/31)"}],t=`<h2 id="v123a-2024oct16">v1.23.a (2024/Oct/16)</h2>
<ul>
<li>إضافة قسم <a href="/article/fundamentals/function">المرور على الدوال (Range Over Functions)</a>.</li>
</ul>
<h2 id="v122a-2024mar18">v1.22.a (2024/Mar/18)</h2>
<ul>
<li>قدّمت Go 1.22 حلقات <code>for range Integer</code> وغيّرت دلالات كتل شيفرة حلقات for. وقد عُدّلت المقالات ذات الصلة وفقاً لذلك:</li>
<li><a href="/article/fundamentals/control-flows">تدفقات التحكم الأساسية</a></li>
<li><a href="/article/fundamentals/control-flows-more">Goroutines واستدعاءات الدوال المؤجلة وPanic/Recover</a></li>
<li><a href="/article/fundamentals/container">المصفوفات والشرائح والخرائط في Go</a></li>
</ul>
<h2 id="v121a-2023oct11">v1.21.a (2023/Oct/11)</h2>
<ul>
<li>أضافت Go 1.21 <a href="/article/fundamentals/container">دالة مدمجة <code>clear</code></a>.</li>
<li>منذ Go 1.21، <a href="/article/fundamentals/panic-and-recover-use-cases">سيُنتج الاستدعاء <code>panic(nil)</code> حالة panic جديدة غير nil في وقت التشغيل</a>.</li>
</ul>
<h2 id="v120a-2023feb01">v1.20.a (2023/Feb/01)</h2>
<ul>
<li>بدأت Go 1.20 <a href="/article/fundamentals/container">في دعم تحويلات الشريحة إلى مصفوفة</a>.</li>
<li>أضافت Go 1.20 <a href="/article/fundamentals/unsafe">ثلاث دوال جديدة في حزمة &quot;unsafe&quot;</a>: <code>SliceData</code> و<code>String</code> و<code>StringData</code>.</li>
<li>منذ Go 1.20، سيُهيَّأ مولّد الأرقام العشوائية العام في حزمة <code>math/rand</code> تلقائياً ببذرة.</li>
<li>الإشارة إلى أن <code>-gcflags=&quot;-d=ssa/check_bce&quot;</code> لا يعمل مع بعض الدوال العامة (generic functions) في فصل <a href="/article/optimizations/5-bce">إزالة فحص الحدود (Bounds Check Elimination)</a>.</li>
</ul>
<h2 id="v119a-2022aug29">v1.19.a (2022/Aug/29)</h2>
<ul>
<li>أضافت Go 1.19 <a href="/article/fundamentals/concurrent-atomic-operation">بعض الأنواع الذرّية (atomic types)</a>.</li>
<li>حدّثت Go 1.19 <a href="/article/fundamentals/memory-model">ضمانات ترتيب الذاكرة</a>.</li>
</ul>
<h2 id="v118a-2022apr06">v1.18.a (2022/Apr/06)</h2>
<ul>
<li>أضافت Go 1.18 دعم الأجناس العامة المخصصة. وقد عُدّلت عدة مقالات في Go 101 وفقاً لذلك، وتشمل أساساً</li>
<li><a href="/article/fundamentals/interface">الواجهات في Go</a></li>
<li><a href="/article/fundamentals/type-system-overview">نظرة عامة على نظام الأنواع في Go</a> (لاحظ أن مصطلح &quot;النوع المسمّى&quot; أُعيد إضافته).</li>
</ul>
<h2 id="v117b-2021sep10">v1.17.b (2021/Sep/10)</h2>
<ul>
<li>تحسين شروح التقييم الضمني لقيمة الطريقة. اقرأ <a href="/article/fundamentals/method">هذا</a> و<a href="/article/fundamentals/type-embedding">هذا</a> للتفاصيل.</li>
</ul>
<h2 id="116b-2021may18">1.16.b (2021/May/18)</h2>
<ul>
<li>إضافة محتويات Go 1.17</li>
</ul>
<h2 id="116a-2021feb18">1.16.a (2021/Feb/18)</h2>
<ul>
<li>دعم ميزة التضمين في Go 1.16.</li>
</ul>
<h2 id="115b-2020oct09">1.15.b (2020/Oct/09)</h2>
<ul>
<li>وصف المزيد من التفاصيل المتعلقة بـ <a href="/article/fundamentals/details">reflect.DeepEqual</a>.</li>
<li>إضافة <a href="/article/fundamentals/exceptions">استثناء نحوي جديد</a>.</li>
</ul>
<h2 id="115a-2020aug07">1.15.a (2020/Aug/07)</h2>
<ul>
<li>الإشارة إلى أنه منذ Go Toolchain 1.15، صار استخدام make+copy لنسخ الشرائح أكثر كفاءة دائماً من استخدام append للنسخ.</li>
</ul>
<h2 id="114g-2020jun12">1.14.g (2020/Jun/12)</h2>
<ul>
<li>إزالة التفصيل الجديد الذي أُضيف في 1.14.e: سلوك مقارنة قيم البنيات التي تحتوي حقولاً قابلة للمقارنة وأخرى غير قابلة للمقارنة، أو قيم المصفوفات التي تحتوي عناصر قابلة للمقارنة وأخرى غير قابلة للمقارنة، غير محدد. والسبب هو <a href="https://github.com/golang/go/issues/8606">أن السلوك سيُحدَّد</a>.</li>
<li>إضافة <a href="/article/fundamentals/details">تفصيل جديد</a>: حول استعارضات (assertions) التحويل إلى واجهة المستحيلة التي يمكن كشفها في وقت التصريف.</li>
</ul>
<h2 id="114f-2020jun02">1.14.f (2020/Jun/02)</h2>
<ul>
<li>تغيير جميع استخدامات &quot;Go SDK&quot; إلى &quot;Go Toolchain&quot;.</li>
</ul>
<h2 id="114e-2020may06">1.14.e (2020/May/06)</h2>
<ul>
<li>إضافة <a href="/article/fundamentals/details">تفصيل جديد</a>: سلوك مقارنة قيم البنيات التي تحتوي حقولاً قابلة للمقارنة وأخرى غير قابلة للمقارنة، أو قيم المصفوفات التي تحتوي عناصر قابلة للمقارنة وأخرى غير قابلة للمقارنة، غير محدد.</li>
<li>إضافة <a href="/article/fundamentals/details">تفصيل جديد</a>: في مقارنات قيم البنيات، ستُتجاهل الحقول الفارغة (blank fields).</li>
</ul>
<h2 id="114d-2020apr25">1.14.d (2020/Apr/25)</h2>
<ul>
<li>أُزيلت المحتويات المتعلقة بـ <code>runtime.KeepAlive</code> من مقال <a href="/article/fundamentals/unsafe">المؤشرات غير الآمنة (Unsafe Pointers)</a>. أعتذر عن نشر بعض المعلومات الخاطئة في هذا المقال سابقاً.</li>
</ul>
<h2 id="113i-2019oct31">1.13.i (2019/Oct/31)</h2>
<ul>
<li>إصلاح خطأ في شيفرة المثال في قسم <a href="/article/fundamentals/container">حذف مقطع من عناصر الشريحة</a> من مقال &quot;المصفوفات والشرائح والخرائط في Go&quot;.</li>
<li>تصحيح الشروح في <a href="/article/fundamentals/function">لحظة تقييم قيم الدوال المؤجلة</a>.</li>
<li>أُعيدت <a href="/article/fundamentals/panic-and-recover-more">تسمية</a> مقال &quot;الأماكن الصحيحة لاستدعاء الدالة المدمجة <code>recover</code>&quot; إلى &quot;شرح آلية Panic/Recover بالتفصيل&quot;. وقد أُعيدت كتابته بالكامل تقريباً.</li>
</ul>
<h2 id="113h-2019oct18">1.13.h (2019/Oct/18)</h2>
<ul>
<li>تصحيح الشروح الخاصة بقسم <a href="/article/fundamentals/evaluation-orders">ترتيبات التقييم والإسناد في جمل الإسناد</a> في مقال &quot;ترتيبات تقييم التعبيرات&quot;.</li>
<li>إضافة <a href="/category/fundamentals">ملخّصين جديدين</a>.</li>
</ul>
<h2 id="113e-2019oct07">1.13.e (2019/Oct/07)</h2>
<ul>
<li>قررت سحب التصويب الأخير في 1.13.d. (أُعيد في 1.14.d)</li>
</ul>
<h2 id="113d-2019sep30">1.13.d (2019/Sep/30)</h2>
<ul>
<li>إضافة <a href="/article/fundamentals/unsafe">حقيقة جديدة</a> إلى مقال &quot;المؤشرات غير الآمنة من ناحية النوع&quot; والإشارة إلى <a href="/article/fundamentals/unsafe">خطأ جسيم</a> وقع في هذا المقال.</li>
</ul>
<h2 id="113c-2019sep25">1.13.c (2019/Sep/25)</h2>
<ul>
<li>إزالة القسم الذي يحتوي على خطأ شيفرة سخيف من مقال &quot;الأماكن الصحيحة لاستدعاء الدالة recover&quot;.</li>
</ul>
<h2 id="113b-2019sep19">1.13.b (2019/Sep/19)</h2>
<ul>
<li>إزالة الوصف غير الدقيق &quot;عنوان المتغير لن يتغير أبداً&quot;</li>
</ul>
<h2 id="113a-2019sep05">1.13.a (2019/Sep/05)</h2>
<ul>
<li>Go 1.13 جاهزة.</li>
<li>إضافة حالتين في مقال <a href="/article/fundamentals/channel-closing">كيفية إغلاق القنوات بسلاسة</a>.</li>
<li>أُعيدت <a href="/article/fundamentals/type-system-overview">مصطلحات &quot;النوع المسمّى&quot; و&quot;النوع غير المسمّى&quot;</a>، لكنها صارت مكافئة لـ &quot;النوع المعرّف&quot; و&quot;النوع غير المعرّف&quot; الآن.</li>
</ul>
<h2 id="112d-2019may18">1.12.d (2019/May/18)</h2>
<ul>
<li>إثراء قسم <a href="/article/fundamentals/evaluation-orders">ترتيب تهيئة المتغيرات على مستوى الحزمة</a>.</li>
</ul>
<h2 id="112c-2019april09">1.12.c (2019/April/09)</h2>
<ul>
<li>إزالة مصطلحي &quot;النوع المسمّى&quot; و&quot;النوع غير المسمّى&quot;.</li>
<li>تعديل بعض الأوصاف في <a href="/article/fundamentals/type-embedding">تضمين الأنواع</a>.</li>
</ul>
<h2 id="112b-2019april06">1.12.b (2019/April/06)</h2>
<ul>
<li>إضافة قسم <a href="/article/fundamentals/evaluation-orders">ترتيب تهيئة المتغيرات على مستوى الحزمة</a>.</li>
</ul>
<h2 id="112a-2019march02">1.12.a (2019/March/02)</h2>
<ul>
<li>Go 1.12 جاهزة.</li>
</ul>
<h2 id="111f-2019jan02">1.11.f (2019/Jan/02)</h2>
<ul>
<li>إزالة &quot;المتغيرات غير المستخدمة&quot; من <a href="/article/fundamentals/exceptions">الاستثناءات النحوية/الدلالية في Go</a>.</li>
</ul>
<h2 id="111g-2018dec27">1.11.g (2018/Dec/27)</h2>
<ul>
<li>صُحّح للتو خطأ جسيم في هذا الكتاب. كان الكتاب يقول سابقاً إن فهرس البداية في صيغة الشريحة الفرعية لا يمكن أن يكون أكبر من طول الشريحة الأساسية. هذا خطأ. يرجى قراءة <a href="/article/fundamentals/container">القسم المصحّح</a> مرة أخرى للتفاصيل.</li>
</ul>
<h2 id="111f-2018nov09">1.11.f (2018/Nov/09)</h2>
<ul>
<li>إعادة ترتيب <a href="/article/fundamentals/details">تفاصيل Go 101</a>، مع إضافة المزيد من التفاصيل.</li>
</ul>
<h2 id="111e-2018oct26">1.11.e (2018/Oct/26)</h2>
<ul>
<li>نشر <a href="/article/fundamentals/evaluation-orders">ترتيبات التقييم</a>.</li>
<li>تعديل بعض الأوصاف الخاصة بـ <a href="/article/fundamentals/packages-and-imports">ترتيب تهيئة موارد البرنامج</a></li>
</ul>
<h2 id="111d-2018oct18">1.11.d (2018/Oct/18)</h2>
<ul>
<li>إزالة &quot;مقارنة قيم الواجهات&quot; من <a href="/article/fundamentals/exceptions">الاستثناءات النحوية/الدلالية في Go</a>.</li>
<li>إضافة &quot;المقارنات 2&quot; إلى <a href="/article/fundamentals/exceptions">الاستثناءات النحوية/الدلالية في Go</a>.</li>
<li>تعديل بعض الأوصاف الخاصة بـ</li>
<li><a href="/article/fundamentals/value-conversions-assignments-and-comparisons">قواعد المقارنة</a></li>
<li><a href="/article/fundamentals/packages-and-imports">التسلسل الهرمي للحزم</a></li>
</ul>
<h2 id="111c-2018sep22">1.11.c (2018/Sep/22)</h2>
<ul>
<li>إضافة نصيحة جديدة <a href="/article/fundamentals/tips">كيف تجعل نوع بنية غير قابل للمقارنة؟</a>.</li>
<li>إضافة نصيحة جديدة <a href="/article/fundamentals/tips">حاول إعادة ضبط المؤشرات في عناصر الشريحة المحرَّرة</a>.</li>
<li>إضافة نصيحة جديدة <a href="/article/fundamentals/tips">أجرِ تحسينات باستخدام BCE</a>.</li>
<li>إزالة &quot;أسبقيات المعاملات الأحادية&quot; من <a href="/article/fundamentals/exceptions">الاستثناءات النحوية/الدلالية في Go</a>.</li>
</ul>
<h2 id="111b-2018sep09">1.11.b (2018/Sep/09)</h2>
<ul>
<li>نشر <a href="/article/fundamentals/tips">نصائح Go 101</a>.</li>
</ul>
<h2 id="111a-2018sep01">1.11.a (2018/Sep/01)</h2>
<ul>
<li>الإشارة إلى GOARCH الجديد <code>wasm</code> في 1.11 في <a href="/article/fundamentals/more">المزيد من المعارف المتعلقة بـ Go</a>.</li>
<li>الإشارة إلى أمر <code>go mod</code> الجديد في 1.11 في <a href="/article/fundamentals/go-toolchain">سلسلة أدوات Go</a>.</li>
</ul>
<h2 id="110g-2018jun02">1.10.g (2018/Jun/02)</h2>
<ul>
<li>نشر <a href="/article/fundamentals/101-about">حول Go 101</a>.</li>
<li>نشر <a href="/article/fundamentals/acknowledgements">شكر وتقدير</a>.</li>
</ul>
<h2 id="110f-2018may15">1.10.f (2018/May/15)</h2>
<ul>
<li>نشر <a href="/article/fundamentals/reflection">الانعكاس في Go</a>.</li>
<li>إضافة حالة استخدام للقنوات: <a href="/article/fundamentals/channel-use-cases">تحديد المعدل</a>.</li>
</ul>
<h2 id="110e-2018apr28">1.10.e (2018/Apr/28)</h2>
<ul>
<li>إضافة تفصيل جديد: <a href="/article/fundamentals/details">إنهاء برنامج باستدعاء الدالة <code>os.Exit</code> وإنهاء goroutine باستدعاء الدالة <code>runtime.Goexit</code>.</a>.</li>
</ul>
<h2 id="110d-2018apr18">1.10.d (2018/Apr/18)</h2>
<ul>
<li>إضافة تفصيل جديد: <a href="/article/fundamentals/details">أسماء الطرق وأسماء حقول البنيات غير المصدَّرة من حزم مختلفة تُعتبر أسماء مختلفة.</a>.</li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ماذا تعني رسالة خطأ المصرِّف <code>declared and not used</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ما الفرق بين استدعاء الدالة <code>time.Sleep(d)</code> وعملية الاستقبال من القناة <code>&lt;-time.After(d)</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ما الفرق بين الأرقام العشوائية التي تنتجها الحزمة القياسية <code>math/rand</code> والحزمة القياسية <code>crypto/rand</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ما الفروق بين الدالتين <code>fmt.Print</code> و<code>fmt.Println</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ما الفروق بين الدالتين المدمجتين <code>print</code>/<code>println</code> ودوال الطباعة المقابلة لهما في الحزمتين القياسيتين <code>fmt</code> و<code>log</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">لماذا لا توجد دالة <code>math.Round</code>؟</a></li>
<li>إضافة سؤال في الأسئلة الشائعة: <a href="/article/fundamentals/unofficial-faq">ماذا تعني كلمة gopher في مجتمع Go؟</a></li>
</ul>
<h2 id="110c-2018apr14">1.10.c (2018/Apr/14)</h2>
<ul>
<li>إنهاء مقال <a href="/article/fundamentals/concurrent-common-mistakes">بعض أخطاء البرمجة التزامنية الشائعة</a>.</li>
<li>نشر <a href="/article/fundamentals/details">تفاصيل Go 101</a>.</li>
<li>إظهار <a href="/article/fundamentals/unofficial-faq">الأسئلة الشائعة في Go 101</a>.</li>
</ul>
<h2 id="110b-2018apr06">1.10.b (2018/Apr/06)</h2>
<ul>
<li>إضافة <a href="/article/fundamentals/type-embedding">مثال مثير للاهتمام على تضمين الأنواع</a></li>
<li>الإشارة إلى <a href="/article/fundamentals/channel">أن القنوات المستقبِلة فقط لا يمكن إغلاقها</a></li>
<li>الإشارة إلى <a href="/article/fundamentals/container">أن الفهارس في القيم الحرفية المركّبة للمصفوفات والشرائح يجب أن تكون ثوابت</a></li>
</ul>
<h2 id="110a-2018mar31">1.10.a (2018/Mar/31)</h2>
<p>الإصدار الأول، مع أن بعض المقالات لم تكتمل بعد.</p>
`,i={slug:a,group:e,title:n,headings:l,html:t};export{i as default,e as group,l as headings,t as html,a as slug,n as title};
