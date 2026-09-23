const s="function",n="fundamentals",a="الدوال في Go",p=[{depth:2,id:"توقيعات-الدوال-وأنواع-الدوال",text:"توقيعات الدوال وأنواع الدوال"},{depth:3,id:"الوسائط-المتغيرة-وأنواع-الدوال-المتغيرة-الوسائط",text:"الوسائط المتغيرة وأنواع الدوال المتغيرة الوسائط"},{depth:3,id:"أنواع-الدوال-أنواع-غير-قابلة-للمقارنة",text:"أنواع الدوال أنواع غير قابلة للمقارنة"},{depth:2,id:"النماذج-الأولية-للدوال",text:"+++ النماذج الأولية للدوال"},{depth:2,id:"تعريفات-الدوال-المتغيرة-الوسائط-واستدعاءات-الدوال-المتغيرة-الوسائط",text:"تعريفات الدوال المتغيرة الوسائط واستدعاءات الدوال المتغيرة الوسائط"},{depth:3,id:"تعريفات-الدوال-المتغيرة-الوسائط",text:"تعريفات الدوال المتغيرة الوسائط"},{depth:3,id:"استدعاءات-الدوال-المتغيرة-الوسائط",text:"استدعاءات الدوال المتغيرة الوسائط"},{depth:2,id:"المزيد-عن-تعريفات-الدوال-واستدعاءاتها",text:"المزيد عن تعريفات الدوال واستدعاءاتها"},{depth:3,id:"دوال-يمكن-تكرار-أسماءها",text:"دوال يمكن تكرار أسماءها"},{depth:3,id:"بعض-استدعاءات-الدوال-تقيم-في-وقت-التصريف",text:"بعض استدعاءات الدوال تُقيَّم في وقت التصريف"},{depth:3,id:"جميع-معطيات-الدوال-تمرر-بالنسخ",text:"جميع معطيات الدوال تُمرَّر بالنسخ"},{depth:3,id:"تعريفات-الدوال-بدون-أجسام",text:"تعريفات الدوال بدون أجسام"},{depth:3,id:"بعض-الدوال-ذات-النتائج-لا-يشترط-أن-ترجع",text:"بعض الدوال ذات النتائج لا يُشترط أن تُرجِع"},{depth:3,id:"يمكن-إهمال-نتائج-استدعاءات-الدوال-المخصصة-بخلاف-استدعاءات-بعض-الدوال-المدمجة",text:"يمكن إهمال نتائج استدعاءات الدوال المخصّصة، بخلاف استدعاءات بعض الدوال المدمجة"},{depth:3,id:"استخدام-استدعاءات-الدوال-كتعبيرات",text:"استخدام استدعاءات الدوال كتعبيرات"},{depth:2,id:"قيم-الدوال",text:"قيم الدوال"},{depth:2,id:"التنقل-عبر-الدوال-منذ-go-123",text:"التنقل عبر الدوال (منذ Go 1.23)"}],l=`<p>سُبِق أن شُرحت <a href="/article/fundamentals/function-declarations-and-calls">تعريفات الدوال واستدعاءاتها</a>. وستتناول هذه المقالة المزيد من المفاهيم والتفاصيل المتعلقة بالدوال في Go.</p>
<p>في الواقع، الدوال أحد أنواع المواطنين من الدرجة الأولى (first-class citizen) في Go. بعبارة أخرى، يمكننا استخدام الدوال كقيم. ورغم أن Go لغة ساكنة (static language)، فإن دوال Go مرنة جدًا. ويشبه الإحساس باستخدام دوال Go كثيرًا الإحساس باستخدام العديد من اللغات الديناميكية.</p>
<p>هناك بعض الدوال المدمجة في Go. وهذه الدوال موثّقة في حزمتَي الشيفرة القياسيتين <a href="https://docs.go101.org/std/pkg/builtin.html"><code>builtin</code></a> و<a href="https://docs.go101.org/std/pkg/unsafe.html"><code>unsafe</code></a>. وتختلف الدوال المدمجة عن الدوال المخصّصة في عدة نواحٍ. وستُذكر هذه الفروق أدناه.</p>
<h2 id="توقيعات-الدوال-وأنواع-الدوال">توقيعات الدوال وأنواع الدوال</h2>
<p>تتكوّن القيمة الحرفية لنوع الدالة من الكلمة المفتاحية <code>func</code> وقيمة حرفية لتوقيع دالة. ويتكوّن توقيع الدالة من قائمتَي أنواع: إحداهما قائمة أنواع وسائط الإدخال، والأخرى قائمة أنواع نتائج الإخراج. ويمكن أن تظهر أسماء الوسائط والنتائج في القيم الحرفية لأنواع الدوال والتوقيعات، لكن الأسماء ليست مهمة.</p>
<p>عمليًا، يمكن أن تظهر الكلمة المفتاحية <code>func</code> في القيم الحرفية للتوقيعات أو لا تظهر. ولهذا السبب، يمكننا اعتبار نوع الدالة وتوقيع الدالة المفهوم نفسه.</p>
<p>إليك قيمة حرفية لنوع دالة:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>, c <span class="hljs-type">string</span>)</span></span> (x <span class="hljs-type">int</span>, y <span class="hljs-type">int</span>, z <span class="hljs-type">bool</span>)
</code></pre>
<p>تعلّمنا من مقالة <a href="/article/fundamentals/function-declarations-and-calls">تعريفات الدوال واستدعاءات الدوال</a> أنه يمكن تعريف وسائط ونتائج متتالية من النوع نفسه معًا. لذا فإن القيمة الحرفية أعلاه مكافئة لـ</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b, c <span class="hljs-type">string</span>)</span></span> (x, y <span class="hljs-type">int</span>, z <span class="hljs-type">bool</span>)
</code></pre>
<p>وبما أن أسماء الوسائط وأسماء النتائج ليست مهمة في القيم الحرفية (طالما لا توجد أسماء غير فارغة مكرّرة)، فإن القيم أعلاه مكافئة للقيمة التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x <span class="hljs-type">int</span>, y, z <span class="hljs-type">string</span>)</span></span> (a, b <span class="hljs-type">int</span>, c <span class="hljs-type">bool</span>)
</code></pre>
<p>يمكن أن تكون أسماء المتغيرات (الوسائط والنتائج) المعرّف الفارغ <code>_</code>. والقيم أعلاه مكافئة للقيمة التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(_ <span class="hljs-type">int</span>, _, _ <span class="hljs-type">string</span>)</span></span> (_, _ <span class="hljs-type">int</span>, _ <span class="hljs-type">bool</span>)
</code></pre>
<p>يجب أن تكون أسماء الوسائط إما كلها موجودة أو كلها غائبة (مجهولة). وتنطبق القاعدة نفسها على أسماء النتائج. والقيم أعلاه مكافئة للقيم التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(<span class="hljs-type">int</span>, <span class="hljs-type">string</span>, <span class="hljs-type">string</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>, <span class="hljs-type">bool</span>) <span class="hljs-comment">// الصيغة القياسية</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>, c <span class="hljs-type">string</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>, <span class="hljs-type">bool</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x <span class="hljs-type">int</span>, _ <span class="hljs-type">string</span>, z <span class="hljs-type">string</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>, <span class="hljs-type">bool</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(<span class="hljs-type">int</span>, <span class="hljs-type">string</span>, <span class="hljs-type">string</span>)</span></span> (x <span class="hljs-type">int</span>, y <span class="hljs-type">int</span>, z <span class="hljs-type">bool</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(<span class="hljs-type">int</span>, <span class="hljs-type">string</span>, <span class="hljs-type">string</span>)</span></span> (a <span class="hljs-type">int</span>, b <span class="hljs-type">int</span>, _ <span class="hljs-type">bool</span>)
</code></pre>
<p>تدل جميع القيم الحرفية لأنواع الدوال أعلاه على نوع الدالة نفسه (غير المسمّى).</p>
<p>يجب حصر كل قائمة وسائط بين <code>()</code> في القيمة الحرفية، حتى لو كانت قائمة الوسائط فارغة. وإذا كانت قائمة نتائج نوع دالة فارغة، فيمكن حذفها من القيمة الحرفية لنوع الدالة. وعندما تحتوي قائمة النتائج على نتيجة واحدة على الأكثر، فلا حاجة إلى حصر قائمة النتائج بين <code>()</code> إذا كانت القيمة الحرفية لقائمة النتائج لا تحتوي على أسماء نتائج.</p>
<pre><code class="language-go">
<span class="hljs-comment">// أنواع الدوال الثلاثة التالية متطابقة.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> (x <span class="hljs-type">int</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> (<span class="hljs-type">int</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> <span class="hljs-type">int</span>

<span class="hljs-comment">// نوعا الدالة التاليان متطابقان.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>)</span></span> ()
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>)</span></span>
</code></pre>
<h3 id="الوسائط-المتغيرة-وأنواع-الدوال-المتغيرة-الوسائط">الوسائط المتغيرة وأنواع الدوال المتغيرة الوسائط</h3>
<p>يمكن أن يكون الوسيط الأخير في الدالة وسيطًا متغيرًا (variadic parameter). ويمكن أن يكون لكل دالة وسيط متغير واحد على الأكثر. ونوع الوسيط المتغير هو دائمًا نوع شريحة. وللإشارة إلى أن الوسيط الأخير متغير، يكفي أن تسبق نوع عنصره في نوعه (الشريحة) بثلاث نقاط <code>...</code> في تعريفه. مثال:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(values ...<span class="hljs-type">int64</span>)</span></span> (sum <span class="hljs-type">int64</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(sep <span class="hljs-type">string</span>, tokens ...<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">string</span>
</code></pre>
<p>يمكن تسمية نوع الدالة الذي يحتوي على وسيط متغير نوع دالة متغيرة الوسائط. ونوع الدالة المتغيرة الوسائط ونوع الدالة غير المتغيرة الوسائط ليسا متطابقين إطلاقًا.</p>
<p>ستُعرض بعض الأمثلة على الدوال المتغيرة الوسائط في قسم أدناه.</p>
<h3 id="أنواع-الدوال-أنواع-غير-قابلة-للمقارنة">أنواع الدوال أنواع غير قابلة للمقارنة</h3>
<p>ذُكر <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">عدة مرات</a> في Go 101 أن أنواع الدوال أنواع غير قابلة للمقارنة. لكن، مثل قيم الخرائط والشرائح، يمكن مقارنة قيم الدوال بالمعرّف <code>nil</code> العاري غير المنمَّط. (ستُشرح قيم الدوال في القسم الأخير من هذه المقالة.)</p>
<p>وبما أن أنواع الدوال أنواع غير قابلة للمقارنة، فلا يمكن استخدامها كأنواع مفاتيح أنواع الخرائط.</p>
<h2 id="النماذج-الأولية-للدوال">+++ النماذج الأولية للدوال</h2>
<p>يتكوّن النموذج الأولي للدالة (function prototype) من اسم دالة ونوع دالة (أو توقيع). وتتكوّن قيمته الحرفية من الكلمة المفتاحية <code>func</code> واسم دالة والقيمة الحرفية لتوقيع دالة.</p>
<p>مثال على قيمة حرفية لنموذج أولي لدالة:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Double</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (result <span class="hljs-type">int</span>)
</code></pre>
<p>بعبارة أخرى، النموذج الأولي للدالة هو تعريف دالة بدون جزء الجسم. ويتكوّن تعريف الدالة من نموذج أولي للدالة وجسم للدالة.</p>
<h2 id="تعريفات-الدوال-المتغيرة-الوسائط-واستدعاءات-الدوال-المتغيرة-الوسائط">تعريفات الدوال المتغيرة الوسائط واستدعاءات الدوال المتغيرة الوسائط</h2>
<p>شُرحت تعريفات الدوال واستدعاءاتها العامة في <a href="/article/fundamentals/function-declarations-and-calls">تعريفات الدوال واستدعاءات الدوال</a>. وهنا نقدّم كيفية تعريف الدوال المتغيرة الوسائط واستدعائها.</p>
<h3 id="تعريفات-الدوال-المتغيرة-الوسائط">تعريفات الدوال المتغيرة الوسائط</h3>
<p>تعريفات الدوال المتغيرة الوسائط مشابهة لتعريفات الدوال العامة. والفرق هو أن الوسيط الأخير في الدالة المتغيرة الوسائط يجب أن يكون وسيطًا متغيرًا. لاحظ أن الوسيط المتغير في الدالة المتغيرة الوسائط سيُعامَل كشريحة داخل جسم الدالة المتغيرة الوسائط.</p>
<pre><code class="language-go">
<span class="hljs-comment">// اجمع الأعداد المُدخَلة وأرجِع مجموعها.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Sum</span><span class="hljs-params">(values ...<span class="hljs-type">int64</span>)</span></span> (sum <span class="hljs-type">int64</span>) {
	<span class="hljs-comment">// نوع values هو []int64.</span>
	sum = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> values {
		sum += v
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-comment">// دالة غير كفؤة لدمج النصوص.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Concat</span><span class="hljs-params">(sep <span class="hljs-type">string</span>, tokens ...<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-comment">// نوع tokens هو []string.</span>
	r := <span class="hljs-string">&quot;&quot;</span>
	<span class="hljs-keyword">for</span> i, t := <span class="hljs-keyword">range</span> tokens {
		<span class="hljs-keyword">if</span> i != <span class="hljs-number">0</span> {
			r += sep
		}
		r += t
	}
	<span class="hljs-keyword">return</span> r
}
</code></pre>
<p>من تعريفي الدالة المتغيرة الوسائط أعلاه، نجد أنه إذا عُرّف وسيط متغير بجزء النوع <code>...T</code>، فإن نوع الوسيط هو <code>[]T</code> في الواقع.</p>
<p>في الواقع، الدوال <code>Print</code> و<code>Println</code> و<code>Printf</code> في حزمة <code>fmt</code> القياسية كلها دوال متغيرة الوسائط.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Print</span><span class="hljs-params">(a ...<span class="hljs-keyword">interface</span>{})</span></span> (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Printf</span><span class="hljs-params">(format <span class="hljs-type">string</span>, a ...<span class="hljs-keyword">interface</span>{})</span></span> (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Println</span><span class="hljs-params">(a ...<span class="hljs-keyword">interface</span>{})</span></span> (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
</code></pre>
<p>أنواع الوسائط المتغيرة في الدوال الثلاث كلها <code>[]interface{}</code>، ونوع عنصرها <code>interface{}</code> هو نوع واجهة. وستُشرح أنواع الواجهات وقيمها في <a href="/article/fundamentals/interface">الواجهات في Go</a> لاحقًا.</p>
<h3 id="استدعاءات-الدوال-المتغيرة-الوسائط">استدعاءات الدوال المتغيرة الوسائط</h3>
<p>هناك طريقتان لتمرير المعطيات إلى وسيط متغير من النوع <code>[]T</code>:</p>
<ol>
<li>تمرير قيمة شريحة كمعطى وحيد. ويجب أن تكون الشريحة قابلة للإسناد إلى قيم من النوع <code>[]T</code>، ويجب أن تتبع الشريحة ثلاث نقاط <code>...</code>. وتُسمّى الشريحة المُمرَّرة معطى متغيرًا.</li>
<li>تمرير صفر أو أكثر من المعطيات القابلة للإسناد إلى قيم من النوع <code>T</code>. وستُنسخ هذه المعطيات (أو تُحوَّل) لتصبح عناصر لقيمة شريحة جديدة مُخصَّصة من النوع <code>[]T</code>، ثم تُمرَّر الشريحة الجديدة المُخصَّصة إلى الوسيط المتغير.</li>
</ol>
<p>لاحظ أنه لا يمكن خلط الطريقتين في استدعاء الدالة المتغيرة الوسائط نفسه.</p>
<p>برنامج مثال يستخدم بعض استدعاءات الدوال المتغيرة الوسائط:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Sum</span><span class="hljs-params">(values ...<span class="hljs-type">int64</span>)</span></span> (sum <span class="hljs-type">int64</span>) {
	sum = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> values {
		sum += v
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a0 := Sum()
	a1 := Sum(<span class="hljs-number">2</span>)
	a3 := Sum(<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>)
	<span class="hljs-comment">// الأسطر الثلاثة أعلاه مكافئة</span>
	<span class="hljs-comment">// للأسطر الثلاثة التالية على التوالي.</span>
	b0 := Sum([]<span class="hljs-type">int64</span>{}...) <span class="hljs-comment">// &lt;=&gt; Sum(nil...)</span>
	b1 := Sum([]<span class="hljs-type">int64</span>{<span class="hljs-number">2</span>}...)
	b3 := Sum([]<span class="hljs-type">int64</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>}...)
	fmt.Println(a0, a1, a3) <span class="hljs-comment">// 0 2 10</span>
	fmt.Println(b0, b1, b3) <span class="hljs-comment">// 0 2 10</span>
}
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Concat</span><span class="hljs-params">(sep <span class="hljs-type">string</span>, tokens ...<span class="hljs-type">string</span>)</span></span> (r <span class="hljs-type">string</span>) {
	<span class="hljs-keyword">for</span> i, t := <span class="hljs-keyword">range</span> tokens {
		<span class="hljs-keyword">if</span> i != <span class="hljs-number">0</span> {
			r += sep
		}
		r += t
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	tokens := []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-string">&quot;Rust&quot;</span>}
	<span class="hljs-comment">// الطريقة 1</span>
	langsA := Concat(<span class="hljs-string">&quot;,&quot;</span>, tokens...)
	<span class="hljs-comment">// الطريقة 2</span>
	langsB := Concat(<span class="hljs-string">&quot;,&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>,<span class="hljs-string">&quot;Rust&quot;</span>)
	fmt.Println(langsA == langsB) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>لا يُصرَّف المثال التالي، لأن طريقتي استدعاء الدوال المتغيرة الوسائط مختلطتان.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// راجع الأمثلة أعلاه لمعرفة التعريفين</span>
<span class="hljs-comment">// الكاملين للدالتين التاليتين.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Sum</span><span class="hljs-params">(values ...<span class="hljs-type">int64</span>)</span></span> (sum <span class="hljs-type">int64</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Concat</span><span class="hljs-params">(sep <span class="hljs-type">string</span>, tokens ...<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">string</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// يفشل السطران التاليان في التصريف،</span>
	<span class="hljs-comment">// للخطأ نفسه:</span>
	<span class="hljs-comment">// عدد كبير جدًا من المعطيات في الاستدعاء.</span>
	_ = Sum(<span class="hljs-number">2</span>, []<span class="hljs-type">int64</span>{<span class="hljs-number">3</span>, <span class="hljs-number">5</span>}...)
	_ = Concat(<span class="hljs-string">&quot;,&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>, []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-string">&quot;Rust&quot;</span>}...)
}
</code></pre>
<h2 id="المزيد-عن-تعريفات-الدوال-واستدعاءاتها">المزيد عن تعريفات الدوال واستدعاءاتها</h2>
<h3 id="دوال-يمكن-تكرار-أسماءها">دوال يمكن تكرار أسماءها</h3>
<p>عمومًا، لا يمكن تكرار أسماء الدوال المعرَّفة في حزمة الشيفرة نفسها. لكن هناك استثناءان.</p>
<ol>
<li>الاستثناء الأول هو أنه يمكن لكل حزمة شيفرة تعريف عدة دوال <a href="/article/fundamentals/packages-and-imports#init">بالاسم نفسه <code>init</code> والنوع نفسه <code>func ()</code></a>.</li>
<li>والاستثناء الآخر هو أنه يمكن تعريف عدة دوال بأسماء هي المعرّف الفارغ <code>_</code>، وفي هذه الحالات لا يمكن أبدًا استدعاء الدوال المعرَّفة.</li>
</ol>
<h3 id="بعض-استدعاءات-الدوال-تقيم-في-وقت-التصريف">بعض استدعاءات الدوال تُقيَّم في وقت التصريف</h3>
<p>تُقيَّم معظم استدعاءات الدوال في وقت التشغيل. لكن استدعاءات دوال حزمة <code>unsafe</code> القياسية تُقيَّم دائمًا في وقت التصريف. واستدعاءات بعض الدوال المدمجة الأخرى، مثل <code>len</code> و<code>cap</code>، <a href="/article/fundamentals/summaries#compile-time-evaluation">قد تُقيَّم إما في وقت التصريف أو في وقت التشغيل</a>، حسب المعطيات المُمرَّرة. ويمكن إسناد نتائج استدعاءات الدوال المُقيَّمة في وقت التصريف إلى ثوابت.</p>
<h3 id="جميع-معطيات-الدوال-تمرر-بالنسخ">جميع معطيات الدوال تُمرَّر بالنسخ</h3>
<p>لنكرّرها مرة أخرى: مثل جميع إسنادات القيم في Go، تُمرَّر جميع معطيات الدوال في Go بالنسخ. وعند نسخ قيمة، <a href="/article/fundamentals/value-part#about-value-copy">يُنسخ جزءها المباشر فقط</a> (أي نسخ سطحي).</p>
<h3 id="تعريفات-الدوال-بدون-أجسام">تعريفات الدوال بدون أجسام</h3>
<p>يمكننا تنفيذ دالة في <a href="https://golang.org/doc/asm">تجميع Go</a>. وتُخزَّن ملفات مصدر تجميع Go في ملفات <code>*.a</code>. ولا تزال الدالة المنفَّذة بتجميع Go بحاجة إلى تعريف في ملف <code>*.go</code>، لكن لا يُحتاج إلا إلى وجود النموذج الأولي للدالة. ويجب حذف جزء الجسم من تعريف الدالة في ملف <code>*.go</code>.</p>
<h3 id="بعض-الدوال-ذات-النتائج-لا-يشترط-أن-ترجع">بعض الدوال ذات النتائج لا يُشترط أن تُرجِع</h3>
<p>إذا كانت للدالة نتائج إرجاع، فيجب أن تكون الجملة الأخيرة في جسم تعريفها <a href="https://golang.org/ref/spec#Terminating_statements">جملة مُنهية</a>. وبالإضافة إلى الجملة المنيّة <code>return</code>، هناك أنواع أخرى من الجمل المنيّة. لذا لا يُشترط أن يحتوي جسم الدالة على جملة <code>return</code>. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	a:
	<span class="hljs-keyword">goto</span> a
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fb</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">for</span>{}
}
</code></pre>
<h3 id="يمكن-إهمال-نتائج-استدعاءات-الدوال-المخصصة-بخلاف-استدعاءات-بعض-الدوال-المدمجة">يمكن إهمال نتائج استدعاءات الدوال المخصّصة، بخلاف استدعاءات بعض الدوال المدمجة</h3>
<p>يمكن إهمال جميع نتائج الإرجاع لاستدعاء دالة مخصّصة معًا. أما نتائج الإرجاع لاستدعاءات الدوال المدمجة، باستثناء <code>recover</code> و<code>copy</code>، فلا يمكن إهمالها، رغم أنه يمكن تجاهلها بإسنادها إلى بعض المعرّفات الفارغة. واستدعاءات الدوال التي لا يمكن إهمال نتائجها لا يمكن استخدامها كاستدعاءات دوال مؤجَّلة أو استدعاءات goroutine.</p>
<h3 id="استخدام-استدعاءات-الدوال-كتعبيرات">استخدام استدعاءات الدوال كتعبيرات</h3>
<p>يمكن دائمًا استخدام استدعاء دالة ذات نتيجة إرجاع واحدة كقيمة أحادية. على سبيل المثال، يمكن تضمينه في استدعاء دالة آخر كمعطى، ويمكن أيضًا استخدامه كقيمة أحادية للظهور في أي تعبيرات وجمل أخرى.</p>
<p>إذا لم تُهمَل نتائج الإرجاع لاستدعاء دالة متعددة النتائج، فلا يمكن استخدام الاستدعاء كتعبير متعدد القيم إلا في حالتين.</p>
<ol>
<li>يمكن استخدام الاستدعاء في إسناد كقيم مصدر. لكن لا يمكن خلط الاستدعاء مع قيم مصدر أخرى في الإسناد.</li>
<li>يمكن تضمين الاستدعاء في استدعاء دالة آخر كمعطيات. لكن لا يمكن خلط الاستدعاء مع معطيات أخرى.</li>
</ol>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">HalfAndNegative</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">return</span> n/<span class="hljs-number">2</span>, -n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">AddSub</span><span class="hljs-params">(a, b <span class="hljs-type">int</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">return</span> a+b, a-b
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Dummy</span><span class="hljs-params">(values ...<span class="hljs-type">int</span>)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// تُصرَّف هذه الأسطر دون مشكلة.</span>
	AddSub(HalfAndNegative(<span class="hljs-number">6</span>))
	AddSub(AddSub(AddSub(<span class="hljs-number">7</span>, <span class="hljs-number">5</span>)))
	AddSub(AddSub(HalfAndNegative(<span class="hljs-number">6</span>)))
	Dummy(HalfAndNegative(<span class="hljs-number">6</span>))
	_, _ = AddSub(<span class="hljs-number">7</span>, <span class="hljs-number">5</span>)

	<span class="hljs-comment">// تفشل الأسطر التالية في التصريف.</span>
	<span class="hljs-comment">/*
	_, _, _ = 6, AddSub(7, 5)
	Dummy(AddSub(7, 5), 9)
	Dummy(AddSub(7, 5), HalfAndNegative(6))
	*/</span>
}
</code></pre>
<p>لاحظ أن <a href="/article/fundamentals/exceptions#nest-function-calls">بعض الدوال المدمجة تخالف عمومية</a> القواعد الموصوفة أعلاه، بالنسبة إلى مصرِّف Go القياسي.</p>
<h2 id="قيم-الدوال">قيم الدوال</h2>
<p>كما ذُكر أعلاه، أنواع الدوال أحد أنواع الأنواع في Go. وتُسمّى قيمة نوع الدالة قيمة دالة. وتُمثَّل القيم الصفرية لأنواع الدوال بالمعرّف <code>nil</code> المُعرَّف مسبقًا.</p>
<p>عندما نعرّف دالة مخصّصة، فإننا نعرّف في الواقع أيضًا قيمة دالة غير قابلة للتعديل. وتُعرَّف قيمة الدالة باسم الدالة. ويُمثَّل نوع قيمة الدالة كقيمة حرفية بحذف اسم الدالة من القيمة الحرفية للنموذج الأولي للدالة.</p>
<p>لاحظ أنه لا يمكن استخدام الدوال المدمجة كقيم. ولا يمكن أيضًا استخدام دوال <code>init</code> كقيم.</p>
<p>يمكن استدعاء أي قيمة دالة تمامًا كدالة معرَّفة. ومن الخطأ الفادح استدعاء دالة nil لبدء goroutine جديدة. والخطأ الفادح غير قابل للاستعادة وسيجعل البرنامج كله ينهار. أما في الحالات الأخرى، فسيُنتج استدعاء قيم الدوال nil حالات panic قابلة للاستعادة، بما في ذلك استدعاءات الدوال المؤجَّلة.</p>
<p>نعلم من مقالة <a href="/article/fundamentals/value-part">أجزاء القيمة</a> أن قيم الدوال غير nil قيم متعددة الأجزاء. وبعد إسناد قيمة دالة إلى أخرى، تتشارك الدالتان أجزاءها الكامنة نفسها. بعبارة أخرى، تمثّل الدالتان كائن الدالة الداخلي نفسه. وتأثير استدعاء الدالتين واحد.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Double</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> n + n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Apply</span><span class="hljs-params">(n <span class="hljs-type">int</span>, f <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span>) <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> f(n) <span class="hljs-comment">// نوع f هو &quot;func(int) int&quot;</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, Double) <span class="hljs-comment">// func(int) int</span>
	<span class="hljs-comment">// Double = nil // خطأ: Double غير قابل للتعديل.</span>

	<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> <span class="hljs-comment">// القيمة الافتراضية هي nil.</span>
	f = Double
	g := Apply <span class="hljs-comment">// دع المصرِّف يستنتج نوع g</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, g) <span class="hljs-comment">// func(int, func(int) int) int</span>

	fmt.Println(f(<span class="hljs-number">9</span>))         <span class="hljs-comment">// 18</span>
	fmt.Println(g(<span class="hljs-number">6</span>, Double)) <span class="hljs-comment">// 12</span>
	fmt.Println(Apply(<span class="hljs-number">6</span>, f))  <span class="hljs-comment">// 12</span>
}
</code></pre>
<p>في المثال أعلاه، <code>g(6, Double)</code> و<code>Apply(6, f)</code> متكافئان.</p>
<p>عمليًا، كثيرًا ما نُسند دوال مجهولة إلى متغيرات دوال، حتى نتمكن من استدعاء الدوال المجهولة عدة مرات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// تُرجِع هذه الدالة دالة (إغلاقًا).</span>
	isMultipleOfX := <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
			<span class="hljs-keyword">return</span> n%x == <span class="hljs-number">0</span>
		}
	}

	<span class="hljs-keyword">var</span> isMultipleOf3 = isMultipleOfX(<span class="hljs-number">3</span>)
	<span class="hljs-keyword">var</span> isMultipleOf5 = isMultipleOfX(<span class="hljs-number">5</span>)
	fmt.Println(isMultipleOf3(<span class="hljs-number">6</span>))  <span class="hljs-comment">// true</span>
	fmt.Println(isMultipleOf3(<span class="hljs-number">8</span>))  <span class="hljs-comment">// false</span>
	fmt.Println(isMultipleOf5(<span class="hljs-number">10</span>)) <span class="hljs-comment">// true</span>
	fmt.Println(isMultipleOf5(<span class="hljs-number">12</span>)) <span class="hljs-comment">// false</span>

	isMultipleOf15 := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
		<span class="hljs-keyword">return</span> isMultipleOf3(n) &amp;&amp; isMultipleOf5(n)
	}
	fmt.Println(isMultipleOf15(<span class="hljs-number">32</span>)) <span class="hljs-comment">// false</span>
	fmt.Println(isMultipleOf15(<span class="hljs-number">60</span>)) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>يمكن النظر إلى جميع الدوال في Go على أنها إغلاقات. وهذا سبب مهم من أسباب كون Go، كلغة ساكنة، مرنة بقدر كثير من لغات البرمجة النصية الديناميكية.</p>
<h2 id="التنقل-عبر-الدوال-منذ-go-123">التنقل عبر الدوال (منذ Go 1.23)</h2>
<p>منذ Go 1.23، يمكن التنقل بقيم أنواع الدوال التي تكون أنواعها الكامنة أيًا مما يلي باستخدام حلقات <code>for-range</code>.</p>
<pre><code class="language-go">
<span class="hljs-comment">// K وV نوعان ما.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(V)</span></span> <span class="hljs-type">bool</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(K, V)</span></span> <span class="hljs-type">bool</span>)
</code></pre>
<p>وتُسمّى هذه القيم المكرِّرات الدافعة (push iterators)، وغالبًا تُختصر إلى المكرِّرات.</p>
<p>عند استخدام حلقة <code>for-range</code> تعمل على قيمة دالة مكرِّر كهذه، ستُستدعى قيمة دالة المكرِّر (مرة واحدة) بدالة رد نداء <code>yield</code> مُنشأة ضمنيًا. وتُرجِع دالة رد النداء <code>yield</code> نتيجة <code>bool</code>. وعندما تُرجِع <code>false</code>، فلا ينبغي لدالة المكرِّر أن تستدعي الدالة <code>yield</code> بعد ذلك.</p>
<p>فيما يلي بعض الأمثلة التي تستخدم مثل هذه المكرِّرات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Loop3</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">if</span> (!yield()) {
		<span class="hljs-keyword">return</span>
	}
	<span class="hljs-keyword">if</span> (!yield()) {
		<span class="hljs-keyword">return</span>
	}
	yield()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">OneDigitNumbers</span><span class="hljs-params">(onValue <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> <span class="hljs-number">10</span> {
		<span class="hljs-keyword">if</span> (!onValue(i)) {
			<span class="hljs-keyword">return</span>
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SquareLessThan50</span><span class="hljs-params">(onKeyValue <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>, <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> <span class="hljs-number">8</span> {
		<span class="hljs-keyword">if</span> (!onKeyValue(i, i*i)) {
			<span class="hljs-keyword">return</span>
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> Loop3 {
		fmt.Print(n)
		n++
	}
	fmt.Println()
	<span class="hljs-comment">// المخرجات: 012</span>

	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> OneDigitNumbers {
		fmt.Print(i)
	}
	fmt.Println()
	<span class="hljs-comment">// المخرجات: 0123456789</span>

	<span class="hljs-keyword">for</span> i, ii := <span class="hljs-keyword">range</span> SquareLessThan50 {
		fmt.Printf(<span class="hljs-string">&quot;%v:%v &quot;</span>, i, ii)
	}
	fmt.Println()
	<span class="hljs-comment">// المخرجات: 0:0 1:1 2:4 3:9 4:16 5:25 6:36 7:49</span>
}
</code></pre>
<p>بالنسبة إلى الحالات المحددة المعروضة في المثال أعلاه، فإن حلقات <code>for-range</code> مكافئة لاستدعاءات الدوال التالية، على التوالي.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n = <span class="hljs-number">0</span>
	Loop3(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
		fmt.Print(n)
		n++
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	})
	fmt.Println()

	OneDigitNumbers(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(i <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
		fmt.Print(i)
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	})
	fmt.Println()

	SquareLessThan50(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(i, ii <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
		fmt.Printf(<span class="hljs-string">&quot;%v:%v &quot;</span>, i, ii)
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	})
	fmt.Println()
}
</code></pre>
<p>لكن، يُرجى ملاحظة أنه في بعض الحالات الأخرى، قد لا تصح هذه المكافأة.</p>
<p>يُرجى قراءة <a href="https://go.dev/blog/range-functions">مقالة المدونة الرسمية هذه</a> و<a href="/article/blog/2025-03-15-some-facts-about-iterators">هذه المقالة</a> لمعرفة المزيد عن المكرِّرات في Go.</p>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
