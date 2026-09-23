const p="nil",s="fundamentals",n="قيم nil في Go",a=[{depth:2,id:"nil-معرف-معرف-مسبقا-في-go",text:"nil معرّف مُعرَّف مسبقًا في Go"},{depth:2,id:"يستطيع-nil-تمثيل-القيم-الصفرية-لكثير-من-الأنواع",text:"يستطيع nil تمثيل القيم الصفرية لكثير من الأنواع"},{depth:2,id:"المعرف-nil-المعرف-مسبقا-ليس-له-نوع-افتراضي",text:"المعرّف nil المُعرَّف مسبقًا ليس له نوع افتراضي"},{depth:2,id:"nil-المعرف-مسبقا-ليس-كلمة-مفتاحية-في-go",text:"nil المُعرَّف مسبقًا ليس كلمة مفتاحية في Go"},{depth:2,id:"قد-تختلف-أحجام-قيم-nil-ذات-الأنواع-من-أصناف-مختلفة",text:"قد تختلف أحجام قيم nil ذات الأنواع من أصناف مختلفة"},{depth:2,id:"قد-لا-تكون-قيمتا-nil-من-نوعين-مختلفين-قابلتين-للمقارنة",text:"قد لا تكون قيمتا nil من نوعين مختلفين قابلتين للمقارنة"},{depth:2,id:"قد-لا-تكون-قيمتا-nil-من-النوع-نفسه-قابلتين-للمقارنة",text:"قد لا تكون قيمتا nil من النوع نفسه قابلتين للمقارنة"},{depth:2,id:"قد-لا-تكون-قيمتا-nil-متساويتين",text:"قد لا تكون قيمتا nil متساويتين"},{depth:2,id:"استرجاع-العناصر-من-خرائط-nil-لن-يسبب-panic",text:"استرجاع العناصر من خرائط nil لن يسبب panic"},{depth:2,id:"من-القانوني-التكرار-على-قنوات-وخرائط-وشرائح-ومؤشرات-مصفوفات-nil",text:"من القانوني التكرار على قنوات وخرائط وشرائح ومؤشرات مصفوفات nil"},{depth:2,id:"استدعاء-الطرق-عبر-مستقبلات-nil-غير-الواجهية-لن-يسبب-panic",text:"استدعاء الطرق عبر مستقبِلات nil غير الواجهية لن يسبب panic"},{depth:2,id:"newt-ينتج-قيمة-t-تساوي-nil-إذا-كانت-القيمة-الصفرية-للنوع-t-ممثلة-بالمعرف-nil-المعرف-مسبقا",text:"*new(T) ينتج قيمة T تساوي nil إذا كانت القيمة الصفرية للنوع T مُمثَّلة بالمعرّف nil المُعرَّف مسبقًا"},{depth:2,id:"الخلاصة",text:"الخلاصة"}],l=`<p><code>nil</code> معرّف مُعرَّف مسبقًا مهم وكثير الاستخدام في Go. وهو التمثيل الحرفي للقيم الصفرية لكثير من أصناف الأنواع. وقد ينظر كثير من مبرمجي Go الجدد ممن لديهم خبرات في بعض اللغات الشائعة الأخرى إلى <code>nil</code> على أنه نظير <code>null</code> (أو <code>NULL</code>) في اللغات الأخرى. هذا صحيح جزئيًا، لكن توجد فروق كثيرة بين <code>nil</code> في Go و<code>null</code> (أو <code>NULL</code>) في اللغات الأخرى.</p>
<p>سيسرد ما تبقّى من هذه المقالة جميع أصناف الحقائق والتفاصيل المتعلقة بـ <code>nil</code>.</p>
<h2 id="nil-معرف-معرف-مسبقا-في-go"><code>nil</code> معرّف مُعرَّف مسبقًا في Go</h2>
<p>يمكننا استخدام <code>nil</code> دون تعريفه.</p>
<h2 id="يستطيع-nil-تمثيل-القيم-الصفرية-لكثير-من-الأنواع">يستطيع <code>nil</code> تمثيل القيم الصفرية لكثير من الأنواع</h2>
<p>في Go، يستطيع <code>nil</code> تمثيل القيم الصفرية لأصناف الأنواع التالية:</p>
<ul>
<li>أنواع المؤشرات (بما فيها المؤشرات غير الآمنة نوعيًا).</li>
<li>أنواع الخرائط.</li>
<li>أنواع الشرائح.</li>
<li>أنواع الدوال.</li>
<li>أنواع القنوات.</li>
<li>أنواع الواجهات.</li>
</ul>
<h2 id="المعرف-nil-المعرف-مسبقا-ليس-له-نوع-افتراضي">المعرّف <code>nil</code> المُعرَّف مسبقًا ليس له نوع افتراضي</h2>
<p>لكل معرّف آخر من المعرّفات المُعرَّفة مسبقًا في Go نوع افتراضي. مثلًا،</p>
<ul>
<li>النوع الافتراضي لكل من <code>true</code> و<code>false</code> هو النوع <code>bool</code>.</li>
<li>النوع الافتراضي لـ <code>iota</code> هو <code>int</code>.</li>
</ul>
<p>لكن <code>nil</code> المُعرَّف مسبقًا ليس له نوع افتراضي، مع أن له أنواعًا ممكنة كثيرة. في الواقع، <code>nil</code> المُعرَّف مسبقًا هو القيمة غير المُنمَّطة (untyped) الوحيدة التي ليس لها نوع افتراضي في Go. ويجب أن تتوفر معلومات كافية ليستنتج المصرِّف نوع قيمة <code>nil</code> من السياق.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// يجب أن تتوفر معلومات كافية</span>
	<span class="hljs-comment">// ليستنتج المصرِّف نوع قيمة nil.</span>
	_ = (*<span class="hljs-keyword">struct</span>{})(<span class="hljs-literal">nil</span>)
	_ = []<span class="hljs-type">int</span>(<span class="hljs-literal">nil</span>)
	_ = <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>(<span class="hljs-literal">nil</span>)
	_ = <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>(<span class="hljs-literal">nil</span>)
	_ = (<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>)(<span class="hljs-literal">nil</span>)
	_ = <span class="hljs-keyword">interface</span>{}(<span class="hljs-literal">nil</span>)

	<span class="hljs-comment">// هذه الأسطر مكافئة للأسطر أعلاه.</span>
	<span class="hljs-keyword">var</span> _ *<span class="hljs-keyword">struct</span>{} = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ []<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">nil</span>

	<span class="hljs-comment">// السطر التالي لا يُصرَّف.</span>
	<span class="hljs-keyword">var</span> _ = <span class="hljs-literal">nil</span>
}
</code></pre>
<h2 id="nil-المعرف-مسبقا-ليس-كلمة-مفتاحية-في-go"><code>nil</code> المُعرَّف مسبقًا ليس كلمة مفتاحية في Go</h2>
<p>يمكن حجب <code>nil</code> المُعرَّف مسبقًا.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-literal">nil</span> := <span class="hljs-number">123</span>
	fmt.Println(<span class="hljs-literal">nil</span>) <span class="hljs-comment">// 123</span>

	<span class="hljs-comment">// السطر التالي يفشل في التصريف،</span>
	<span class="hljs-comment">// لأن nil يمثّل الآن قيمة int</span>
	<span class="hljs-comment">// في هذا النطاق.</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
}
</code></pre>
<p>(بالمناسبة، <code>null</code> و<code>NULL</code> في كثير من اللغات الأخرى ليسا كلمتين مفتاحيتين أيضًا.)</p>
<h2 id="قد-تختلف-أحجام-قيم-nil-ذات-الأنواع-من-أصناف-مختلفة">قد تختلف أحجام قيم nil ذات الأنواع من أصناف مختلفة</h2>
<p>تخطيطات الذاكرة لجميع قيم النوع الواحد متطابقة دائمًا. وقيم nil من ذلك النوع ليست استثناءً (بافتراض أن القيم الصفرية للنوع يمكن تمثيلها بـ <code>nil</code>). وحجم قيمة nil يساوي دائمًا أحجام قيم غير nil التي أنواعها هي نفس نوع قيمة nil. لكن قيم nil التي أنواعها من أصناف مختلفة قد تكون لها أحجام مختلفة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> p *<span class="hljs-keyword">struct</span>{} = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( p ) ) <span class="hljs-comment">// 8</span>

	<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( s ) ) <span class="hljs-comment">// 24</span>

	<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span> = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( m ) ) <span class="hljs-comment">// 8</span>

	<span class="hljs-keyword">var</span> c <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span> = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( c ) ) <span class="hljs-comment">// 8</span>

	<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( f ) ) <span class="hljs-comment">// 8</span>

	<span class="hljs-keyword">var</span> i <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">nil</span>
	fmt.Println( unsafe.Sizeof( i ) ) <span class="hljs-comment">// 16</span>
}
</code></pre>
<p>تعتمد الأحجام على المصرِّف والمعمارية. والنتائج المطبوعة أعلاه خاصة بمعماريات 64 بت وبمصرِّف Go القياسي. أما على معماريات 32 بت، فستكون الأحجام المطبوعة نصف ذلك.</p>
<p>بالنسبة إلى مصرِّف Go القياسي، فإن حجمَي قيمتين من نوعين مختلفين من الصنف نفسه، ويمكن تمثيل قيمتيهما الصفريتين بـ <code>nil</code> المُعرَّف مسبقًا، متساويان دائمًا. مثلًا، أحجام جميع قيم جميع أنواع الشرائح المختلفة متساوية.</p>
<h2 id="قد-لا-تكون-قيمتا-nil-من-نوعين-مختلفين-قابلتين-للمقارنة">قد لا تكون قيمتا nil من نوعين مختلفين قابلتين للمقارنة</h2>
<p>مثلًا، تفشل المقارنتان في المثال التالي في التصريف. والسبب أنه في كل مقارنة، لا يمكن تحويل أيٍّ من المعامَلين به ضمنيًا إلى نوع الآخر.</p>
<pre><code class="language-go">
<span class="hljs-comment">// سبب فشل التصريف: أنواع غير متطابقة.</span>
<span class="hljs-keyword">var</span> _ = (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == (*<span class="hljs-type">bool</span>)(<span class="hljs-literal">nil</span>)         <span class="hljs-comment">// خطأ</span>
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == (<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>)(<span class="hljs-literal">nil</span>) <span class="hljs-comment">// خطأ</span>
</code></pre>
<p>اقرأ <a href="/article/fundamentals/value-conversions-assignments-and-comparisons#comparison-rules">قواعد المقارنة في Go</a> لتعرف أي قيمتين يمكن مقارنتهما معًا. وقيم <code>nil</code> ذات الأنواع ليست استثناءً من قواعد المقارنة.</p>
<p>أسطر الشيفرة في المثال التالي تُصرَّف كلها دون مشاكل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> IntPtr *<span class="hljs-type">int</span>
<span class="hljs-comment">// النوع الكامن للنوع IntPtr هو *int.</span>
<span class="hljs-keyword">var</span> _ = IntPtr(<span class="hljs-literal">nil</span>) == (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)

<span class="hljs-comment">// كل نوع في Go ينفّذ النوع interface{}.</span>
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">interface</span>{})(<span class="hljs-literal">nil</span>) == (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)

<span class="hljs-comment">// يمكن تحويل قيم نوع قناة أحادية الاتجاه</span>
<span class="hljs-comment">// إلى نوع القناة ثنائية الاتجاه</span>
<span class="hljs-comment">// الذي له نوع العناصر نفسه.</span>
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == (<span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == (&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)
</code></pre>
<h2 id="قد-لا-تكون-قيمتا-nil-من-النوع-نفسه-قابلتين-للمقارنة">قد لا تكون قيمتا nil من النوع نفسه قابلتين للمقارنة</h2>
<p>في Go، لا تدعم أنواع الخرائط والشرائح والدوال المقارنة. ومقارنة قيمتين، بما في ذلك قيمتا nil، من نوع غير قابل للمقارنة غير قانونية. والمقارنات التالية تفشل في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = ([]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == ([]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == (<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)
<span class="hljs-keyword">var</span> _ = (<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>)(<span class="hljs-literal">nil</span>) == (<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>)(<span class="hljs-literal">nil</span>)
</code></pre>
<p>لكن أي قيم من الأنواع غير القابلة للمقارنة المذكورة أعلاه يمكن مقارنتها بمعرّف <code>nil</code> المجرّد.</p>
<pre><code class="language-go">
<span class="hljs-comment">// الأسطر التالية تُصرَّف دون مشاكل.</span>
<span class="hljs-keyword">var</span> _ = ([]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == <span class="hljs-literal">nil</span>
<span class="hljs-keyword">var</span> _ = (<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) == <span class="hljs-literal">nil</span>
<span class="hljs-keyword">var</span> _ = (<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>)(<span class="hljs-literal">nil</span>) == <span class="hljs-literal">nil</span>
</code></pre>
<h2 id="قد-لا-تكون-قيمتا-nil-متساويتين">قد لا تكون قيمتا nil متساويتين</h2>
<p>إذا كانت إحدى قيمتي nil المقارنتين قيمة واجهة والأخرى ليست كذلك، بافتراض أنهما قابلتان للمقارنة، فإن نتيجة المقارنة تكون دائمًا <code>false</code>. والسبب أن القيمة غير الواجهية ستُحوَّل <a href="/article/fundamentals/interface#boxing">إلى نوع قيمة الواجهة</a> قبل إجراء المقارنة. فالقيمة الواجهية المحوَّلة لها نوع ديناميكي، بينما القيمة الواجهية الأخرى ليس لها نوع ديناميكي. ولهذا تكون نتيجة المقارنة دائمًا <code>false</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
fmt.Println( (<span class="hljs-keyword">interface</span>{})(<span class="hljs-literal">nil</span>) == (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) ) <span class="hljs-comment">// false</span>
</code></pre>
<h2 id="استرجاع-العناصر-من-خرائط-nil-لن-يسبب-panic">استرجاع العناصر من خرائط nil لن يسبب panic</h2>
<p>استرجاع عنصر من قيمة خريطة nil سيعيد دائمًا قيمة العنصر الصفرية.</p>
<p>مثلًا:</p>
<pre><code class="language-go">
fmt.Println( (<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)[<span class="hljs-string">&quot;key&quot;</span>] ) <span class="hljs-comment">// 0</span>
fmt.Println( (<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>)(<span class="hljs-literal">nil</span>)[<span class="hljs-number">123</span>] )     <span class="hljs-comment">// false</span>
fmt.Println( (<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]*<span class="hljs-type">int64</span>)(<span class="hljs-literal">nil</span>)[<span class="hljs-number">123</span>] )   <span class="hljs-comment">// &lt;nil&gt;</span>
</code></pre>
<h2 id="من-القانوني-التكرار-على-قنوات-وخرائط-وشرائح-ومؤشرات-مصفوفات-nil">من القانوني التكرار على قنوات وخرائط وشرائح ومؤشرات مصفوفات nil</h2>
<p>عدد خطوات الحلقة عند التكرار على خرائط وشرائح nil هو صفر.</p>
<p>عدد خطوات الحلقة عند التكرار على مؤشر مصفوفة nil هو طول نوع المصفوفة المقابل له. (لكن إذا لم يكن طول نوع المصفوفة المقابل صفرًا، ولم يكن متغير التكرار الثاني مُهمَلًا ولا محذوفًا، فسيسبب التكرار panic في وقت التشغيل.)</p>
<p>التكرار على قناة nil سيحجب الـgoroutine الحالية إلى الأبد.</p>
<p>مثلًا، ستطبع الشيفرة التالية <code>0</code> و<code>1</code> و<code>2</code> و<code>3</code> و<code>4</code>، ثم تُحجب إلى الأبد. ولن تُطبع <code>Hello</code> و<code>world</code> و<code>Bye</code> أبدًا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> []<span class="hljs-type">int</span>(<span class="hljs-literal">nil</span>) {
	fmt.Println(<span class="hljs-string">&quot;Hello&quot;</span>)
}

<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">string</span>(<span class="hljs-literal">nil</span>) {
	fmt.Println(<span class="hljs-string">&quot;world&quot;</span>)
}

<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> (*[<span class="hljs-number">5</span>]<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>) {
	fmt.Println(i)
}

<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> <span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>(<span class="hljs-literal">nil</span>) { <span class="hljs-comment">// الحجب هنا</span>
	fmt.Println(<span class="hljs-string">&quot;Bye&quot;</span>)
}
</code></pre>
<h2 id="استدعاء-الطرق-عبر-مستقبلات-nil-غير-الواجهية-لن-يسبب-panic">استدعاء الطرق عبر مستقبِلات nil غير الواجهية لن يسبب panic</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Slice []<span class="hljs-type">bool</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s Slice)</span></span> Length() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(s)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s Slice)</span></span> Modify(i <span class="hljs-type">int</span>, x <span class="hljs-type">bool</span>) {
	s[i] = x <span class="hljs-comment">// panic إذا كانت s تساوي nil</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p *Slice)</span></span> DoNothing() {
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p *Slice)</span></span> Append(x <span class="hljs-type">bool</span>) {
	*p = <span class="hljs-built_in">append</span>(*p, x) <span class="hljs-comment">// panic إذا كانت p تساوي nil</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// المُحدِّدات التالية لن تسبب حالات panic.</span>
	_ = ((Slice)(<span class="hljs-literal">nil</span>)).Length
	_ = ((Slice)(<span class="hljs-literal">nil</span>)).Modify
	_ = ((*Slice)(<span class="hljs-literal">nil</span>)).DoNothing
	_ = ((*Slice)(<span class="hljs-literal">nil</span>)).Append

	<span class="hljs-comment">// السطران التاليان لن يسببا panic أيضًا.</span>
	_ = ((Slice)(<span class="hljs-literal">nil</span>)).Length()
	((*Slice)(<span class="hljs-literal">nil</span>)).DoNothing()

	<span class="hljs-comment">// السطران التاليان سيسببان panic. لكن حالات</span>
	<span class="hljs-comment">// panic لن تُطلق في وقت استدعاء</span>
	<span class="hljs-comment">// الطرق. بل ستُطلق عند</span>
	<span class="hljs-comment">// إلغاء الإشارة إلى مؤشرات nil في أجسام الطرق.</span>
	<span class="hljs-comment">/*
	((Slice)(nil)).Modify(0, true)
	((*Slice)(nil)).Append(true)
	*/</span>
}
</code></pre>
<p>في الواقع، تنفيذ الطريقة <code>Append</code> أعلاه ليس مثاليًا، وينبغي تعديله ليصبح كما في المثال التالي.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p *Slice)</span></span> Append(x <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">if</span> p == <span class="hljs-literal">nil</span> {
		*p = []<span class="hljs-type">bool</span>{x}
		<span class="hljs-keyword">return</span>
	}
	*p = <span class="hljs-built_in">append</span>(*p, x)
}
</code></pre>
<h2 id="newt-ينتج-قيمة-t-تساوي-nil-إذا-كانت-القيمة-الصفرية-للنوع-t-ممثلة-بالمعرف-nil-المعرف-مسبقا"><code>*new(T)</code> ينتج قيمة <code>T</code> تساوي nil إذا كانت القيمة الصفرية للنوع <code>T</code> مُمثَّلة بالمعرّف <code>nil</code> المُعرَّف مسبقًا</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(*<span class="hljs-built_in">new</span>(*<span class="hljs-type">int</span>) == <span class="hljs-literal">nil</span>)         <span class="hljs-comment">// true</span>
	fmt.Println(*<span class="hljs-built_in">new</span>([]<span class="hljs-type">int</span>) == <span class="hljs-literal">nil</span>)        <span class="hljs-comment">// true</span>
	fmt.Println(*<span class="hljs-built_in">new</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>) == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// true</span>
	fmt.Println(*<span class="hljs-built_in">new</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>) == <span class="hljs-literal">nil</span>)  <span class="hljs-comment">// true</span>
	fmt.Println(*<span class="hljs-built_in">new</span>(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>) == <span class="hljs-literal">nil</span>)       <span class="hljs-comment">// true</span>
	fmt.Println(*<span class="hljs-built_in">new</span>(<span class="hljs-keyword">interface</span>{}) == <span class="hljs-literal">nil</span>)  <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="الخلاصة">الخلاصة</h2>
<p>في Go، من أجل البساطة والملاءمة، صُمِّم <code>nil</code> كمعرّف يمكن استخدامه لتمثيل القيم الصفرية لبعض أصناف الأنواع. وهو ليس قيمة واحدة، بل يمكنه تمثيل قيم كثيرة بتخطيطات ذاكرة مختلفة.</p>
`,c={slug:"nil",group:s,title:n,headings:a,html:l};export{c as default,s as group,a as headings,l as html,p as slug,n as title};
