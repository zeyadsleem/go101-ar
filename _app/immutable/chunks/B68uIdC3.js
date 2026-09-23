const s="tips",a="fundamentals",n="نصائح Go 101",p=[{depth:2,id:"كيف-تجبر-مستخدمي-الحزمة-على-استخدام-القيم-الحرفية-التركيبية-للبنى-مع-أسماء-الحقول",text:"كيف تُجبر مستخدمي الحزمة على استخدام القيم الحرفية التركيبية للبنى مع أسماء الحقول؟"},{depth:2,id:"كيف-تجعل-نوع-بنية-غير-قابل-للمقارنة",text:"كيف تجعل نوع بنية غير قابل للمقارنة؟"},{depth:2,id:"لا-تستخدم-إسنادات-القيم-مع-تعبيرات-يتفاعل-بعضها-مع-بعض",text:"لا تستخدم إسنادات القيم مع تعبيرات يتفاعل بعضها مع بعض."},{depth:2,id:"كيف-تحاكي-for-i-in-0n-في-بعض-اللغات-الأخرى",text:"كيف تحاكي for i in 0..N في بعض اللغات الأخرى؟"},{depth:2,id:"ينبغي-تصفير-المؤشرات-في-خانات-العناصر-المحررة-في-جميع-أنواع-التلاعبات-بالشرائح-لتجنب-تسريب-الذاكرة-إذا-لم-نستطع-التأكد-من-أن-خانات-العناصر-المحررة-ستعاد-استخدامها-لاحقا",text:"ينبغي تصفير المؤشرات في خانات العناصر المحرَّرة في جميع أنواع التلاعبات بالشرائح لتجنب تسريب الذاكرة إذا لم نستطع التأكد من أن خانات العناصر المحرَّرة ستُعاد استخدامها لاحقًا."},{depth:2,id:"قيم-بعض-الأنواع-في-الحزم-القياسية-ليس-من-المتوقع-نسخها",text:"قيم بعض الأنواع في الحزم القياسية ليس من المتوقع نسخها."},{depth:2,id:"يمكننا-استخدام-تحسين-memclr-لتصفير-بعض-العناصر-المتجاورة-في-مصفوفة-أو-شريحة",text:"يمكننا استخدام تحسين memclr لتصفير بعض العناصر المتجاورة في مصفوفة أو شريحة."},{depth:2,id:"كيف-تتحقق-مما-إذا-كانت-قيمة-ما-تملك-طريقة-دون-استيراد-حزمة-reflect",text:"كيف تتحقق مما إذا كانت قيمة ما تملك طريقة دون استيراد حزمة reflect؟"},{depth:2,id:"كيف-تنسخ-شريحة-بكفاءة-وإتقان",text:"كيف تنسخ شريحة بكفاءة وإتقان؟"},{depth:2,id:"ينبغي-استخدام-صيغة-الشريحة-الفرعية-ثلاثية-الفهارس-في-بعض-السيناريوهات",text:"ينبغي استخدام صيغة الشريحة الفرعية ثلاثية الفهارس في بعض السيناريوهات."},{depth:2,id:"استخدم-الدوال-المجهولة-لجعل-بعض-استدعاءات-الدوال-المؤجلة-تنفذ-أبكر",text:"استخدم الدوال المجهولة لجعل بعض استدعاءات الدوال المؤجَّلة تُنفَّذ أبكر."},{depth:2,id:"تأكد-من-أن-نوعا-معرفا-مخصصا-ينفذ-نوع-واجهة-محددا-وأظهر-ذلك",text:"تأكد من أن نوعًا معرَّفًا مخصصًا يُنفِّذ نوع واجهة محدَّدًا، وأظهر ذلك."},{depth:2,id:"بعض-حيل-التحقق-في-وقت-التصريف",text:"بعض حيل التحقق في وقت التصريف."},{depth:2,id:"كيف-تعرف-ثابتي-القيمة-العظمى-لـ-int-و-uint",text:"كيف تعرّف ثابتَي القيمة العظمى لـ int و uint؟"},{depth:2,id:"كيف-تكتشف-حجم-الكلمة-الأصلي-في-وقت-التصريف",text:"كيف تكتشف حجم الكلمة الأصلي في وقت التصريف؟"},{depth:2,id:"كيف-تضمن-أن-القيمة-64-بت-التي-تعمل-عليها-استدعاءة-دالة-ذرية-64-بت-تكون-دائما-محاذاة-64-بت-على-معماريات-32-بت",text:"كيف تضمن أن القيمة 64-بت التي تعمل عليها استدعاءة دالة ذرّية 64-بت تكون دائمًا محاذاة 64-بت على معماريات 32-بت؟"},{depth:2,id:"تجنب-تغليف-القيم-كبيرة-الحجم-داخل-قيم-الواجهات",text:"تجنب تغليف القيم كبيرة الحجم داخل قيم الواجهات."},{depth:2,id:"حسن-شيفرة-go-بالاستفادة-من-bce-إزالة-فحص-الحدود",text:"حسّن شيفرة Go بالاستفادة من BCE (إزالة فحص الحدود)."}],l=`<p>فهرس</p>
<ul>
<li><a href="#force-to-use-keyed-struct-literals">كيف تُجبر مستخدمي الحزمة على استخدام القيم الحرفية التركيبية للبنى مع أسماء الحقول؟</a></li>
<li><a href="#make-struct-type-incomparable">كيف تجعل نوع بنية غير قابل للمقارنة؟</a></li>
<li><a href="#dont-use-assignments-with-expression-dependencies">لا تستخدم إسنادات القيم مع تعبيرات يتفاعل بعضها مع بعض.</a></li>
<li><a href="#simulate-loop-from-0-to-n">كيف تحاكي <code>for i in 0..N</code> في بعض اللغات الأخرى؟</a></li>
<li><a href="#reset-pointers-for-dead-elements">ينبغي تصفير المؤشرات في خانات العناصر المحرَّرة في جميع أنواع التلاعبات بالشرائح لتجنب تسريب الذاكرة إذا لم نستطع التأكد من أن خانات العناصر المحرَّرة ستُعاد استخدامها لاحقًا.</a></li>
<li><a href="#avoid-copying-values-of-some-types">قيم بعض الأنواع في الحزم القياسية ليس من المتوقع نسخها.</a></li>
<li><a href="#memclr">يمكننا استخدام تحسين memclr لتصفير بعض العناصر المتجاورة في مصفوفة أو شريحة.</a></li>
<li><a href="#check-method-existence">كيف تتحقق مما إذا كانت قيمة ما تملك طريقة دون استيراد حزمة <code>reflect</code>؟</a></li>
<li><a href="#clone-slice-efficiently-and-perfectly">كيف تنسخ شريحة بكفاءة وإتقان؟</a></li>
<li><a href="#use-three-index-subslice-form">ينبغي استخدام صيغة الشريحة الفرعية ثلاثية الفهارس في بعض السيناريوهات.</a></li>
<li><a href="#execute-deferred-calls-earlier">استخدم الدوال المجهولة لجعل بعض استدعاءات الدوال المؤجَّلة تُنفَّذ أبكر.</a></li>
<li><a href="#assert-implementation">تأكد من أن نوعًا معرَّفًا مخصصًا يُنفِّذ نوع واجهة محدَّدًا، وأظهر ذلك.</a></li>
<li><a href="#assert-at-compile-time">بعض حيل التحقق في وقت التصريف.</a></li>
<li><a href="#declare-max-int-uint">كيف تعرّف ثابتَي القيمة العظمى لـ int و uint؟</a></li>
<li><a href="#detect-word-size-at-compile-time">كيف تكتشف حجم الكلمة الأصلي في وقت التصريف؟</a></li>
<li><a href="#_64bit-alignment-guarantee">كيف تضمن أن القيمة 64-بت التي تعمل عليها استدعاءة دالة ذرّية 64-بت تكون دائمًا محاذاة 64-بت على معماريات 32-بت؟</a></li>
<li><a href="#avoid-boxing-large-size-values">تجنب تغليف القيم كبيرة الحجم داخل قيم الواجهات.</a></li>
<li><a href="#make-use-of-bce">أجرِ تحسينات باستخدام BCE (إزالة فحص الحدود).</a></li>
</ul>
<h2 id="كيف-تجبر-مستخدمي-الحزمة-على-استخدام-القيم-الحرفية-التركيبية-للبنى-مع-أسماء-الحقول">كيف تُجبر مستخدمي الحزمة على استخدام القيم الحرفية التركيبية للبنى مع أسماء الحقول؟</h2>
<p>يمكن لمطوّري الحزم وضع حقل بحجم صفري غير مُصدَّر في تعريف نوع بنية، بحيث تمنع المصرِّفات مستخدمي الحزمة من استخدام قيم حرفية تركيبية تحتوي بعض عناصر الحقول لكن دون أسماء الحقول لإنشاء قيم من نوع البنية.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// foo.go</span>
<span class="hljs-keyword">package</span> foo

<span class="hljs-keyword">type</span> Config <span class="hljs-keyword">struct</span> {
	_    [<span class="hljs-number">0</span>]<span class="hljs-type">int</span>
	Name <span class="hljs-type">string</span>
	Size <span class="hljs-type">int</span>
}
</code></pre>
<pre><code class="language-go">
<span class="hljs-comment">// main.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;foo&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">//_ = foo.Config{[0]int{}, &quot;bar&quot;, 123} // خطأ</span>
	_ = foo.Config{Name: <span class="hljs-string">&quot;bar&quot;</span>, Size: <span class="hljs-number">123</span>} <span class="hljs-comment">// التصريف ناجح</span>
}
</code></pre>
<p>يرجى محاولة عدم وضع الحقل ذي الحجم الصفري غير المُصدَّر كحقل أخير في البنية، لأن <a href="/article/fundamentals/unofficial-faq#final-zero-size-field">القيام بذلك قد يكبّر حجم نوع البنية</a>.</p>
<h2 id="كيف-تجعل-نوع-بنية-غير-قابل-للمقارنة">كيف تجعل نوع بنية غير قابل للمقارنة؟</h2>
<p>أحيانًا نريد منع استخدام نوع بنية مخصص كأنواع مفاتيح خرائط، فيمكننا وضع حقل من نوع غير قابل للمقارنة بحجم صفري وغير مُصدَّر في نوع بنية لجعل نوع البنية غير قابل للمقارنة. على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	dummy        [<span class="hljs-number">0</span>]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>
	AnotherField <span class="hljs-type">int</span>
}

<span class="hljs-keyword">var</span> x <span class="hljs-keyword">map</span>[T]<span class="hljs-type">int</span> <span class="hljs-comment">// خطأ تصريف: نوع مفتاح الخريطة T غير صالح</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b T
	_ = a == b <span class="hljs-comment">// خطأ تصريف: عملية غير صالحة:</span>
}
</code></pre>
<h2 id="لا-تستخدم-إسنادات-القيم-مع-تعبيرات-يتفاعل-بعضها-مع-بعض">لا تستخدم إسنادات القيم مع تعبيرات يتفاعل بعضها مع بعض.</h2>
<p>حاليًا (Go 1.25)، هناك <a href="https://github.com/go101/go101/wiki/Some-evaluation-orders-in-multi-value-assignments-are-unspecified">بعض ترتيبات التقييم في الإسناد متعدد القيم غير محددة</a> عندما تتفاعل التعبيرات المشاركة في الإسناد متعدد القيم مع بعضها. لذا حاول تقسيم الإسناد متعدد القيم إلى عدة إسنادات ذات قيمة واحدة إذا كانت هناك، أو لم تستطع التأكد من وجود، تبعيات بين التعبيرات المشاركة.</p>
<p>في الواقع، توجد أيضًا غموض في ترتيب تقييم التعبيرات في بعض الإسنادات سيئة الكتابة ذات القيمة الواحدة. على سبيل المثال، قد يطبع البرنامج التالي <code>[7 0 9]</code> أو <code>[0 8 9]</code> أو <code>[7 8 9]</code>، حسب تنفيذ المصرِّف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> a = &amp;[]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
<span class="hljs-keyword">var</span> i <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	i = <span class="hljs-number">1</span>
	a = &amp;[]<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// ترتيب تقييم &quot;a&quot; و&quot;i&quot;</span>
	<span class="hljs-comment">// و&quot;f()&quot; غير محدد.</span>
	(*a)[i] = f()
	fmt.Println(*a)
}
</code></pre>
<p>بعبارة أخرى، قد يؤثر استدعاء دالة في إسناد قيمة على نتائج تقييم التعبيرات غير الاستدعائية في الإسناد نفسه. يرجى قراءة <a href="/article/fundamentals/evaluation-orders">ترتيبات التقييم في Go</a> للتفاصيل.</p>
<h2 id="كيف-تحاكي-for-i-in-0n-في-بعض-اللغات-الأخرى">كيف تحاكي <code>for i in 0..N</code> في بعض اللغات الأخرى؟</h2>
<p>يمكننا التكرار على مصفوفة بعنصر بحجم صفري أو مؤشر مصفوفة nil لمحاكاة حلقة كهذه. على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">5</span>

	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> [N]<span class="hljs-keyword">struct</span>{}{} {
		fmt.Println(i)
	}
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> [N][<span class="hljs-number">0</span>]<span class="hljs-type">int</span>{} {
		fmt.Println(i)
	}
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> (*[N]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) {
		fmt.Println(i)
	}
}
</code></pre>
<p>لاحظ أنه منذ Go 1.22، يمكننا ببساطة استخدام <code>for i = range N</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">5</span>

	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> N {
		fmt.Println(i)
	}
}
</code></pre>
<h2 id="ينبغي-تصفير-المؤشرات-في-خانات-العناصر-المحررة-في-جميع-أنواع-التلاعبات-بالشرائح-لتجنب-تسريب-الذاكرة-إذا-لم-نستطع-التأكد-من-أن-خانات-العناصر-المحررة-ستعاد-استخدامها-لاحقا">ينبغي تصفير المؤشرات في خانات العناصر المحرَّرة في جميع أنواع التلاعبات بالشرائح لتجنب تسريب الذاكرة إذا لم نستطع التأكد من أن خانات العناصر المحرَّرة ستُعاد استخدامها لاحقًا.</h2>
<p>يرجى قراءة كيفية <a href="/article/fundamentals/container#delete-slice-elements">حذف عناصر الشريحة</a> و<a href="/article/fundamentals/memory-leaking#dead-slice-elements">التسريب الشكلي للذاكرة الناتج عن عدم تصفير المؤشرات في عناصر الشرائح الميتة</a> للتفاصيل.</p>
<h2 id="قيم-بعض-الأنواع-في-الحزم-القياسية-ليس-من-المتوقع-نسخها">قيم بعض الأنواع في الحزم القياسية ليس من المتوقع نسخها.</h2>
<p>لا يُنصح بنسخ قيم النوع <code>bytes.Buffer</code> والنوع <code>strings.Builder</code> والأنواع في الحزمة القياسية <code>sync</code>. (بل حقًا لا ينبغي نسخها، رغم أنه لا مشكلة في نسخها في بعض الظروف المحددة.)</p>
<p>سيكتشف تنفيذ <code>strings.Builder</code> نسخ قيم <code>strings.Builder</code> غير الصالحة. وبمجرد العثور على نسخة كهذه، سيحدث panic. على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;strings&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> b strings.Builder
	b.WriteString(<span class="hljs-string">&quot;hello &quot;</span>)
	<span class="hljs-keyword">var</span> b2 = b
	b2.WriteString(<span class="hljs-string">&quot;world!&quot;</span>) <span class="hljs-comment">// يحدث panic هنا</span>
}
</code></pre>
<p>سيحذّر أمر <code>go vet</code> الموفَّر في سلسلة أدوات Go من نسخ قيم الأنواع في الحزمة القياسية <code>sync</code>.</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo.go</span>
<span class="hljs-keyword">package</span> demo

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(m sync.Mutex)</span></span> { <span class="hljs-comment">// تحذير</span>
	m.Lock()
	<span class="hljs-keyword">defer</span> m.Unlock()
	<span class="hljs-comment">// افعل شيئًا ...</span>
}
</code></pre>
<pre><code>
$ go vet demo.go
./demo.go:5: f passes lock by value: sync.Mutex
</code></pre>
<p>لن يُكتشف نسخ قيم <code>bytes.Buffer</code> أبدًا في وقت التشغيل ولا بواسطة أمر <code>go vet</code>. فقط كن حريصًا على عدم فعل ذلك.</p>
<h2 id="يمكننا-استخدام-تحسين-memclr-لتصفير-بعض-العناصر-المتجاورة-في-مصفوفة-أو-شريحة">يمكننا استخدام تحسين memclr لتصفير بعض العناصر المتجاورة في مصفوفة أو شريحة.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/container#memclr">تحسين <code>memclr</code></a> للتفاصيل.</p>
<h2 id="كيف-تتحقق-مما-إذا-كانت-قيمة-ما-تملك-طريقة-دون-استيراد-حزمة-reflect">كيف تتحقق مما إذا كانت قيمة ما تملك طريقة دون استيراد حزمة <code>reflect</code>؟</h2>
<p>استخدم الطريقة في المثال التالي. (افترض أن الطريقة المطلوب التحقق منها هي <code>M(int) string</code>.)</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> A <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> B <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b B)</span></span> M(x <span class="hljs-type">int</span>) <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> fmt.Sprint(b, <span class="hljs-string">&quot;: &quot;</span>, x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">check</span><span class="hljs-params">(v <span class="hljs-keyword">interface</span>{})</span></span> <span class="hljs-type">bool</span> {
	_, has := v.(<span class="hljs-keyword">interface</span>{M(<span class="hljs-type">int</span>) <span class="hljs-type">string</span>})
	<span class="hljs-keyword">return</span> has
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a A = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> b B = <span class="hljs-number">789</span>
	fmt.Println(check(a)) <span class="hljs-comment">// false</span>
	fmt.Println(check(b)) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="كيف-تنسخ-شريحة-بكفاءة-وإتقان">كيف تنسخ شريحة بكفاءة وإتقان؟</h2>
<p>يرجى قراءة <a href="https://github.com/go101/go101/wiki/How-to-perfectly-clone-a-slice%3F">مقالة الويكي هذه</a> و<a href="https://github.com/go101/go101/wiki/How-to-efficiently-clone-a-slice%3F">مقالة الويكي هذه</a> للتفاصيل.</p>
<h2 id="ينبغي-استخدام-صيغة-الشريحة-الفرعية-ثلاثية-الفهارس-في-بعض-السيناريوهات">ينبغي استخدام صيغة الشريحة الفرعية ثلاثية الفهارس في بعض السيناريوهات.</h2>
<p>افترض أن حزمة توفر دالة <code>func NewX(...Option) *X</code>، وأن تنفيذ هذه الدالة سيدمج الخيارات المُدخَلة مع بعض الخيارات الافتراضية الداخلية، فإن التنفيذ التالي غير مُوصى به.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewX</span><span class="hljs-params">(opts ...Option)</span></span> *X {
	options := <span class="hljs-built_in">append</span>(opts, defaultOpts...)
	<span class="hljs-comment">// استخدم الخيارات المدمجة لبناء X وإرجاعه.</span>
	<span class="hljs-comment">// ...</span>
}
</code></pre>
<p>سبب عدم التوصية بالتنفيذ أعلاه هو أن استدعاء <code>append</code> قد يعدّل تسلسل <code>Option</code> الأساسي للمعطى <code>opts</code>. في معظم السيناريوهات، لا يمثل ذلك مشكلة. لكنه في بعض السيناريوهات الخاصة قد يسبب نتائج غير متوقعة.</p>
<p>لتجنب تعديل تسلسل <code>Option</code> الأساسي للمعطى المُدخَل، ينبغي استخدام الطريقة التالية بدلًا من ذلك.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewX</span><span class="hljs-params">(opts ...Option)</span></span> *X {
	opts = <span class="hljs-built_in">append</span>(opts[:<span class="hljs-built_in">len</span>(opts):<span class="hljs-built_in">len</span>(opts)], defaultOpts...)
	<span class="hljs-comment">// استخدم الخيارات المدمجة لبناء X وإرجاعه.</span>
	<span class="hljs-comment">// ...</span>
}
</code></pre>
<p>من ناحية أخرى، بالنسبة لمستدعي دالة <code>NewX</code>، ليس من الجيد الاعتقاد بأن دالة <code>NewX</code> لن تعدّل العناصر الأساسية لمعطيات الشرائح الممرَّرة والاعتماد على ذلك، لذا من الأفضل تمرير هذه المعطيات بصيغة الشريحة الفرعية ثلاثية الفهارس.</p>
<p>ذُكر سيناريو آخر ينبغي فيه استخدام صيغة الشريحة الفرعية ثلاثية الفهارس في <a href="https://github.com/go101/go101/wiki/The-capacity-of-the-result-byte-%28or-rune%29-slice-of-a-conversion-from-a-string-is-undefined">مقالة الويكي هذه</a>.</p>
<p>من عيوب صيغ الشرائح الفرعية ثلاثية الفهارس أنها مطوَّلة بعض الشيء. في الواقع، قدّمت <a href="https://github.com/golang/go/issues/25638">اقتراحًا</a> لجعلها أقل إطالة، لكنه رُفض.</p>
<h2 id="استخدم-الدوال-المجهولة-لجعل-بعض-استدعاءات-الدوال-المؤجلة-تنفذ-أبكر">استخدم الدوال المجهولة لجعل بعض استدعاءات الدوال المؤجَّلة تُنفَّذ أبكر.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/defer-more#kind-of-resource-leaking">هذا المقال</a> للتفاصيل.</p>
<h2 id="تأكد-من-أن-نوعا-معرفا-مخصصا-ينفذ-نوع-واجهة-محددا-وأظهر-ذلك">تأكد من أن نوعًا معرَّفًا مخصصًا يُنفِّذ نوع واجهة محدَّدًا، وأظهر ذلك.</h2>
<p>يمكننا إسناد قيمة من النوع المعرَّف المخصص إلى متغير من نوع الواجهة المحدَّد للتأكد من أن النوع المخصص يُنفِّذ نوع الواجهة المحدَّد، والأهم من ذلك، لإظهار أنواع الواجهات التي يُقصد أن يُنفِّذها النوع المخصص. أحيانًا تكون كتابة التوثيق في شيفرة قابلة للتشغيل أفضل بكثير من كتابتها في التعليقات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> myreader

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;io&quot;</span>

<span class="hljs-keyword">type</span> MyReader <span class="hljs-type">uint16</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewMyReader</span><span class="hljs-params">()</span></span> *MyReader {
	<span class="hljs-keyword">var</span> mr MyReader
	<span class="hljs-keyword">return</span> &amp;mr
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mr *MyReader)</span></span> Read(data []<span class="hljs-type">byte</span>) (<span class="hljs-type">int</span>, <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">switch</span> <span class="hljs-built_in">len</span>(data) {
	<span class="hljs-keyword">default</span>:
		*mr = MyReader(data[<span class="hljs-number">0</span>]) &lt;&lt; <span class="hljs-number">8</span> | MyReader(data[<span class="hljs-number">1</span>])
		<span class="hljs-keyword">return</span> <span class="hljs-number">2</span>, <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">2</span>:
		*mr = MyReader(data[<span class="hljs-number">0</span>]) &lt;&lt; <span class="hljs-number">8</span> | MyReader(data[<span class="hljs-number">1</span>])
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>:
		*mr = MyReader(data[<span class="hljs-number">0</span>])
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>:
	}
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(data), io.EOF
}

<span class="hljs-comment">// أي من الأسطر الثلاثة التالية يضمن</span>
<span class="hljs-comment">// أن النوع *MyReader يُنفِّذ io.Reader.</span>
<span class="hljs-keyword">var</span> _ io.Reader = NewMyReader()
<span class="hljs-keyword">var</span> _ io.Reader = (*MyReader)(<span class="hljs-literal">nil</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">()</span></span> {_ = io.Reader(<span class="hljs-literal">nil</span>).(*MyReader)}
</code></pre>
<h2 id="بعض-حيل-التحقق-في-وقت-التصريف">بعض حيل التحقق في وقت التصريف.</h2>
<p>إلى جانب الحيلة أعلاه، توجد حيل أخرى للتحقق في وقت التصريف.</p>
<p>عدة طرق لضمان أن ثابتًا <code>N</code> ليس أصغر من ثابت آخر <code>M</code> في وقت التصريف:</p>
<pre><code class="language-go">
<span class="hljs-comment">// أي من الأسطر التالية يضمن N &gt;= M</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">(x []<span class="hljs-type">int</span>)</span></span> {_ = x[N-M]}
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">()</span></span>{_ = []<span class="hljs-type">int</span>{N-M: <span class="hljs-number">0</span>}}
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">([N-M]<span class="hljs-type">int</span>)</span></span>{}
<span class="hljs-keyword">var</span> _ [N-M]<span class="hljs-type">int</span>
<span class="hljs-keyword">const</span> _ <span class="hljs-type">uint</span> = N-M
<span class="hljs-keyword">type</span> _ [N-M]<span class="hljs-type">int</span>

<span class="hljs-comment">// إذا كان مضمونًا أن M و N عددان صحيحان موجبان.</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-type">uint</span> = N/M - <span class="hljs-number">1</span>
</code></pre>
<p>طريقة أخرى مقتبسة من <a href="https://x.com/lukechampine/status/1026695476811390976">@lukechampine</a>. وهي تستفيد من القاعدة التي تنص على أنه <a href="/article/fundamentals/container#value-literals">لا يمكن أن تظهر مفاتيح ثابتة مكررة في القيمة الحرفية التركيبية نفسها</a>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-keyword">struct</span>{}{<span class="hljs-literal">false</span>: <span class="hljs-keyword">struct</span>{}{}, N&gt;=M: <span class="hljs-keyword">struct</span>{}{}}
</code></pre>
<p>تبدو الطريقة أعلاه مطوَّلة بعض الشيء لكنها أكثر عمومية. يمكن استخدامها للتحقق من أي شروط. ويمكن أن تكون أقل إطالة لكنها تحتاج ذاكرة أكثر قليلًا (مُهمَلة):</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-type">int</span>{<span class="hljs-literal">false</span>: <span class="hljs-number">0</span>, N&gt;=M: <span class="hljs-number">1</span>}
</code></pre>
<p>وبالمثل، طرق للتحقق من أن ثابتين صحيحين متساويان:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ [N-M]<span class="hljs-type">int</span>; <span class="hljs-keyword">var</span> _ [M-N]<span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> _ [N-M]<span class="hljs-type">int</span>; <span class="hljs-keyword">type</span> _ [M-N]<span class="hljs-type">int</span>
<span class="hljs-keyword">const</span> _, _ <span class="hljs-type">uint</span> = N-M, M-N
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">([N-M]<span class="hljs-type">int</span>, [M-N]<span class="hljs-type">int</span>)</span></span> {}

<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-type">int</span>{<span class="hljs-literal">false</span>: <span class="hljs-number">0</span>, M==N: <span class="hljs-number">1</span>}

<span class="hljs-keyword">var</span> _ = [<span class="hljs-number">1</span>]<span class="hljs-type">int</span>{M-N: <span class="hljs-number">0</span>} <span class="hljs-comment">// الفهرس الصالح الوحيد هو 0</span>
<span class="hljs-keyword">var</span> _ = [<span class="hljs-number">1</span>]<span class="hljs-type">int</span>{}[M-N]  <span class="hljs-comment">// الفهرس الصالح الوحيد هو 0</span>

<span class="hljs-keyword">var</span> _ [N-M]<span class="hljs-type">int</span> = [M-N]<span class="hljs-type">int</span>{}
</code></pre>
<p>طرق للتحقق من أن نصًا ثابتًا ليس فارغًا:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> _ [<span class="hljs-built_in">len</span>(aStringConstant)<span class="hljs-number">-1</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-type">int</span>{<span class="hljs-literal">false</span>: <span class="hljs-number">0</span>, aStringConstant != <span class="hljs-string">&quot;&quot;</span>: <span class="hljs-number">1</span>}
<span class="hljs-keyword">var</span> _ = aStringConstant[:<span class="hljs-number">1</span>]
<span class="hljs-keyword">var</span> _ = aStringConstant[<span class="hljs-number">0</span>]
<span class="hljs-keyword">const</span> _ = <span class="hljs-number">1</span>/<span class="hljs-built_in">len</span>(aStringConstant)
</code></pre>
<p>السطر الأخير مقتبس من <a href="https://groups.google.com/d/msg/golang-nuts/w1-JQMaH7c4/qzBFSPImBgAJ">الفكرة الذكية</a> لـ Jan Mercl.</p>
<p>أحيانًا، لتجنب استهلاك المتغيرات على مستوى الحزمة ذاكرة كثيرة، يمكننا وضع شيفرة التحقق في دالة معرَّفة بالمعرّف الفارغ. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> _<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-type">int</span>{<span class="hljs-literal">false</span>: <span class="hljs-number">0</span>, N&gt;=M: <span class="hljs-number">1</span>}
	<span class="hljs-keyword">var</span> _ [N-M]<span class="hljs-type">int</span>
}
</code></pre>
<h2 id="كيف-تعرف-ثابتي-القيمة-العظمى-لـ-int-و-uint">كيف تعرّف ثابتَي القيمة العظمى لـ int و uint؟</h2>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> MaxUint = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>)
<span class="hljs-keyword">const</span> MaxInt = <span class="hljs-type">int</span>(^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">1</span>)
</code></pre>
<h2 id="كيف-تكتشف-حجم-الكلمة-الأصلي-في-وقت-التصريف">كيف تكتشف حجم الكلمة الأصلي في وقت التصريف؟</h2>
<p>هذه النصيحة لا علاقة لها بـ Go.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> Is64bitArch = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">63</span> == <span class="hljs-number">1</span>
<span class="hljs-keyword">const</span> Is32bitArch = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">63</span> == <span class="hljs-number">0</span>
<span class="hljs-keyword">const</span> WordBits = <span class="hljs-number">32</span> &lt;&lt; (^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">63</span>) <span class="hljs-comment">// 64 أو 32</span>
</code></pre>
<h2 id="كيف-تضمن-أن-القيمة-64-بت-التي-تعمل-عليها-استدعاءة-دالة-ذرية-64-بت-تكون-دائما-محاذاة-64-بت-على-معماريات-32-بت">كيف تضمن أن القيمة 64-بت التي تعمل عليها استدعاءة دالة ذرّية 64-بت تكون دائمًا محاذاة 64-بت على معماريات 32-بت؟</h2>
<p>يرجى قراءة <a href="/article/fundamentals/memory-layout">تخطيطات ذاكرة القيم في Go</a> للتفاصيل.</p>
<h2 id="تجنب-تغليف-القيم-كبيرة-الحجم-داخل-قيم-الواجهات">تجنب تغليف القيم كبيرة الحجم داخل قيم الواجهات.</h2>
<p>عند إسناد قيمة غير واجهة إلى قيمة واجهة، ستُغلَّف نسخة من القيمة غير الواجهة داخل قيمة الواجهة. وتعتمد تكلفة النسخ على حجم القيمة غير الواجهة. فكلما كبر الحجم، ارتفعت تكلفة النسخ. لذا يرجى محاولة تجنب تغليف القيم كبيرة الحجم داخل قيم الواجهات.</p>
<p>في المثال التالي، تكاليف استدعاءَي الطباعة الأخيرين أقل بكثير من الأولين.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a [<span class="hljs-number">1000</span>]<span class="hljs-type">int</span>

	<span class="hljs-comment">// تكلفة هذين السطرين عالية.</span>
	fmt.Println(a)                   <span class="hljs-comment">// تُنسخ a</span>
	fmt.Printf(<span class="hljs-string">&quot;Type of a: %T\\n&quot;</span>, a) <span class="hljs-comment">// تُنسخ a</span>

	<span class="hljs-comment">// تكلفة هذين السطرين منخفضة.</span>
	fmt.Printf(<span class="hljs-string">&quot;%v\\n&quot;</span>, a[:])
	fmt.Println(<span class="hljs-string">&quot;Type of a:&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%T&quot;</span>, &amp;a)[<span class="hljs-number">1</span>:])
}
</code></pre>
<p>حول أحجام قيم الأنواع المختلفة، يرجى قراءة <a href="/article/fundamentals/value-copy-cost">تكاليف نسخ القيم في Go</a>.</p>
<h2 id="حسن-شيفرة-go-بالاستفادة-من-bce-إزالة-فحص-الحدود">حسّن شيفرة Go بالاستفادة من BCE (إزالة فحص الحدود).</h2>
<p>يرجى قراءة <a href="/article/optimizations/5-bce">هذا المقال</a> لتعرف ما هو BCE ومدى دعم المصرِّف القياسي لـ Go له حاليًا.</p>
`,e={slug:s,group:a,title:n,headings:p,html:l};export{e as default,a as group,p as headings,l as html,s as slug,n as title};
