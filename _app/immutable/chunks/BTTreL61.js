const n="operator-2",s="quizzes",a="معامل 2",e=[],c=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	count := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> [<span class="hljs-number">256</span>]<span class="hljs-keyword">struct</span>{}{} {
		<span class="hljs-keyword">if</span> n := <span class="hljs-type">byte</span>(i); n == -n {
			count++
		}
	}
	<span class="hljs-built_in">println</span>(count)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0</li>
<li>1</li>
<li>2</li>
<li>3</li>
</ul>
<div class="note answer">
<p>الإجابة: 2</p>
<p>شغِّله على <a href="https://go.dev/play/p/qbtozNmX-Pv">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>في Go، بالنسبة إلى قيمة <code>x</code> من نوع <code>byte</code> (أي <code>uint8</code>) غير ثابتة وغير صفرية، يتجاوز <code>-x</code> نطاق النوع <code>byte</code> ويُلَفّ على هيئة <code>(-x + 256) % 256</code>.</li>
<li>بالنسبة إلى متغير <code>x</code> من النوع <code>byte</code>، لا يحدث <code>x == -x</code> إلا عندما تكون <code>x</code> تساوي <code>0</code> أو <code>128</code>.</li>
</ul>
</div>
`,l={slug:n,group:s,title:a,headings:e,html:c};export{l as default,s as group,e as headings,c as html,n as slug,a as title};
