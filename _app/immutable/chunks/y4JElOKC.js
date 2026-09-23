const s="string-builders-as-iteration-variables-in-traditional-for-loops-are-bad-implemented",n="bugs",a="متغيرات التكرار من نوع strings.Builder في حلقات for;; التقليدية ذات الشروط الثلاثة منفَّذة بشكل غير صحيح",o=[],p=`<p>غيّر Go 1.22 دلالات حلقات <code>for</code>، بما في ذلك حلقات <code>for-range</code> والحلقات التقليدية ذات الشروط الثلاثة <code>for ..; ..; .. {...}</code>. للتفاصيل، يرجى قراءة <a href="/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22">تغييرات دلالات حلقة <code>for</code> في Go 1.22: كن على دراية بالأثر</a>.</p>
<p>في رأيي الصريح، الأثر الإجمالي للدلالات الجديدة لحلقات <code>for-range</code> إيجابي، بينما الأثر الإجمالي للدلالات الجديدة للحلقات التقليدية ذات الشروط الثلاثة <code>for;;</code> سلبي. ويعرض المقال المُشار إليه أعلاه جميع الآثار السيئة لتغيير دلالات الحلقات التقليدية ذات الشروط الثلاثة <code>for;;</code> التي وجدتها حتى الآن.</p>
<p>ومن الحقائق أن أحدث سلسلة أدوات Go الرسمية لا تنفّذ الدلالات الجديدة بشكل صحيح حاليًا في بعض الحالات التي تُستخدم فيها قيم <code>strings.Builder</code> كمتغيرات تكرار (معلنة حديثًا) في الحلقات التقليدية ذات الشروط الثلاثة <code>for;;</code>. ويوضّح المثال التالي إحدى هذه الحالات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;strings&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">for</span> b, i := (strings.Builder{}), <span class="hljs-type">byte</span>(<span class="hljs-string">&#x27;a&#x27;</span>); ; i++ {
		b.WriteByte(i) <span class="hljs-comment">// لا يحدث panic</span>
		<span class="hljs-keyword">if</span> i == <span class="hljs-string">&#x27;z&#x27;</span> {
			<span class="hljs-keyword">return</span> b.String()
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">(callback <span class="hljs-keyword">func</span>(*strings.Builder)</span></span>) <span class="hljs-type">string</span> {
	<span class="hljs-keyword">for</span> b, i := (strings.Builder{}), <span class="hljs-type">byte</span>(<span class="hljs-string">&#x27;a&#x27;</span>); ; i++ {
		b.WriteByte(i) <span class="hljs-comment">// يحدث panic هنا</span>
		callback(&amp;b)
		<span class="hljs-keyword">if</span> i == <span class="hljs-string">&#x27;z&#x27;</span> {
			<span class="hljs-keyword">return</span> b.String()
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(foo())
	debugProcess := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(pb *strings.Builder)</span></span> {
		<span class="hljs-comment">//fmt.Println(pb.String()) // لا يفعل شيئًا</span>
	}
	fmt.Println(bar(debugProcess))
}
</code></pre>
<p>لا يحدث panic في البرنامج المثال أعلاه مع إصدارات سلسلة أدوات Go الرسمية السابقة لـ v1.22: <sup><a href="#fn:gotv">[1]</a></sup></p>
<pre><code>
$ gotv 1.21 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.21.12/bin/go run main.go
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
</code></pre>
<p>لكن مع سلسلة أدوات Go الرسمية v1.22+، يحدث panic في البرنامج المثال:</p>
<pre><code>
$ gotv 1.22 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.22.5/bin/go run main.go
abcdefghijklmnopqrstuvwxyz
panic: strings: illegal use of non-zero Builder copied by value
</code></pre>
<p>ينبغي أن يكون سلوك الدالتين <code>foo</code> و<code>bar</code> متسقًا إحداهما مع الأخرى، لكن سلسلة أدوات Go الرسمية v1.22+ تفشل في تحقيق هذا الضمان. في الواقع، وفق الدلالات الجديدة في Go 1.22+، ينبغي أن تنتج كل من الدالتين <code>foo</code> و<code>bar</code> حالة panic، لأن قيم nocopy لا ينبغي استخدامها كمتغيرات تكرار (معلنة حديثًا) منذ Go 1.22.</p>
<p>ملاحظة: فشل الأمر <code>go vet</code> الموفَّر في إصدارات سلسلة أدوات Go 1.22 و1.23 في التحذير من مثل هذه الحالات.</p>
<p>رفض فريق Go الأساسي <a href="https://github.com/golang/go/issues/66070#issuecomment-1981642904">إصلاح هذا الخطأ</a>. ينبغي أن تكون على دراية بهذا الخطأ.</p>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتثبيت إصدارات متعايشة من سلسلة أدوات Go واستخدامها بانسجام. ↩︎</li>
</ol>
`,t={slug:s,group:n,title:a,headings:o,html:p};export{t as default,n as group,o as headings,p as html,s as slug,a as title};
