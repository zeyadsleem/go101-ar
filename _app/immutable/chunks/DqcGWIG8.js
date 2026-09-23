const s="2024-03-01-for-loop-semantic-changes-in-go-1.22",n="blog",a="تغييرات دلالات حلقة for في Go 1.22: كن على دراية بالأثر",p=[{depth:2,id:"ما-هي-التغييرات",text:"ما هي التغييرات؟"},{depth:2,id:"أثر-التغييرات",text:"أثر التغييرات"},{depth:3,id:"قد-يتغير-سلوك-استدعاءات-الدوال-المؤجلة-التي-تلتقط-متغيرات-التكرار",text:"قد يتغيّر سلوك استدعاءات الدوال المؤجلة التي تلتقط متغيرات التكرار"},{depth:3,id:"كن-حذرا-عند-التقاط-متغيرات-التكرار-في-الإغلاقات",text:"كن حذرًا عند التقاط متغيرات التكرار في الإغلاقات"},{depth:3,id:"كن-حذرا-عند-أخذ-عناوين-متغيرات-التكرار",text:"كن حذرًا عند أخذ عناوين متغيرات التكرار"},{depth:3,id:"كن-حذرا-عند-نقل-جمل-الشرط-الثالث-داخل-أجسام-الحلقات",text:"كن حذرًا عند نقل جمل الشرط الثالث داخل أجسام الحلقات"},{depth:3,id:"كن-حذرا-عند-تعريف-قيم-no-copy-كمتغيرات-تكرار",text:"كن حذرًا عند تعريف قيم no-copy كمتغيرات تكرار"},{depth:3,id:"تحذير-قد-يتدهور-أداء-برامج-go-لديك-بصمت",text:"تحذير: قد يتدهور أداء برامج Go لديك بصمت"},{depth:3,id:"تحذير-قد-تصبح-الأمور-أكثر-دقة-مما-كانت-عليه-عندما-تستخدم-متغيرات-التكرار-بشكل-متزامن",text:"تحذير: قد تصبح الأمور أكثر دقة مما كانت عليه عندما تُستخدم متغيرات التكرار بشكل متزامن"},{depth:2,id:"نصائح-واقتراحات",text:"نصائح واقتراحات"},{depth:3,id:"حدد-إصدارات-لغة-go-لملفات-مصدر-go",text:"حدّد إصدارات لغة Go لملفات مصدر Go"},{depth:3,id:"ترقية-إصدارات-الوحدات",text:"ترقية إصدارات الوحدات"},{depth:3,id:"تجنب-استخدام-متغيرات-التكرار-المعلنة-حديثا-في-حلقات-for-إذا-كنت-قلقا-من-الوقوع-في-مأزق-الدلالات-الجديدة",text:"تجنّب استخدام متغيرات التكرار المعلنة حديثًا في حلقات for;; إذا كنت قلقًا من الوقوع في مأزق الدلالات الجديدة"},{depth:2,id:"كلمة-أخيرة",text:"كلمة أخيرة"}],o=`<p>غيّر Go 1.22 دلالات حلقات <code>for</code>، بما في ذلك حلقات <code>for-range</code> والحلقات التقليدية ذات الشروط الثلاثة <code>for ..; ..; .. {...}</code> (والتي ستُختصر بـ <code>for;;</code> في ما تبقّى من محتوى هذا المقال).</p>
<p>ينبغي أن تفهم التغييرات الدلالية وأن تستوعب تبعات هذه التغييرات لتكتب شيفرة Go تتصرف كما هو مقصود. وإلا، فقد تُظهر شيفرتك سلوكًا غير متوقع.</p>
<p>المحتويات:</p>
<ul>
<li>ما هي التغييرات؟</li>
<li>أثر التغييرات - قد يتغيّر سلوك استدعاءات الدوال المؤجلة التي تلتقط متغيرات التكرار</li>
<li>كن حذرًا عند التقاط متغيرات التكرار في الإغلاقات</li>
<li>كن حذرًا عند أخذ عناوين متغيرات التكرار</li>
<li>كن حذرًا عند نقل جمل الشرط الثالث داخل أجسام الحلقات</li>
<li>كن حذرًا عند تعريف قيم no-copy كمتغيرات تكرار</li>
<li>تحذير: قد يتدهور أداء برامج Go لديك بصمت</li>
<li>تحذير: قد تصبح الأمور أكثر دقة مما كانت عليه عندما تُستخدم متغيرات التكرار بشكل متزامن</li>
<li>نصائح واقتراحات - حدّد إصدارات لغة Go لملفات مصدر Go</li>
<li>ترقية إصدارات الوحدات</li>
<li>تجنّب استخدام متغيرات التكرار المعلنة حديثًا في حلقات
for;;
إذا كنت قلقًا من الوقوع في مأزق الدلالات الجديدة</li>
<li>كلمة أخيرة</li>
</ul>
<h2 id="ما-هي-التغييرات">ما هي التغييرات؟</h2>
<p>بشكل محدَّد، لا تتغيّر إلا دلالات حلقات <code>for</code> التي تُعلَن متغيرات تكرارها داخل الحلقات (ونسمي متغيرات التكرار هذه متغيرات تكرار معلنة حديثًا في ما تبقّى من المحتوى). مثلًا، في قطعة الشيفرة التالية، لا تتغيّر دلالات الحلقتين الأوليين، لكن دلالات الحلقتين الأخيرتين تتغيّر (من Go 1.21 إلى 1.22).</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> k, v = <span class="hljs-keyword">range</span> aContainer {...}
	<span class="hljs-keyword">for</span> a, b, c = f(); condition; statement {...}

	<span class="hljs-keyword">for</span> k, v := <span class="hljs-keyword">range</span> aContainer {...}
	<span class="hljs-keyword">for</span> a, b, c := f(); condition; statement {...}
</code></pre>
<p>الحلقتان الأوليان لا تُعلنان متغيري التكرار الخاصين بهما، بينما تفعل الحلقتان الأخيرتان ذلك. هذا هو الفرق هنا. لا تتغيّر دلالات الحلقتين الأوليين.</p>
<p>لنستعرض برنامج Go بسيطًا يخضع لتغيير دلالي (وتغيير في السلوك) من Go 1.21 إلى Go 1.22:</p>
<pre><code class="language-go">
<span class="hljs-comment">//demo1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c, out := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)

	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>: <span class="hljs-number">2</span>, <span class="hljs-number">3</span>: <span class="hljs-number">4</span>}
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> m {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			&lt;-c
			out &lt;- i+v
		}()
	}

	<span class="hljs-built_in">close</span>(c)

	<span class="hljs-built_in">println</span>(&lt;-out + &lt;-out)
}
</code></pre>
<p>يمكننا تثبيت عدة إصدارات من سلسلة أدوات Go لفحص المخرجات. هنا، أستخدم أداة GoTV <sup><a href="#fn:gotv">[1]</a></sup> لاختيار إصدارات سلسلة أدوات Go (بسهولة).</p>
<p>المخرجات:</p>
<pre><code>
$ gotv 1.21. run demo1.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo1.go
14
$ gotv 1.22. run demo1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo1.go
10
</code></pre>
<p>الفرق في السلوك واضح:</p>
<ul>
<li>قبل Go 1.22، كان يطبع <code>14</code> (على الأرجح، عندما لا تشارك القناة <code>c</code>)؛</li>
<li>منذ Go 1.22، يطبع <code>10</code> (دائمًا، حتى دون مشاركة القناة <code>c</code>).</li>
</ul>
<p>سبب الفرق:</p>
<ul>
<li>قبل Go 1.22، كان كل متغير تكرار معلن حديثًا يُستخدم في حلقة <code>for</code> مشتركًا بين جميع دورات التكرار أثناء تنفيذ الحلقة. تُنفَّذ الـ goroutineان الجديدتان بعد تنفيذ حلقة <code>for</code>، وفي هذه الحالة تكون القيمتان النهائيتان لمتغيري التكرار <code>i</code> و<code>v</code> هما <code>3</code> و<code>4</code>. و<code>(3+4) + (3+4)</code> يعطي <code>14</code>.</li>
<li>منذ Go 1.22، سيُجسَّد كل متغير تكرار معلن حديثًا يُستخدم في حلقة <code>for</code> كنسخة مميزة عند بداية كل دورة تكرار. بعبارة أخرى، أصبح نطاقه لكل دورة تكرار الآن. لذا فإن قيمتي متغيري التكرار <code>i</code> و<code>v</code> المستخدمتين في الـ goroutineين الجديدتين هما <code>1 2</code> و<code>3 4</code> على التوالي. و<code>(1+2) + (3+4)</code> يعطي <code>10</code>.</li>
</ul>
<p>قبل Go 1.22، وبدون مشاركة القناة <code>c</code>، توجد حالة تسابق بيانات في شيفرة البرنامج أعلاه، وينبغي أن تكون هذه حقيقة واضحة لمبرمج Go كفؤ. لتجنّب تسابق البيانات والحصول على النتيجة نفسها التي تعطيها الدلالات الجديدة، ينبغي إعادة كتابة الحلقة في البرنامج على النحو التالي:</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> m {
		i, v := i, v <span class="hljs-comment">// هذا السطر مضاف</span>
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			out &lt;- i+v
		}()
	}
</code></pre>
<p>في ظل الدلالات الجديدة، يصبح السطر المضاف غير ضروري. في الواقع، هذا هو السبب الرئيسي وراء إجراء التغييرات الدلالية في Go 1.22.</p>
<p>وبالمثل، يخضع البرنامج التالي أيضًا لتغيير دلالي/سلوكي من Go 1.21 إلى Go 1.22:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c, out := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">1</span>; i &lt;= <span class="hljs-number">3</span>; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			&lt;-c
			out &lt;- i
		}()
	}

	<span class="hljs-built_in">close</span>(c)

	<span class="hljs-built_in">println</span>(&lt;-out + &lt;-out + &lt;-out)
}
</code></pre>
<p>مخرجات البرنامج أعلاه:</p>
<pre><code>
$ gotv 1.21. run demo2.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo2.go
12
$ gotv 1.22. run demo2.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo2.go
6
</code></pre>
<p>يركّز هذا المقال على تفاصيل التغييرات وأثر التغييرات، لا على الأسباب الكامنة وراءها. للتفاصيل حول عملية الاعتماد والأسباب الكامنة وراء التغييرات، انظر</p>
<ol>
<li>النقاش الأول: إعادة تعريف دلالات متغيرات حلقة for: <a href="https://github.com/golang/go/discussions/56010">https://github.com/golang/go/discussions/56010</a>.</li>
<li>سلسلة قضية المقترح الرسمي: <a href="https://github.com/golang/go/issues/60078">https://github.com/golang/go/issues/60078</a>. لاحظ أن التعليق المفتوح لهذه السلسلة لم يذكر تقريبًا التغيير الدلالي على حلقات <code>for;;</code>.</li>
<li>ملف المقترح نفسه: <a href="https://go.googlesource.com/proposal/+/master/design/60078-loopvar.md">https://go.googlesource.com/proposal/+/master/design/60078-loopvar.md</a>. (إذا كنت تهتم بالأسباب فقط، فيمكنك قراءة هذا الملف وحده.)</li>
<li>صفحة الـ wiki: <a href="https://go.dev/wiki/LoopvarExperiment">https://go.dev/wiki/LoopvarExperiment</a>، ومقال المدونة: <a href="https://go.dev/blog/loopvar-preview">https://go.dev/blog/loopvar-preview</a>. أُنشئ كلاهما بعد قبول المقترح، ما يعني أن المقترح قُبِل قبل أن تبدأ مرحلة التجربة حتى! (كان ذلك غير معتاد جدًا. بدت مرحلة التجربة مجرد إجراء شكلي. وقد ظهر ذلك في قِصر مدة مرحلة التجربة وغياب دعوة عامة قوية للمشاركة. وبالتالي، لم تظهر المشكلات العديدة المذكورة في هذا المقال إلا بعد الإصدار الرسمي للتغييرات المقترحة.)</li>
<li>ملاحظات إصدار Go 1.22: <a href="https://go.dev/doc/go1.22">https://go.dev/doc/go1.22</a>، التي تدّعي أن الإصدار يحافظ على <a href="https://go.dev/doc/go1compat">وعد Go 1 بالتوافق</a>. لكن الأمر ببساطة ليس كذلك (اقرأ أدناه لمعرفة الأسباب).</li>
</ol>
<h2 id="أثر-التغييرات">أثر التغييرات</h2>
<p>شخصيًا، أرى أن منطق تغيير حلقات <code>for-range</code> مبرَّر جيدًا. أصبحت الدلالات الجديدة لحلقات <code>for-range</code> أكثر بداهة. لا يؤثر التغيير إلا على حلقات <code>for k, v := range .. {...}</code>، التي توحي فيها العلامة <code>:=</code> بقوة بأن متغيرات التكرار ذات نطاق لكل دورة تكرار. ولا تُدخَل أي تبعات. وأثر التغيير إيجابي تقريبًا.</p>
<p>من ناحية أخرى، في رأيي الصريح، منطق تغيير حلقات <code>for;;</code> غير كافٍ. السبب الرئيسي الذي قدّمه واضعو المقترح هو تحقيق الاتساق مع حلقات <code>for-range</code> (فكلتاهما حلقات <code>for</code>). لكن ليس بديهيًا على الإطلاق اعتبار متغيرات التكرار في الحلقات المشابهة التالية ذات نطاق لكل دورة تكرار.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> a, b, c := anExpression; aCondition; postStatement {
	... <span class="hljs-comment">// جسم الحلقة</span>
}
</code></pre>
<p>تُنفَّذ الجملة <code>a, b, c := anExpression</code> مرة واحدة فقط أثناء تنفيذ الحلقة، لذا من البديهي أن تُجسَّد متغيرات التكرار صراحةً مرة واحدة فقط أثناء تنفيذ الحلقة. تجعل الدلالات الجديدة متغيرات التكرار تُجسَّد عند كل دورة تكرار، ما يعني أنه لا بد من وجود شيفرة ضمنية للقيام بذلك. وهذا صحيح. تقول <a href="https://go.dev/ref/spec#For_statements">مواصفة Go 1.22+</a>:</p>
<blockquote>
<p>لكل دورة تكرار متغيرها (أو متغيراتها) المعلن المنفصل. المتغير الذي تستخدمه دورة التكرار الأولى معلن بواسطة جملة التهيئة. والمتغير الذي تستخدمه كل دورة تكرار لاحقة يُعلَن ضمنيًا قبل تنفيذ جملة ما بعد الجسم ويُهيَّأ إلى قيمة متغير دورة التكرار السابقة في تلك اللحظة.</p>
</blockquote>
<p>بحسب المواصفة، منذ Go 1.22، الحلقة المعروضة أعلاه مكافئة فعليًا للشيفرة الزائفة التالية (آسف، يصعب شرح الدلالات الجديدة بطريقة واضحة ومثالية. لم تنجح أي من وثائق Go الرسمية يومًا في تحقيق هذا الهدف. هنا، بذلت قصارى جهدي.):</p>
<pre><code class="language-go">
{
	a_last, b_last, c_last := anExpression
	pa_last, pb_last, pc_last = &amp;a_last, &amp;b_last, &amp;c_last
	first := <span class="hljs-literal">true</span>
	<span class="hljs-keyword">for</span> {
		a, b, c := *pa_last, *pb_last, *pc_last
		<span class="hljs-keyword">if</span> first {
			first = <span class="hljs-literal">false</span>
		} <span class="hljs-keyword">else</span> {
			postStatement
		}
		<span class="hljs-keyword">if</span> !(aCondition) {
			<span class="hljs-keyword">break</span>
		}
		pa_last, pb_last, pc_last = &amp;a, &amp;b, &amp;c
		... <span class="hljs-comment">// جسم الحلقة</span>
	}
}
</code></pre>
<p>واو، قدر كبير جدًا من الشيفرة الضمنية السحرية. بالنسبة للغة تروّج للصراحة، هذا محرج.</p>
<p>كثيرًا ما تؤدي الضمنية إلى مفاجآت غير مقصودة، وهذه حقيقة لا تثير الدهشة في حد ذاتها. سيعرض ما يلي عدة حالات قد تخيب توقعاتك.</p>
<h3 id="قد-يتغير-سلوك-استدعاءات-الدوال-المؤجلة-التي-تلتقط-متغيرات-التكرار">قد يتغيّر سلوك استدعاءات الدوال المؤجلة التي تلتقط متغيرات التكرار</h3>
<p>مثال بسيط:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-defer.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> counter, n := <span class="hljs-number">0</span>, <span class="hljs-number">2</span>; n &gt;= <span class="hljs-number">0</span>; n-- {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">int</span>)</span></span> {
		    fmt.Print(<span class="hljs-string">&quot;#&quot;</span>, counter, <span class="hljs-string">&quot;: &quot;</span>, v, <span class="hljs-string">&quot;\\n&quot;</span>)
		    counter++
		}(n)
	}
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run demo-defer.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-defer.go
#0: 0
#1: 1
#2: 2
$ gotv 1.22. run demo-defer.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-defer.go
#0: 0
#0: 1
#0: 2
</code></pre>
<p>يمكنك أن تجد أنه منذ Go 1.22، لا تزداد قيمة <code>counter</code> فعليًا أبدًا. لماذا؟ آسف. كما ذُكر أعلاه، من الصعب بعض الشيء شرح الدلالات الجديدة بوضوح ولا أعتقد أنني أملك القدرة على ذلك. قد تفهمها من الشيفرة المكافئة التالية:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	counter_last, n_last := <span class="hljs-number">0</span>, <span class="hljs-number">2</span>
	p_counter_last, p_n_last := &amp;counter_last, &amp;n_last
	first := <span class="hljs-literal">true</span>
	<span class="hljs-keyword">for</span> {
		counter, n := *p_counter_last, *p_n_last
		<span class="hljs-keyword">if</span> (first) {
			first = <span class="hljs-literal">false</span>
		} <span class="hljs-keyword">else</span> {
			n--
		}

		<span class="hljs-keyword">if</span> !(n &gt;= <span class="hljs-number">0</span>) {
			<span class="hljs-keyword">break</span>
		}
		p_counter_last, p_n_last = &amp;counter, &amp;n
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">int</span>)</span></span> {
			fmt.Print(<span class="hljs-string">&quot;#&quot;</span>, counter, <span class="hljs-string">&quot;: &quot;</span>, v, <span class="hljs-string">&quot;\\n&quot;</span>)
			counter++
		}(n)
	}
}
</code></pre>
<p>مثال أكثر واقعية:</p>
<pre><code class="language-go">
<span class="hljs-comment">// search.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demoFilter</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> n &amp; <span class="hljs-number">1</span> == <span class="hljs-number">0</span>;
}

<span class="hljs-comment">// ابحث عن القيم وأرجِعها دون إفساد الترتيب.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">search</span><span class="hljs-params">(start, end <span class="hljs-type">int</span>)</span></span>(r []<span class="hljs-type">int</span>) {
	<span class="hljs-keyword">var</span> count = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i, index := start, <span class="hljs-number">0</span>; i &lt;= end; i++ {
		<span class="hljs-keyword">if</span> demoFilter(i) {
			count++
			<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(value <span class="hljs-type">int</span>)</span></span> {
				r[index] = value
				index++
			}(i)
		}
	}

	r = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, count) <span class="hljs-comment">// خصّص مرة واحدة فقط</span>
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(search(<span class="hljs-number">0</span>, <span class="hljs-number">9</span>))
}
</code></pre>
<p>مخرجات البرنامج أعلاه:</p>
<pre><code>
$ gotv 1.21. run search.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run search.go
[8 6 4 2 0]
$ gotv 1.22. run search.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run search.go
[0 0 0 0 0]
</code></pre>
<p>إذن، منذ Go 1.22، كن حذرًا فقط عند استخدام متغيرات تكرار معلنة حديثًا في استدعاءات الدوال المؤجلة.</p>
<div class="note">
<div class="note">
<p>يوحي المثال أعلاه بأن بعض متغيرات التكرار المعلنة حديثًا في الشرط الأول لحلقات <code>for;;</code> قد يكون من المقبول أن تكون ذات نطاق لكل دورة تكرار، لكن بعضها يُتوقع بقوة أن يكون ذا نطاق للحلقة بأكملها، مثل متغيري التكرار <code>index</code> و<code>counter</code> المعروضين أعلاه. لقد اقترحت سابقًا <a href="https://github.com/golang/go/issues/60078#issuecomment-1547130632">السماح بجمل إعادة التعريف كـ <code>postStatement</code> لحلقات <code>for;;</code> لتحديد صراحةً أي المتغيرات ذات نطاق لكل دورة تكرار</a>. مثلًا، في شيفرة الحلقة التالية، <code>n</code> ذو نطاق لكل دورة تكرار لكن <code>counter</code> ذو نطاق للحلقة بأكملها.</p>
<pre><code class="language-go">
  <span class="hljs-keyword">for</span> counter, n := <span class="hljs-number">0</span>, <span class="hljs-number">2</span>; n &gt;= <span class="hljs-number">0</span>; n := n - <span class="hljs-number">1</span> { ... }
</code></pre>
<p>لكن، للأسف، تم تجاهل الاقتراح تمامًا.</p>
</div>
</div>
<h3 id="كن-حذرا-عند-التقاط-متغيرات-التكرار-في-الإغلاقات">كن حذرًا عند التقاط متغيرات التكرار في الإغلاقات</h3>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-closure-1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> printN <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>
	<span class="hljs-keyword">for</span> n := <span class="hljs-number">0</span>; n &lt; <span class="hljs-number">9</span>; n++ {
		<span class="hljs-keyword">if</span> printN == <span class="hljs-literal">nil</span> {
			printN = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
				fmt.Println(n)
			}
		}
	}
	printN()
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run demo-closure-1.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-closure-1.go
9
$ gotv 1.22. run demo-closure-1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-closure-1.go
0
</code></pre>
<p>قبل Go 1.22، ما يلتقطه إغلاق <code>printN</code> هو النسخة الوحيدة لمتغير التكرار، وقيمتها النهائية <code>9</code>. لكن منذ Go 1.22، ما يلتقطه إغلاق <code>printN</code> هو النسخة الأولى لمتغير التكرار، وقيمتها النهائية <code>0</code>. وهذا هو سبب اختلاف السلوك بين إصداري Go.</p>
<p>وهذا مثال مشابه:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-closure-2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;bytes&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> printBuf <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>
	<span class="hljs-keyword">for</span> buf, i := (bytes.Buffer{}), <span class="hljs-type">byte</span>(<span class="hljs-string">&#x27;a&#x27;</span>); i &lt;= <span class="hljs-string">&#x27;z&#x27;</span>; i++ {
		<span class="hljs-keyword">if</span> printBuf == <span class="hljs-literal">nil</span> {
			printBuf = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
				fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, buf.Bytes())
			}
		}
		buf.WriteByte(i)
	}
	printBuf()
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run demo-closure-2.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-closure-2.go
abcdefghijklmnopqrstuvwxyz
$ gotv 1.22. run demo-closure-2.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-closure-2.go
a
</code></pre>
<p>المثال الثالث:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
    <span class="hljs-keyword">var</span> next <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; next() {
        <span class="hljs-built_in">print</span>(i)
        next = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
            i++
        }
    }
}
</code></pre>
<p>لن ينتهي أبدًا منذ Go 1.22 (قبل Go 1.22، كان يطبع <code>012</code> ثم ينتهي فورًا)</p>
<div class="note">
<div class="note">
<p>إذن، سواء اعتبرت ذلك بديهيًا أم لا، تذكّر فقط أنه منذ Go 1.22، قد يكون لمتغير التكرار المعلن حديثًا نسخ عديدة في وقت التشغيل، سواء عُدِّل في <code>postStatement</code> أم لا. وتُجسَّد كل نسخة من هذه النسخ في خطوة تكرار واحدة.</p>
</div>
</div>
<h3 id="كن-حذرا-عند-أخذ-عناوين-متغيرات-التكرار">كن حذرًا عند أخذ عناوين متغيرات التكرار</h3>
<p>وبالمثل، منذ Go 1.22، قد يكون من الخطير استخدام عنوان متغير تكرار معلن حديثًا عبر دورات التكرار.</p>
<p>مثلًا، ماذا يطبع برنامج Go التالي؟ (يقول بعض الناس إن هذا المثال غريب لدرجة أنه لا ينبغي الحفاظ على التوافق العكسي لمثل هذه الحالات. يا لها من حجة سخيفة! قد تكون الشيفرة في الواقع أغرب من هذا!)</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-pointer1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> i, p := <span class="hljs-number">0</span>, (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>); p == <span class="hljs-literal">nil</span>; fmt.Println(p == &amp;i) {
		p = &amp;i
	}
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run demo-pointer1.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-pointer1.go
true
$ gotv 1.22. run demo-pointer1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-pointer1.go
false
</code></pre>
<p>يعطي Go 1.21 و1.22 إجابتين مختلفتين. لماذا؟ من الشيفرة المكافئة المعروضة أدناه، يمكننا أن نستنتج أنه في المقارنة <code>p == &amp;i</code>، يشير <code>p</code> إلى النسخة الأولى من <code>i</code>، بينما يأخذ <code>&amp;i</code> عنوان النسخة الثانية من <code>i</code>. لذا فإن نتيجة تقييم المقارنة هي <code>false</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	i_last, p_last := <span class="hljs-number">0</span>, (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)
	p_i_last, p_p_last := &amp;i_last, &amp;p_last
	first := <span class="hljs-literal">true</span>
	<span class="hljs-keyword">for</span> {
		i, p := *p_i_last, *p_p_last
		<span class="hljs-keyword">if</span> first {
			first = <span class="hljs-literal">false</span>
		} <span class="hljs-keyword">else</span> {
			fmt.Println(p == &amp;i)
		}
		<span class="hljs-keyword">if</span> !(p == <span class="hljs-literal">nil</span>) {
			<span class="hljs-keyword">break</span>
		}
		p_i_last, p_p_last = &amp;i, &amp;p
		p = &amp;i
	}
}
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-pointer2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
    <span class="hljs-keyword">var</span> p *<span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; *p++ {
	    p = &amp;i
	    fmt.Println(i)
	}
}
</code></pre>
<p>منذ Go 1.22، لن ينتهي البرنامج أعلاه أبدًا (قبل Go 1.22، كان ينتهي):</p>
<pre><code>
$ gotv 1.21. run demo-pointer2.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-pointer2.go
0
1
2
$ gotv 1.22. run demo-pointer2.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-pointer2.go
0
0
0
...
</code></pre>
<h3 id="كن-حذرا-عند-نقل-جمل-الشرط-الثالث-داخل-أجسام-الحلقات">كن حذرًا عند نقل جمل الشرط الثالث داخل أجسام الحلقات</h3>
<p>منذ Go 1.22، قد لا تكون الحلقتان التاليتان متكافئتين إحداهما مع الأخرى بعد الآن (قبل Go 1.22، كانتا متكافئتين).</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> ...; ...; postStatement {
	... <span class="hljs-comment">// لا توجد جمل continue هنا</span>
}

<span class="hljs-keyword">for</span> ...; ...; {
	... <span class="hljs-comment">// لا توجد جمل continue هنا</span>
	postStatement
}
</code></pre>
<p>مثلًا، إذا نقلنا جمل الشرط الثالث للحلقات في القسم الأخير إلى أجسام الحلقات، فسيتغيّر سلوكها (منذ Go 1.22).</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-pointer3.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pointerDemo1</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> i, p := <span class="hljs-number">0</span>, (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>); p == <span class="hljs-literal">nil</span>; {
		p = &amp;i
		fmt.Println(p == &amp;i) <span class="hljs-comment">// الشرط الثالث القديم</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pointerDemo2</span><span class="hljs-params">()</span></span> {
    <span class="hljs-keyword">var</span> p *<span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; {
	    p = &amp;i
	    fmt.Println(i)
	    *p++ <span class="hljs-comment">// الشرط الثالث القديم</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	pointerDemo1();
	pointerDemo2();
}
</code></pre>
<p>المخرجات الجديدة:</p>
<pre><code>
$ gotv 1.22. run demo-pointer3.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-pointer3.go
true
0
1
2
</code></pre>
<h3 id="كن-حذرا-عند-تعريف-قيم-no-copy-كمتغيرات-تكرار">كن حذرًا عند تعريف قيم no-copy كمتغيرات تكرار</h3>
<p>كما شُرح أعلاه، منذ Go 1.22، عند بداية كل دورة تكرار، سيُنسَخ كل متغير تكرار معلن حديثًا مرة واحدة، ضمنيًا. ويعني هذا أنه منذ Go 1.22، لا يُنصح عمومًا باستخدام قيم no-copy كمتغيرات تكرار. تشمل الأمثلة <code>sync.Mutex</code> و<code>sync/atomic.Int64</code> و<code>bytes.Buffer</code> و<code>strings.Builder</code> و<code>container/list.List</code>، إلخ.</p>
<p>مثلًا، في إصدارات Go السابقة لـ 1.22، كانت الشيفرة التالية تُعدّ صحيحة من ناحية التزامن. لكن بدءًا من Go 1.22، تُعدّ هذه الشيفرة مصابة بمشكلة تزامن، لأن متغير التكرار <code>wg</code> سيُنسَخ (ضمنيًا) عند بداية كل دورة تكرار.</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-nocopy1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">process</span><span class="hljs-params">()</span></span> (wait <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>) {
	<span class="hljs-keyword">for</span> wg, i := (sync.WaitGroup{}), <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
		<span class="hljs-keyword">if</span> (wait == <span class="hljs-literal">nil</span>) {
			wait = wg.Wait
		}

		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">int</span>)</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			<span class="hljs-keyword">if</span> (v &gt; <span class="hljs-number">0</span>) {
				time.Sleep(time.Second/<span class="hljs-number">8</span>)
			}
			<span class="hljs-built_in">println</span>(v)
		}(i)
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	process()()
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run demo-nocopy1.go
[Run]: $HOME/.cache/gotv/tag_go1.21.8/bin/go run demo-nocopy1.go
0
2
1
$ gotv 1.22. run demo-nocopy1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.1/bin/go run demo-nocopy1.go
0
$ gotv 1.22. vet demo-nocopy1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.1/bin/go vet demo-nocopy1.go
</code></pre>
<p>لاحظ أن الأمر <code>go vet</code> في إصدارات سلسلة أدوات Go السابقة لـ 1.24 لا يستطيع التقاط مثل هذا النسخ الضمني لقيم no-copy، بغض النظر عما إذا كان متغير التكرار <code>wg</code> ملتقطًا في جسم الحلقة أم لا.</p>
<p>تحدث بعض فحوص <code>no-copy</code> أثناء وقت التشغيل. ولا يزال الأمر <code>go vet</code> في سلسلة أدوات Go v1.24+ عاجزًا عن التقاط مثل هذه الحالات. لنستعرض مثالًا يستخدم <code>strings.Builder</code> (تحتوي كل قيمة <code>strings.Builder</code> على حقل مؤشر ينبغي أن يشير إلى نفسها):</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-nocopy2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;strings&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">(pb *strings.Builder)</span></span> {}

<span class="hljs-keyword">var</span> bar = foo

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">a2z_foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">for</span> b, i := (strings.Builder{}), <span class="hljs-type">byte</span>(<span class="hljs-string">&#x27;a&#x27;</span>); ; i++ {
		b.WriteByte(i)
		foo(&amp;b) <span class="hljs-comment">// &lt;- الفرق هنا</span>
		<span class="hljs-keyword">if</span> i == <span class="hljs-string">&#x27;z&#x27;</span> {
			<span class="hljs-keyword">return</span> b.String()
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">a2z_bar</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">for</span> b, i := (strings.Builder{}), <span class="hljs-type">byte</span>(<span class="hljs-string">&#x27;a&#x27;</span>); ; i++ {
		b.WriteByte(i)
		bar(&amp;b) <span class="hljs-comment">// &lt;- الفرق هنا</span>
		<span class="hljs-keyword">if</span> i == <span class="hljs-string">&#x27;z&#x27;</span> {
			<span class="hljs-keyword">return</span> b.String()
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;foo:&quot;</span>, a2z_foo())
	fmt.Println(<span class="hljs-string">&quot;bar:&quot;</span>, a2z_bar())
}
</code></pre>
<p>بتشغيله بسلاسل أدوات Go مختلفة، نحصل على:</p>
<pre><code>
$ gotv 1.21. run demo-nocopy2.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run demo-nocopy2.go
foo: abcdefghijklmnopqrstuvwxyz
bar: abcdefghijklmnopqrstuvwxyz
$ gotv 1.22. run demo-nocopy2.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run demo-nocopy2.go
foo: abcdefghijklmnopqrstuvwxyz
panic: strings: illegal use of non-zero Builder copied by value

goroutine 1 [running]:
...
</code></pre>
<p>تُظهر المخرجات أن:</p>
<ul>
<li>قبل Go 1.22، سلوك الدالتين <code>a2z</code> متسق. لا يحدث أي نسخ لمتغيرات التكرار، لذا لن تحدث أي حالة panic.</li>
<li>منذ Go 1.22، بما أن متغيرات التكرار المعلنة حديثًا تُنسَخ ضمنيًا عند بداية كل دورة تكرار، يعمل فحص <code>no-copy</code> في وقت التشغيل. لكن الفحص يعمل فقط مع الدالة <code>a2z_bar</code>، وليس مع الدالة <code>a2z_foo</code>.</li>
</ul>
<p>لكن لماذا لا يعمل فحص <code>no-copy</code> في وقت التشغيل مع الدالة <code>a2z_foo</code>؟ بسبب تحسينين من المصرِّف. في أحد التحسينين، يحذف المصرِّف السطر <code>foo(&amp;b)</code> في الدالة <code>a2z_foo</code>. والتحسين صالح فعليًا. والتحسين متحفظ بحيث لا يحذف المصرِّف السطر <code>bar(&amp;b)</code> في الدالة <code>a2z_bar</code>. والنتيجة أنه في التحسين الآخر، يعتقد المصرِّف (خطأً) أن متغير التكرار المعلن حديثًا <code>b</code> في الدالة <code>a2z_foo</code> يمكن تجسيده مرة واحدة فقط للحلقة بأكملها، حتى مع أن دلالاته تشير إلى التجسيد لكل دورة تكرار.</p>
<p>لكن المصرِّف ذكي أكثر من اللازم هنا لدرجة <a href="https://github.com/golang/go/issues/66070">اتخاذ قرار سيئ</a>. ينفّذ المصرِّف الدلالات بشكل غير صحيح. كان ينبغي أن يظل سلوك الدالتين <code>a2z</code> في البرنامج أعلاه متسقًا منذ Go 1.22. كان ينبغي أن تنتجا كلتاهما حالة panic.</p>
<p>رفض فريق Go الأساسي <a href="https://github.com/golang/go/issues/66070#issuecomment-1981642904">إصلاح هذا الخطأ</a>، ما يثير الإنذار باحتمال حدوث سلوك غير متوقع في سيناريوهات مشابهة أخرى.</p>
<p>لا يزال الأمر <code>go vet</code> في أحدث إصدارات سلسلة أدوات Go عاجزًا عن التقاط مثل هذا النسخ الضمني لقيم no-copy.</p>
<p>ملاحظة: في المكتبة القياسية، توجد أنواع أخرى، مثل النوع <code>bytes.Buffer</code>، التي لا ينبغي نسخ قيمها أيضًا. لكن لا تُجرى لها فحوص وقت التصريف ولا فحوص وقت التشغيل.</p>
<p>النصيحة الآمنة هي أن تحاول عدم تعريف قيم no-copy كمتغيرات تكرار. هذه مجرد نصيحة، لا قاعدة إلزامية، لأن نسخ قيم no-copy لا يسبب الضرر دائمًا (لكن الضرر قد يظهر لاحقًا عند إعادة هيكلة الشيفرة بطريقة ما).</p>
<h3 id="تحذير-قد-يتدهور-أداء-برامج-go-لديك-بصمت">تحذير: قد يتدهور أداء برامج Go لديك بصمت</h3>
<p>أحيانًا يكون المصرِّف ذكيًا أكثر من اللازم؛ وأحيانًا لا يكون ذكيًا بما يكفي. مثلًا، أحيانًا يعجز المصرِّف الرسمي القياسي الموفَّر في سلسلة أدوات Go 1.22 عن تحديد أن كل نسخة من متغير تكرار معلن حديثًا تُستخدم فقط خلال عمر دورة التكرار المقابلة، فيُجسَّد متغير التكرار عند كل دورة تكرار وتُخصَّص كل نسخة من نسخه على الكومة بدل المكدس. والأسوأ من ذلك، إذا كان حجم متغير التكرار كبيرًا، فستتكبد تكاليف نسخ مرتفعة. وعند حدوث هذه الحالات، سيتدهور أداء البرنامج.</p>
<p>لنستعرض مثالًا يُستخدم فيه متغير تكرار كبير الحجم في الدالة <code>bar</code>.</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-largesize.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-keyword">const</span> N = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">18</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">(f <span class="hljs-keyword">func</span>([]<span class="hljs-type">byte</span>, <span class="hljs-type">int</span>)</span></span>) {
	a := [N]<span class="hljs-type">byte</span>{}
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(a); i++ {
		f(a[:], i)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">(f <span class="hljs-keyword">func</span>([]<span class="hljs-type">byte</span>, <span class="hljs-type">int</span>)</span></span>) {
	<span class="hljs-keyword">for</span> a, i := [N]<span class="hljs-type">byte</span>{}, <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(a); i++ {
		f(a[:], i)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	readonly := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x []<span class="hljs-type">byte</span>, k <span class="hljs-type">int</span>)</span></span> {}
	bench := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(f <span class="hljs-keyword">func</span>(<span class="hljs-keyword">func</span>([]<span class="hljs-type">byte</span>, <span class="hljs-type">int</span>)</span></span>)) time.Duration {
		start := time.Now()
		f(readonly)
		<span class="hljs-keyword">return</span> time.Since(start)
	}
	fmt.Println(<span class="hljs-string">&quot;foo time:&quot;</span>, bench(foo))
	fmt.Println(<span class="hljs-string">&quot;bar time:&quot;</span>, bench(bar))
}
</code></pre>
<p>مخرجاتها:</p>
<pre><code>
$ gotv 1.21. run aaa.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run aaa.go
foo time: 689.79µs
bar time: 690.988µs
$ gotv 1.22. run aaa.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run aaa.go
foo time: 734.85µs
bar time: 18.795043596s
</code></pre>
<p>تكشف نتائج قياس الأداء عن تراجع كبير في أداء الدالة <code>bar</code> بين Go 1.21 و1.22 (لاحظ أن 1s == 1,000,000us). لماذا؟ لأن متغير التكرار <code>a</code> في الدالة <code>bar</code> يُنسَخ عند كل دورة تكرار مع المصرِّف الرسمي القياسي Go 1.22. بينما في الإصدارات السابقة، كان هذا النسخ دائمًا بلا داعٍ.</p>
<p>لا تؤثر مشكلة تدهور الأداء على صحة منطق الشيفرة (على الأقل في المثال المحدد أعلاه). وتعتمد درجة تدهور الأداء على حجم قيمة متغير التكرار من نوع المصفوفة. لذا قد لا تُكتشف في الوقت المناسب في بعض مشاريع Go عند ترقيتها من إصدار سابق لـ 1.22 إلى إصدار 1.22+.</p>
<p>اقتراحات لتجنّب مشكلة تدهور الأداء هذه:</p>
<ol>
<li>حاول عدم تعريف قيم كبيرة الحجم كمتغيرات تكرار، حتى لو كانت الصيغة تسمح بذلك.</li>
<li>في حالات معينة، فكّر في تعريف متغيرات التكرار خارج الحلقة نفسها لتحسين الأداء. وهذا مفيد إذا كنت تستطيع ضمان أن المتغيرات لا تحتاج إلى التجسيد عند كل دورة تكرار.</li>
</ol>
<h3 id="تحذير-قد-تصبح-الأمور-أكثر-دقة-مما-كانت-عليه-عندما-تستخدم-متغيرات-التكرار-بشكل-متزامن">تحذير: قد تصبح الأمور أكثر دقة مما كانت عليه عندما تُستخدم متغيرات التكرار بشكل متزامن</h3>
<p>أولًا، لنستعرض برنامجًا بسيطًا.</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-concurrency1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			fmt.Println(i)
		}()
	}
	wg.Wait()
}
</code></pre>
<p>البرنامج أعلاه يهدف إلى طباعة قيم متغير التكرار <code>i</code> عند كل دورة تكرار. قبل Go 1.22، توجد حالة تسابق بيانات واضحة في البرنامج، لأن متغير التكرار <code>i</code> يُجسَّد مرة واحدة فقط خلال الحلقة بأكملها. ستقرأ جميع الـ goroutines الجديدة النسخة الوحيدة لكن الـ goroutine الرئيسية ستعدّلها. تُثبت المخرجات التالية هذه الحقيقة:</p>
<pre><code>
$ CGO_ENABLED=1 gotv 1.21. run -race demo-concurrency1.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run -race demo-concurrency1.go
3
3
==================
WARNING: DATA RACE
...
==================
3
</code></pre>
<p>قبل Go 1.22، كان الإصلاح بسيطًا: أضف فقط سطر <code>i := i</code> عند بداية جسم الحلقة. يصلح Go 1.22 مشكلة تسابق البيانات المحددة بتغيير دلالات حلقات <code>for;;</code>، دون تعديل الشيفرة القديمة المشكلة. ويمكن التحقق من ذلك بالمخرجات التالية:</p>
<pre><code>
$ CGO_ENABLED=1 gotv 1.22. run -race demo-concurrency1.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run -race demo-concurrency1.go
1
2
0
</code></pre>
<p>في الواقع، هذا هو السبب الرئيسي وراء إجراء Go 1.22 التغيير الدلالي على حلقات <code>for;;</code>. لكن هل يستحق الأمر إصلاح مشكلة صغيرة كهذه بإدخال شيفرة ضمنية سحرية؟</p>
<p>إن أثر محاولة إصلاح المشكلة بإجراء تغيير دلالي محدود فعليًا. لنعدّل البرنامج أعلاه قليلًا:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-concurrency2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			i++ <span class="hljs-comment">// &lt;-- أضف هذا السطر</span>
			fmt.Println(i)
		}()
	}
	wg.Wait()
}
</code></pre>
<p>هل ما زالت الشيفرة الجديدة خالية من تسابق البيانات (مع دلالات Go 1.22)؟ تبدو جيدة. فكل goroutine جديدة تستخدم مجرد نسخة حصرية من متغير التكرار <code>i</code>. لكن الجواب «لا»، لأن هناك إسنادًا ضمنيًا عند بداية كل دورة تكرار، ويستخدم الإسناد الضمني نسخة من متغير التكرار كقيمة مصدر (أي تقرؤها الـ goroutine الرئيسية)، غير أن النسخة تُعدَّل في goroutine جديدة.</p>
<p>تُثبت المخرجات التالية وجود حالة تسابق بيانات في الشيفرة الجديدة:</p>
<pre><code>
$ CGO_ENABLED=1 gotv 1.22. run -race demo-concurrency2.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run -race demo-concurrency2.go
==================
WARNING: DATA RACE
...
==================
2
1
3
Found 1 data race(s)
</code></pre>
<p>قبل Go 1.22، كان تسابق البيانات واضحًا وسهل الاكتشاف. لكن منذ Go 1.22، أصبحت الأمور أكثر دقة ولم يعد تسابق البيانات واضحًا تمامًا (بسبب الشيفرة الضمنية).</p>
<p>ربما لاحظت أن البرنامج المصاب بتسابق البيانات يبدو وكأنه ينتج المخرجات المقصودة. نعم، هذه مشكلة أخرى في التغيير الدلالي. فرغم أن مخرجات البرنامج المصاب بتسابق البيانات قد تبدو صحيحة في معظم الوقت، فإن هذا يخفي مشكلة أعمق: قد يبقى تسابق البيانات غير مكتشف لفترة أطول. وقد يؤخر هذا بشكل كبير تحديد المشكلة وحلها!</p>
<p>والأخطر من ذلك، ستصبح بعض الشيفرة المتزامنة الجيدة القديمة مشكلة. وهذا مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// demo-concurrency3.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-keyword">const</span> NumWorkers = <span class="hljs-number">3</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">isGold</span><span class="hljs-params">(num <span class="hljs-type">uint64</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> num &amp; <span class="hljs-number">0xFFFFF</span> == <span class="hljs-number">0</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">var</span> m sync.Mutex
	<span class="hljs-keyword">for</span> n, i := <span class="hljs-number">0</span>, <span class="hljs-type">uint64</span>(<span class="hljs-number">0</span>); n &lt; NumWorkers; n++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">for</span> {
				m.Lock()
				i++
				v := i
				m.Unlock()

				<span class="hljs-keyword">if</span> isGold(v) {
					c &lt;- v
				}
			}
		}()
	}

	<span class="hljs-keyword">for</span> n := <span class="hljs-keyword">range</span> c {
		fmt.Println(<span class="hljs-string">&quot;Found gold&quot;</span>, n)
	}
}
</code></pre>
<p>بتشغيله بإصدارات مختلفة من سلسلة الأدوات، نحصل على المخرجات التالية:</p>
<pre><code>
$ CGO_ENABLED=1 gotv 1.21. run -race demo-concurrency3.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run -race demo-concurrency3.go
Found gold 1048576
Found gold 2097152
Found gold 3145728
...
^C
$ CGO_ENABLED=1 gotv 1.22. run -race demo-concurrency3.go
[Run]: $HOME/.cache/gotv/tag_go1.22.0/bin/go run -race demo-concurrency3.go
==================
WARNING: DATA RACE
...
==================
Found gold 1048576
Found gold 1048576
Found gold 1048576
Found gold 2097152
Found gold 2097152
Found gold 2097152
Found gold 3145728
Found gold 3145728
Found gold 3145728
...
^C
</code></pre>
<p>😳😳😳... (بالنظر إلى أن عنوان المقترح لإجراء التغيير الدلالي هو &quot;<mark>Proposal: Less Error-Prone Loop Variable Scoping</mark>&quot;. أليست هذه سخرية؟)</p>
<p>كيف تصلح الشيفرة المصابة بتسابق البيانات (منذ 1.22)؟</p>
<ul>
<li>لمجرد تجنّب حالة التسابق، يمكننا الاستمرار في استخدام الحيلة القديمة: أضف فقط سطر <code>i := i</code> عند بداية جسم الحلقة. نعم، لا يزال هذا أفضل اقتراح لتجنّب تسابق البيانات في مثل هذه الحالات في عصر Go 1.22+. أليس هذا سخرية من قصد التغيير الدلالي (لحلقات <code>for;;</code>)؟</li>
<li>لتجنّب حالة التسابق وتصحيح المنطق، ينبغي تعريف المتغير <code>i</code> خارج كتلة الحلقة (منذ Go 1.22).</li>
</ul>
<h2 id="نصائح-واقتراحات">نصائح واقتراحات</h2>
<p>حسنًا، ما سبق هو المشكلات المحتملة التي حددتها حتى الآن في الدلالات الجديدة لحلقات <code>for;;</code> المُدخَلة في Go 1.22. قد تكون هناك مشكلات أخرى، لست متأكدًا.</p>
<p>وإليك بعض التوصيات التي يمكنك اتباعها في عصر Go 1.22+.</p>
<h3 id="حدد-إصدارات-لغة-go-لملفات-مصدر-go">حدّد إصدارات لغة Go لملفات مصدر Go</h3>
<p>كما وضّحته أمثلة عديدة أعلاه، تكسر التغييرات الدلالية المُجراة في Go 1.22 التوافق العكسي. ولتقليل الضرر إلى أدنى حد ممكن، قرر فريق Go الأساسي ربط إصدار لغة Go بكل ملف مصدر Go. بعبارة أخرى، منذ Go 1.22، <mark>ملف مصدر Go</mark> = <mark>شيفرة</mark> + <mark>إصدار لغة Go</mark>.</p>
<p>توجد عدة طرق (بترتيب الأولوية) لتحديد إصدارات لغة Go لملفات مصدر Go:</p>
<ol>
<li>أضف توجيه تعليق <code>//go:build go1.xy</code> عند بداية ملف مصدر لتحديد إصدار اللغة لملف المصدر. (لكن توجيه التعليق <code>//go:build go1.xy</code> في ملف مصدر Go قد يبقى متجاهلًا بسبب أخطاء محتملة في تنفيذ سلسلة الأدوات. مثلًا، لا يرغب فريق Go الأساسي في إصلاح <a href="https://github.com/golang/go/issues/66092">هذا الخطأ المعروف</a> في إصدارات سلسلة أدوات Go v1.22.x.)</li>
<li>استخدم خيار المصرِّف <code>-gcflags=-lang=go1.xy</code> عند بناء ملف Go ثنائي لتحديد إصدار لغة Go لملفات البذرة التي تمررها إلى المصرِّف.</li>
<li>ضع سطر التوجيه <code>go 1.xy</code> في ملف <code>go.mod</code> لوحدة Go لتحديد إصدار لغة Go الافتراضي لجميع ملفات المصدر في وحدة Go. ويُفترض أن سطر التوجيه الغائب هو <code>go 1.16</code>. وتُوصَف آثار سطر التوجيه <a href="https://go.dev/ref/mod#go-mod-file-go">هنا</a>.</li>
</ol>
<p>إذا لم يُحدَّد إصدار لغة Go لملف مصدر Go بأي من الطرق أعلاه، فسيُستخدم إصدار مصرِّف Go المستخدم. بعبارة أخرى، يعتمد سلوك الشيفرة في ملف المصدر على المصرِّف.</p>
<p>يسبب هذا التصميم مشكلتين:</p>
<ol>
<li>يحب بعض الناس استخدام الأمر <code>go run</code> لتشغيل شيفرة Go كنصوص برمجية (مجموعة ملفات مصدر Go دون ملفات <code>go.mod</code>). إذا لم يحتوي ملف مصدر Go نصي على توجيه تعليق <code>//go:build go1.xy</code> ولم يُحدَّد خيار المصرِّف <code>-gcflags=-lang=go1.xy</code>، فسيعتمد سلوك الشيفرة في الملف النصي على المصرِّف، تمامًا كما تُظهر الأمثلة أعلاه. ومرة أخرى، يرجى ملاحظة أنه بسبب أخطاء التنفيذ، قد تتجاهل إصدارات معينة من سلسلة الأدوات توجيهات التعليق <code>//go:build go1.xy</code>.</li>
<li>إذا رقّيت، لأي سبب (مثلًا، لاستخدام ميزة موفَّرة في إصدارات Go الأحدث)، إصدار اللغة لوحدة Go تديرها إلى 1.22 أو أعلى، فقد يتغيّر سلوك وحدة Go. وإذا لم تُكتشف تغييرات السلوك في الوقت المناسب (بسبب اختبار غير كافٍ ومساوئ الدلالات الجديدة لحلقات <code>for;;</code>، إلخ)، فقد لا تسير الأمور على ما يرام.</li>
</ol>
<p>على أي حال، منذ Go 1.22، ينبغي أن تحاول تحديد إصدار لغة Go لكل ملف مصدر Go، بأي من الطرق المقدَّمة أعلاه، لتقليل السلوكيات المعتمدة على إصدار المصرِّف. وهذا هو الحد الأدنى لمعيار أن تكون مبرمج Go محترفًا في عصر Go 1.22+.</p>
<h3 id="ترقية-إصدارات-الوحدات">ترقية إصدارات الوحدات</h3>
<p>من الحقائق المحزنة أن واضعي المقترح (والمتاعب) لا ينوون أبدًا توفير طرق تلقائية لتحديد المشكلات المحتملة عند ترقية إصدارات الوحدات. لذا يجب عليك تحديد المشكلات المحتملة يدويًا.</p>
<ul>
<li>إذا كنت تدير وحدة Go عامة تعتمد عليها مشاريع Go أخرى، فيرجى فحص جميع استخدامات حلقات <code>for;;</code> في شيفرة الوحدة بعناية قبل رفع إصدار اللغة إلى Go 1.22+ في ملف go.mod. وانتبه بشكل خاص إلى متغيرات التكرار المعلنة حديثًا التي لا تُعدَّل في <code>postStatement</code>، لتجنّب كسر المشاريع التي تعتمد على هذه الوحدة.</li>
<li>إذا رقّيت الوحدات التابعة لمشاريع Go لديك، فانتبه إلى تلك التي رُقّي إصدار لغتها إلى Go 1.22 أو أعلى من إصدار ذي الدلالات القديمة قبل Go 1.22، لتجنّب كسر مشاريعك. ويرجى ملاحظة أن الأمر <code>go mod tidy</code> الموفَّر في سلسلة أدوات Go الرسمية سيرقّي أحيانًا إصدارات اللغة (المحددة في ملفات <code>go.mod</code>) لمشاريعك تلقائيًا، دون اكتشاف المشكلات المحتملة التي ستكسر سلوك مشاريعك، ودون إشعارك بالترقية. وقد تكتشف تغييرات السلوك في الوقت المناسب أو لا تكتشفها. فقط كن حذرًا!</li>
</ul>
<h3 id="تجنب-استخدام-متغيرات-التكرار-المعلنة-حديثا-في-حلقات-for-إذا-كنت-قلقا-من-الوقوع-في-مأزق-الدلالات-الجديدة">تجنّب استخدام متغيرات التكرار المعلنة حديثًا في حلقات <code>for;;</code> إذا كنت قلقًا من الوقوع في مأزق الدلالات الجديدة</h3>
<p>لا تكن متوترًا جدًا، :D. في الواقع، تتصرف معظم حلقات <code>for;;</code> بالطريقة نفسها مع الدلالات القديمة أو الدلالات الجديدة. لكن إذا لم تكن متأكدًا من ذلك، فيمكنك دائمًا إعادة كتابة الحلقات المشابهة التالية</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> a, b, c := anExpression; aCondition; postStatement {
	... <span class="hljs-comment">// جسم الحلقة</span>
}
</code></pre>
<p>على النحو التالي</p>
<pre><code class="language-go">
{
	a, b, c := anExpression
	<span class="hljs-keyword">for</span> ; aCondition; postStatement {
		... <span class="hljs-comment">// جسم الحلقة</span>
	}
}
</code></pre>
<p>لتجنّب إطلاق الدلالات الجديدة. بل يمكنك حتى تحديد متغيرات التكرار التي تُجسَّد عند كل دورة تكرار وتلك التي لا تُجسَّد. مثلًا، في الشيفرة التالية، يُجسَّد <code>a</code> و<code>c</code> عند كل دورة تكرار، لكن <code>b</code> سيُجسَّد مرة واحدة فقط خلال الحلقة بأكملها.</p>
<pre><code class="language-go">
{
	a, b, c := anExpression
	<span class="hljs-keyword">for</span> ; aCondition; postStatement {
		a, c := a, c
		... <span class="hljs-comment">// جسم الحلقة</span>
	}
}
</code></pre>
<p>هذا غريب قليلًا، لكنه أكثر أمانًا بكثير.</p>
<h2 id="كلمة-أخيرة">كلمة أخيرة</h2>
<p>إجمالًا، أجد أن أثر الدلالات الجديدة لحلقات <code>for-range</code> إيجابي، بينما أثر الدلالات الجديدة لحلقات <code>for;;</code> سلبي. وفي رأيي الصريح، فوائد الدلالات الجديدة لحلقات <code>for;;</code> نادرة وضئيلة، بينما عيوبها أكثر بروزًا وخطورة.</p>
<p>أضرّ التغيير الدلالي بسمعة Go في الترويج للصراحة والحفاظ على توافق عكسي قوي.</p>
<p>بسبب الضمنية السحرية المُدخَلة، قد تتطلب الدلالات الجديدة لحلقات <code>for;;</code> وقت تصحيح إضافي أثناء كتابة الشيفرة وجهدًا معرفيًا إضافيًا أثناء مراجعة الشيفرة وفهمها في بعض الحالات.</p>
<p>قد تُدخِل الدلالات الجديدة لحلقات <code>for;;</code> تدهورًا محتملًا في الأداء ومشكلات تسابق بيانات في الشيفرة الموجودة، ما يستلزم مراجعة دقيقة وتعديلات محتملة. واعتمادًا على الحالات المحددة، قد تُكتشف هذه المشكلات في الوقت المناسب أو لا.</p>
<p>تخفض التغييرات الدلالية المُدخَلة في Go 1.22 معيار الحفاظ على التوافق العكسي بشكل كبير. وهذه بداية سيئة.</p>
<p>لقد عبّرت عن آرائي في التعليقات التالية:</p>
<ul>
<li><a href="https://github.com/golang/go/issues/60078#issuecomment-1541407014">https://github.com/golang/go/issues/60078#issuecomment-1541407014</a></li>
<li><a href="https://github.com/golang/go/issues/60078#issuecomment-1544324607">https://github.com/golang/go/issues/60078#issuecomment-1544324607</a></li>
<li><a href="https://github.com/golang/go/issues/60078#issuecomment-1547130632">https://github.com/golang/go/issues/60078#issuecomment-1547130632</a></li>
<li><a href="https://github.com/golang/go/issues/60078#issuecomment-1558730767">https://github.com/golang/go/issues/60078#issuecomment-1558730767</a></li>
</ul>
<p>لكن واضعي المقترح (بعض أعضاء فريق Go الأساسي) تجاهلوها تمامًا وقرروا المضي قدمًا في التغيير الدلالي لحلقات <code>for;;</code> على أي حال.</p>
<p>ما حدث قد حدث. وفي الختام، آمل أن يساعدك هذا المقال في كتابة شيفرة Go احترافية واستخدام مكتبات Go بشكل صحيح في عصر Go 1.22+.</p>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتثبيت إصدارات متعايشة من سلسلة أدوات Go واستخدامها بانسجام. ↩︎</li>
</ol>
`,l={slug:s,group:n,title:a,headings:p,html:o};export{l as default,n as group,p as headings,o as html,s as slug,a as title};
