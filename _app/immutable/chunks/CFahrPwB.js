const n="a-switch-case-channel-comparison-bug",s="bugs",a="خطأ في مقارنة القنوات عندما تُستخدم القنوات كتعبيرات case في كتل شيفرة switch (في سلسلة أدوات Go من الإصدار v1.20 إلى v1.23.x)",c=[],o=`<p>(المسألة ذات الصلة: <a href="https://github.com/golang/go/issues/67190">https://github.com/golang/go/issues/67190</a>.)</p>
<p>في سلسلة أدوات Go من الإصدار v1.20 إلى v1.23.x، يوجد خطأ في مقارنة قيم القنوات، وهو موضَّح في البرنامج التالي:</p>
<pre><code class="language-go">
<span class="hljs-comment">// chan-cmp-bug.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	x := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})

	<span class="hljs-keyword">var</span> y &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{} = x

	<span class="hljs-keyword">switch</span> x {
	<span class="hljs-keyword">case</span> y: fmt.Print(<span class="hljs-number">1</span>)
	<span class="hljs-keyword">default</span>: fmt.Print(<span class="hljs-number">0</span>)
	}

	<span class="hljs-keyword">switch</span> y {
	<span class="hljs-keyword">case</span> x: fmt.Print(<span class="hljs-number">1</span>)
	<span class="hljs-keyword">default</span>: fmt.Print(<span class="hljs-number">0</span>)
	}

	fmt.Println(x == y)
}
</code></pre>
<p>ينبغي أن يطبع البرنامج <code>11true</code>. لكنه يطبع <code>01true</code> مع إصدارات سلسلة أدوات Go من v1.20 إلى v1.23.0 (حصريًا) <sup><a href="#fn:gotv">[1]</a></sup>.</p>
<pre><code>
$ gotv 1.19. run chan-cmp-bug.go
[Run]: $HOME/.cache/gotv/tag_go1.19.13/bin/go run chan-cmp-bug.go
11true
$ gotv 1.20 run chan-cmp-bug.go
[Run]: $HOME/.cache/gotv/tag_go1.20/bin/go run chan-cmp-bug.go
01true
$ gotv 1.21. run chan-cmp-bug.go
[Run]: $HOME/.cache/gotv/tag_go1.21.12/bin/go run chan-cmp-bug.go
01true
$ gotv 1.22. run chan-cmp-bug.go
[Run]: $HOME/.cache/gotv/tag_go1.22.5/bin/go run chan-cmp-bug.go
01true
$ gotv 1.23.0 run chan-cmp-bug.go
[Run]: $HOME/.cache/gotv/tag_go1.23rc1/bin/go run chan-cmp-bug.go
11true
</code></pre>
<p>بدأ الخطأ من إصدار سلسلة أدوات Go v1.20 وتم إصلاحه منذ v1.23.0.</p>
<p>إذا كنت تستخدم إصدارًا من سلسلة أدوات Go بين v1.20 وv1.23.0 (حصريًا)، فينبغي أن تكون على دراية بهذا الخطأ.</p>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتثبيت إصدارات متعايشة من سلسلة أدوات Go واستخدامها بانسجام. ↩︎</li>
</ol>
`,p={slug:n,group:s,title:a,headings:c,html:o};export{p as default,s as group,c as headings,o as html,n as slug,a as title};
