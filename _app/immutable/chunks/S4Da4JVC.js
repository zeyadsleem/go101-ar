const s="exceptions",n="fundamentals",a="استثناءات الصياغة والدلالات في Go",p=[{depth:2,id:"استدعاءات-الدوال-المتداخلة",text:"استدعاءات الدوال المتداخلة"},{depth:2,id:"اختيار-حقول-البنية",text:"اختيار حقول البنية"},{depth:2,id:"معطيات-المستقبل-في-استدعاءات-الطرائق",text:"معطيات المستقبِل في استدعاءات الطرائق"},{depth:2,id:"أخذ-عناوين-القيم-الحرفية-المركبة",text:"أخذ عناوين القيم الحرفية المركّبة"},{depth:2,id:"المحددات-على-المؤشرات-المسماة-أحادية-المستوى",text:"المُحدِّدات على المؤشرات المسمّاة أحادية المستوى"},{depth:2,id:"قابلية-عنونة-الحاوية-وعناصرها",text:"قابلية عنونة الحاوية وعناصرها"},{depth:2,id:"تعديل-القيم-غير-القابلة-للعنونة",text:"تعديل القيم غير القابلة للعنونة"},{depth:2,id:"وسائط-الدوال",text:"وسائط الدوال"},{depth:2,id:"أسماء-الدوال-في-الحزمة-الواحدة",text:"أسماء الدوال في الحزمة الواحدة"},{depth:2,id:"استدعاءات-الدوال",text:"استدعاءات الدوال"},{depth:2,id:"استخدام-الدوال-كقيم",text:"استخدام الدوال كقيم"},{depth:2,id:"طرق-تمرير-معطيات-النوع",text:"طرق تمرير معطيات النوع"},{depth:2,id:"تجاهل-قيم-الإرجاع-لاستدعاءات-الدوال",text:"تجاهل قيم الإرجاع لاستدعاءات الدوال"},{depth:2,id:"المتغيرات-المعرفة",text:"المتغيرات المُعرَّفة"},{depth:2,id:"تمرير-المعطيات",text:"تمرير المعطيات"},{depth:2,id:"المقارنات",text:"المقارنات"},{depth:2,id:"المقارنات-2",text:"المقارنات 2"},{depth:2,id:"القيم-الحرفية-المركبة-الفارغة",text:"القيم الحرفية المركّبة الفارغة"},{depth:2,id:"تكرار-عناصر-الحاوية",text:"تكرار عناصر الحاوية"},{depth:2,id:"طرائق-الأنواع-المدمجة",text:"طرائق الأنواع المدمجة"},{depth:2,id:"أنواع-القيم",text:"أنواع القيم"},{depth:2,id:"القيم-الثابتة",text:"القيم الثابتة"},{depth:2,id:"تغير-السلوك-الناتج-عن-تجاهل-نتائج-التقييم-الاختيارية-للتعبيرات",text:"تغيّر السلوك الناتج عن تجاهل نتائج التقييم الاختيارية للتعبيرات"},{depth:2,id:"الكلمة-المفتاحية-else-متبوعة-بكتلة-شيفرة",text:"الكلمة المفتاحية else متبوعة بكتلة شيفرة"}],l=`<p>ستسرد هذه المقالة جميع أنواع استثناءات الصياغة والدلالات في Go. بعض هذه الاستثناءات سكر نحوي يجعل البرمجة أكثر سهولة، وبعضها ناتج عن امتيازات مدمجة تخص الأجناس العامة، وبعضها موجود لأسباب تاريخية، وبعضها موجود لأسباب أخرى في المنطق.</p>
<h2 id="استدعاءات-الدوال-المتداخلة">استدعاءات الدوال المتداخلة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>إذا كان عدد نتائج الإرجاع لاستدعاء دالة ليس صفرًا، وكانت نتائج الإرجاع قابلة للاستخدام كمعطيات كاملة لاستدعاء دالة أخرى، فيمكن حينئذٍ تداخل استدعاء الدالة الأول داخل استدعاء الدالة الثاني، ولا يمكن للاستدعاء المتداخل الأول أن يختلط مع معطيات أخرى للاستدعاء المُتداخِل الثاني.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>إذا أرجع استدعاء دالة نتيجة واحدة بالضبط، فيمكن دائمًا استخدام استدعاء الدالة كمعطى أحادي القيمة في استدعاءات دوال أخرى، ويمكن لاستدعاء الدالة أحادي النتيجة أن يختلط مع معطيات أخرى لاستدعاءات الدوال المتداخلة.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f0</span><span class="hljs-params">()</span></span> <span class="hljs-type">float64</span> {<span class="hljs-keyword">return</span> <span class="hljs-number">1</span>}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">()</span></span> (<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>) {<span class="hljs-keyword">return</span> <span class="hljs-number">1</span>, <span class="hljs-number">2</span>}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3</span><span class="hljs-params">(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4</span><span class="hljs-params">()</span></span>(x, y []<span class="hljs-type">int</span>) {<span class="hljs-keyword">return</span>}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5</span><span class="hljs-params">()</span></span>(x <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>, y <span class="hljs-type">int</span>) {<span class="hljs-keyword">return</span>}

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span> {m()(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)}
<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> m()(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>) {<span class="hljs-keyword">return</span> <span class="hljs-number">1</span>, <span class="hljs-number">2</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// هذه الأسطر تُصرَّف بنجاح.</span>
	f2(f0(), <span class="hljs-number">123</span>)
	f2(f1())
	fmt.Println(f1())
	_ = <span class="hljs-built_in">complex</span>(f1())
	_ = <span class="hljs-built_in">complex</span>(T{}.m())
	f2(I(T{}).m())

	<span class="hljs-comment">// هذه الأسطر لا تُصرَّف.</span>
	<span class="hljs-comment">/*
	f3(123, f1())
	f3(f1(), 123)
	*/</span>

	<span class="hljs-comment">// لا يُصرَّف هذا السطر بنجاح إلا بدءًا من</span>
	<span class="hljs-comment">// Go Toolchain 1.15.</span>
	<span class="hljs-built_in">println</span>(f1())

	<span class="hljs-comment">// لا تُصرَّف الأسطر الثلاثة التالية بنجاح</span>
	<span class="hljs-comment">// إلا بدءًا من Go Toolchain 1.13.</span>
	<span class="hljs-built_in">copy</span>(f4())
	<span class="hljs-built_in">delete</span>(f5())
	_ = <span class="hljs-built_in">complex</span>(I(T{}).m())
}
</code></pre>
<h2 id="اختيار-حقول-البنية">اختيار حقول البنية</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>قيم المؤشرات ليس لها حقول.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>يمكننا اختيار حقول قيمة بنية عبر مؤشرات تلك القيمة.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">var</span> p = &amp;t

	p.x *= <span class="hljs-number">2</span>
	<span class="hljs-comment">// السطر أعلاه سكر نحوي للسطر التالي.</span>
	(*p).x *= <span class="hljs-number">2</span>
}
</code></pre>
<h2 id="معطيات-المستقبل-في-استدعاءات-الطرائق">معطيات المستقبِل في استدعاءات الطرائق</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>الطرائق المُعرَّفة صراحةً للنوع <code>*T</code> ليست بالتأكيد طرائق للنوع <code>T</code>.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>رغم أن الطرائق المُعرَّفة صراحةً للنوع <code>*T</code> ليست طرائق للنوع <code>T</code>، يمكن استخدام القيم القابلة للعنونة من النوع <code>T</code> كمعطيات المستقبِل في استدعاءات هذه الطرائق.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(pt *T)</span></span> Double() {
	pt.x *= <span class="hljs-number">2</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// T{3}.Double() // يفشل هذا السطر في التصريف.</span>

	<span class="hljs-keyword">var</span> t = T{<span class="hljs-number">3</span>}

	t.Double() <span class="hljs-comment">// أصبح t.x == 6 الآن</span>
	<span class="hljs-comment">// السطر أعلاه سكر نحوي للسطر التالي.</span>
	(&amp;t).Double() <span class="hljs-comment">// أصبح t.x == 12 الآن</span>
}
</code></pre>
<h2 id="أخذ-عناوين-القيم-الحرفية-المركبة">أخذ عناوين القيم الحرفية المركّبة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>القيم الحرفية غير قابلة للعنونة، ولا يمكن أخذ عناوين القيم غير القابلة للعنونة.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>رغم أن القيم الحرفية المركّبة غير قابلة للعنونة، يمكن أخذ عناوينها صراحةً.</p>
</div>
</div>
<p>يُرجى قراءة <a href="/article/fundamentals/struct#take-composite-literal-address">البنى</a> و<a href="/article/fundamentals/container#take-composite-literal-address">الحاويات</a> للتفاصيل.</p>
<h2 id="المحددات-على-المؤشرات-المسماة-أحادية-المستوى">المُحدِّدات على المؤشرات المسمّاة أحادية المستوى</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>عمومًا، لا يمكن استخدام المُحدِّدات على قيم أنواع المؤشرات <a href="/article/fundamentals/type-system-overview#underlying-type">المسمّاة</a>.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>إذا كانت <code>x</code> قيمة من نوع مؤشر مسمّى أحادي المستوى، وكان المُحدِّد <code>(*x).f</code> مُحدِّدًا صالحًا، فإن <code>x.f</code> مُحدِّد صالح أيضًا، ويمكن اعتباره اختصارًا لـ <code>(*x).f</code>.</p>
</div>
</div>
<p>لا يمكن أبدًا استخدام المُحدِّدات على قيم أنواع المؤشرات متعددة المستويات، سواء كانت أنواع المؤشرات متعددة المستويات مسمّاة أم لا.</p>
<p>استثناء على السكر النحوي:</p>
<div class="note">
<div class="note">
<p>لا يكون السكر النحوي صالحًا إلا إذا كان <code>f</code> يشير إلى حقل بنية، ولا يكون صالحًا إذا كان <code>f</code> يشير إلى طريقة.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> y() {
}

<span class="hljs-keyword">type</span> P *T
<span class="hljs-keyword">type</span> PP **T <span class="hljs-comment">// نوع مؤشر متعدد المستويات</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">var</span> p P = &amp;t
	<span class="hljs-keyword">var</span> pt = &amp;t   <span class="hljs-comment">// نوع pt هو *T</span>
	<span class="hljs-keyword">var</span> ppt = &amp;pt <span class="hljs-comment">// نوع ppt هو **T</span>
	<span class="hljs-keyword">var</span> pp PP = ppt
	_ = pp

	_ = (*p).x <span class="hljs-comment">// صالح</span>
	_ = p.x    <span class="hljs-comment">// صالح أيضًا (لأن x حقل)</span>

	_ = (*p).y <span class="hljs-comment">// صالح</span>
	<span class="hljs-comment">// _ = p.y // غير صالح (لأن y طريقة)</span>

	<span class="hljs-comment">// جميع ما يلي غير صالح.</span>
	<span class="hljs-comment">/*
	_ = ppt.x
	_ = ppt.y
	_ = pp.x
	_ = pp.y
	*/</span>
}
</code></pre>
<h2 id="قابلية-عنونة-الحاوية-وعناصرها">قابلية عنونة الحاوية وعناصرها</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>إذا كانت الحاوية قابلة للعنونة، فإن عناصرها قابلة للعنونة أيضًا.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>عناصر الخريطة غير قابلة للعنونة دائمًا، حتى لو كانت الخريطة نفسها قابلة للعنونة.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>عناصر الشريحة قابلة للعنونة دائمًا، حتى لو كانت الشريحة نفسها غير قابلة للعنونة.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;abc&quot;</span>: <span class="hljs-number">123</span>}
	_ = &amp;m <span class="hljs-comment">// حسن</span>

	<span class="hljs-comment">// الاستثناء:</span>
	<span class="hljs-comment">// p = &amp;m[&quot;abc&quot;] // خطأ: عناصر الخريطة غير قابلة للعنونة</span>

	<span class="hljs-comment">// السكر النحوي:</span>
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> []<span class="hljs-type">int</span> { <span class="hljs-comment">// نتائج الإرجاع غير قابلة للعنونة</span>
		<span class="hljs-keyword">return</span> []<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>}
	}
	<span class="hljs-comment">// _ = &amp;f() // خطأ: f() غير قابلة للعنونة</span>
	_ = &amp;f()[<span class="hljs-number">2</span>] <span class="hljs-comment">// حسن</span>
}
</code></pre>
<h2 id="تعديل-القيم-غير-القابلة-للعنونة">تعديل القيم غير القابلة للعنونة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لا يمكن تعديل القيم غير القابلة للعنونة. بعبارة أخرى، لا ينبغي أن تظهر القيم غير القابلة للعنونة في الإسنادات كقيم وجهة.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>رغم أن قيم عناصر الخريطة غير قابلة للعنونة، يمكن تعديلها وأن تظهر في الإسنادات كقيم وجهة. (لكن لا يمكن تعديل عناصر الخريطة جزئيًا، بل يمكن الكتابة فوقها كاملة فقط، أي استبدالها.)</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
		x <span class="hljs-type">int</span>
	}

	<span class="hljs-keyword">var</span> mt = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]T{<span class="hljs-string">&quot;abc&quot;</span>: {<span class="hljs-number">123</span>}}
	<span class="hljs-comment">// عناصر الخريطة غير قابلة للعنونة.</span>
	<span class="hljs-comment">// _ = &amp;mt[&quot;abc&quot;] // خطأ</span>
	<span class="hljs-comment">// التعديل الجزئي غير مسموح.</span>
	<span class="hljs-comment">// mt[&quot;abc&quot;].x = 456 // خطأ</span>
	<span class="hljs-comment">// لا بأس في استبدال عنصر خريطة كاملًا.</span>
	mt[<span class="hljs-string">&quot;abc&quot;</span>] = T{x: <span class="hljs-number">789</span>}
}
</code></pre>
<h2 id="وسائط-الدوال">وسائط الدوال</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>كل وسيط هو قيمة من نوع ما.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>الوسائط الأولى للدالتين المدمجتين <code>make</code> و<code>new</code> هي أنواع.</p>
</div>
</div>
<h2 id="أسماء-الدوال-في-الحزمة-الواحدة">أسماء الدوال في الحزمة الواحدة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لا يمكن تكرار أسماء الدوال المُعرَّفة في الحزمة الواحدة.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>يمكن تعريف عدة دوال بأسماء مثل <code>init</code> (وبأنواع مثل <code>func()</code>).</p>
</div>
</div>
<h2 id="استدعاءات-الدوال">استدعاءات الدوال</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>يمكن استدعاء الدوال التي ليست أسماؤها المعرّف الفارغ في شيفرة المستخدم.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>لا يمكن استدعاء دوال <code>init</code> في شيفرة المستخدم.</p>
</div>
</div>
<h2 id="استخدام-الدوال-كقيم">استخدام الدوال كقيم</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>يمكن استخدام الدوال المُعرَّفة كقيم دوال.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>لا يمكن استخدام دوال <code>init</code> كقيم دوال.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">init</span><span class="hljs-params">()</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// هذه الأسطر حسنة.</span>
	<span class="hljs-keyword">var</span> _ = main
	<span class="hljs-keyword">var</span> _ = fmt.Println

	<span class="hljs-comment">// يفشل هذا السطر في التصريف.</span>
	<span class="hljs-keyword">var</span> _ = init
}
</code></pre>
<h2 id="طرق-تمرير-معطيات-النوع">طرق تمرير معطيات النوع</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>في قائمة معطيات النوع، تُحاط جميع معطيات النوع بأقواس مربعة وتُفصل بفواصل في القائمة.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>تختلف طرق قوائم معطيات النوع المُمرَّرة إلى تجسيدات الأنواع العامة المدمجة باختلاف الصيغ. يُحاط معطى نوع المفتاح لكل نوع خريطة مُجسَّد بأقواس مربعة على حدة. ولا تُحاط معطيات النوع الأخرى. ويُحاط معطى النوع لتجسيد الدالة العامة المدمجة <code>new</code> بأقواس هلالية. أما معطى النوع لتجسيد الدالة العامة المدمجة <code>make</code> فيختلط مع معطيات القيم، وتُحاط معطيات النوع والقيم هذه بأقواس هلالية.</p>
</div>
</div>
<h2 id="تجاهل-قيم-الإرجاع-لاستدعاءات-الدوال">تجاهل قيم الإرجاع لاستدعاءات الدوال</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>يمكن تجاهل قيم الإرجاع لاستدعاء دالة كليًا.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>لا يمكن تجاهل قيم الإرجاع لاستدعاءات الدوال المدمجة الموثّقة في الحزمتين المعياريتين <code>builtin</code> و<code>unsafe</code>، إذا كانت الدالة المستدعاة لها نتائج إرجاع.</p>
</div>
</div>
<p>استثناء داخل استثناء:</p>
<div class="note">
<div class="note">
<p>يمكن تجاهل جميع قيم الإرجاع لاستدعاء الدالتين المدمجتين <code>copy</code> و<code>recover</code>، حتى لو كان للدالتين نتائج إرجاع.</p>
</div>
</div>
<h2 id="المتغيرات-المعرفة">المتغيرات المُعرَّفة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>المتغيرات المُعرَّفة قابلة للعنونة دائمًا.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>المتغير <a href="https://golang.org/pkg/builtin/#pkg-variables"><code>nil</code> المُعرَّف مسبقًا</a> غير قابل للعنونة.</p>
</div>
</div>
<p>لذا فإن <code>nil</code> متغير غير قابل للتغيير.</p>
<h2 id="تمرير-المعطيات">تمرير المعطيات</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لا يمكن تمرير معطى إلى وسيط الدالة المقابل إلا إذا كان المعطى قابلًا للإسناد إلى نوع وسيط الدالة المقابل.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>إذا كان معطى الشريحة الأول لاستدعاء الدالة <code>copy</code> أو <code>append</code> شريحة بايتات، فيمكن أن يكون المعطى الثاني نصًا، مع أن قيمة النص غير قابلة للإسناد إلى نوع الوسيط الثاني (وهو أيضًا شريحة بايتات). (في استدعاء <code>append</code>، افترض أن المعطى الثاني مُمرَّر بالصيغة <code>arg...</code>.)</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> bs = []<span class="hljs-type">byte</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	<span class="hljs-keyword">var</span> s = <span class="hljs-string">&quot;xyz&quot;</span>

	<span class="hljs-built_in">copy</span>(bs, s)
	<span class="hljs-comment">// السطر أعلاه سكر نحوي (وتحسين)</span>
	<span class="hljs-comment">// للسطر التالي.</span>
	<span class="hljs-built_in">copy</span>(bs, []<span class="hljs-type">byte</span>(s))

	bs = <span class="hljs-built_in">append</span>(bs, s...)
	<span class="hljs-comment">// السطر أعلاه سكر نحوي (وتحسين)</span>
	<span class="hljs-comment">// للسطر التالي.</span>
	bs = <span class="hljs-built_in">append</span>(bs, []<span class="hljs-type">byte</span>(s)...)
}
</code></pre>
<h2 id="المقارنات">المقارنات</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لا تدعم أنواع الخرائط والشرائح والدوال المقارنة.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>يمكن مقارنة قيم الخرائط والشرائح والدوال بالمعرّف غير المُنمّط المُعرَّف مسبقًا <code>nil</code>.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s1 = []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	<span class="hljs-keyword">var</span> s2 = []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	<span class="hljs-comment">//_ = s1 == s2 // خطأ: لا يمكن مقارنة قيم الشرائح</span>
	_ = s1 == <span class="hljs-literal">nil</span> <span class="hljs-comment">// حسن</span>
	_ = s2 == <span class="hljs-literal">nil</span> <span class="hljs-comment">// حسن</span>

	<span class="hljs-keyword">var</span> m1 = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{}
	<span class="hljs-keyword">var</span> m2 = m1
	<span class="hljs-comment">// _ = m1 == m2 // خطأ: لا يمكن مقارنة قيم الخرائط</span>
	_ = m1 == <span class="hljs-literal">nil</span>
	_ = m2 == <span class="hljs-literal">nil</span>

	<span class="hljs-keyword">var</span> f1 = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}
	<span class="hljs-keyword">var</span> f2 = f1
	<span class="hljs-comment">// _ = f1 == f2 // خطأ: لا يمكن مقارنة الدوال</span>
	_ = f1 == <span class="hljs-literal">nil</span>
	_ = f2 == <span class="hljs-literal">nil</span>
}
</code></pre>
<h2 id="المقارنات-2">المقارنات 2</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>إذا كان يمكن تحويل قيمة ضمنيًا إلى نوع قابل للمقارنة، فيمكن مقارنة القيمة بقيم ذلك النوع القابل للمقارنة.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>لا يمكن مقارنة قيم نوع غير واجهي غير قابل للمقارنة بقيم نوع واجهي، حتى لو كان النوع غير الواجهي غير القابل للمقارنة يطبّق النوع الواجهي (بحيث يمكن تحويل قيم النوع غير الواجهي غير القابل للمقارنة ضمنيًا إلى النوع الواجهي).</p>
</div>
</div>
<p>يُرجى قراءة <a href="/article/fundamentals/value-conversions-assignments-and-comparisons#comparison-rules">قواعد المقارنة</a> للأمثلة.</p>
<h2 id="القيم-الحرفية-المركبة-الفارغة">القيم الحرفية المركّبة الفارغة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>إذا كانت قيم النوع <code>T</code> يمكن تمثيلها بقيم حرفية مركّبة، فإن <code>T{}</code> هي قيمته الصفرية.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>بالنسبة لنوع خريطة أو شريحة <code>T</code>، فإن <code>T{}</code> ليست قيمته الصفرية. بل تُمثَّل قيمته الصفرية بـ <code>nil</code>.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// تُرجع new(T) عنوان القيمة الصفرية للنوع T.</span>

	<span class="hljs-keyword">type</span> T0 <span class="hljs-keyword">struct</span> {
		x <span class="hljs-type">int</span>
	}
	fmt.Println( T0{} == *<span class="hljs-built_in">new</span>(T0) ) <span class="hljs-comment">// true</span>
	<span class="hljs-keyword">type</span> T1 [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>
	fmt.Println( T1{} == *<span class="hljs-built_in">new</span>(T1) ) <span class="hljs-comment">// true</span>

	<span class="hljs-keyword">type</span> T2 []<span class="hljs-type">int</span>
	fmt.Println( T2{} == <span class="hljs-literal">nil</span> ) <span class="hljs-comment">// false</span>
	<span class="hljs-keyword">type</span> T3 <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>
	fmt.Println( T3{} == <span class="hljs-literal">nil</span> ) <span class="hljs-comment">// false</span>
}
</code></pre>
<h2 id="تكرار-عناصر-الحاوية">تكرار عناصر الحاوية</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لا يمكن استخدام <code>range</code> إلا على قيم الحاويات، والقيم المُكرَّرة هي عناصر الحاوية. ويُرجَع مفتاح/فهرس العنصر أيضًا إلى جانب كل عنصر مُكرَّر.</p>
</div>
</div>
<p>الاستثناء 1:</p>
<div class="note">
<div class="note">
<p>تكون القيم المُكرَّرة من نوع rune إذا كانت الحاويات المُكرَّرة نصوصًا، بدلًا من عناصر البايتات للنصوص.</p>
</div>
</div>
<p>الاستثناء 2:</p>
<div class="note">
<div class="note">
<p>لا يُرجَع فهرس العنصر (ترتيبه) إلى جانب كل عنصر مُكرَّر عند التكرار على القنوات.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>يمكن أيضًا استخدام <code>range</code> على مؤشرات المصفوفات لتكرار عناصر المصفوفة، رغم أن المؤشرات ليست حاويات.</p>
</div>
</div>
<h2 id="طرائق-الأنواع-المدمجة">طرائق الأنواع المدمجة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>عمومًا، لا تمتلك الأنواع المدمجة طرائق.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>النوع المدمج <code>error</code> له طريقة <code>Error() string</code>.</p>
</div>
</div>
<h2 id="أنواع-القيم">أنواع القيم</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لكل قيمة إما نوع أو نوع افتراضي.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>القيمة <code>nil</code> غير المُنمّطة ليس لها نوع ولا نوع افتراضي.</p>
</div>
</div>
<h2 id="القيم-الثابتة">القيم الثابتة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>القيم الثابتة لا تتغير أبدًا. ويمكن إسناد الثوابت إلى المتغيرات.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p><code>iota</code> المُعرَّف مسبقًا ثابت مدمج مرتبط بـ <code>0</code>، لكن قيمته ليست ثابتة. ستبدأ قيمته من <code>0</code> وتزداد مواصفة ثابت تلو مواصفة ثابت في تعريف ثوابت، مع أن الزيادات تحدث في وقت التصريف.</p>
</div>
</div>
<p>الاستثناء 2:</p>
<div class="note">
<div class="note">
<p>لا يمكن استخدام <code>iota</code> إلا داخل تعريفات الثوابت. ولا يمكن إسناده إلى متغيرات في تعريفات المتغيرات.</p>
</div>
</div>
<h2 id="تغير-السلوك-الناتج-عن-تجاهل-نتائج-التقييم-الاختيارية-للتعبيرات">تغيّر السلوك الناتج عن تجاهل نتائج التقييم الاختيارية للتعبيرات</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>لن يؤثر وجود نتيجة التقييم الاختيارية لتعبير ما أو عدمه على سلوك البرنامج.</p>
</div>
</div>
<p>استثناء:</p>
<div class="note">
<div class="note">
<p>سيؤدي إغفال قيمة النتيجة الاختيارية في تأكيد النوع إلى حدوث panic في الـ goroutine الحالية إذا فشل تأكيد النوع.</p>
</div>
</div>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> ok <span class="hljs-type">bool</span>

	<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{}
	_, ok = m[<span class="hljs-number">123</span>] <span class="hljs-comment">// لن يحدث panic</span>
	_ = m[<span class="hljs-number">123</span>]     <span class="hljs-comment">// لن يحدث panic</span>

	<span class="hljs-keyword">var</span> c = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">2</span>)
	c &lt;- <span class="hljs-number">123</span>
	<span class="hljs-built_in">close</span>(c)
	_, ok = &lt;-c <span class="hljs-comment">// لن يحدث panic</span>
	_ = &lt;-c     <span class="hljs-comment">// لن يحدث panic</span>

	<span class="hljs-keyword">var</span> v <span class="hljs-keyword">interface</span>{} = <span class="hljs-string">&quot;abc&quot;</span>
	_, ok = v.(<span class="hljs-type">int</span>) <span class="hljs-comment">// لن يحدث panic</span>
	_ = v.(<span class="hljs-type">int</span>)     <span class="hljs-comment">// سيحدث panic!</span>
}
</code></pre>
<h2 id="الكلمة-المفتاحية-else-متبوعة-بكتلة-شيفرة">الكلمة المفتاحية <code>else</code> متبوعة بكتلة شيفرة</h2>
<p>القاعدة الأساسية:</p>
<div class="note">
<div class="note">
<p>يجب أن تتبع الكلمة المفتاحية <code>else</code> كتلة شيفرة صريحة <code>{...}</code>.</p>
</div>
</div>
<p>السكر النحوي:</p>
<div class="note">
<div class="note">
<p>يمكن أن تتبع الكلمة المفتاحية <code>else</code> كتلة شيفرة <code>if</code> (وهي ضمنية).</p>
</div>
</div>
<p>على سبيل المثال، في الشيفرة التالية، تُصرَّف الدالة <code>foo</code> بنجاح، أما الدالة <code>bar</code> فلا.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> vs := f(); <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
	} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">1</span> {
	}

	<span class="hljs-keyword">if</span> vs := f(); <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
	} <span class="hljs-keyword">else</span> {
		<span class="hljs-keyword">switch</span> {
		<span class="hljs-keyword">case</span> <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">1</span>:
		<span class="hljs-keyword">default</span>:
		}
	}

	<span class="hljs-keyword">if</span> vs := f(); <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
	} <span class="hljs-keyword">else</span> {
		<span class="hljs-keyword">for</span> _, _ = <span class="hljs-keyword">range</span> vs {
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> vs := f(); <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
	} <span class="hljs-keyword">else</span> <span class="hljs-keyword">switch</span> { <span class="hljs-comment">// خطأ</span>
	<span class="hljs-keyword">case</span> <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">1</span>:
	<span class="hljs-keyword">default</span>:
	}

	<span class="hljs-keyword">if</span> vs := f(); <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
	} <span class="hljs-keyword">else</span> <span class="hljs-keyword">for</span> _, _ = <span class="hljs-keyword">range</span> vs { <span class="hljs-comment">// خطأ</span>
	}
}
</code></pre>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
