const s="loop-3",n="quizzes",a="حلقة 3",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	Pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> books = []Book{{<span class="hljs-number">555</span>}}
	<span class="hljs-keyword">for</span> _, book := <span class="hljs-keyword">range</span> books {
		book.Pages = <span class="hljs-number">999</span>
	}
	<span class="hljs-keyword">return</span> books[<span class="hljs-number">0</span>].Pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> books = []*Book{{<span class="hljs-number">555</span>}}
	<span class="hljs-keyword">for</span> _, book := <span class="hljs-keyword">range</span> books {
		book.Pages = <span class="hljs-number">999</span>
	}
	<span class="hljs-keyword">return</span> books[<span class="hljs-number">0</span>].Pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(f(), g())
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>999 999</li>
<li>555 999</li>
<li>999 555</li>
<li>555 555</li>
</ul>
<div class="note answer">
<p>الإجابة: 555 999</p>
<p>شغِّله على <a href="https://go.dev/play/p/CXwI7t9u3BZ">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>في الحلقة، يُنسخ كل عنصر من عناصر الحاوية إلى متغير التكرار الثاني، وتعديل متغير التكرار لا يغيّر قيم عناصر الحاوية.</li>
<li>قيمة البنية تملك حقولها. وعند نسخ قيمة بنية، تُنسخ جميع حقولها أيضًا.</li>
<li>المؤشر إلى قيمة بنية لا يملك حقول قيمة البنية. إنه يشير إلى قيمة البنية فقط، أي إنه يشير إلى حقول قيمة البنية فقط. وعند نسخ مؤشر، لا تُنسخ القيم التي يشير إليها المؤشر. وبعد النسخ، تشير نسخة المؤشر إلى القيم نفسها التي يشير إليها المؤشر الأصلي.</li>
</ul>
</div>
`,o={slug:s,group:n,title:a,headings:l,html:p};export{o as default,n as group,l as headings,p as html,s as slug,a as title};
