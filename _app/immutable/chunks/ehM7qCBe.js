const s="evaluation-orders",n="fundamentals",a="ترتيبات تقييم التعبيرات",c=[{depth:2,id:"يقيم-التعبير-بعد-التعبيرات-التي-يعتمد-عليها",text:"يُقيَّم التعبير بعد التعبيرات التي يعتمد عليها"},{depth:2,id:"ترتيب-تهيئة-المتغيرات-على-مستوى-الحزمة",text:"ترتيب تهيئة المتغيرات على مستوى الحزمة"},{depth:2,id:"ترتيبات-تقييم-المعاملات-به-في-العمليات-المنطقية",text:"ترتيبات تقييم المعامَلات به في العمليات المنطقية"},{depth:2,id:"الترتيب-المعتاد",text:"الترتيب المعتاد"},{depth:2,id:"ترتيبات-التقييم-والإسناد-في-جمل-الإسناد",text:"ترتيبات التقييم والإسناد في جمل الإسناد"},{depth:2,id:"ترتيبات-تقييم-التعبيرات-في-كتل-شيفرة-switch-case",text:"ترتيبات تقييم التعبيرات في كتل شيفرة switch-case"},{depth:2,id:"ترتيبات-تقييم-التعبيرات-في-كتل-شيفرة-select-case",text:"ترتيبات تقييم التعبيرات في كتل شيفرة select-case"}],p=`<p>سيشرح هذا المقال ترتيبات تقييم <a href="/article/fundamentals/expressions-and-statements">التعبيرات</a> في جميع أنواع السيناريوهات.</p>
<h2 id="يقيم-التعبير-بعد-التعبيرات-التي-يعتمد-عليها">يُقيَّم التعبير بعد التعبيرات التي يعتمد عليها</h2>
<p>هذا أمر سهل الفهم. ومن الأمثلة الواضحة أن التعبير يُقيَّم بعد تقييم تعبيراته الفرعية. مثلاً، في نداء الدالة <code>f(x, y[n])</code>،</p>
<ul>
<li>يُقيَّم <code>f()</code> بعد التعبيرات التي يعتمد عليها، ومنها <code>f</code> و<code>x</code> و<code>y[n]</code>.</li>
<li>تقييم التعبير <code>y[n]</code> يأتي بعد تقييم <code>n</code> و<code>y</code>.</li>
</ul>
<p>يرجى قراءة <a href="/article/fundamentals/packages-and-imports#initialization-order">ترتيب تهيئة عناصر شيفرة البرنامج</a> للاطلاع على مثال آخر حول ترتيبات تهيئة المتغيرات على مستوى الحزمة.</p>
<h2 id="ترتيب-تهيئة-المتغيرات-على-مستوى-الحزمة">ترتيب تهيئة المتغيرات على مستوى الحزمة</h2>
<p>عند تحميل حزمة في وقت التشغيل، يحاول وقت تشغيل Go تهيئة المتغيرات غير المهيَّأة على مستوى الحزمة التي لا تعتمد على متغيرات غير مهيَّأة، وفق ترتيب تعريفها، حتى لا تُهيَّأ أي متغيرات في هذه العملية. في برنامج Go صُرِّف بنجاح، لا ينبغي أن تبقى متغيرات غير مهيَّأة بعد انتهاء كل هذه العمليات.</p>
<p>تُعامَل المتغيرات على مستوى الحزمة التي تظهر كمعرّفات فارغة (blank identifiers) مثل أي متغيرات أخرى في عملية التهيئة.</p>
<p>مثلاً، في البرنامج التالي، يعتمد المتغير <code>a</code> على <code>b</code>، ويعتمد المتغيران <code>c</code> و<code>_</code> على <code>a</code>. لذا</p>
<ol>
<li>أول متغير يُهيَّأ هو <code>b</code>، وهو أول متغير على مستوى الحزمة لا يعتمد على متغيرات أخرى على مستوى الحزمة.</li>
<li>ثاني متغير يُهيَّأ هو <code>a</code>. بعد تهيئة <code>b</code>، يصبح <code>a</code> أول متغير على مستوى الحزمة لا يعتمد على متغيرات غير مهيَّأة على مستوى الحزمة.</li>
<li>ثالث ورابع متغير يُهيَّأ هما <code>_</code> و<code>c</code>. بعد تهيئة <code>a</code> و<code>b</code>، لم يعد أيٌّ من <code>_</code> و<code>c</code> يعتمد على متغيرات غير مهيَّأة على مستوى الحزمة.</li>
</ol>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> (
	_ = f()
	a = b / <span class="hljs-number">2</span>
	b = <span class="hljs-number">6</span>
	c = f()
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	a++
	<span class="hljs-keyword">return</span> a
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(a, b, c) <span class="hljs-comment">// 5 6 5</span>
}
</code></pre>
<p>يطبع البرنامج أعلاه <code>5 6 5</code>.</p>
<p>المتغيرات المتعددة في الطرف الأيسر من مواصفة متغير مهيَّأة بتعبير واحد متعدد القيم في الطرف الأيمن تُهيَّأ معاً. مثلاً، في تعريف متغير على مستوى الحزمة <code>var x, y = f()</code>، يُهيَّأ المتغيران <code>x</code> و<code>y</code> معاً. بعبارة أخرى، لن يُهيَّأ أي متغير آخر بينهما.</p>
<p>يُفكَّك تعريف المتغير على مستوى الحزمة الذي يحتوي على عدة تعبيرات قيم مصدرية إلى عدة تعريفات متغيرات ذات قيمة مصدرية واحدة قبل تهيئة جميع المتغيرات على مستوى الحزمة. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> m, n = expr1, expr2
</code></pre>
<p>مكافئ لـ</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> m = expr1
<span class="hljs-keyword">var</span> n = expr2
</code></pre>
<p>إذا وُجدت تبعيات خفية بين المتغيرات، فإن ترتيب التهيئة بين تلك المتغيرات غير محدد. في المثال التالي (منقول من مواصفة Go)،</p>
<ul>
<li>سيُهيَّأ المتغير <code>a</code> بعد <code>b</code> بالتأكيد،</li>
<li>لكن ما إذا كان <code>x</code> يُهيَّأ قبل <code>b</code>، أو بين <code>b</code> و<code>a</code>، أو بعد <code>a</code>، فهذا غير محدد.</li>
<li>كما أن اللحظة التي تُنادى فيها الدالة <code>sideEffect()</code> (قبل تهيئة <code>x</code> أو بعدها) غير محددة أيضاً.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-comment">// x له تبعية خفية على a و b</span>
<span class="hljs-keyword">var</span> x = I(T{}).ab()
<span class="hljs-comment">// افترض أن sideEffect غير مرتبطة بـ x و a و b.</span>
<span class="hljs-keyword">var</span> _ = sideEffect()
<span class="hljs-keyword">var</span> a = b
<span class="hljs-keyword">var</span> b = <span class="hljs-number">42</span>

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span>    { ab() []<span class="hljs-type">int</span> }
<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> ab() []<span class="hljs-type">int</span> { <span class="hljs-keyword">return</span> []<span class="hljs-type">int</span>{a, b} }
</code></pre>
<p>يرجى ملاحظة أن مواصفة Go لا تفرض تحديد ترتيب تصريف ملفات المصدر داخل الحزمة، لذا حاول ألا تضع بعض المتغيرات على مستوى الحزمة في ملفات مصدر مختلفة داخل الحزمة إذا كانت هناك علاقات تبعية معقدة بين تلك المتغيرات؛ وإلا فقد يُهيَّأ متغير بقيم مختلفة من قِبَل مصرِّفات Go مختلفة.</p>
<p>واعلم أن بعض إصدارات سلسلة أدوات Go لا تطبّق بشكل صحيح القواعد المذكورة أعلاه في هذا القسم. مثلاً:</p>
<ul>
<li><a href="https://github.com/golang/go/issues/66575">خطأ برمجي</a> في سلسلة أدوات Go 1.22.0 - 1.22.4.</li>
<li><a href="https://github.com/golang/go/issues/66585">خطأ برمجي</a> في إصدارات سلسلة أدوات Go السابقة لـ 1.23.</li>
</ul>
<h2 id="ترتيبات-تقييم-المعاملات-به-في-العمليات-المنطقية">ترتيبات تقييم المعامَلات به في العمليات المنطقية</h2>
<p>في تعبير منطقي <code>a &amp;&amp; b</code>، لا يُقيَّم تعبير المعامَل به الأيمن <code>b</code> إلا إذا قُيِّم تعبير المعامَل به الأيسر <code>a</code> بالقيمة <code>true</code>. لذا فإن <code>b</code>، إذا احتاج إلى تقييم، يُقيَّم بعد تقييم <code>a</code>.</p>
<p>في تعبير منطقي <code>a || b</code>، لا يُقيَّم تعبير المعامَل به الأيمن <code>b</code> إلا إذا قُيِّم تعبير المعامَل به الأيسر <code>a</code> بالقيمة <code>false</code>. لذا فإن <code>b</code>، إذا احتاج إلى تقييم، يُقيَّم بعد تقييم <code>a</code>.</p>
<h2 id="الترتيب-المعتاد">الترتيب المعتاد</h2>
<p>بخصوص عمليات التقييم داخل جسم دالة، تقول مواصفة Go</p>
<blockquote>
<p>... عند تقييم المعامَلات به لتعبير أو إسناد أو جملة إرجاع، تُقيَّم جميع نداءات الدوال ونداءات الطرائق وعمليات الاتصال (عبر القنوات) بترتيب معجمي من اليسار إلى اليمين.</p>
</blockquote>
<p>يُسمّى الترتيب الموصوف للتو الترتيب المعتاد.</p>
<p>يرجى ملاحظة أن تحويل القيمة الصريح <code>T(v)</code> ليس نداء دالة.</p>
<p>مثلاً، في التعبير <code>[]int{x, fa(), fb(), y}</code>، بافتراض أن <code>x</code> و<code>y</code> متغيران وأن <code>fa</code> و<code>fb</code> دالتان، فمن المضمون أن يُقيَّم (يُنفَّذ) النداء <code>fa()</code> قبل <code>fb()</code>. غير أن ترتيبات التقييم التالية غير محددة في مواصفة Go:</p>
<ul>
<li>ترتيب تقييم <code>x</code> (أو <code>y</code>) و<code>fa()</code> (أو <code>fb()</code>).</li>
<li>ترتيب تقييم <code>x</code> و<code>y</code> و<code>fa</code> و<code>fb</code>.</li>
</ul>
<p>مثال آخر، وهو الإسناد التالي، معروض في مواصفة Go.</p>
<pre><code class="language-go">
y[z.f()], ok = g(h(a, b), i()+x[j()], &lt;-c), k()
</code></pre>
<p>حيث</p>
<ul>
<li><code>c</code> تعبير قناة وسيُقيَّم إلى قيمة قناة.</li>
<li><code>g</code> و<code>h</code> و<code>i</code> و<code>j</code> و<code>k</code> تعبيرات دوال.</li>
<li><code>f</code> طريقة للتعبير <code>z</code>.</li>
</ul>
<p>وبمراعاة القاعدة المذكورة في القسم السابق أيضاً، ينبغي أن تضمن المصرِّفات ترتيبات التقييم التالية في وقت التشغيل.</p>
<ul>
<li>تحدث نداءات الدوال ونداءات الطرائق وعمليات الاتصال عبر القنوات بالترتيب <code>z.f()</code>→<code>h()</code>→<code>i()</code>→<code>j()</code>→<code>&lt;-c</code>→<code>g()</code>→<code>k()</code>.</li>
<li>يُقيَّم <code>h()</code> بعد تقييم التعبيرات <code>h</code> و<code>a</code> و<code>b</code>.</li>
<li>يُقيَّم <code>y[]</code> بعد تقييم <code>z.f()</code>.</li>
<li>يُقيَّم <code>z.f()</code> بعد تقييم التعبير <code>z</code>.</li>
<li>يُقيَّم <code>x[]</code> بعد تقييم <code>j()</code>.</li>
</ul>
<p>مع ذلك، فإن الترتيبات التالية (وغيرها الكثير) غير محددة.</p>
<ul>
<li>ترتيب تقييم <code>y</code> و<code>z</code> و<code>g</code> و<code>h</code> و<code>a</code> و<code>b</code> و<code>x</code> و<code>i</code> و<code>j</code> و<code>c</code> و<code>k</code>.</li>
<li>ترتيب تقييم <code>y[]</code> و<code>x[]</code> و<code>&lt;-c</code>.</li>
</ul>
<p>بحسب الترتيب المعتاد، نعلم أن المتغيرات المعرَّفة التالية <code>x</code> و<code>m</code> و<code>n</code> (المعروضة أيضاً في مواصفة Go) ستُهيَّأ بقيم غامضة.</p>
<pre><code class="language-go">
	a := <span class="hljs-number">1</span>
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> { a++; <span class="hljs-keyword">return</span> a }

	<span class="hljs-comment">// قد تكون x هي [1, 2] أو [2, 2]: ترتيب التقييم</span>
	<span class="hljs-comment">// بين a و f() غير محدد.</span>
	x := []<span class="hljs-type">int</span>{a, f()}

	<span class="hljs-comment">// قد تكون m هي {2: 1} أو {2: 2}: ترتيب التقييم</span>
	<span class="hljs-comment">// بين إسنادي عنصري الخريطة</span>
	<span class="hljs-comment">// غير محدد.</span>
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{a: <span class="hljs-number">1</span>, a: <span class="hljs-number">2</span>}

	<span class="hljs-comment">// قد تكون n هي {2: 3} أو {3: 3}: ترتيب التقييم</span>
	<span class="hljs-comment">// بين المفتاح والقيمة غير محدد.</span>
	n := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{a: f()}
</code></pre>
<h2 id="ترتيبات-التقييم-والإسناد-في-جمل-الإسناد">ترتيبات التقييم والإسناد في جمل الإسناد</h2>
<p>إلى جانب القواعد المقدَّمة أعلاه، تحدد مواصفة Go مزيداً بشأن ترتيب تقييم التعبيرات وترتيب الإسنادات الفردية في جملة الإسناد:</p>
<blockquote>
<p>يجري الإسناد على مرحلتين. أولاً، تُقيَّم جميع معامَلات به تعبيرات الفهرسة وإزاحة المؤشر (بما في ذلك إزاحة المؤشر الضمنية في المحدِّدات) في الطرف الأيسر، والتعبيرات في الطرف الأيمن، بالترتيب المعتاد. ثانياً، تُنفَّذ الإسنادات بترتيب من اليسار إلى اليمين.</p>
</blockquote>
<p>لاحقاً، قد نسمي المرحلة الأولى مرحلة التقييم والمرحلة الثانية مرحلة التنفيذ.</p>
<p>لا تحدد مواصفة Go بوضوح ما إذا كانت الإسنادات المنفَّذة خلال المرحلة الثانية قد تؤثر على نتائج تقييم التعبيرات المحصَّلة في المرحلة الأولى، وهو ما أثار <a href="https://github.com/golang/go/issues/23188#issuecomment-403951267">بعض</a> <a href="https://github.com/golang/go/issues/15620">الخلافات</a> من قبل. لذا سيقدّم هذا المقال هنا شرحاً إضافياً لترتيبات التقييم في إسنادات القيم.</p>
<p>أولاً، لنوضّح أن الإسنادات المنفَّذة خلال المرحلة الثانية لا تؤثر على نتائج تقييم التعبيرات المحصَّلة في نهاية المرحلة الأولى.</p>
<p>لتسهيل الشروح التالية، نفترض أن قيمة الحاوية (شريحة أو خريطة) في تعبير فهرسة كهدف للإسناد قابلة دائماً لأخذ العنوان. وإن لم تكن كذلك، فيمكننا اعتبار أن قيمة الحاوية قد حُفظت مسبقاً في قيمة حاوية مؤقتة قابلة لأخذ العنوان واستُبدلت بها قبل تنفيذ المرحلة الثانية.</p>
<p>عند انتهاء مرحلة التقييم وقبيل بدء مرحلة التنفيذ مباشرة، يكون كل تعبير هدف في الطرف الأيسر للإسناد قد قُيِّم إلى صيغته الأولية. وللتعبيرات الهدف المختلفة صيغ أولية مختلفة.</p>
<ul>
<li>إذا كان تعبير الهدف معرّفاً فارغاً، فإن صيغته الأولية تبقى معرّفاً فارغاً.</li>
<li>إذا كان تعبير الهدف تعبير فهرسة حاوية (مصفوفة أو شريحة أو خريطة) <code>c[k]</code>، فإن صيغته الأولية هي <code>(*cAddr)[k]</code>، حيث <code>cAddr</code> مؤشر يشير إلى <code>c</code>.</li>
<li>في الحالات الأخرى، يجب أن ينتج تعبير الهدف قيمة قابلة لأخذ العنوان، فتكون صيغته الأولية إزاحة (dereference) للعنوان الناتج عن تقييم تعبير الهدف.</li>
</ul>
<p>بافتراض أن <code>a</code> و<code>b</code> متغيران قابلان لأخذ العنوان من النوع نفسه، فإن الإسناد التالي</p>
<pre><code class="language-go">
	a, b = b, a
</code></pre>
<p>سيُنفَّذ على الخطوات التالية:</p>
<pre><code class="language-go">
<span class="hljs-comment">// مرحلة التقييم:</span>
P0 := &amp;a; P1 := &amp;b
R0 := b; R1 := a

<span class="hljs-comment">// الصيغة الأولية: *P0, *P1 = R0, R1</span>

<span class="hljs-comment">// مرحلة التنفيذ:</span>
*P0 = R0
*P1 = R1
</code></pre>
<p>إليك مثالاً آخر، حيث يُعدَّل <code>x[0]</code> بدلاً من <code>x[1]</code>.</p>
<pre><code class="language-go">
	x := []<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">0</span>}
	i := <span class="hljs-number">0</span>
	i, x[i] = <span class="hljs-number">1</span>, <span class="hljs-number">2</span>
	fmt.Println(x) <span class="hljs-comment">// [2 0]</span>
</code></pre>
<p>خطوات التنفيذ المفكَّكة للسطر الثالث الموضَّح أدناه تكون كالتالي:</p>
<pre><code class="language-go">
<span class="hljs-comment">// مرحلة التقييم:</span>
P0 := &amp;i; P1 := &amp;x; T2 := i
R0 := <span class="hljs-number">1</span>; R1 := <span class="hljs-number">2</span>
<span class="hljs-comment">// الآن، T2 == 0</span>

<span class="hljs-comment">// الصيغة الأولية: *P0, (*P1)[T2] = R0, R1</span>

<span class="hljs-comment">// مرحلة التنفيذ:</span>
*P0 = R0
(*P1)[T2] = R1
</code></pre>
<p>مثال أكثر تعقيداً بقليل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">0</span>}
	s := []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>}; olds := s
	n := <span class="hljs-number">2</span>
	p := &amp;n
	s, m[<span class="hljs-string">&quot;Go&quot;</span>], *p, s[n] = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">2</span>, <span class="hljs-number">2</span>}, s[<span class="hljs-number">1</span>], m[<span class="hljs-string">&quot;Go&quot;</span>], <span class="hljs-number">5</span>
	fmt.Println(m, s, n) <span class="hljs-comment">// map[Go:1] [2 2 2] 0</span>
	fmt.Println(olds)    <span class="hljs-comment">// [1 1 5]</span>
}
</code></pre>
<p>خطوات التنفيذ المفكَّكة للسطر العاشر الموضَّح أدناه تكون كالتالي:</p>
<pre><code class="language-go">
<span class="hljs-comment">// مرحلة التقييم:</span>
P0 := &amp;s; PM1 := &amp;m; K1 := <span class="hljs-string">&quot;Go&quot;</span>; P2 := p; PS3 := &amp;s; T3 := <span class="hljs-number">2</span>
R0 := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">2</span>, <span class="hljs-number">2</span>}; R1 := s[<span class="hljs-number">1</span>]; R2 := m[<span class="hljs-string">&quot;Go&quot;</span>]; R3 := <span class="hljs-number">5</span>
<span class="hljs-comment">// الآن، R1 == 1، R2 == 0</span>

<span class="hljs-comment">// الصيغة الأولية:</span>
<span class="hljs-comment">//     *P0, (*PM1)[K1], *P2, (*PS3)[T3] = R0, R1, R2, R3</span>

<span class="hljs-comment">// مرحلة التنفيذ:</span>
*P0 = R0
(*PM1)[K1] = R1
*P2 = R2
(*PS3)[T3] = R3
</code></pre>
<p>المثال التالي يُدوِّر جميع عناصر شريحة موضعاً واحداً.</p>
<pre><code class="language-go">
	x := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>}
	t := x[<span class="hljs-number">0</span>]
	<span class="hljs-keyword">var</span> i <span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> i, x[i] = <span class="hljs-keyword">range</span> x {}
	x[i] = t
	fmt.Println(x) <span class="hljs-comment">// [3 5 7 11 2]</span>
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
	x := []<span class="hljs-type">int</span>{<span class="hljs-number">123</span>}
	x, x[<span class="hljs-number">0</span>] = <span class="hljs-literal">nil</span>, <span class="hljs-number">456</span>        <span class="hljs-comment">// لن يحدث panic</span>
	x, x[<span class="hljs-number">0</span>] = []<span class="hljs-type">int</span>{<span class="hljs-number">123</span>}, <span class="hljs-number">789</span> <span class="hljs-comment">// سيحدث panic</span>
</code></pre>
<p>على الرغم من أنه قانوني، لا يُنصح باستخدام إسنادات متعددة القيم معقدة في Go، لأن قراءتها ليست جيدة ولها آثار سلبية على سرعة التصريف وأداء التنفيذ معاً.</p>
<p>كما ذُكر أعلاه، ليست كل الترتيبات محددة في مواصفة Go لإسنادات القيم، لذا قد تنتج بعض الشيفرات المكتوبة بشكل سيئ نتائج مختلفة. في المثال التالي، ترتيب تقييم التعبيرين <code>x+1</code> و<code>f(&amp;x)</code> غير محدد. لذا قد يطبع المثال <code>100 99</code> أو <code>1 99</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	f := <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p *<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
		*p = <span class="hljs-number">99</span>
		<span class="hljs-keyword">return</span> *p
	}

	x := <span class="hljs-number">0</span>
	y, z := x+<span class="hljs-number">1</span>, f(&amp;x)
	fmt.Println(y, z)
}
</code></pre>
<p>فيما يلي مثال آخر سيطبع نتائج غامضة. قد يطبع <code>1 7 2</code> أو <code>1 8 2</code> أو <code>1 9 2</code>، حسب اختلاف تطبيقات المصرِّفات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	x, y := <span class="hljs-number">0</span>, <span class="hljs-number">7</span>
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
		x++
		y++
		<span class="hljs-keyword">return</span> x
	}
	fmt.Println(f(), y, f())
}
</code></pre>
<h2 id="ترتيبات-تقييم-التعبيرات-في-كتل-شيفرة-switch-case">ترتيبات تقييم التعبيرات في كتل شيفرة <code>switch-case</code></h2>
<p>سبق <a href="/article/fundamentals/control-flows#switch-case">وصف</a> ترتيب تقييم التعبيرات في كتلة شيفرة <code>switch-case</code>. وهنا نعرض مثالاً فحسب. ببساطة، قبل الدخول إلى كتلة شيفرة فرع ما، تُقيَّم تعبيرات <code>case</code> وتُقارن بتعبير switch واحداً تلو الآخر، حتى تُسفر مقارنة عن القيمة <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
		fmt.Printf(<span class="hljs-string">&quot;f(%v) is called.\\n&quot;</span>, n)
		<span class="hljs-keyword">return</span> n
	}

	<span class="hljs-keyword">switch</span> x := f(<span class="hljs-number">3</span>); x + f(<span class="hljs-number">4</span>) {
	<span class="hljs-keyword">default</span>:
	<span class="hljs-keyword">case</span> f(<span class="hljs-number">5</span>):
	<span class="hljs-keyword">case</span> f(<span class="hljs-number">6</span>), f(<span class="hljs-number">7</span>), f(<span class="hljs-number">8</span>):
	<span class="hljs-keyword">case</span> f(<span class="hljs-number">9</span>), f(<span class="hljs-number">10</span>):
	}
}
</code></pre>
<p>في وقت التشغيل، تُقيَّم نداءات <code>f()</code> بالترتيب من الأعلى إلى الأسفل ومن اليسار إلى اليمين، حتى تُسفر مقارنة عن القيمة <code>true</code>. لذا لن تُقيَّم <code>f(8)</code> و<code>f(9)</code> و<code>f(10)</code> في هذا المثال.</p>
<p>المخرج:</p>
<pre><code>
f(3) is called.
f(4) is called.
f(5) is called.
f(6) is called.
f(7) is called.
</code></pre>
<h2 id="ترتيبات-تقييم-التعبيرات-في-كتل-شيفرة-select-case">ترتيبات تقييم التعبيرات في كتل شيفرة <code>select-case</code></h2>
<p>عند تنفيذ كتلة شيفرة <code>select-case</code>، وقبل الدخول إلى كتلة شيفرة فرع ما، تُقيَّم جميع معامَلات به القنوات في عمليات الاستقبال ومعامَلات به جمل الإرسال المتضمنة في كتلة شيفرة <code>select-case</code> مرة واحدة بالضبط، بترتيب المصدر (من الأعلى إلى الأسفل، ومن اليسار إلى اليمين).</p>
<p>لاحظ أن تعبير الهدف الذي تُسنَد إليه عملية استقبال في <code>case</code> لن يُقيَّم إلا إذا اختيرت عملية الاستقبال تلك لاحقاً.</p>
<p>في المثال التالي، لن يُقيَّم التعبير <code>*fptr(&quot;aaa&quot;)</code> أبداً، لأن عملية الاستقبال المقابلة له <code>&lt;-fchan(&quot;bbb&quot;, nil)</code> لن تُختار.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">1</span>)
	c &lt;- <span class="hljs-number">0</span>
	fchan := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(info <span class="hljs-type">string</span>, c <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)</span></span> <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span> {
		fmt.Println(info)
		<span class="hljs-keyword">return</span> c
	}
	fptr := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(info <span class="hljs-type">string</span>)</span></span> *<span class="hljs-type">int</span> {
		fmt.Println(info)
		<span class="hljs-keyword">return</span> <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)
	}

	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> *fptr(<span class="hljs-string">&quot;aaa&quot;</span>) = &lt;-fchan(<span class="hljs-string">&quot;bbb&quot;</span>, <span class="hljs-literal">nil</span>): <span class="hljs-comment">// حاجب</span>
	<span class="hljs-keyword">case</span> *fptr(<span class="hljs-string">&quot;ccc&quot;</span>) = &lt;-fchan(<span class="hljs-string">&quot;ddd&quot;</span>, c):   <span class="hljs-comment">// غير حاجب</span>
	<span class="hljs-keyword">case</span> fchan(<span class="hljs-string">&quot;eee&quot;</span>, <span class="hljs-literal">nil</span>) &lt;- *fptr(<span class="hljs-string">&quot;fff&quot;</span>):  <span class="hljs-comment">// حاجب</span>
	<span class="hljs-keyword">case</span> fchan(<span class="hljs-string">&quot;ggg&quot;</span>, <span class="hljs-literal">nil</span>) &lt;- *fptr(<span class="hljs-string">&quot;hhh&quot;</span>):  <span class="hljs-comment">// حاجب</span>
	}
}
</code></pre>
<p>مخرج البرنامج أعلاه:</p>
<pre><code>
bbb
ddd
eee
fff
ggg
hhh
ccc
</code></pre>
<p>لاحظ أن التعبير <code>*fptr(&quot;ccc&quot;)</code> هو آخر تعبير يُقيَّم في المثال أعلاه. إذ يُقيَّم بعد اختيار عملية الاستقبال المقابلة له <code>&lt;-fchan(&quot;ddd&quot;, c)</code>.</p>
`,e={slug:s,group:n,title:a,headings:c,html:p};export{e as default,n as group,c as headings,p as html,s as slug,a as title};
