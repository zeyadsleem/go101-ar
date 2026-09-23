const s="go-build-directive-not-work",n="bugs",a="توجيهات التعليق //go:build go1.mn لا تعمل مع إصدارات سلسلة أدوات Go v1.22.x عندما لا تكون ملفات go.mod معنية",o=[],p=`<p>غيّر Go 1.22 دلالات حلقات <code>for-range</code> وحلقات <code>for;;</code> التقليدية. ولأن التغييرات الدلالية تُبدّل سلوك الشيفرة الموجودة المكتوبة وفق الدلالات السابقة، فإنها تكسر التوافق العكسي.</p>
<p>وفي حين أن سلوك حلقات <code>for-range</code> القديمة لا يكاد يتأثر، فإن بعض حلقات <code>for;;</code> التقليدية القديمة <a href="/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22">تُظهر سلوكيات غير متوقعة بسبب هذا الكسر</a>.</p>
<p>لكي نواصل استخدام الدلالات القديمة السابقة لـ Go 1.22 في عصر Go 1.22+، يجب علينا تحديد إصدار Go لكل ملف مصدر Go. وإحدى طرق تحقيق ذلك هي إضافة توجيه تعليق <code>//go:build go1.21</code> في بداية ملف مصدر Go الذي يحتوي الشيفرة القديمة.</p>
<p>ورغم أنه موثّق رسميًا، فإن هذه الطريقة غير فعّالة حاليًا مع إصدارات سلسلة أدوات Go 1.22.x بسبب <a href="https://github.com/golang/go/issues/66092">خطأ معروف</a>.</p>
<p>وأصف هنا هذا الخطأ ببساطة: بالنسبة لملف مصدر Go غير محدَّد إصدار Go فيه في ملف <code>go.mod</code>، يفشل توجيه التعليق <code>//go:build go1.mn</code> الموجود فيه في تحديد إصدار Go له.</p>
<p>وهذا مثال:</p>
<p>main.go</p>
<pre><code class="language-go">
<span class="hljs-comment">//go:build go1.21</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">filter</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> n&amp;<span class="hljs-number">0xF</span> == <span class="hljs-number">0</span>
}

<span class="hljs-comment">// ابحث عن القيم وأعِدها دون إفساد الترتيب.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">search</span><span class="hljs-params">(start, end <span class="hljs-type">int</span>)</span></span> (r []<span class="hljs-type">int</span>) {
	<span class="hljs-keyword">var</span> count = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i, index := start, <span class="hljs-number">0</span>; i &lt;= end; i++ {
		<span class="hljs-keyword">if</span> filter(i) {
			count++
			<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(value <span class="hljs-type">int</span>)</span></span> {
				r[index] = value
				index++
			}(i)
		}
	}

	r = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, count)
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
    fmt.Println(search(<span class="hljs-number">10</span>, <span class="hljs-number">36</span>))
}
</code></pre>
<p>عند تشغيل ملف Go كسكربت بالأمر <code>go run</code> (دون وجود ملف <code>go.mod</code> معني)، يطبع البرنامج المثال <code>[16 0]</code> مع إصدارات سلسلة أدوات Go 1.22.x، لأن دلالات Go 1.22+ هي المستخدمة، وهذا خطأ. وينبغي أن يطبع <code>[32 16]</code>، كما هو الحال مع إصدارات سلسلة الأدوات الأقدم (1.21-) والأحدث (1.23+). <sup><a href="#fn:gotv">[1]</a></sup></p>
<pre><code>
$ gotv 1.21 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.21.13/bin/go run main.go
[32 16]
$ gotv 1.22 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.22.12/bin/go run main.go
[16 0]
$ gotv 1.23 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.23.9/bin/go run main.go
[32 16]
</code></pre>
<p>رفض فريق Go الأساسي عن قصد <a href="https://github.com/golang/go/issues/66092#issuecomment-2192570381">إصلاح الخطأ في إصدارات 1.22.x</a>. لذا ينبغي أن تكون على دراية بأن الخطأ سيبقى دائمًا في إصدارات 1.22.x عندما تستخدمها لتطوير مشاريع Go.</p>
<p>هناك طريقة أخرى لتحديد إصدارات Go لملفات مصدر Go. <a href="/article/bugs/go-version-in-mod-file-not-work">وتلك الطريقة أيضًا لا تعمل مع بعض إصدارات سلسلة أدوات Go</a>.</p>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتثبيت إصدارات متعايشة من سلسلة أدوات Go واستخدامها بانسجام. ↩︎</li>
</ol>
`,l={slug:s,group:n,title:a,headings:o,html:p};export{l as default,n as group,o as headings,p as html,s as slug,a as title};
