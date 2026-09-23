const s="2025-10-22-some-real-go-subtleties",n="blog",a="بعض التفاصيل الدقيقة (الحقيقية) في Go",p=[{depth:2,id:"مقارنة-مؤشرين-إلى-قيم-صفرية-الحجم-قد-تكون-نتيجتها-صحيحة-أو-خاطئة-حتى-أثناء-تنفيذ-البرنامج-نفسه",text:"مقارنة مؤشرين إلى قيم صفرية الحجم قد تكون نتيجتها صحيحة أو خاطئة، حتى أثناء تنفيذ البرنامج نفسه"},{depth:2,id:"for-true-وfor-ليستا-متكافئتين",text:"for true {...} وfor {...} ليستا متكافئتين"},{depth:2,id:"عند-استخدام-دالة-make-المدمجة-لإنشاء-خريطة-يمكن-أن-يكون-المعطى-الثاني-cap-سالبا",text:"عند استخدام دالة make المدمجة لإنشاء خريطة، يمكن أن يكون المعطى الثاني (cap) سالباً"},{depth:2,id:"aconstantstring-ليست-ثابتا",text:"aConstantString[:] ليست ثابتاً"},{depth:2,id:"إذا-كان-المعامل-به-الأيسر-في-تعبير-إزاحة-بتات-غير-ثابت-غير-منمط-فيحدد-نوعه-بالنوع-المفترض-للتعبير",text:"إذا كان المعامَل به الأيسر في تعبير إزاحة بتات غير ثابت غير مُنمَّط، فيُحدَّد نوعه بالنوع المفترض للتعبير"}],l=`<p>قرأت للتو مقالاً: <a href="https://harrisoncramer.me/15-go-sublteties-you-may-not-already-know/">15 تفصيلاً دقيقاً في Go قد لا تعرفها بالفعل</a>. بعد قراءة ذلك المقال، أشعر أن العنوان غريب/غير مناسب بعض الشيء. لأن كل ما يسمى تفاصيل دقيقة ورد في ذلك المقال هو مما ينبغي لمبرمج Go مؤهل أن يعرفه.</p>
<p>لدى Go بالفعل تفاصيل دقيقة كثيرة. وحتى كثير من مبرمجي Go المحترفين لا يدركون بعضها. وهنا يعرض هذا المقال عدة منها (وكلها من كتاب <a href="/category/details-and-tips">Go Details &amp; Tips 101</a>).</p>
<p>المحتويات:</p>
<ul>
<li>مقارنة مؤشرين إلى قيم صفرية الحجم قد تكون نتيجتها صحيحة أو خاطئة، حتى أثناء تنفيذ البرنامج نفسه</li>
<li>for true {...}
و
for {...}
ليستا متكافئتين</li>
<li>عند استخدام دالة
make
المدمجة لإنشاء خريطة، يمكن أن يكون المعطى الثاني (
cap
) سالباً</li>
<li>aConstantString[:]
ليست ثابتاً</li>
<li>إذا كان المعامَل به الأيسر في تعبير إزاحة بتات غير ثابت غير مُنمَّط، فيُحدَّد نوعه بالنوع المفترض للتعبير</li>
</ul>
<h2 id="مقارنة-مؤشرين-إلى-قيم-صفرية-الحجم-قد-تكون-نتيجتها-صحيحة-أو-خاطئة-حتى-أثناء-تنفيذ-البرنامج-نفسه">مقارنة مؤشرين إلى قيم صفرية الحجم قد تكون نتيجتها صحيحة أو خاطئة، حتى أثناء تنفيذ البرنامج نفسه</h2>
<p>على سبيل المثال. ماذا يطبع البرنامج التالي؟ لا شيء أم true؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> a, b [<span class="hljs-number">0</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> p, q = &amp;a, &amp;b

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> (p == q) {
		p, q = &amp;a, &amp;b
		<span class="hljs-built_in">println</span>(p == q)
	}
}
</code></pre>
<p>يطبع false (مع سلسلة أدوات Go الرسمية). مفاجأة؟ لكن يبدو أن السلوك لا يخالف مواصفات Go.</p>
<p>مثال مشابه:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> a, b <span class="hljs-keyword">struct</span>{}
<span class="hljs-keyword">var</span> p, q = &amp;a, &amp;b

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> p2, q2 = &amp;a, &amp;b
	<span class="hljs-built_in">println</span>(p == q)   <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(p == p2)  <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(q == q2)  <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(p == q2)  <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(q == p2)  <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(p2 == q2) <span class="hljs-comment">// false</span>
}
</code></pre>
<h2 id="for-true-وfor-ليستا-متكافئتين"><code>for true {...}</code> و<code>for {...}</code> ليستا متكافئتين</h2>
<p>على سبيل المثال، تُصرَّف الدالة <code>foo</code> الموضحة أدناه، لكن <code>bar</code> لا تُصرَّف.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
  <span class="hljs-keyword">for</span> {}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
  <span class="hljs-keyword">for</span> <span class="hljs-literal">true</span> {}
}
</code></pre>
<h2 id="عند-استخدام-دالة-make-المدمجة-لإنشاء-خريطة-يمكن-أن-يكون-المعطى-الثاني-cap-سالبا">عند استخدام دالة <code>make</code> المدمجة لإنشاء خريطة، يمكن أن يكون المعطى الثاني (<code>cap</code>) سالباً</h2>
<p>على سبيل المثال، تُصرَّف الشيفرة التالية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> n = <span class="hljs-number">-100</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
    <span class="hljs-keyword">var</span> m = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>, n)
    m[<span class="hljs-number">123</span>] = <span class="hljs-literal">true</span>;
}
</code></pre>
<p>المعطى <code>cap</code> السالب مكافئ لحذفه.</p>
<h2 id="aconstantstring-ليست-ثابتا"><code>aConstantString[:]</code> ليست ثابتاً</h2>
<p>إليك مثالاً يثبت ذلك.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> s = <span class="hljs-string">&quot;zigo 101&quot;</span> <span class="hljs-comment">// len(s) == 8</span>
<span class="hljs-keyword">var</span> a <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(s) / <span class="hljs-number">128</span>
<span class="hljs-keyword">var</span> b <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(s[:]) / <span class="hljs-number">128</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(a, b) <span class="hljs-comment">// 2 0</span>
}
</code></pre>
<p>قد يفاجأ بعض مبرمجي Go بهذه النتيجة. ولمعرفة سبب هذه النتيجة جيداً، نحتاج إلى معرفة التفصيل الدقيق التالي.</p>
<h2 id="إذا-كان-المعامل-به-الأيسر-في-تعبير-إزاحة-بتات-غير-ثابت-غير-منمط-فيحدد-نوعه-بالنوع-المفترض-للتعبير">إذا كان المعامَل به الأيسر في تعبير إزاحة بتات غير ثابت غير مُنمَّط، فيُحدَّد نوعه بالنوع المفترض للتعبير</h2>
<p>على سبيل المثال، يطبع البرنامج التالي <code>0 0 2</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> N = <span class="hljs-number">8</span>
<span class="hljs-keyword">var</span> n = N

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; n / <span class="hljs-number">128</span>
	<span class="hljs-keyword">var</span> y = <span class="hljs-type">byte</span>(<span class="hljs-number">1</span> &lt;&lt; n / <span class="hljs-number">128</span>)
	<span class="hljs-keyword">var</span> z <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; N / <span class="hljs-number">128</span>

	<span class="hljs-built_in">println</span>(x, y, z) <span class="hljs-comment">// 0 0 2</span>
}
</code></pre>
<p>في التعريفين الأولين، يُفترض أن نوع <code>1</code> هو <code>byte</code> في كلٍّ منهما. لذا فكلا التعريفين مكافئ للسطر التالي، حيث يتجاوز تعبير وقت التشغيل <code>byte(1) &lt;&lt; n</code> حدوده (ويُقتطع إلى 0).</p>
<pre><code class="language-go">
    ... = <span class="hljs-type">byte</span>(<span class="hljs-number">1</span>) &lt;&lt; n <span class="hljs-comment">// 128</span>
</code></pre>
<p>التعريف الأخير مكافئ للسطر التالي. يُقيَّم التعبير <code>1 &lt;&lt; N / 128</code> في وقت التصريف. وفي هذا التعبير، يُعامَل <code>1</code> كقيمة <code>int</code> غير مُنمَّطة.</p>
<pre><code class="language-go">
   <span class="hljs-keyword">var</span> z = <span class="hljs-number">2</span>
</code></pre>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
