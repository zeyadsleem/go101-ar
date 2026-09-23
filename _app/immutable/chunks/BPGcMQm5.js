const s="json-unmarshal-is-case-insensitive",n="details-and-tips",a="دالة json.Unmarshal تقبل مطابقة مفاتيح الكائنات دون حساسية لحالة الأحرف",t=[],o=`<p>مثلاً، تطبع الشيفرة التالية <code>bar</code> بدلاً من <code>foo</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;encoding/json&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	HTML <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;HTML&quot;\`</span>
}

<span class="hljs-keyword">var</span> s = <span class="hljs-string">\`{&quot;HTML&quot;: &quot;foo&quot;, &quot;html&quot;: &quot;bar&quot;}\`</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">if</span> err := json.Unmarshal([]<span class="hljs-type">byte</span>(s), &amp;t); err != <span class="hljs-literal">nil</span> {
		fmt.Println(err)
		<span class="hljs-keyword">return</span>
	}
	fmt.Println(t.HTML) <span class="hljs-comment">// bar</span>
}
</code></pre>
<p>ينص توثيق دالة <code>json.Unmarshal</code> على &quot;تفضيل المطابقة التامة لكنها تقبل أيضاً مطابقة غير حساسة لحالة الأحرف&quot;. لذا شخصياً، أعتقد أن هذا خطأ في تنفيذ دالة <code>json.Unmarshal</code>، لكن فريق Go الأساسي <a href="https://github.com/golang/go/issues/14750">لا يرى ذلك</a>.</p>
`,l={slug:s,group:n,title:a,headings:t,html:o};export{l as default,n as group,t as headings,o as html,s as slug,a as title};
