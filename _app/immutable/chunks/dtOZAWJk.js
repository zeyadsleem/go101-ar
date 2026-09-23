const s="array-comparison",a="details-and-tips",n="تُقارَن قيم المصفوفات عنصراً عنصراً",p=[],l=`<p>عند مقارنة قيمتي مصفوفتين، ستُقارَن عناصرهما واحداً واحداً. بمجرد أن يُوجد عنصران متناظران غير متساويين، تتوقف المقارنة بأكملها وتكون النتيجة false. وقد تتوقف المقارنة بأكملها أيضاً بسبب panic ينشأ عند مقارنة واجهتين.</p>
<p>مثلاً، تؤدي المقارنة الأولى في الشيفرة التالية إلى false، لكن الثانية تسبّب panic.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T [<span class="hljs-number">2</span>]<span class="hljs-keyword">interface</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = T{<span class="hljs-number">1</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
	<span class="hljs-keyword">var</span> b = T{<span class="hljs-number">2</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
	<span class="hljs-built_in">println</span>(a == b) <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">var</span> c = T{<span class="hljs-number">2</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
	<span class="hljs-keyword">var</span> d = T{<span class="hljs-number">2</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
	<span class="hljs-built_in">println</span>(c == d) <span class="hljs-comment">// panics</span>
}
</code></pre>
`,c={slug:s,group:a,title:n,headings:p,html:l};export{c as default,a as group,p as headings,l as html,s as slug,n as title};
