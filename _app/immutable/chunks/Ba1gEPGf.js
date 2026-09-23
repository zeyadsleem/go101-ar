const s="take-string-byte-addresses",n="q-and-a",a="كيف تأخذ عناوين البايتات في نص؟",p=[{depth:2,id:"استخدام-unsafestringdata",text:"استخدام unsafe.StringData"},{depth:2,id:"استخدام-reflectvalueunsafepointer",text:"استخدام reflect.Value.UnsafePointer"},{depth:2,id:"حول-النص-إلى-شريحة-بايتات-ثم-خذ-عناوين-شريحة-البايتات",text:"حوّل النص إلى شريحة بايتات، ثم خذ عناوين شريحة البايتات"}],l=`<p>نعلم جميعاً أن بايتات النص غير قابلة لأخذ العنوان، لذا ستُبلّغ مصرِّفات Go عن التعبيرات المشابهة لـ <code>&amp;aString[i]</code>.</p>
<h2 id="استخدام-unsafestringdata">استخدام <code>unsafe.StringData</code></h2>
<p>قبل Go 1.22 (ومنذ 1.20)، كانت الطريقة الوحيدة لأخذ عناوين بايتات النص هي عبر الطريقة unsafe:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-keyword">var</span> h = <span class="hljs-string">&quot;Hello &quot;</span>
<span class="hljs-keyword">var</span> w = <span class="hljs-string">&quot;world!&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">commonUnderlyingBytes</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> &amp;[]<span class="hljs-type">byte</span>(x)[<span class="hljs-number">4</span>] == &amp;[]<span class="hljs-type">byte</span>(y)[<span class="hljs-number">4</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = h + w
	<span class="hljs-comment">//var p = &amp;s[4] // خطأ: لا يمكن أخذ عنوان s[4]</span>
	<span class="hljs-keyword">var</span> p = unsafe.StringData(s[<span class="hljs-number">4</span>:])
	<span class="hljs-built_in">println</span>(p, <span class="hljs-type">string</span>(*p)) <span class="hljs-comment">// 0xc00004470c o</span>
}
</code></pre>
<h2 id="استخدام-reflectvalueunsafepointer">استخدام <code>reflect.Value.UnsafePointer</code></h2>
<p>منذ Go 1.23، أصبحت طريقة <code>reflect.Value.UnsafePointer</code> تدعم قيم النصوص. لذا يمكننا استخدامها للحصول على عناوين بايتات النص.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-keyword">var</span> h = <span class="hljs-string">&quot;Hello &quot;</span>
<span class="hljs-keyword">var</span> w = <span class="hljs-string">&quot;world!&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">commonUnderlyingBytes</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> &amp;[]<span class="hljs-type">byte</span>(x)[<span class="hljs-number">4</span>] == &amp;[]<span class="hljs-type">byte</span>(y)[<span class="hljs-number">4</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = h + w
	<span class="hljs-comment">//var p = &amp;s[4] // خطأ: لا يمكن أخذ عنوان s[4]</span>
	<span class="hljs-keyword">var</span> p = (*<span class="hljs-type">byte</span>)(reflect.ValueOf(s[<span class="hljs-number">4</span>:]).UnsafePointer())
	<span class="hljs-built_in">println</span>(p, <span class="hljs-type">string</span>(*p)) <span class="hljs-comment">// 0xc000104eec o</span>
}
</code></pre>
<p>تتضمن الطريقتان أعلاه كليهما <code>unsafe.Pointer</code>. أما الطريقة التالية فلا.</p>
<h2 id="حول-النص-إلى-شريحة-بايتات-ثم-خذ-عناوين-شريحة-البايتات">حوّل النص إلى شريحة بايتات، ثم خذ عناوين شريحة البايتات</h2>
<p>منذ سلسلة أدوات Go 1.22، أُجري <a href="https://github.com/golang/go/issues/2205">تحسين</a> بحيث لم تعد هناك حاجة إلى تخصيص ذاكرة وتكرار بايتات في بعض تحويلات <code>[]byte(aString)</code> (إذا ثبت أن البايتات في نتيجة التحويل لن تُعدَّل أبداً).</p>
<p>يمكننا الاستفادة من هذا التحسين لأخذ عناوين بايتات نص، عبر تحويل النص إلى شريحة بايتات ثم أخذ عناوين البايتات في شريحة البايتات بشكل غير مباشر. إليك مثالاً يوضّح الاستخدام:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> h = <span class="hljs-string">&quot;Hello &quot;</span>
<span class="hljs-keyword">var</span> w = <span class="hljs-string">&quot;world!&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">takeAddressOfFirstByte</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> *<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> &amp;[]<span class="hljs-type">byte</span>(s)[<span class="hljs-number">0</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">commonUnderlyingBytes</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x) != <span class="hljs-number">0</span> &amp;&amp; <span class="hljs-built_in">len</span>(y) != <span class="hljs-number">0</span> &amp;&amp;
		takeAddressOfFirstByte(x) == takeAddressOfFirstByte(y)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = h + w

	<span class="hljs-keyword">var</span> p1 = &amp;[]<span class="hljs-type">byte</span>(s)[<span class="hljs-number">4</span>]
	<span class="hljs-built_in">println</span>(p1, <span class="hljs-type">string</span>(*p1))

	<span class="hljs-keyword">var</span> p2 = &amp;[]<span class="hljs-type">byte</span>(s)[<span class="hljs-number">4</span>]
	<span class="hljs-built_in">println</span>(p2, <span class="hljs-type">string</span>(*p2))

	<span class="hljs-built_in">println</span>(p1 == p2)

	<span class="hljs-keyword">var</span> s2 = s
	<span class="hljs-built_in">println</span>(commonUnderlyingBytes(s[<span class="hljs-number">4</span>:], s2[<span class="hljs-number">4</span>:]))
}
</code></pre>
<p>شغّله مع إصداري سلسلة أدوات Go 1.21 و 1.22: <sup><a href="#fn:gotv">[1]</a></sup></p>
<pre><code>
$ gotv 1.21. run aa.go
[Run]: $HOME/.cache/gotv/tag_go1.21.12/bin/go run demo1.go
0xc00003c6c4 o
0xc00003c6a4 o
false
false
$ gotv 1.22. run aa.go
[Run]: $HOME/.cache/gotv/tag_go1.22.5/bin/go run demo1.go
0xc0000426ec o
0xc0000426ec o
true
true
</code></pre>
<p>انتظر! هل يعني هذا أنه يمكننا تعديل محتوى النص الآن؟ لا تقلق. الجواب قطعاً لا. يستطيع المصرِّف اكتشاف مثل هذه المحاولات بنجاح وتعطيل التحسين للتحويلات المعنية، كما توضّح الشيفرة التالية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> h = <span class="hljs-string">&quot;Hello &quot;</span>
<span class="hljs-keyword">var</span> w = <span class="hljs-string">&quot;world!&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = h + w

	<span class="hljs-keyword">var</span> p1 = &amp;[]<span class="hljs-type">byte</span>(s)[<span class="hljs-number">4</span>]
	<span class="hljs-built_in">println</span>(p1, <span class="hljs-type">string</span>(*p1))

	<span class="hljs-keyword">var</span> p2 = &amp;[]<span class="hljs-type">byte</span>(s)[<span class="hljs-number">4</span>]
	*p2 = <span class="hljs-string">&#x27;X&#x27;</span> <span class="hljs-comment">// عدّل البايت</span>
	<span class="hljs-built_in">println</span>(p2, <span class="hljs-type">string</span>(*p2))

	<span class="hljs-built_in">println</span>(p1 == p2)
}
</code></pre>
<p>السلوكيات متطابقة بين إصداري سلسلة أدوات Go v1.21 و v1.22. <sup><a href="#fn:gotv">[1]</a></sup></p>
<pre><code>
$ gotv 1.21. run aa.go
[Run]: $HOME/.cache/gotv/tag_go1.21.12/bin/go run demo2.go
0xc00003c6d4 o
0xc00003c6b4 X
false
$ gotv 1.22. run aa.go
[Run]: $HOME/.cache/gotv/tag_go1.22.5/bin/go run demo2.go
0xc0000426f0 o
0xc0000426cc X
false
</code></pre>
<p>لذا لكي تعمل هذه الطريقة، ينبغي ألا نغيّر أبداً البايتات في شريحة البايتات الناتجة، ولا حتى احتمالياً.</p>
<p>هل هذه الحيلة مفيدة عملياً؟ أعتقد أن الجواب نعم. إذا كان أحد النصين مشتقاً من الآخر (عبر عملية شريحة فرعية)، فإن دالة <code>CommonStringPrefix1</code> التالية أكثر أداءً من دالة <code>CommonStringPrefix2</code> للحصول على البادئة المشتركة بينهما (نحن لا نعلم بوجود علاقة اشتقاق بين النصين).</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CommonStringPrefix1</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) == <span class="hljs-number">0</span> || <span class="hljs-built_in">len</span>(y) == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
	}
	<span class="hljs-keyword">if</span> &amp;[]<span class="hljs-type">byte</span>(x)[<span class="hljs-number">0</span>] == &amp;[]<span class="hljs-type">byte</span>(y)[<span class="hljs-number">0</span>] {
		<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &lt;= <span class="hljs-built_in">len</span>(y) {
			<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x)
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(y)
		}
	}
	<span class="hljs-keyword">return</span> CommonStringPrefix2(x, y)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CommonStringPrefix2</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> min = <span class="hljs-built_in">len</span>(x)
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(y) &lt; <span class="hljs-built_in">len</span>(x) {
		min = <span class="hljs-built_in">len</span>(y)
	}
	x2, y2 := x[:min], y[:min]
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x2) == <span class="hljs-built_in">len</span>(y2) {
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(x2); i++ {
			<span class="hljs-keyword">if</span> x2[i] != y2[i] {
				<span class="hljs-keyword">return</span> i
			}
		}
	}
	<span class="hljs-keyword">return</span> min
}
</code></pre>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتثبيت تثبيتات متعايشة من إصدارات سلسلة أدوات Go واستخدامها معاً بانسجام. ↩︎ ↩︎</li>
</ol>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
