const s="panic-recover-2",n="quizzes",a="panic/recover 2",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">println</span>(<span class="hljs-built_in">recover</span>().(<span class="hljs-type">int</span>))
	}()
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>()
		}()
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>()
		<span class="hljs-built_in">panic</span>(<span class="hljs-number">3</span>)
	}()
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
				<span class="hljs-built_in">recover</span>()
			}()
		}()
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>()
		<span class="hljs-built_in">panic</span>(<span class="hljs-number">2</span>)
	}()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>1</li>
<li>2</li>
<li>3</li>
<li>
<nil>
</li>
</ul>
<div class="note answer">
<p>الإجابة: 2</p>
<p>شغِّله على <a href="https://go.dev/play/p/xawck_2YOWz">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>باستثناء نداءي <code>recover</code> في السطرين 9 و5، فإن النداءات الأخرى كلها بلا تأثير.</li>
<li>نداء <code>recover</code> في السطر 9 يستردّ حالة panic <code>3</code>.</li>
<li>نداء <code>recover</code> في السطر 5 يستردّ حالة panic <code>2</code>.</li>
<li>حالة panic <code>1</code> لا تُستردّ أبدًا، لكنها تُكبَت بفعل حالة panic <code>2</code>.</li>
</ul>
<p>يُرجى قراءة <a href="/article/fundamentals/panic-and-recover-more">شرح آلية panic/recover بالتفصيل</a> للتفاصيل.</p>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
