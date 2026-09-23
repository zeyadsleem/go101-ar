const s="2022-10-01-three-way-string-comparison",a="blog",n="لا توجد طرق آمنة وفعّالة لإجراء مقارنات نصية ثلاثية الاتجاه في Go",o=[],t=`<p>تُستخدم المقارنة النصية ثلاثية الاتجاه على نطاق واسع في البرمجة (<a href="https://sourcegraph.com/search?q=context:global+switch+strings.Compare+lang:Go+&amp;patternType=literal">دليل 1</a> و<a href="https://sourcegraph.com/search?q=context:global+strings.Compare+lang:Go&amp;patternType=standard">دليل 2</a>). لكن حتى الآن (Go 1.19)، فإن دالة <a href="https://github.com/golang/go/blob/go1.19/src/strings/compare.go#L7-L28">strings.Compare</a> في الحزمة القياسية مُنفَّذة (<a href="https://news.ycombinator.com/item?id=33353106">عمداً</a>) <a href="https://go-review.googlesource.com/c/go/+/3012">بطريقة غير مُحسَّنة</a>:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Compare</span><span class="hljs-params">(a, b <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-comment">// ملاحظة(rsc): هذه الدالة لا تستدعي دالة cmpstring في وقت التشغيل،</span>
	<span class="hljs-comment">// لأننا لا نريد تقديم أي مبرر أدائي لاستخدام strings.Compare.</span>
	<span class="hljs-comment">// أساساً، لا ينبغي لأحد أن يستخدم strings.Compare.</span>
	<span class="hljs-comment">// وكما يقول التعليق أعلاه، فهي موجودة هنا فقط للتماثل مع الحزمة bytes.</span>
	<span class="hljs-comment">// إذا كان الأداء مهماً، فينبغي تغيير المصرِّف ليتعرف على النمط</span>
	<span class="hljs-comment">// حتى تستفيد كل الشيفرة التي تجري مقارنات ثلاثية الاتجاه، وليس فقط الشيفرة</span>
	<span class="hljs-comment">// التي تستخدم strings.Compare.</span>
	<span class="hljs-keyword">if</span> a == b {
		<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
	}
	<span class="hljs-keyword">if</span> a &lt; b {
		<span class="hljs-keyword">return</span> <span class="hljs-number">-1</span>
	}
	<span class="hljs-keyword">return</span> +<span class="hljs-number">1</span>
}
</code></pre>
<p>عند مقارنة نصين غير متساويين، سيُجري هذا التنفيذ عمليتَي مقارنة. بينما يحتاج التنفيذ المثالي إلى عملية واحدة فقط، تماماً مثل تنفيذ <a href="https://github.com/golang/go/blob/go1.19/src/bytes/bytes.go#L23-L28">bytes.Compare</a> الموضح أدناه، والذي تُنفَّذ فيه <a href="https://github.com/golang/go/blob/go1.19/src/internal/bytealg/compare_native.go#L12">bytealg.Compare</a> باستخدام شيفرة التجميع على معظم المعماريات.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Compare</span><span class="hljs-params">(a, b []<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> bytealg.Compare(a, b)
}
</code></pre>
<p>تنفيذ <code>strings.Compare</code> غير فعّال نسبياً. وتحديداً، يكون أقل فعّالية عندما يكون معامَلا النص غير متساويين لكن طوليهما متساويان.</p>
<p>تُظهر شيفرة قياس الأداء باستمرار أن <code>strings.Compare</code> تستهلك ضعف وقت المعالج الذي تستهلكه <code>bytes.Compare</code> عند مقارنة تسلسلات بايتات غير متساوية ومتساوية الطول (ننظر هنا إلى كلٍّ من النصوص وشرائح البايتات على أنها تسلسلات بايتات).</p>
<p>التعليق الداخلي لتنفيذ <code>strings.Compare</code> الحالي مثير للاهتمام بعض الشيء. يقترح التعليق ألا نستخدم <code>strings.Compare</code> في Go على الإطلاق، لكن لا توجد حتى الآن طرق فعّالة بديلة (ومن المفارقات أن هذه الدالة تُستخدم في <a href="https://github.com/golang/go/blob/go1.19/src/cmd/go/internal/modindex/read.go#L822">شيفرة سلسلة أدوات Go</a> وتوصي بها <a href="https://github.com/golang/go/blob/go1.19/src/sort/search.go#L88-L99">إحدى دوال الحزمة القياسية</a>). ويذكر أنه ينبغي للمصرِّف إجراء تحسينات خاصة لتحويل الشيفرة التي تستخدم معامِلات المقارنة تلقائياً إلى مقارنات ثلاثية الاتجاه مُحسَّنة داخلياً إن أمكن. ومع ذلك، لم تُجرَ مثل هذه التحسينات في المصرِّف قط، ولا توجد خطط لإجراء مثل هذه التحسينات حتى الآن على حد علمي. شخصياً، أشك في أن مثل هذه التحسينات قابلة للتنفيذ في كل حالة استخدام. لذا أرى أنه <a href="https://github.com/golang/go/issues/50167">ينبغي تنفيذ <code>strings.Compare</code> بكفاءة</a>، لتجنب خيبة توقعات المستخدمين.</p>
<p>(هذه واحدة من أكثر من 101 حقيقة واقتراح وردت في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.)</p>
<p>تحديث: اطّلع على النقاشات على <a href="https://old.reddit.com/r/programming/comments/ycz0va/no_safe_efficient_ways_to_do_threeway_string/">reddit</a> و<a href="https://news.ycombinator.com/item?id=33316402">HN</a>.</p>
<p>تحديث 2: أخيراً، <a href="https://github.com/golang/go/commit/fd999fda5941f215ef082c6ef70e44e648db5485">حُسِّنت دالة <code>strings.Compare</code> في Go 1.23</a>.</p>
`,e={slug:s,group:a,title:n,headings:o,html:t};export{e as default,a as group,o as headings,t as html,s as slug,n as title};
