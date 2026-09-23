const s="function-declarations-and-calls",n="fundamentals",a="تعريفات الدوال واستدعاءات الدوال",p=[{depth:2,id:"تعريفات-الدوال",text:"تعريفات الدوال"},{depth:2,id:"استدعاءات-الدوال",text:"استدعاءات الدوال"},{depth:2,id:"مرحلة-خروج-أو-إرجاع-استدعاء-الدالة",text:"مرحلة خروج (أو إرجاع) استدعاء الدالة"},{depth:2,id:"الدوال-المجهولة",text:"الدوال المجهولة"},{depth:2,id:"الدوال-المدمجة",text:"الدوال المدمجة"},{depth:2,id:"المزيد-عن-الدوال",text:"المزيد عن الدوال"}],l=`<p>باستثناء عمليات المعاملات التي قُدّمت في المقالة السابقة، تُعدّ عمليات الدوال نوعًا آخر من العمليات الشائعة في البرمجة. وكثيرًا ما تُسمّى عمليات الدوال استدعاءات الدوال (function calls). ستقدّم هذه المقالة كيفية تعريف الدوال واستدعائها.</p>
<h2 id="تعريفات-الدوال">تعريفات الدوال</h2>
<p>لننظر إلى تعريف دالة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SquaresOfSumAndDiff</span><span class="hljs-params">(a <span class="hljs-type">int64</span>, b <span class="hljs-type">int64</span>)</span></span> (s <span class="hljs-type">int64</span>, d <span class="hljs-type">int64</span>) {
	x, y := a + b, a - b
	s = x * x
	d = y * y
	<span class="hljs-keyword">return</span> <span class="hljs-comment">// &lt;=&gt; return s, d</span>
}
</code></pre>
<p>يمكننا أن نجد أن تعريف الدالة يتكوّن من عدة أجزاء. ومن اليسار إلى اليمين:</p>
<ol>
<li>الجزء الأول هو الكلمة المفتاحية <code>func</code>.</li>
<li>الجزء التالي هو اسم الدالة، ويجب أن يكون معرّفًا. اسم الدالة هنا هو <code>SquareOfSumAndDiff</code>.</li>
<li>الجزء الثالث هو قائمة تعريف وسائط الإدخال، وهي محصورة بين زوج من <code>()</code>.</li>
<li>الجزء الرابع هو قائمة تعريف النتائج المُخرَجة (أو المُرجَعة). يمكن لدوال Go إرجاع عدة نتائج. في هذا المثال المحدد، قائمة تعريف النتائج محصورة أيضًا بين زوج من <code>()</code>. لكن إذا كانت القائمة فارغة أو كانت مكوّنة من تعريف نتيجة مجهولة واحد فقط، فإن زوج <code>()</code> في قائمة تعريف النتائج يكون اختياريًا (انظر أدناه للتفاصيل).</li>
<li>الجزء الأخير هو جسم الدالة، وهو محصور بين زوج من <code>{}</code>. وداخل جسم الدالة، تُستخدم الكلمة المفتاحية <code>return</code> لإنهاء تدفق التنفيذ الأمامي الطبيعي والدخول في مرحلة الخروج (انظر القسم الذي يلي القسم التالي) لاستدعاء الدالة.</li>
</ol>
<p>في المثال أعلاه، يتكوّن تعريف كل وسيط ونتيجة من اسم ونوع (يأتي النوع بعد الاسم). ويمكننا النظر إلى تعريفات الوسائط والنتائج على أنها تعريفات متغيرات قياسية بدون الكلمة المفتاحية <code>var</code>. للدالة المعرَّفة أعلاه وسيطان، <code>a</code> و<code>b</code>، ونتيجتان، <code>s</code> و<code>d</code>. وجميع أنواع الوسائط والنتائج هي <code>int64</code>. وتُعامَل الوسائط والنتائج كمتغيرات محلية داخل أجسام دوالها المقابلة.</p>
<p>يمكن أن تكون الأسماء في قائمة تعريف النتائج في تعريف الدالة موجودة أو غائبة كلها معًا. وكلا الحالتين شائعة الاستخدام عمليًا. وإذا عُرّفت نتيجة باسم، فتُسمّى نتيجة مسمّاة، وإلا فتُسمّى نتيجة مجهولة (anonymous).</p>
<p>عندما تكون جميع النتائج في تعريف الدالة مجهولة، يجب أن تتبع الكلمة المفتاحية <code>return</code> داخل جسم الدالة المقابل سلسلة من قيم الإرجاع، يقابل كل منها تعريف نتيجة في تعريف الدالة. على سبيل المثال، تعريف الدالة التالي مكافئ للتعريف أعلاه.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SquaresOfSumAndDiff</span><span class="hljs-params">(a <span class="hljs-type">int64</span>, b <span class="hljs-type">int64</span>)</span></span> (<span class="hljs-type">int64</span>, <span class="hljs-type">int64</span>) {
	<span class="hljs-keyword">return</span> (a+b) * (a+b), (a-b) * (a-b)
}
</code></pre>
<p>في الواقع، إذا لم تُستخدم جميع الوسائط إطلاقًا داخل جسم الدالة المقابل، فيمكن أيضًا حذف الأسماء في قائمة تعريف الوسائط في تعريف الدالة كلها معًا. ومع ذلك، نادرًا ما تُستخدم الوسائط المجهولة عمليًا.</p>
<p>رغم أنه يبدو أن متغيرات الوسائط والنتائج معرَّفة خارج جسم تعريف الدالة، فإنها تُعتبر متغيرات محلية عامة داخل جسم الدالة. والفرق هو أن المتغيرات المحلية ذات الأسماء غير الفارغة المعرَّفة داخل جسم الدالة يجب أن تُستخدم دائمًا في جسم الدالة. ولا يمكن تكرار الأسماء غير الفارغة للمتغيرات المحلية في المستوى الأعلى والوسائط والنتائج في تعريف الدالة.</p>
<p>لا تدعم Go قيم الوسائط الافتراضية. والقيمة الأولية لكل نتيجة هي القيمة الصفرية لنوعها. على سبيل المثال، ستطبع الدالة التالية (وتُرجع) دائمًا <code>0 false</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> (x <span class="hljs-type">int</span>, y <span class="hljs-type">bool</span>) {
	<span class="hljs-built_in">println</span>(x, y) <span class="hljs-comment">// 0 false</span>
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>إذا كانت أجزاء النوع لبعض الوسائط المتتالية في قائمة تعريف الوسائط متطابقة، فيمكن لهذه الوسائط أن تشترك في جزء النوع نفسه في قائمة تعريف الوسائط. وينطبق الأمر نفسه على قوائم تعريف النتائج. على سبيل المثال، تعريفا الدالة أعلاه باسم <code>SquaresOfSumAndDiff</code> مكافئان لـ</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SquaresOfSumAndDiff</span><span class="hljs-params">(a, b <span class="hljs-type">int64</span>)</span></span> (s, d <span class="hljs-type">int64</span>) {
	<span class="hljs-keyword">return</span> (a+b) * (a+b), (a-b) * (a-b)
	<span class="hljs-comment">// السطر أعلاه مكافئ</span>
	<span class="hljs-comment">// للسطر التالي.</span>
	<span class="hljs-comment">/*
	s = (a+b) * (a+b); d = (a-b) * (a-b); return
	*/</span>
}
</code></pre>
<p>لاحظ أنه حتى لو كانت النتيجتان مسمّاتين، يمكن أن تتبع الكلمة المفتاحية <code>return</code> قيم إرجاع.</p>
<p>إذا كانت قائمة تعريف النتائج في تعريف الدالة تحتوي على تعريف نتيجة مجهولة واحد فقط، فلا حاجة إلى حصر قائمة تعريف النتائج بين <code>()</code>. وإذا لم يكن لتعريف الدالة أي نتائج مُرجَعة، فيمكن حذف جزء قائمة تعريف النتائج كليًا. أما جزء قائمة تعريف الوسائط فلا يمكن حذفه أبدًا، حتى لو كان عدد وسائط الدالة المعرَّفة صفرًا.</p>
<p>إليك المزيد من أمثلة تعريف الدوال.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CompareLower4bits</span><span class="hljs-params">(m, n <span class="hljs-type">uint32</span>)</span></span> (r <span class="hljs-type">bool</span>) {
	r = m&amp;<span class="hljs-number">0xF</span> &gt; n&amp;<span class="hljs-number">0xF</span>
	<span class="hljs-keyword">return</span>
	<span class="hljs-comment">// السطران أعلاهما مكافئان</span>
	<span class="hljs-comment">// للسطر التالي.</span>
	<span class="hljs-comment">/*
	return m&amp;0xF &gt; n&amp;0xF
	*/</span>
}

<span class="hljs-comment">// ليس لهذه الدالة وسائط. تتكوّن</span>
<span class="hljs-comment">// قائمة تعريف النتائج من تعريف</span>
<span class="hljs-comment">// نتيجة مجهولة واحد فقط، لذا لا</span>
<span class="hljs-comment">// يُشترط حصرها بين ().</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">VersionString</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;go1.0&quot;</span>
}

<span class="hljs-comment">// ليس لهذه الدالة نتائج. وجميع</span>
<span class="hljs-comment">// وسائطها مجهولة، لأننا لا</span>
<span class="hljs-comment">// نهتم بها. قائمة تعريف النتائج</span>
<span class="hljs-comment">// فارغة (لذا حُذفت).</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doNothing</span><span class="hljs-params">(<span class="hljs-type">string</span>, <span class="hljs-type">int</span>)</span></span> {
}
</code></pre>
<p>من الحقائق التي تعلمناها من المقالات السابقة في Go 101 أن دالة الدخول <code>main</code> في كل برنامج Go معرَّفة بدون وسائط ونتائج.</p>
<p>لاحظ أن الدوال يجب أن تُعرَّف مباشرة على مستوى الحزمة. بعبارة أخرى، لا يمكن تعريف دالة داخل جسم دالة أخرى. وفي قسم لاحق، سنتعلم أنه يمكننا تعريف دوال مجهولة داخل أجسام دوال أخرى. لكن الدوال المجهولة ليست تعريفات دوال.</p>
<h2 id="استدعاءات-الدوال">استدعاءات الدوال</h2>
<p>يمكن استدعاء دالة معرَّفة عبر اسمها مضافًا إليه قائمة معطيات. ويجب أن تكون قائمة المعطيات محصورة بين <code>()</code>. وكثيرًا ما نسمّي هذا تمرير المعطيات (argument passing) (أو تمرير الوسائط، parameter passing). ويقابل كل معطى أحادي القيمة وسيطًا واحدًا (ويُمرَّر إليه).</p>
<p>ملاحظة: تمرير المعطيات هو أيضًا إسنادات قيم.</p>
<p>لا يُشترط أن يكون نوع المعطى مطابقًا لنوع الوسيط المقابل. والشرط الوحيد في المعطى هو أن يكون <a href="/article/fundamentals/constants-and-variables#assignment">قابلًا للإسناد</a> (أي قابلًا للتحويل ضمنيًا) إلى نوع الوسيط المقابل.</p>
<p>إذا كان للدالة نتائج مُرجَعة، فإن كل استدعاء لها يُعتبر تعبيرًا. وإذا كانت تُرجع عدة نتائج، فإن كل استدعاء لها يُعتبر تعبيرًا متعدد القيم. ويمكن إسناد التعبير متعدد القيم إلى قائمة قيم وجهة بالعدد نفسه.</p>
<p>فيما يلي مثال كامل يوضّح كيفية استدعاء بعض الدوال المعرَّفة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SquaresOfSumAndDiff</span><span class="hljs-params">(a <span class="hljs-type">int64</span>, b <span class="hljs-type">int64</span>)</span></span> (<span class="hljs-type">int64</span>, <span class="hljs-type">int64</span>) {
	<span class="hljs-keyword">return</span> (a+b) * (a+b), (a-b) * (a-b)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CompareLower4bits</span><span class="hljs-params">(m, n <span class="hljs-type">uint32</span>)</span></span> (r <span class="hljs-type">bool</span>) {
	r = m&amp;<span class="hljs-number">0xF</span> &gt; n&amp;<span class="hljs-number">0xF</span>
	<span class="hljs-keyword">return</span>
}

<span class="hljs-comment">// تهيئة متغير على مستوى الحزمة</span>
<span class="hljs-comment">// باستدعاء دالة.</span>
<span class="hljs-keyword">var</span> v = VersionString()

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(v) <span class="hljs-comment">// v1.0</span>
	x, y := SquaresOfSumAndDiff(<span class="hljs-number">3</span>, <span class="hljs-number">6</span>)
	<span class="hljs-built_in">println</span>(x, y) <span class="hljs-comment">// 81 9</span>
	b := CompareLower4bits(<span class="hljs-type">uint32</span>(x), <span class="hljs-type">uint32</span>(y))
	<span class="hljs-built_in">println</span>(b) <span class="hljs-comment">// false</span>
	<span class="hljs-comment">// يُستنتج &quot;Go&quot; كنص،</span>
	<span class="hljs-comment">// ويُستنتج 1 كـ int32.</span>
	doNothing(<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-number">1</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">VersionString</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;v1.0&quot;</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doNothing</span><span class="hljs-params">(<span class="hljs-type">string</span>, <span class="hljs-type">int32</span>)</span></span> {
}
</code></pre>
<p>من المثال أعلاه، نتعلم أنه يمكن تعريف الدالة إما قبل أي من استدعاءاتها أو بعده.</p>
<p>يمكن تأجيل استدعاءات الدوال أو تشغيلها في goroutines جديدة (خيوط خضراء) في Go. اقرأ <a href="/article/fundamentals/control-flows-more">مقالة لاحقة</a> للتفاصيل.</p>
<h2 id="مرحلة-خروج-أو-إرجاع-استدعاء-الدالة">مرحلة خروج (أو إرجاع) استدعاء الدالة</h2>
<p>في Go، بالإضافة إلى مرحلة التنفيذ الأمامي الطبيعية، قد يمرّ استدعاء الدالة بمرحلة خروج (تُسمّى أيضًا مرحلة الإرجاع). وتبدأ مرحلة خروج استدعاء الدالة عند إرجاع الدالة المستدعاة. بعبارة أخرى، عند إرجاع استدعاء دالة، من الممكن أنه لم يخرج بعد.</p>
<p>يمكن العثور على شروح أكثر تفصيلًا لمراحل خروج استدعاءات الدوال في <a href="/article/fundamentals/panic-and-recover-more#exiting-phase">هذه المقالة</a>.</p>
<h2 id="الدوال-المجهولة">الدوال المجهولة</h2>
<p>تدعم Go الدوال المجهولة. وتعريف الدالة المجهولة يكاد يكون مطابقًا لتعريف الدالة، باستثناء عدم وجود جزء اسم الدالة في تعريف الدالة المجهولة.</p>
<p>يمكن استدعاء الدالة المجهولة مباشرة بعد تعريفها. مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// ليس لهذه الدالة المجهولة وسائط</span>
	<span class="hljs-comment">// لكن لها نتيجتان.</span>
	x, y := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>) {
		<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;This function has no parameters.&quot;</span>)
		<span class="hljs-keyword">return</span> <span class="hljs-number">3</span>, <span class="hljs-number">4</span>
	}() <span class="hljs-comment">// استدعها. لا حاجة إلى معطيات.</span>

	<span class="hljs-comment">// الدالة المجهولة التالية ليس لها نتائج.</span>

	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(a, b <span class="hljs-type">int</span>)</span></span> {
		<span class="hljs-comment">// السطر التالي يطبع: a*a + b*b = 25</span>
		<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;a*a + b*b =&quot;</span>, a*a + b*b)
	}(x, y) <span class="hljs-comment">// مرّر المعطيين x وy إلى الوسيطين a وb.</span>

	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
		<span class="hljs-comment">// الوسيط x يحجب x الخارجي.</span>
		<span class="hljs-comment">// السطر التالي يطبع: x*x + y*y = 32</span>
		<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;x*x + y*y =&quot;</span>, x*x + y*y)
	}(y) <span class="hljs-comment">// مرّر المعطى y إلى الوسيط x.</span>

	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// السطر التالي يطبع: x*x + y*y = 25</span>
		<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;x*x + y*y =&quot;</span>, x*x + y*y)
	}() <span class="hljs-comment">// لا حاجة إلى معطيات.</span>
}
</code></pre>
<p>لاحظ أن الدالة المجهولة الأخيرة تقع في نطاق المتغيرين <code>x</code> و<code>y</code> المعرَّفين أعلاه، ويمكنها استخدام المتغيرين مباشرة. وتُسمّى هذه الدوال إغلاقات (closures). في الواقع، يمكن اعتبار جميع الدوال المخصّصة في Go إغلاقات. ولهذا تكون دوال Go مرنة بقدر دوال كثير من اللغات الديناميكية.</p>
<p>لاحقًا، سنتعلم أنه يمكن إسناد دالة مجهولة إلى قيمة دالة، ويمكن استدعاؤها في أي وقت لاحق.</p>
<h2 id="الدوال-المدمجة">الدوال المدمجة</h2>
<p>هناك بعض الدوال المدمجة في Go، مثل الدالتين <code>println</code> و<code>print</code>. ويمكننا استدعاء هذه الدوال دون استيراد أي حزم.</p>
<p>يمكننا استخدام الدالتين المدمجتين <code>real</code> و<code>imag</code> للحصول على الجزأين الحقيقي والتخيلي لقيمة مركّبة. ويمكننا استخدام الدالة المدمجة <code>complex</code> لإنتاج قيمة مركّبة. لاحظ أنه إذا كانت معطيات استدعاء إحدى الدالتين كلها ثوابت، فسيُقيَّم الاستدعاء في وقت التصريف، وتكون قيمة نتيجة الاستدعاء ثابتًا أيضًا. وعلى وجه الخصوص، إذا كان أي من المعطيات ثابتًا غير مُنمَّط (untyped)، فإن قيمة النتيجة تكون أيضًا ثابتًا غير مُنمَّط. ويُعتبر الاستدعاء تعبيرًا ثابتًا.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// c ثابت مركّب غير مُنمَّط.</span>
<span class="hljs-keyword">const</span> c = <span class="hljs-built_in">complex</span>(<span class="hljs-number">1.6</span>, <span class="hljs-number">3.3</span>)

<span class="hljs-comment">// نتيجتا real(c) وimag(c) كلتاهما</span>
<span class="hljs-comment">// قيمتان عشريتان غير مُنمَّطتين. ويُستنتج</span>
<span class="hljs-comment">// كلتاهما أدناه كقيمتين من النوع float32.</span>
<span class="hljs-keyword">var</span> a, b <span class="hljs-type">float32</span> = <span class="hljs-built_in">real</span>(c), <span class="hljs-built_in">imag</span>(c)

<span class="hljs-comment">// يُستنتج d كقيمة مُنمَّطة من النوع complex64.</span>
<span class="hljs-comment">// ونتيجتا real(d) وimag(d) كلتاهما</span>
<span class="hljs-comment">// قيمتان مُنمَّطتان من النوع float32.</span>
<span class="hljs-keyword">var</span> d = <span class="hljs-built_in">complex</span>(a, b)

<span class="hljs-comment">// يُستنتج e كقيمة مُنمَّطة من النوع complex128.</span>
<span class="hljs-comment">// ونتيجتا real(e) وimag(e) كلتاهما</span>
<span class="hljs-comment">// قيمتان مُنمَّطتان من النوع float64.</span>
<span class="hljs-keyword">var</span> e = c
</code></pre>
<p>ستُقدَّم المزيد من الدوال المدمجة في مقالات أخرى من Go 101 لاحقًا.</p>
<h2 id="المزيد-عن-الدوال">المزيد عن الدوال</h2>
<p>هناك المزيد من المفاهيم والتفاصيل المتعلقة بالدوال التي لم تتناولها هذه المقالة. ويمكننا تعلّم تلك المفاهيم والتفاصيل في مقالة <a href="/article/fundamentals/function">أنواع الدوال وقيمها</a> لاحقًا.</p>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
