const s="string",n="fundamentals",a="النصوص في Go",l=[{depth:2,id:"البنية-الداخلية-لأنواع-النصوص",text:"البنية الداخلية لأنواع النصوص"},{depth:2,id:"بعض-الحقائق-البسيطة-عن-النصوص",text:"بعض الحقائق البسيطة عن النصوص"},{depth:2,id:"ترميز-النصوص-ونقاط-رمز-unicode",text:"ترميز النصوص ونقاط رمز Unicode"},{depth:2,id:"تحويلات-متعلقة-بالنصوص",text:"تحويلات متعلقة بالنصوص"},{depth:2,id:"تحسينات-المصرف-لتحويلات-النصوص-وشرائح-البايتات",text:"تحسينات المصرِّف لتحويلات النصوص وشرائح البايتات"},{depth:2,id:"حلقة-for-range-على-النصوص",text:"حلقة for-range على النصوص"},{depth:2,id:"مزيد-من-طرق-دمج-النصوص",text:"مزيد من طرق دمج النصوص"},{depth:2,id:"السكر-النحوي-استخدام-النصوص-كشرائح-بايتات",text:"السكر النحوي: استخدام النصوص كشرائح بايتات"},{depth:2,id:"المزيد-عن-مقارنات-النصوص",text:"المزيد عن مقارنات النصوص"}],e=`<p>مثل كثير من لغات البرمجة الأخرى، يُعد النص أيضًا أحد أصناف الأنواع المهمة في Go. ستسرد هذه المقالة جميع الحقائق المتعلقة بالنصوص.</p>
<h2 id="البنية-الداخلية-لأنواع-النصوص">البنية الداخلية لأنواع النصوص</h2>
<p>بالنسبة إلى مصرِّف Go القياسي، تُعرَّف البنية الداخلية لأي نوع نصي كما يلي:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> _string <span class="hljs-keyword">struct</span> {
	elements *<span class="hljs-type">byte</span> <span class="hljs-comment">// البايتات الأساسية</span>
	<span class="hljs-built_in">len</span>      <span class="hljs-type">int</span>   <span class="hljs-comment">// عدد البايتات</span>
}
</code></pre>
<p>من التعريف، نعرف أن النص في الواقع غلاف لتسلسل من <code>byte</code>. في الحقيقة، يمكننا حقًا النظر إلى النص على أنه شريحة بايتات (غير قابلة لتغيير عناصرها).</p>
<p>لاحظ أن <code>byte</code> في Go اسم مستعار مدمج للنوع <code>uint8</code>.</p>
<h2 id="بعض-الحقائق-البسيطة-عن-النصوص">بعض الحقائق البسيطة عن النصوص</h2>
<p>تعلمنا الحقائق التالية عن النصوص من المقالات السابقة.</p>
<ul>
<li>يمكن استخدام قيم النصوص كثوابت (إلى جانب القيم المنطقية وجميع أنواع القيم العددية).</li>
<li>تدعم Go <a href="/article/fundamentals/basic-types-and-value-literals#string-literals">نمطين من القيم النصية الحرفية</a>، نمط علامتي الاقتباس المزدوجتين (أو القيم الحرفية المفسَّرة) ونمط علامة الاقتباس الخلفية (أو القيم النصية الحرفية الخام).</li>
<li>القيم الصفرية لأنواع النصوص هي نصوص فارغة، ويمكن تمثيلها في القيمة الحرفية بـ <code>&quot;&quot;</code> أو \`\`\`\`.</li>
<li>يمكن دمج النصوص باستخدام المعاملين <code>+</code> و<code>+=</code>.</li>
<li>جميع أنواع النصوص قابلة للمقارنة (باستخدام المعاملين <code>==</code> و<code>!=</code>). ومثل قيم الأعداد الصحيحة والقيم العشرية، يمكن أيضًا مقارنة قيمتين من النوع النصي نفسه بالمعاملات <code>&gt;</code> و<code>&lt;</code> و<code>&gt;=</code> و<code>&lt;=</code>. عند مقارنة نصين، تُقارَن بايتاتهما الأساسية بايتًا بايتًا. إذا كان أحد النصين بادئة للنص الآخر وكان النص الآخر أطول، فيُعتبر النص الآخر هو الأكبر.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> World = <span class="hljs-string">&quot;world&quot;</span>
	<span class="hljs-keyword">var</span> hello = <span class="hljs-string">&quot;hello&quot;</span>

	<span class="hljs-comment">// دمج النصوص.</span>
	<span class="hljs-keyword">var</span> helloWorld = hello + <span class="hljs-string">&quot; &quot;</span> + World
	helloWorld += <span class="hljs-string">&quot;!&quot;</span>
	fmt.Println(helloWorld) <span class="hljs-comment">// hello world!</span>

	<span class="hljs-comment">// مقارنة النصوص.</span>
	fmt.Println(hello == <span class="hljs-string">&quot;hello&quot;</span>)   <span class="hljs-comment">// true</span>
	fmt.Println(hello &gt; helloWorld) <span class="hljs-comment">// false</span>
}
</code></pre>
<p>حقائق أخرى عن أنواع النصوص وقيمها في Go.</p>
<ul>
<li>مثل Java، محتويات قيم النصوص (بايتاتها الأساسية) غير قابلة للتغيير. كما لا يمكن تعديل أطوال قيم النصوص بشكل منفصل. لا يمكن الكتابة فوق قيمة نصية قابلة للعنونة إلا ككل عبر إسناد قيمة نصية أخرى إليها.</li>
<li>النوع المدمج <code>string</code> ليس له طرق (مثل معظم الأنواع المدمجة الأخرى في Go)، لكن يمكننا - استخدام الدوال الموفَّرة في <a href="https://golang.org/pkg/strings/">حزمة <code>strings</code> القياسية</a> للقيام بجميع أنواع معالجات النصوص.</li>
<li>استدعاء الدالة المدمجة <code>len</code> للحصول على طول النص (عدد البايتات المخزَّنة في النص).</li>
<li>استخدام صيغة الوصول إلى العناصر <code>aString[i]</code> المقدَّمة في <a href="/article/fundamentals/container#element-access">الوصول إلى عناصر الحاويات</a> للحصول على قيمة <code>byte</code> رقم i المخزَّنة في <code>aString</code>. التعبير <code>aString[i]</code> غير قابل للعنونة. بعبارة أخرى، لا يمكن تعديل القيمة <code>aString[i]</code>.</li>
<li>استخدام <a href="/article/fundamentals/container#subslice">صيغة الشريحة الفرعية</a> <code>aString[start:end]</code> للحصول على سلسلة فرعية من <code>aString</code>. هنا، <code>start</code> و<code>end</code> فهرسان لبايتات مخزَّنة في <code>aString</code>.</li>
<li>بالنسبة إلى مصرِّف Go القياسي، سيتشارك متغير النص الهدف وقيمة النص المصدر في إسناد نصي التسلسل نفسه من البايتات الأساسية في الذاكرة. كما تشارك نتيجة تعبير السلسلة الفرعية <code>aString[start:end]</code> التسلسل نفسه من البايتات الأساسية مع النص الأساس <code>aString</code> في الذاكرة.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;strings&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> helloWorld = <span class="hljs-string">&quot;hello world!&quot;</span>

	<span class="hljs-keyword">var</span> hello = helloWorld[:<span class="hljs-number">5</span>] <span class="hljs-comment">// سلسلة فرعية</span>
	<span class="hljs-comment">// 104 هو رمز ASCII (و Unicode) للمحرف &#x27;h&#x27;.</span>
	fmt.Println(hello[<span class="hljs-number">0</span>])         <span class="hljs-comment">// 104</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, hello[<span class="hljs-number">0</span>]) <span class="hljs-comment">// uint8</span>

	<span class="hljs-comment">// العنصر hello[0] غير قابل للعنونة وغير قابل للتغيير،</span>
	<span class="hljs-comment">// لذا يفشل السطران التاليان في التصريف.</span>
	<span class="hljs-comment">/*
	hello[0] = &#x27;H&#x27;         // خطأ
	fmt.Println(&amp;hello[0]) // خطأ
	*/</span>

	<span class="hljs-comment">// الجملة التالية تطبع: 5 12 true</span>
	fmt.Println(<span class="hljs-built_in">len</span>(hello), <span class="hljs-built_in">len</span>(helloWorld),
			strings.HasPrefix(helloWorld, hello))
}
</code></pre>
<p>لاحظ أنه إذا كانت <code>aString</code> والفهارس في التعبيرين <code>aString[i]</code> و<code>aString[start:end]</code> كلها ثوابت، فإن الفهارس الثابتة الخارجة عن النطاق ستؤدي إلى فشل التصريف. ويرجى ملاحظة أن نتائج تقييم مثل هذه التعبيرات دائمًا غير ثابتة (<a href="https://github.com/golang/go/issues/28591">قد يتغير هذا أو لا يتغير في إصدار لاحق من Go</a>). مثلًا، سيطبع البرنامج التالي <code>4 0</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">const</span> s = <span class="hljs-string">&quot;Go101.org&quot;</span> <span class="hljs-comment">// len(s) == 9</span>

<span class="hljs-comment">// len(s) تعبير ثابت،</span>
<span class="hljs-comment">// في حين أن len(s[:]) ليس كذلك.</span>
<span class="hljs-keyword">var</span> a <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(s) / <span class="hljs-number">128</span>
<span class="hljs-keyword">var</span> b <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(s[:]) / <span class="hljs-number">128</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(a, b) <span class="hljs-comment">// 4 0</span>
}
</code></pre>
<p>لمعرفة سبب تقييم المتغيرين <code>a</code> و<code>b</code> إلى قيمتين مختلفتين، يرجى قراءة <a href="/article/fundamentals/operators#bitwise-shift-left-operand-type-deduction">قاعدة استنتاج النوع الخاصة في عملية معامل الإزاحة البتية</a> و<a href="/article/fundamentals/summaries#compile-time-evaluation">أي استدعاءات الدوال تُقيَّم في وقت التصريف</a>.</p>
<h2 id="ترميز-النصوص-ونقاط-رمز-unicode">ترميز النصوص ونقاط رمز Unicode</h2>
<p>يحدد معيار Unicode قيمة فريدة لكل محرف في جميع لغات البشر. لكن الوحدة الأساسية في Unicode ليست المحرف، بل نقطة الرمز (code point). تقابل معظم نقاط الرمز محارف، لكن قليلًا من المحارف يتكون كل منها من عدة نقاط رمز.</p>
<p>تُمثَّل نقاط الرمز في Go بـ <a href="/article/fundamentals/basic-types-and-value-literals#rune">قيم rune</a>. في Go، <code>rune</code> اسم مستعار مدمج للنوع <code>int32</code>.</p>
<p>في التطبيقات، توجد عدة طرق ترميز لتمثيل نقاط الرمز، مثل ترميز UTF-8 وترميز UTF-16. في الوقت الحاضر، طريقة الترميز الأكثر شيوعًا هي ترميز UTF-8. في Go، تُعتبر جميع ثوابت النصوص مُرمَّزة بـ UTF-8. في وقت التصريف، ستؤدي ثوابت النصوص المُرمَّزة بـ UTF-8 بشكل غير صالح إلى فشل التصريف. أما في وقت التشغيل، فلا يمكن لوقت تشغيل Go منع بعض النصوص من أن تكون مُرمَّزة بـ UTF-8 بشكل غير صالح.</p>
<p>في ترميز UTF-8، قد تُخزَّن قيمة كل نقطة رمز في بايت واحد أو أكثر (حتى أربعة بايتات). مثلًا، تُخزَّن كل نقطة رمز إنجليزية (تقابل محرفًا إنجليزيًا واحدًا) في بايت واحد، بينما تُخزَّن كل نقطة رمز صينية (تقابل محرفًا صينيًا واحدًا) في ثلاثة بايتات.</p>
<h2 id="تحويلات-متعلقة-بالنصوص">تحويلات متعلقة بالنصوص</h2>
<p>في مقالة <a href="/article/fundamentals/constants-and-variables#explicit-conversion">الثوابت والمتغيرات</a>، تعلمنا أنه يمكن تحويل الأعداد الصحيحة صراحةً إلى نصوص (لكن ليس العكس).</p>
<p>نقدّم هنا قاعدتي تحويل إضافيتين متعلقتين بالنصوص في Go:</p>
<ol>
<li>يمكن تحويل قيمة نصية صراحةً إلى شريحة بايتات، والعكس صحيح. شريحة البايتات هي شريحة نوع عناصرها الأساسي <code>[]byte</code>.</li>
<li>يمكن تحويل قيمة نصية صراحةً إلى شريحة rune، والعكس صحيح. شريحة rune هي شريحة نوع عناصرها الأساسي <code>[]rune</code>.</li>
</ol>
<p>في التحويل من شريحة rune إلى نص، يُرمَّز كل عنصر من عناصر الشريحة (قيمة rune) بـ UTF-8 في ما بين بايت واحد وأربعة بايتات ويُخزَّن في النص الناتج. إذا كانت قيمة عنصر rune في الشريحة خارج نطاق نقاط رمز Unicode الصالحة، فستُعتبر <code>0xFFFD</code>، وهي نقطة الرمز الخاصة بمحرف الاستبدال في Unicode. ستُرمَّز <code>0xFFFD</code> بـ UTF-8 في ثلاثة بايتات (<code>0xef 0xbf 0xbd</code>).</p>
<p>عند تحويل نص إلى شريحة rune، تُعتبر البايتات المخزَّنة في النص تمثيلات متتالية لتسلسلات بايتات ترميز UTF-8 لكثير من نقاط رمز Unicode. ستُحوَّل تمثيلات ترميز UTF-8 السيئة إلى قيمة rune مقدارها <code>0xFFFD</code>.</p>
<p>عند تحويل نص إلى شريحة بايتات، تكون شريحة البايتات الناتجة مجرد نسخة عميقة من تسلسل البايتات الأساسي للنص. وعند تحويل شريحة بايتات إلى نص، يكون تسلسل البايتات الأساسي للنص الناتج أيضًا مجرد نسخة عميقة من شريحة البايتات. يلزم تخصيص ذاكرة لتخزين النسخة العميقة في كل تحويل من هذه التحويلات. السبب في أن النسخة العميقة ضرورية هو أن عناصر الشرائح قابلة للتغيير بينما البايتات المخزَّنة في النصوص غير قابلة للتغيير، لذا لا يمكن لشريحة بايتات ونص أن يتشاركا عناصر البايتات.</p>
<p>يرجى ملاحظة أنه في التحويلات بين النصوص وشرائح البايتات،</p>
<ul>
<li>يُسمح بالبايتات المُرمَّزة بـ UTF-8 بشكل غير صالح وستبقى دون تغيير.</li>
<li>يُجري مصرِّف Go القياسي بعض التحسينات على بعض الحالات الخاصة من هذه التحويلات، بحيث لا تُنشأ النسخ العميقة. ستُقدَّم هذه الحالات أدناه.</li>
</ul>
<p>لا تدعم Go التحويلات بين شرائح البايتات وشرائح rune مباشرةً، ويمكننا استخدام الطرق التالية لتحقيق ذلك:</p>
<ul>
<li>استخدام قيم النصوص كحلقة وسيطة. هذه الطريقة مريحة لكنها ليست فعّالة كثيرًا، إذ يلزم إجراء نسختين عميقتين في العملية.</li>
<li>استخدام الدوال الموجودة في حزمة <a href="https://golang.org/pkg/unicode/utf8/">unicode/utf8</a> القياسية.</li>
<li>استخدام <a href="https://golang.org/pkg/bytes/#Runes">الدالة <code>Runes</code> في حزمة bytes القياسية</a> لتحويل قيمة <code>[]byte</code> إلى قيمة <code>[]rune</code>. لا توجد دالة في هذه الحزمة لتحويل شريحة rune إلى شريحة بايتات.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;bytes&quot;</span>
	<span class="hljs-string">&quot;unicode/utf8&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Runes2Bytes</span><span class="hljs-params">(rs []<span class="hljs-type">rune</span>)</span></span> []<span class="hljs-type">byte</span> {
	n := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, r := <span class="hljs-keyword">range</span> rs {
		n += utf8.RuneLen(r)
	}
	n, bs := <span class="hljs-number">0</span>, <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, n)
	<span class="hljs-keyword">for</span> _, r := <span class="hljs-keyword">range</span> rs {
		n += utf8.EncodeRune(bs[n:], r)
	}
	<span class="hljs-keyword">return</span> bs
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-string">&quot;Color Infection is a fun game.&quot;</span>
	bs := []<span class="hljs-type">byte</span>(s) <span class="hljs-comment">// string -&gt; []byte</span>
	s = <span class="hljs-type">string</span>(bs)  <span class="hljs-comment">// []byte -&gt; string</span>
	rs := []<span class="hljs-type">rune</span>(s) <span class="hljs-comment">// string -&gt; []rune</span>
	s = <span class="hljs-type">string</span>(rs)  <span class="hljs-comment">// []rune -&gt; string</span>
	rs = bytes.Runes(bs) <span class="hljs-comment">// []byte -&gt; []rune</span>
	bs = Runes2Bytes(rs) <span class="hljs-comment">// []rune -&gt; []byte</span>
}
</code></pre>
<h2 id="تحسينات-المصرف-لتحويلات-النصوص-وشرائح-البايتات">تحسينات المصرِّف لتحويلات النصوص وشرائح البايتات</h2>
<p>يرجى قراءة فصل «النصوص وشرائح البايتات» (String and Byte Slices) في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.</p>
<h2 id="حلقة-for-range-على-النصوص">حلقة <code>for-range</code> على النصوص</h2>
<p>ينطبق تدفق التحكم بحلقة <code>for-range</code> على النصوص. لكن يرجى ملاحظة أن <code>for-range</code> سيكرّر على نقاط رمز Unicode (كقيم rune)، بدلًا من البايتات، في النص. ستُفسَّر تمثيلات ترميز UTF-8 السيئة في النص على أنها قيمة rune مقدارها <code>0xFFFD</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-string">&quot;éक्षिaπ囧&quot;</span>
	<span class="hljs-keyword">for</span> i, rn := <span class="hljs-keyword">range</span> s {
		fmt.Printf(<span class="hljs-string">&quot;%2v: 0x%x %v \\n&quot;</span>, i, rn, <span class="hljs-type">string</span>(rn))
	}
	fmt.Println(<span class="hljs-built_in">len</span>(s))
}
</code></pre>
<p>ناتج البرنامج أعلاه:</p>
<pre><code>
 0: 0x65 e
 1: 0x301 ́
 3: 0x915 क
 6: 0x94d ्
 9: 0x937 ष
12: 0x93f ि
15: 0x61 a
16: 0x3c0 π
18: 0x56e7 囧
21
</code></pre>
<p>من النتيجة الناتجة، يمكننا أن نجد أن</p>
<ol>
<li>قد لا تكون قيمة فهرس التكرار متصلة. السبب هو أن الفهرس هو فهرس البايت في النص المكرَّر عليه، وقد تحتاج نقطة رمز واحدة إلى أكثر من بايت واحد لتمثيلها.</li>
<li>المحرف الأول، <code>é</code>، يتكون من قيمتي rune (3 بايتات إجمالًا)</li>
<li>المحرف الثاني، <code>क्षि</code>، يتكون من أربع قيم rune (12 بايتًا إجمالًا).</li>
<li>المحرف الإنجليزي، <code>a</code>، يتكون من قيمة rune واحدة (بايت واحد).</li>
<li>المحرف <code>π</code> يتكون من قيمة rune واحدة (بايتان).</li>
<li>المحرف الصيني، <code>囧</code>، يتكون من قيمة rune واحدة (3 بايتات).</li>
</ol>
<p>ثم كيف نكرّر على البايتات في نص؟ افعل هذا:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-string">&quot;éक्षिaπ囧&quot;</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {
		fmt.Printf(<span class="hljs-string">&quot;The byte at index %v: 0x%x \\n&quot;</span>, i, s[i])
	}
}
</code></pre>
<p>بالتأكيد، يمكننا أيضًا الاستفادة من تحسين المصرِّف المذكور أعلاه للتكرار على البايتات في نص. بالنسبة إلى مصرِّف Go القياسي، هذه الطريقة أكثر فعّالية قليلًا من الطريقة أعلاه.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-string">&quot;éक्षिaπ囧&quot;</span>
	<span class="hljs-comment">// هنا، لا تُنسخ البايتات الأساسية للنص s.</span>
	<span class="hljs-keyword">for</span> i, b := <span class="hljs-keyword">range</span> []<span class="hljs-type">byte</span>(s) {
		fmt.Printf(<span class="hljs-string">&quot;The byte at index %v: 0x%x \\n&quot;</span>, i, b)
	}
}
</code></pre>
<p>من الأمثلة العديدة أعلاه، نعرف أن <code>len(s)</code> ستُرجع عدد البايتات في النص <code>s</code>. التعقيد الزمني لـ <code>len(s)</code> هو <code>O(1)</code>. كيف نحصل على عدد قيم rune في نص؟ استخدام حلقة <code>for-range</code> للتكرار وعدّ جميع قيم rune طريقة، واستخدام دالة <a href="https://golang.org/pkg/unicode/utf8/#RuneCountInString">RuneCountInString</a> في حزمة <code>unicode/utf8</code> القياسية طريقة أخرى. كفاءة الطريقتين متساويتان تقريبًا. الطريقة الثالثة هي استخدام <code>len([]rune(s))</code> للحصول على عدد قيم rune في النص <code>s</code>. منذ سلسلة أدوات Go 1.11، يُجري مصرِّف Go القياسي تحسينًا على الطريقة الثالثة لتجنب نسخة عميقة غير ضرورية بحيث تصبح بفعّالية الطريقتين السابقتين. يرجى ملاحظة أن التعقيدات الزمنية لهذه الطرق كلها <code>O(n)</code>.</p>
<h2 id="مزيد-من-طرق-دمج-النصوص">مزيد من طرق دمج النصوص</h2>
<p>يرجى قراءة فصل «النصوص وشرائح البايتات» في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.</p>
<h2 id="السكر-النحوي-استخدام-النصوص-كشرائح-بايتات">السكر النحوي: استخدام النصوص كشرائح بايتات</h2>
<p>من مقالة <a href="/article/fundamentals/container">المصفوفات والشرائح والخرائط</a>، تعلمنا أنه يمكننا استخدام الدالتين المدمجتين <code>copy</code> و<code>append</code> لنسخ عناصر الشرائح وإلحاقها. في الواقع، وكحالة خاصة، إذا كان المعطى الأول لاستدعاء إحدى هاتين الدالتين شريحة بايتات، فيمكن أن يكون المعطى الثاني نصًا (وإذا كان الاستدعاء استدعاء <code>append</code>، فيجب أن يتبع معطى النص ثلاث نقاط <code>...</code>). بعبارة أخرى، يمكن استخدام النص كشريحة بايتات في هذه الحالة الخاصة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	hello := []<span class="hljs-type">byte</span>(<span class="hljs-string">&quot;Hello &quot;</span>)
	world := <span class="hljs-string">&quot;world!&quot;</span>

	<span class="hljs-comment">// الطريقة العادية:</span>
	<span class="hljs-comment">// helloWorld := append(hello, []byte(world)...)</span>
	helloWorld := <span class="hljs-built_in">append</span>(hello, world...) <span class="hljs-comment">// طريقة السكر النحوي</span>
	fmt.Println(<span class="hljs-type">string</span>(helloWorld))

	helloWorld2 := <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-built_in">len</span>(hello) + <span class="hljs-built_in">len</span>(world))
	<span class="hljs-built_in">copy</span>(helloWorld2, hello)
	<span class="hljs-comment">// الطريقة العادية:</span>
	<span class="hljs-comment">// copy(helloWorld2[len(hello):], []byte(world))</span>
	<span class="hljs-built_in">copy</span>(helloWorld2[<span class="hljs-built_in">len</span>(hello):], world) <span class="hljs-comment">// طريقة السكر النحوي</span>
	fmt.Println(<span class="hljs-type">string</span>(helloWorld2))
}
</code></pre>
<h2 id="المزيد-عن-مقارنات-النصوص">المزيد عن مقارنات النصوص</h2>
<p>ذُكر أعلاه أن مقارنة نصين هي في الواقع مقارنة بايتاتهما الأساسية. عمومًا، ستُجري مصرِّفات Go التحسينات التالية على مقارنات النصوص.</p>
<ul>
<li>في مقارنات <code>==</code> و<code>!=</code>، إذا لم يتساوَ طولا النصين المقارنين، فلا بد أن يكون النصان غير متساويين أيضًا (دون حاجة إلى مقارنة بايتاتهما).</li>
<li>إذا تساوى مؤشرا تسلسل البايتات الأساسي للنصين المقارنين، فإن نتيجة المقارنة تكون نفس نتيجة مقارنة طولي النصين.</li>
</ul>
<p>لذا، بالنسبة إلى نصين متساويين، يعتمد التعقيد الزمني لمقارنتهما على ما إذا كان مؤشرا تسلسل البايتات الأساسي لهما متساويين أم لا. إذا تساوى المؤشران، فالتعقيد الزمني هو <code>O(1)</code>، وإلا فالتعقيد الزمني هو <code>O(n)</code>، حيث <code>n</code> هو طول النصين.</p>
<p>كما ذُكر أعلاه، بالنسبة إلى مصرِّف Go القياسي، في إسناد قيمة نصية، تتشارك قيمة النص الهدف وقيمة النص المصدر التسلسل نفسه من البايتات الأساسية في الذاكرة. لذا تصبح تكلفة مقارنة النصين صغيرة جدًا.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	bs := <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">1</span>&lt;&lt;<span class="hljs-number">26</span>)
	s0 := <span class="hljs-type">string</span>(bs)
	s1 := <span class="hljs-type">string</span>(bs)
	s2 := s1

	<span class="hljs-comment">// s0 وs1 وs2 ثلاثة نصوص متساوية.</span>
	<span class="hljs-comment">// البايتات الأساسية لـ s0 نسخة من bs.</span>
	<span class="hljs-comment">// البايتات الأساسية لـ s1 أيضًا نسخة من bs.</span>
	<span class="hljs-comment">// البايتات الأساسية لـ s0 وs1 نسختان</span>
	<span class="hljs-comment">// مختلفتان من bs.</span>
	<span class="hljs-comment">// يتشارك s2 البايتات الأساسية نفسها مع s1.</span>

	startTime := time.Now()
	_ = s0 == s1
	duration := time.Now().Sub(startTime)
	fmt.Println(<span class="hljs-string">&quot;duration for (s0 == s1):&quot;</span>, duration)

	startTime = time.Now()
	_ = s1 == s2
	duration = time.Now().Sub(startTime)
	fmt.Println(<span class="hljs-string">&quot;duration for (s1 == s2):&quot;</span>, duration)
}
</code></pre>
<p>الناتج:</p>
<pre><code>
duration for (s0 == s1): 10.462075ms
duration for (s1 == s2): 136ns
</code></pre>
<p>1ms تساوي 1000000ns! لذا يرجى محاولة تجنب مقارنة نصين طويلين إذا لم يتشاركا التسلسل نفسه من البايتات الأساسية.</p>
`,p={slug:s,group:n,title:a,headings:l,html:e};export{p as default,n as group,l as headings,e as html,s as slug,a as title};
