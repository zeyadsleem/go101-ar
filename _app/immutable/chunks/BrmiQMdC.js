const s="2022-12-30-go-builtin-slice-manipulations-are-incomplete",n="blog",a="عمليات معالجة الشرائح المدمجة في Go غير مكتملة",l=[{depth:2,id:"غياب-طريقة-عالية-الأداء-لدمج-3-شرائح-أو-أكثر",text:"غياب طريقة عالية الأداء لدمج 3 شرائح أو أكثر"},{depth:2,id:"غياب-طريقة-نظيفة-لتقليم-الشرائح",text:"غياب طريقة نظيفة لتقليم الشرائح"},{depth:2,id:"غياب-طريقة-آمنة-للكشف-عن-تداخل-العناصر-بين-شريحتين",text:"غياب طريقة آمنة للكشف عن تداخل العناصر بين شريحتين"}],e=`<h2 id="غياب-طريقة-عالية-الأداء-لدمج-3-شرائح-أو-أكثر">غياب طريقة عالية الأداء لدمج 3 شرائح أو أكثر</h2>
<p>في Go، هناك ثلاث دوال مدمجة لمعالجة الشرائح:</p>
<ol>
<li>تُستخدم دالة <code>make</code> لإنشاء شريحة بطول وسعة محددين، وتُضبط جميع العناصر على القيم الصفرية. 1. تُستخدم دالة <code>copy</code> لنسخ بعض العناصر من شريحة إلى أخرى إذا كان للشريحتين نوع العنصر نفسه. 1. تُستخدم دالة <code>append</code> لإلحاق بعض العناصر بشريحة أساسية وينتج عن ذلك شريحة جديدة. وقد تتشارك الشريحة الأساسية جميع عناصرها مع الشريحة الجديدة أو لا، حسب ما إذا كانت سعة الشريحة الأساسية كبيرة بما يكفي لاستيعاب جميع العناصر الملحقة.</li>
</ol>
<p>عندما لا تكون سعة الشريحة الأساسية في استدعاء دالة <code>append</code> كبيرة بما يكفي، يمكن اعتبار الاستدعاء طريقة لدمج شريحتين. ولأن الطريقة مدمجة، فهي عالية الأداء.</p>
<p>ومع ذلك، لا توجد طريقة عالية الأداء لدمج 3 شرائح أو أكثر. وقد يكون التنفيذ التالي الطريقة الأكثر أداءً لإنجاز المهمة:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">merge</span>[<span class="hljs-title">S</span> ~[]<span class="hljs-title">E</span>, <span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(ss ...S)</span></span> S {
	<span class="hljs-keyword">var</span> n, allNils, k = <span class="hljs-number">0</span>, <span class="hljs-literal">true</span>, <span class="hljs-number">-1</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> ss {
		<span class="hljs-keyword">if</span> m := <span class="hljs-built_in">len</span>(ss[i]); n != <span class="hljs-number">0</span> {
			n += m
			<span class="hljs-keyword">if</span> n &lt; <span class="hljs-number">0</span> {
				<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;sum of lengths is too large&quot;</span>)
			}
		} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> m &gt; <span class="hljs-number">0</span> {
			n = m
			allNils = <span class="hljs-literal">false</span>
			k = i
		} <span class="hljs-keyword">else</span> {
			allNils = allNils &amp;&amp; ss[i] == <span class="hljs-literal">nil</span>
		}
	}
	<span class="hljs-keyword">if</span> allNils {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
	}
	<span class="hljs-keyword">if</span> n == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> S{}
	}

	<span class="hljs-comment">// استفد من هذا التحسين:</span>
	<span class="hljs-comment">// https://github.com/golang/go/commit/6ed4661807b219781d1aa452b7f210e21ad1974b</span>
	s := ss[k]
	r := <span class="hljs-built_in">make</span>(S, n)
	<span class="hljs-built_in">copy</span>(r, s)
	r = r[:<span class="hljs-built_in">len</span>(s)]
	ss = ss[k+<span class="hljs-number">1</span>:]

	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> ss {
		r = <span class="hljs-built_in">append</span>(r, s...)
	}
	<span class="hljs-keyword">return</span> r
}
</code></pre>
<p>عموماً، سيُصفِّر استدعاء <code>make</code> العناصر المخصَّصة أثناء تنفيذه، وهو أمر غير ضروري في حالة الاستخدام هذه تحديداً. ويبذل التنفيذ قصارى جهده لتصفير أقل عدد ممكن من العناصر داخل استدعاء <code>make</code>؛ فباستخدام التحسين المذكور لا يُصفِّر العناصر في <code>r[:len(ss[0])]</code>، لكنه لا يزال يفشل في ذلك بالنسبة للعناصر المتبقية (تلك الموجودة في <code>r[len(ss[0]):]</code>).</p>
<p>لو كانت دالة <code>merge</code> مدمجة، لأمكنها تجنب جميع عمليات تصفير العناصر غير الضرورية.</p>
<h2 id="غياب-طريقة-نظيفة-لتقليم-الشرائح">غياب طريقة نظيفة لتقليم الشرائح</h2>
<p>كما ذُكر أعلاه، سيعيد استدعاء دالة <code>append</code> استخدام المصفوفة الكامنة (backing array) الخاصة بمعطى الشريحة الأول (نسميه هنا <code>base</code>) من أجل الشريحة الناتجة إذا كانت سعة <code>base</code> كبيرة بما يكفي لاستيعاب جميع العناصر الملحقة. وفي بعض الحالات، نريد منع استدعاء <code>append</code> من تعديل العناصر في <code>base[len(base):]</code>، ونحقق ذلك بتقليم سعة <code>base</code> لتساوي طوله:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x, y, z T

	... = <span class="hljs-built_in">append</span>(base[:<span class="hljs-built_in">len</span>(base):<span class="hljs-built_in">len</span>(base)], x, y, z)
</code></pre>
<p>لا شيء يستحق الشكوى منه، إلا أنه مطوّل بعض الشيء، خصوصاً عندما يكون تعبير <code>base</code> مطوّلاً، مثل</p>
<pre><code class="language-go">
	... = <span class="hljs-built_in">append</span>(aValue.Field.Slice[:<span class="hljs-built_in">len</span>(aValue.Field.Slice):<span class="hljs-built_in">len</span>(aValue.Field.Slice)], x, y, z)
</code></pre>
<p>إذا كان تعبير <code>base</code> استدعاء دالة، فيجب تخزين نتيجة الاستدعاء في متغير وسيط مؤقت:</p>
<pre><code class="language-go">
	base := aFunctionCall()
	... = <span class="hljs-built_in">append</span>(base[:<span class="hljs-built_in">len</span>(base):<span class="hljs-built_in">len</span>(base)], x, y, z)
</code></pre>
<p>يمكننا استخدام دالة <code>Clip</code> في حزمة <code>golang.org/x/exp/slices</code>، لكن هذه الطريقة ليست نظيفة بما يكفي بعد.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;golang.org/x/exp/slices&quot;</span>

	... = <span class="hljs-built_in">append</span>(slices.Clip((base), x, y, z)

	... = <span class="hljs-built_in">append</span>(slices.Clip(aValue.Field.Slice), x, y, z)

	... = <span class="hljs-built_in">append</span>(slices.Clip(aFunctionCall()), x, y, z)
</code></pre>
<p>أفضّل شخصياً <a href="https://github.com/golang/go/issues/25638">هذا المقترح</a>، لكنه رُفض:</p>
<pre><code class="language-go">
aSlice[ : n : ]  <span class="hljs-comment">// &lt;=&gt; aSlice[ : n : n]</span>
aSlice[m : n : ] <span class="hljs-comment">// &lt;=&gt; aSlice[m : n : n]</span>
sSlice[ : : ]    <span class="hljs-comment">// &lt;=&gt; aSlice[ : len(aSlice) : len(aSlice)]</span>
aSlice[m : : ]   <span class="hljs-comment">// &lt;=&gt; aSlice[m : len(aSlice) : len(aSlice)]</span>
</code></pre>
<p>لو اعتُمد المقترح، لأمكننا ببساطة كتابة الشيفرة هكذا</p>
<pre><code class="language-go">
	... = <span class="hljs-built_in">append</span>(base[::], x, y, z)

	... = <span class="hljs-built_in">append</span>(aValue.Field.Slice[::], x, y, z)

	... = <span class="hljs-built_in">append</span>(aFunctionCall()[::], x, y, z)
</code></pre>
<p>وهو أنظف بكثير.</p>
<h2 id="غياب-طريقة-آمنة-للكشف-عن-تداخل-العناصر-بين-شريحتين">غياب طريقة آمنة للكشف عن تداخل العناصر بين شريحتين</h2>
<p>تمنع هذه الحقيقة حزم Go المخصصة من تقديم تنفيذات مثالية لبعض عمليات معالجة الشرائح.</p>
<p>بعض الحزم القياسية تستخدم (وقد استخدمت سابقاً) طرقاً غير آمنة للقيام بالمهمة. على سبيل المثال:</p>
<ul>
<li><a href="https://github.com/golang/go/blob/13529cc5f443ef4e242da3716daa0032aa8d34f2/src/slices/slices.go#L466-L479">https://github.com/golang/go/blob/13529cc5f443ef4e242da3716daa0032aa8d34f2/src/slices/slices.go#L466-L479</a></li>
<li><a href="https://github.com/golang/crypto/blob/eec23a3978ad/internal/subtle/aliasing.go#L13-L19">https://github.com/golang/crypto/blob/eec23a3978ad/internal/subtle/aliasing.go#L13-L19</a></li>
</ul>
<p>هذه الاستخدامات غير الآمنة لا تتبع فعلياً أي <a href="https://pkg.go.dev/unsafe#Pointer">أنماط استخدام صالحة لـ unsafe</a>، لذا فهي تنفيذات سيئة وخطيرة.</p>
`,p={slug:s,group:n,title:a,headings:l,html:e};export{p as default,n as group,l as headings,e as html,s as slug,a as title};
