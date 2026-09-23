const s="control-flows",n="fundamentals",a="تدفّقات التحكم الأساسية",e=[{depth:2,id:"مقدمة-عن-تدفقات-التحكم-في-go",text:"مقدمة عن تدفّقات التحكم في Go"},{depth:2,id:"كتل-تدفق-التحكم-if-else",text:"كتل تدفّق التحكم if-else"},{depth:2,id:"كتل-تدفق-التحكم-لحلقة-for",text:"كتل تدفّق التحكم لحلقة for"},{depth:2,id:"استخدام-كتل-تدفق-التحكم-for-range-للتنقل-عبر-الأعداد-الصحيحة",text:"استخدام كتل تدفّق التحكم for-range للتنقل عبر الأعداد الصحيحة"},{depth:2,id:"كتل-تدفق-التحكم-switch-case",text:"كتل تدفّق التحكم switch-case"},{depth:2,id:"جملة-goto-وتعريف-اللافتة",text:"جملة goto وتعريف اللافتة"},{depth:2,id:"جملتا-break-وcontinue-مع-اللافتات",text:"جملتا break وcontinue مع اللافتات"}],c=`<p>كتل شيفرة تدفّق التحكم في Go تشبه كثيراً لغات البرمجة الشائعة الأخرى، لكن ثمة اختلافات كثيرة أيضاً. سيعرض هذا المقال أوجه الشبه وأوجه الاختلاف هذه.</p>
<h2 id="مقدمة-عن-تدفقات-التحكم-في-go">مقدمة عن تدفّقات التحكم في Go</h2>
<p>هناك ثلاثة أنواع من كتل شيفرة تدفّق التحكم الأساسية في Go:</p>
<ul>
<li><code>if-else</code> كتلة تنفيذ شرطي ثنائية الاتجاه.</li>
<li><code>for</code> كتلة حلقة.</li>
<li><code>switch-case</code> كتلة تنفيذ شرطي متعددة الاتجاهات.</li>
</ul>
<p>وهناك أيضاً بعض كتل شيفرة تدفّق التحكم المرتبطة بأنواع معينة من الأنواع في Go.</p>
<ul>
<li>كتلة حلقة <code>for-range</code> للتنقل عبر الأعداد الصحيحة، وجميع أنواع <a href="/article/fundamentals/container#iteration">الحاويات</a>، و<a href="/article/fundamentals/channel#range">القنوات</a>، و<a href="/article/fundamentals/function#range">بعض الدوال</a>.</li>
<li>كتلة تنفيذ شرطي <code>type-switch</code> متعددة الاتجاهات الخاصة بـ <a href="/article/fundamentals/interface#type-switch">الواجهات</a>.</li>
<li>كتلة <code>select-case</code> الخاصة بـ <a href="/article/fundamentals/channel#select">القنوات</a>.</li>
</ul>
<p>وكما في العديد من اللغات الشائعة الأخرى، تدعم Go أيضاً جمل قفز تنفيذ الشيفرة <code>break</code> و<code>continue</code> و<code>goto</code>. وإلى جانب هذه، توجد جملة قفز خاصة في Go هي <code>fallthrough</code>.</p>
<p>من بين الأنواع الستة من كتل تدفّق التحكم، باستثناء تدفّق التحكم <code>if-else</code>، تُسمى الخمسة الأخرى كتل تدفّق تحكم قابلة للكسر (breakable). يمكننا استخدام جمل <code>break</code> لجعل التنفيذ يقفز خارج كتل تدفّق التحكم القابلة للكسر.</p>
<p>تُسمى كتلتا الحلقة <code>for</code> و<code>for-range</code> كتل تدفّق تحكم حلقية. يمكننا استخدام جمل <code>continue</code> لإنهاء دورة حلقة مبكراً في كتلة تدفّق تحكم حلقية، أي الانتقال إلى الدورة التالية من الحلقة.</p>
<p>لاحظ أن كل كتلة من كتل تدفّق التحكم المذكورة أعلاه هي جملة، وقد تحتوي على العديد من الجمل الفرعية الأخرى.</p>
<p>جمل تدفّق التحكم المذكورة أعلاه هي كل الجمل بالمعنى الضيق. أما الآليات المقدَّمة في المقال التالي، <a href="/article/fundamentals/control-flows-more">goroutines واستدعاءات الدوال المؤجلة وpanic/recover</a>، وتقنيات مزامنة التزامن المقدَّمة في المقال اللاحق <a href="/article/fundamentals/concurrent-synchronization-overview">نظرة عامة على مزامنة التزامن</a>، فيمكن اعتبارها جمل تدفّق تحكم بالمعنى الواسع.</p>
<p>يشرح المقال الحالي بشكل أساسي كتل شيفرة تدفّق التحكم الأساسية وجمل قفز تنفيذ الشيفرة. كما سنتطرق إلى حلقات <code>for range anInteger {...}</code> التي قدّمتها Go 1.22. وستُشرح كتل تدفّق التحكم الأخرى في العديد من مقالات Go 101 القادمة.</p>
<h2 id="كتل-تدفق-التحكم-if-else">كتل تدفّق التحكم <code>if-else</code></h2>
<p>الصيغة الكاملة لكتلة شيفرة <code>if-else</code> هي كالتالي</p>
<pre><code class="language-go">
<span class="hljs-keyword">if</span> InitSimpleStatement; Condition {
	<span class="hljs-comment">// افعل شيئاً</span>
} <span class="hljs-keyword">else</span> {
	<span class="hljs-comment">// افعل شيئاً</span>
}
</code></pre>
<p><code>if</code> و<code>else</code> كلمتان مفتاحيتان. وكما في العديد من لغات البرمجة الأخرى، فرع <code>else</code> اختياري.</p>
<p>جزء <code>InitSimpleStatement</code> اختياري أيضاً. ويجب أن يكون <a href="/article/fundamentals/expressions-and-statements#simple-statements">جملة بسيطة</a> إن وُجد. وإذا كان غائباً، يمكننا اعتباره جملة فارغة (أحد أنواع الجمل البسيطة). عملياً، غالباً ما يكون <code>InitSimpleStatement</code> تعريف متغير قصير أو إسناداً محضاً. ويجب أن يكون <code>Condition</code> <a href="/article/fundamentals/expressions-and-statements#expressions">تعبيراً</a> نتيجته قيمة منطقية. ويمكن إحاطة جزء <code>Condition</code> بزوج من <code>()</code> أو عدم إحاطته، لكن لا يمكن إحاطته مع جزء <code>InitSimpleStatement</code> معاً.</p>
<p>إذا وُجد <code>InitSimpleStatement</code> في كتلة <code>if-else</code>، فسيُنفَّذ قبل تنفيذ الجمل الأخرى في كتلة <code>if-else</code>. وإذا غاب <code>InitSimpleStatement</code>، تكون الفاصلة المنقوطة التي تليه اختيارية.</p>
<p>كل تدفّق تحكم <code>if-else</code> يشكّل كتلة شيفرة ضمنية واحدة، وكتلة شيفرة صريحة واحدة لفرع <code>if</code>، وكتلة شيفرة اختيارية لفرع <code>else</code>. وكتلتا شيفرة الفرعين متداخلتان في الكتلة الضمنية. عند التنفيذ، إذا كانت نتيجة تعبير <code>Condition</code> هي <code>true</code>، فستُنفَّذ كتلة فرع <code>if</code>، وإلا فستُنفَّذ كتلة فرع <code>else</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> n := rand.Int(); n%<span class="hljs-number">2</span> == <span class="hljs-number">0</span> {
		fmt.Println(n, <span class="hljs-string">&quot;is an even number.&quot;</span>)
	} <span class="hljs-keyword">else</span> {
		fmt.Println(n, <span class="hljs-string">&quot;is an odd number.&quot;</span>)
	}

	n := rand.Int() % <span class="hljs-number">2</span> <span class="hljs-comment">// هذا n ليس الـ n أعلاه.</span>
	<span class="hljs-keyword">if</span> n % <span class="hljs-number">2</span> == <span class="hljs-number">0</span> {
		fmt.Println(<span class="hljs-string">&quot;An even number.&quot;</span>)
	}

	<span class="hljs-keyword">if</span> ; n % <span class="hljs-number">2</span> != <span class="hljs-number">0</span> {
		fmt.Println(<span class="hljs-string">&quot;An odd number.&quot;</span>)
	}
}
</code></pre>
<p>إذا كان <code>InitSimpleStatement</code> في كتلة شيفرة <code>if-else</code> تعريفاً متغيراً قصيراً، فستُعتبر المتغيرات المعرَّفة معرَّفة في الكتلة الضمنية العليا المُتداخلة لكتلة شيفرة <code>if-else</code>.</p>
<p>يمكن أن تكون كتلة شيفرة فرع <code>else</code> ضمنية إذا تبعها <code>else</code> آخر لكتلة شيفرة <code>if-else</code>، وإلا فيجب أن تكون صريحة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> h := time.Now().Hour(); h &lt; <span class="hljs-number">12</span> {
		fmt.Println(<span class="hljs-string">&quot;Now is AM time.&quot;</span>)
	} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> h &gt; <span class="hljs-number">19</span> {
		fmt.Println(<span class="hljs-string">&quot;Now is evening time.&quot;</span>)
	} <span class="hljs-keyword">else</span> {
		fmt.Println(<span class="hljs-string">&quot;Now is afternoon time.&quot;</span>)
		h := h <span class="hljs-comment">// الذي على اليمين معرَّف أعلاه</span>
		<span class="hljs-comment">// المتغير &quot;h&quot; المعرَّف حديثاً</span>
		<span class="hljs-comment">// يحجب المتغير أعلاه الذي يحمل الاسم نفسه.</span>
		_ = h
	}

	<span class="hljs-comment">// h غير مرئي هنا.</span>
}
</code></pre>
<h2 id="كتل-تدفق-التحكم-لحلقة-for">كتل تدفّق التحكم لحلقة <code>for</code></h2>
<p>الصيغة الكاملة لكتلة حلقة <code>for</code> هي:</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> InitSimpleStatement; Condition; PostSimpleStatement {
	<span class="hljs-comment">// افعل شيئاً</span>
}
</code></pre>
<p><code>for</code> كلمة مفتاحية. ويجب أن يكون جزءا <code>InitSimpleStatement</code> و<code>PostSimpleStatement</code> جملتين بسيطتين، ولا يجوز أن يكون جزء <code>PostSimpleStatement</code> تعريف متغير قصير. ويجب أن يكون <code>Condition</code> تعبيراً نتيجته قيمة منطقية. والأجزاء الثلاثة كلها اختيارية.</p>
<p>وخلافاً للعديد من لغات البرمجة الأخرى، لا يمكن إحاطة الأجزاء الثلاثة المذكورة للتو التالية لكلمة <code>for</code> المفتاحية بزوج من <code>()</code>.</p>
<p>كل تدفّق تحكم <code>for</code> يشكّل كتلتَي شيفرة على الأقل، إحداهما ضمنية والأخرى صريحة. والكتلة الصريحة متداخلة في الكتلة الضمنية.</p>
<p>سيُنفَّذ <code>InitSimpleStatement</code> في كتلة حلقة <code>for</code> (مرة واحدة فقط) قبل تنفيذ الجمل الأخرى في كتلة حلقة <code>for</code>.</p>
<p>سيُقيَّم تعبير <code>Condition</code> عند كل دورة من دورات الحلقة. وإذا كانت نتيجة التقييم <code>false</code>، فستنتهي الحلقة. وإلا فسيُنفَّذ جسم الحلقة (أي كتلة الشيفرة الصريحة).</p>
<p>سيُنفَّذ <code>PostSimpleStatement</code> عند نهاية كل دورة من دورات الحلقة.</p>
<p>مثال على حلقة <code>for</code>. سيطبع المثال الأعداد الصحيحة من <code>0</code> إلى <code>9</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++ {
	fmt.Println(i)
}
</code></pre>
<p>إذا كان جزءا <code>InitSimpleStatement</code> و<code>PostSimpleStatement</code> غائبين معاً (اعتبرهما مجرد جملتين فارغتين)، يمكن حذف الفاصلتين المنقوطتين المجاورتين لهما. وتسمى هذه الصيغة صيغة حلقة <code>for</code> ذات الشرط فقط. وهي مماثلة لحلقة <code>while</code> في اللغات الأخرى.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> i = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> ; i &lt; <span class="hljs-number">10</span>; {
	fmt.Println(i)
	i++
}
<span class="hljs-keyword">for</span> i &lt; <span class="hljs-number">20</span> {
	fmt.Println(i)
	i++
}
</code></pre>
<p>إذا غاب جزء <code>Condition</code>، فسيعتبره المصرِّفون <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; ; i++ { <span class="hljs-comment">// &lt;=&gt; for i := 0; true; i++ {</span>
	<span class="hljs-keyword">if</span> i &gt;= <span class="hljs-number">10</span> {
		<span class="hljs-comment">// ستُشرح جملة &quot;break&quot; أدناه.</span>
		<span class="hljs-keyword">break</span>
	}
	fmt.Println(i)
}

<span class="hljs-comment">// الحلقات اللانهائية الأربع التالية</span>
<span class="hljs-comment">// مكافئة لبعضها البعض (في معظم الحالات).</span>
<span class="hljs-keyword">for</span> ; <span class="hljs-literal">true</span>; {
}
<span class="hljs-keyword">for</span> <span class="hljs-literal">true</span> {
}
<span class="hljs-keyword">for</span> ; ; {
}
<span class="hljs-keyword">for</span> {
}
</code></pre>
<p>إذا كان <code>InitSimpleStatement</code> في كتلة <code>for</code> جملة تعريف متغير قصير، فستُعتبر متغيرات الحلقة المعرَّفة معرَّفة في الكتلة الضمنية العليا المُتداخلة لكتلة <code>for</code>. مثلاً، مقطع الشيفرة التالي يطبع <code>012</code> بدلاً من <code>0</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
	fmt.Print(i)
	<span class="hljs-comment">// المتغير i على اليسار معرَّف جديد،</span>
	<span class="hljs-comment">// والمتغير i على اليمين هو متغير الحلقة.</span>
	i := i
	<span class="hljs-comment">// المتغير المعرَّف الجديد يُعدَّل، لكن</span>
	<span class="hljs-comment">// القديم (متغير الحلقة) لم يُعدَّل بعد.</span>
	i = <span class="hljs-number">10</span>
	_ = i
}
</code></pre>
<p>ملاحظة: عدّلت Go 1.22 دلالات كتل حلقة <code>for</code>.</p>
<ul>
<li>قبل Go 1.22، كان كل متغير حلقة معرَّف يُستخدم في كتلة حلقة <code>for</code> مشتركاً بين جميع الدورات أثناء تنفيذ كتلة الحلقة.</li>
<li>منذ Go 1.22، سيُجسَّد كل متغير حلقة معرَّف يُستخدم في حلقة <code>for</code> كنسخة مميزة عند بداية كل دورة.</li>
</ul>
<p>في معظم الحالات، لا يغيّر التغيير الدلالي سلوك الشيفرة. لكن <a href="/article/fundamentals/control-flows-more#argument-evaluation-moment">أحياناً يغيّره</a>. لذا يكسر التغيير الدلالي التوافق العكسي. ومنذ Go 1.22، <a href="/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22">ينبغي تحديد إصدار Go لكل ملف مصدري</a> لتقليل الضرر إلى أدنى حد ممكن.</p>
<p>يمكن استخدام جملة <code>break</code> لجعل التنفيذ يقفز خارج كتلة تدفّق تحكم حلقة <code>for</code> مبكراً، إذا كانت كتلة تدفّق تحكم حلقة <code>for</code> هي الكتلة القابلة للكسر الأكثر داخلية التي تحتوي جملة <code>break</code>. مثلاً، تطبع الشيفرة التالية أيضاً <code>0</code> إلى <code>9</code>.</p>
<pre><code class="language-go">
i := <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> {
	<span class="hljs-keyword">if</span> i &gt;= <span class="hljs-number">10</span> {
		<span class="hljs-keyword">break</span>
	}
	fmt.Println(i)
	i++
}
</code></pre>
<p>يمكن استخدام جملة <code>continue</code> لإنهاء دورة الحلقة الحالية مبكراً (سيظل <code>PostSimpleStatement</code> يُنفَّذ)، إذا كانت كتلة تدفّق تحكم حلقة <code>for</code> هي الكتلة الحلقية الأكثر داخلية التي تحتوي جملة <code>continue</code>. مثلاً، سيطبع مقطع الشيفرة التالي <code>13579</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++ {
	<span class="hljs-keyword">if</span> i % <span class="hljs-number">2</span> == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">continue</span>
	}
	fmt.Print(i)
}
</code></pre>
<h2 id="استخدام-كتل-تدفق-التحكم-for-range-للتنقل-عبر-الأعداد-الصحيحة">استخدام كتل تدفّق التحكم <code>for-range</code> للتنقل عبر الأعداد الصحيحة</h2>
<p>يمكن استخدام كتل حلقة <code>for-range</code> للتنقل عبر الأعداد الصحيحة، وجميع أنواع <a href="/article/fundamentals/container#iteration">الحاويات</a>، و<a href="/article/fundamentals/channel#range">القنوات</a>، و<a href="/article/fundamentals/function#range">بعض الدوال</a>. يشرح المقال الحالي فقط كيفية استخدام كتل حلقة <code>for-range</code> للتنقل عبر الأعداد الصحيحة.</p>
<p>ملاحظة: استخدام كتل حلقة <code>for-range</code> للتنقل عبر الأعداد الصحيحة مدعوم فقط منذ Go 1.22.</p>
<p>الشيفرة التالية</p>
<pre><code class="language-go">
<span class="hljs-comment">// i معرَّف سابقاً.</span>
<span class="hljs-keyword">for</span> i = <span class="hljs-keyword">range</span> anInteger {
	...
}
</code></pre>
<p>هي في الواقع صيغة مختصرة لـ</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i = <span class="hljs-number">0</span>; i &lt; anInteger; i++ {
	...
}
</code></pre>
<p>وبالمثل،</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> anInteger {
	...
}
</code></pre>
<p>هي في الواقع صيغة مختصرة لـ</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; anInteger; i++ {
	...
}
</code></pre>
<p>بدلالات Go 1.22+.</p>
<p>مثلاً، المثال الأخير في القسم الأخير مكافئ لـ</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> <span class="hljs-number">10</span> {
	<span class="hljs-keyword">if</span> i % <span class="hljs-number">2</span> == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">continue</span>
	}
	fmt.Print(i)
}
</code></pre>
<h2 id="كتل-تدفق-التحكم-switch-case">كتل تدفّق التحكم <code>switch-case</code></h2>
<p>كتلة تدفّق التحكم <code>switch-case</code> هي أحد أنواع كتل تدفّق التحكم ذات التنفيذ الشرطي.</p>
<p>الصيغة الكاملة لكتلة <code>switch-case</code> هي</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> InitSimpleStatement; CompareOperand0 {
<span class="hljs-keyword">case</span> CompareOperandList1:
	<span class="hljs-comment">// افعل شيئاً</span>
<span class="hljs-keyword">case</span> CompareOperandList2:
	<span class="hljs-comment">// افعل شيئاً</span>
...
<span class="hljs-keyword">case</span> CompareOperandListN:
	<span class="hljs-comment">// افعل شيئاً</span>
<span class="hljs-keyword">default</span>:
	<span class="hljs-comment">// افعل شيئاً</span>
}
</code></pre>
<p>في الصيغة الكاملة،</p>
<ul>
<li><code>switch</code> و<code>case</code> و<code>default</code> ثلاث كلمات مفتاحية.</li>
<li>يجب أن يكون جزء <code>InitSimpleStatement</code> جملة بسيطة. وجزء <code>CompareOperand0</code> تعبير يُنظر إليه كقيمة ذات نوع (وإذا كان قيمة بلا نوع، فيُنظر إليه كقيمة نوعية من نوعه الافتراضي)، لذا لا يمكن أن يكون <code>nil</code> بلا نوع. ويسمى <code>CompareOperand0</code> بتعبير switch في مواصفات Go.</li>
<li>يجب أن يكون كل جزء من <code>CompareOperandListX</code> (حيث قد يمثل <code>X</code> من <code>1</code> إلى <code>N</code>) قائمة تعبيرات مفصولة بفواصل. ويجب أن تكون كل من هذه التعبيرات قابلة للمقارنة مع <code>CompareOperand0</code>. ويسمى كل من هذه التعبيرات بتعبير case في مواصفات Go. وإذا كان تعبير case قيمة بلا نوع، فيجب أن يكون قابلاً للتحويل ضمنياً إلى نوع تعبير switch في تدفّق التحكم <code>switch-case</code> نفسه. وإذا تعذّر تحقيق التحويل، يفشل التصريف.</li>
</ul>
<p>كل <code>case CompareOperandListX:</code> أو <code>default:</code> يفتح (ويتبعه) كتلة شيفرة ضمنية. وتشكّل الكتلة الضمنية مع <code>case CompareOperandListX:</code> أو <code>default:</code> فرعاً. ووجود كل فرع من هذه الفروع اختياري. وسنسمي كتلة شيفرة ضمنية في فرع كهذا كتلة شيفرة فرع فيما يلي.</p>
<p>يمكن أن يوجد فرع <code>default</code> واحد على الأكثر في كتلة تدفّق تحكم <code>switch-case</code>.</p>
<p>إلى جانب كتل شيفرة الفروع، يشكّل كل تدفّق تحكم <code>switch-case</code> كتلتَي شيفرة، إحداهما ضمنية والأخرى صريحة. والكتلة الصريحة متداخلة في الكتلة الضمنية. وكل كتل شيفرة الفروع متداخلة في الكتلة الصريحة (ومتداخلة في الكتلة الضمنية بشكل غير مباشر).</p>
<p>كتل تدفّق التحكم <code>switch-case</code> قابلة للكسر، لذا يمكن استخدام جمل <code>break</code> أيضاً في أي كتلة شيفرة فرع في كتلة تدفّق تحكم <code>switch-case</code> لجعل التنفيذ يقفز خارج كتلة تدفّق التحكم <code>switch-case</code> مبكراً.</p>
<p>سيُنفَّذ <code>InitSimpleStatement</code> أولاً عند تنفيذ تدفّق تحكم <code>switch-case</code>. وسيُنفَّذ مرة واحدة فقط أثناء تنفيذ تدفّق التحكم <code>switch-case</code>. وبعد تنفيذ <code>InitSimpleStatement</code>، سيُقيَّم تعبير switch <code>CompareOperand0</code> ولن يُقيَّم إلا مرة واحدة. ونتيجة التقييم دائماً قيمة ذات نوع. وستُقارن نتيجة التقييم (باستخدام المعامل <code>==</code>) بنتيجة تقييم كل تعبير case في قوائم تعبيرات <code>CompareOperandListX</code>، من الأعلى إلى الأسفل ومن اليسار إلى اليمين. وإذا وُجد تعبير case مساوياً لـ <code>CompareOperand0</code>، تتوقف عملية المقارنة وستُنفَّذ كتلة شيفرة الفرع المقابلة للتعبير. وإذا لم يُوجد أي تعبير case مساوياً لـ <code>CompareOperand0</code>، فستُنفَّذ كتلة شيفرة الفرع الافتراضي (إن وُجد).</p>
<p>مثال على تدفّق تحكم <code>switch-case</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">100</span>); n%<span class="hljs-number">9</span> {
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>:
		fmt.Println(n, <span class="hljs-string">&quot;is a multiple of 9.&quot;</span>)

		<span class="hljs-comment">// خلافاً للعديد من اللغات الأخرى،</span>
		<span class="hljs-comment">// في Go، سيقفز التنفيذ تلقائياً</span>
		<span class="hljs-comment">// خارج كتلة switch-case عند</span>
		<span class="hljs-comment">// نهاية كل كتلة فرع.</span>
		<span class="hljs-comment">// لا حاجة لجملة &quot;break&quot; هنا.</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>:
		fmt.Println(n, <span class="hljs-string">&quot;mod 9 is 1, 2 or 3.&quot;</span>)
		<span class="hljs-comment">// هنا، جملة &quot;break&quot; هذه بلا معنى.</span>
		<span class="hljs-keyword">break</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>:
		fmt.Println(n, <span class="hljs-string">&quot;mod 9 is 4, 5 or 6.&quot;</span>)
	<span class="hljs-comment">// case 6, 7, 8:</span>
		<span class="hljs-comment">// قد يفشل سطر case أعلاه في التصريف،</span>
		<span class="hljs-comment">// لأن 6 مكرر مع 6 في case</span>
		<span class="hljs-comment">// الأخير. السلوك يعتمد على المصرِّف.</span>
	<span class="hljs-keyword">default</span>:
		fmt.Println(n, <span class="hljs-string">&quot;mod 9 is 7 or 8.&quot;</span>)
	}
}
</code></pre>
<p>تُرجع الدالة <code>rand.Intn</code> قيمة <code>int</code> عشوائية غير سالبة أصغر من المعطى المحدد.</p>
<p>لاحظ، إذا أمكن كشف تساوي أي تعبيرَي case في تدفّق تحكم <code>switch-case</code> في وقت التصريف، فقد يرفض المصرِّف التعبير الأخير. مثلاً، يعتبر المصرِّف القياسي لـ Go أن سطر <code>case 6, 7, 8</code> في المثال أعلاه غير صالح إذا لم يكن ذلك السطر معلَّقاً. لكن قد تعتبر مصرِّفات أخرى ذلك السطر صالحاً. في الواقع، المصرِّف القياسي الحالي لـ Go (الإصدار 1.25.n) <a href="https://github.com/golang/go/issues/28357">يسمح بتكرار تعبيرات case المنطقية</a>، وgccgo (v8.2) يسمح بتكرار تعبيرات case المنطقية والنصية معاً.</p>
<p>وكما تصف التعليقات في المثال أعلاه، خلافاً للعديد من اللغات الأخرى، في Go، عند نهاية كل كتلة شيفرة فرع، سيتوقف التنفيذ تلقائياً خارج كتلة تحكم <code>switch-case</code> المقابلة. فكيف نجعل التنفيذ ينساب إلى كتلة شيفرة الفرع التالية؟ توفر Go الكلمة المفتاحية <code>fallthrough</code> للقيام بهذه المهمة. مثلاً، في المثال التالي، ستُنفَّذ كل كتلة شيفرة فرع، بترتيبها، من الأعلى إلى الأسفل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">100</span>) % <span class="hljs-number">5</span>; n {
<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>:
	fmt.Println(<span class="hljs-string">&quot;n =&quot;</span>, n)
	<span class="hljs-comment">// جملة &quot;fallthrough&quot; تجعل</span>
	<span class="hljs-comment">// التنفيذ ينساب إلى الفرع التالي.</span>
	<span class="hljs-keyword">fallthrough</span>
<span class="hljs-keyword">case</span> <span class="hljs-number">5</span>, <span class="hljs-number">6</span>, <span class="hljs-number">7</span>, <span class="hljs-number">8</span>:
	<span class="hljs-comment">// متغير معرَّف جديد يسمى &quot;n&quot; أيضاً،</span>
	<span class="hljs-comment">// وهو مرئي فقط في كتلة شيفرة</span>
	<span class="hljs-comment">// الفرع الحالية.</span>
	n := <span class="hljs-number">99</span>
	fmt.Println(<span class="hljs-string">&quot;n =&quot;</span>, n) <span class="hljs-comment">// 99</span>
	<span class="hljs-keyword">fallthrough</span>
<span class="hljs-keyword">default</span>:
	<span class="hljs-comment">// هذا &quot;n&quot; هو تعبير switch &quot;n&quot;.</span>
	fmt.Println(<span class="hljs-string">&quot;n =&quot;</span>, n)
}
</code></pre>
<p>لاحظ،</p>
<ul>
<li>يجب أن تكون جملة <code>fallthrough</code> الجملة الأخيرة في فرع.</li>
<li>لا يمكن أن تظهر جملة <code>fallthrough</code> في الفرع الأخير في كتلة تدفّق تحكم <code>switch-case</code>.</li>
</ul>
<p>مثلاً، استخدامات <code>fallthrough</code> التالية كلها غير قانونية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">100</span>) % <span class="hljs-number">5</span>; n {
<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>:
	fmt.Println(<span class="hljs-string">&quot;n =&quot;</span>, n)
	<span class="hljs-comment">// كتلة if، وليست جملة fallthrough،</span>
	<span class="hljs-comment">// هي الجملة الأخيرة في هذا الفرع.</span>
	<span class="hljs-keyword">if</span> <span class="hljs-literal">true</span> {
		<span class="hljs-keyword">fallthrough</span> <span class="hljs-comment">// خطأ: ليست الجملة الأخيرة</span>
	}
<span class="hljs-keyword">case</span> <span class="hljs-number">5</span>, <span class="hljs-number">6</span>, <span class="hljs-number">7</span>, <span class="hljs-number">8</span>:
	n := <span class="hljs-number">99</span>
	<span class="hljs-keyword">fallthrough</span> <span class="hljs-comment">// خطأ: ليست الجملة الأخيرة</span>
	_ = n
<span class="hljs-keyword">default</span>:
	fmt.Println(n)
	<span class="hljs-keyword">fallthrough</span> <span class="hljs-comment">// خطأ: تظهر في الفرع الأخير</span>
}
</code></pre>
<p>جزءا <code>InitSimpleStatement</code> و<code>CompareOperand0</code> في تدفّق تحكم <code>switch-case</code> اختياريان معاً. وإذا غاب جزء <code>CompareOperand0</code>، فسيُنظر إليه كـ <code>true</code>، قيمة ذات نوع من النوع المدمج <code>bool</code>. وإذا غاب جزء <code>InitSimpleStatement</code>، يمكن حذف الفاصلة المنقوطة التي تليه.</p>
<p>وكما ذُكر أعلاه، كل الفروع اختيارية. لذا فكتل الشيفرة التالية كلها قانونية، ويمكن اعتبارها كلها عمليات لا تفعل شيئاً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> n := <span class="hljs-number">5</span>; n {
}

<span class="hljs-keyword">switch</span> <span class="hljs-number">5</span> {
}

<span class="hljs-keyword">switch</span> _ = <span class="hljs-number">5</span>; {
}

<span class="hljs-keyword">switch</span> {
}
</code></pre>
<p>بالنسبة لكتلتَي تدفّق التحكم <code>switch-case</code> الأخيرتين في المثال الأخير، وكما ذُكر أعلاه، يُنظر إلى كل جزء <code>CompareOperand0</code> غائب كقيمة ذات نوع <code>true</code> من النوع المدمج <code>bool</code>. لذا سيطبع مقطع الشيفرة التالي <code>hello</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> { <span class="hljs-comment">// &lt;=&gt; switch true {</span>
<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: fmt.Println(<span class="hljs-string">&quot;hello&quot;</span>)
<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;bye&quot;</span>)
}
</code></pre>
<p>هناك اختلاف واضح آخر عن العديد من اللغات الأخرى، وهو أن موضع فرع <code>default</code> في كتلة تدفّق تحكم <code>switch-case</code> يمكن أن يكون اعتباطياً. مثلاً، كتل تدفّق التحكم <code>switch-case</code> الثلاث التالية مكافئة لبعضها البعض.</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
}

<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
}

<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
}
</code></pre>
<h2 id="جملة-goto-وتعريف-اللافتة">جملة <code>goto</code> وتعريف اللافتة</h2>
<p>كما في العديد من اللغات الأخرى، تدعم Go أيضاً جملة <code>goto</code>. ويجب أن تتبع الكلمة المفتاحية <code>goto</code> لافتة لتشكيل جملة. وتُعرَّف اللافتة بالصيغة <code>LabelName:</code>، حيث يجب أن يكون <code>LabelName</code> معرّفاً. ويجب استخدام كل لافتة لا يكون اسمها المعرّف الفارغ مرة واحدة على الأقل.</p>
<p>ستجعل جملة <code>goto</code> التنفيذ يقفز إلى الجملة التالية لتعريف اللافتة المستخدمة في جملة <code>goto</code>. لذا يجب أن يتبع تعريف اللافتة جملة واحدة.</p>
<p>يجب تعريف اللافتة داخل جسم دالة. ويمكن أن يظهر استخدام اللافتة قبل تعريفها أو بعده. لكن اللافتة غير مرئية (ولا يمكن أن تظهر) خارج الكتلة الأكثر داخلية التي عُرِّفت فيها.</p>
<p>يستخدم المثال التالي جملة <code>goto</code> ولافتة لتنفيذ تدفّق تحكم حلقي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	i := <span class="hljs-number">0</span>

Next: <span class="hljs-comment">// هنا، تُعرَّف لافتة.</span>
	fmt.Println(i)
	i++
	<span class="hljs-keyword">if</span> i &lt; <span class="hljs-number">5</span> {
		<span class="hljs-keyword">goto</span> Next <span class="hljs-comment">// يقفز التنفيذ</span>
	}
}
</code></pre>
<p>كما ذُكر أعلاه، اللافتة غير مرئية (ولا يمكن أن تظهر) خارج الكتلة الأكثر داخلية التي عُرِّفت فيها. لذا يفشل المثال التالي في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
<span class="hljs-keyword">goto</span> Label1 <span class="hljs-comment">// خطأ</span>
	{
		Label1:
		<span class="hljs-keyword">goto</span> Label2 <span class="hljs-comment">// خطأ</span>
	}
	{
		Label2:
	}
}
</code></pre>
<p>لاحظ أنه إذا عُرِّفت لافتة داخل نطاق متغير، فلا يمكن أن تظهر استخدامات اللافتة قبل تعريف المتغير. وستُشرح نطاقات المعرّفات في مقال <a href="/article/fundamentals/blocks-and-scopes">الكتل والنطاقات في Go</a> لاحقاً.</p>
<p>يفشل المثال التالي أيضاً في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	i := <span class="hljs-number">0</span>
Next:
	<span class="hljs-keyword">if</span> i &gt;= <span class="hljs-number">5</span> {
		<span class="hljs-comment">// خطأ: يقفز فوق تعريف k</span>
		<span class="hljs-keyword">goto</span> Exit
	}

	k := i + i
	fmt.Println(k)
	i++
	<span class="hljs-keyword">goto</span> Next

<span class="hljs-comment">// هذه اللافتة معرَّفة في نطاق k،</span>
<span class="hljs-comment">// لكن استخدامها خارج نطاق k.</span>
Exit:
}
</code></pre>
<p>القاعدة المذكورة للتو <a href="https://github.com/golang/go/issues/26058">قد تتغير لاحقاً</a>. حالياً، لجعل الشيفرة أعلاه تُصرَّف بشكل سليم، يجب أن نعدّل نطاق المتغير <code>k</code>. وهناك طريقتان لإصلاح المشكلة في المثال الأخير.</p>
<p>إحدى الطريقتين هي تقليص نطاق المتغير <code>k</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	i := <span class="hljs-number">0</span>
Next:
	<span class="hljs-keyword">if</span> i &gt;= <span class="hljs-number">5</span> {
		<span class="hljs-keyword">goto</span> Exit
	}
	<span class="hljs-comment">// إنشاء كتلة شيفرة صريحة</span>
	<span class="hljs-comment">// لتقليص نطاق k.</span>
	{
		k := i + i
		fmt.Println(k)
	}
	i++
	<span class="hljs-keyword">goto</span> Next
Exit:
}
</code></pre>
<p>والطريقة الأخرى هي توسيع نطاق المتغير <code>k</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> k <span class="hljs-type">int</span> <span class="hljs-comment">// انقل تعريف k إلى هنا.</span>
	i := <span class="hljs-number">0</span>
Next:
	<span class="hljs-keyword">if</span> i &gt;= <span class="hljs-number">5</span> {
		<span class="hljs-keyword">goto</span> Exit
	}

	k = i + i
	fmt.Println(k)
	i++
	<span class="hljs-keyword">goto</span> Next
Exit:
}
</code></pre>
<h2 id="جملتا-break-وcontinue-مع-اللافتات">جملتا <code>break</code> و<code>continue</code> مع اللافتات</h2>
<p>يجب أن تحتوي جملة <code>goto</code> على لافتة. ويمكن أن تحتوي جملة <code>break</code> أو <code>continue</code> أيضاً على لافتة، لكن اللافتة اختيارية. وعموماً، تُستخدم جمل <code>break</code> التي تحتوي لافتات في كتل تدفّق التحكم المتداخلة القابلة للكسر، وتُستخدم جمل <code>continue</code> التي تحتوي لافتات في كتل تدفّق التحكم الحلقية المتداخلة.</p>
<p>إذا احتوت جملة <code>break</code> على لافتة، فيجب أن تُعرَّف اللافتة قبل كتلة تدفّق تحكم قابلة للكسر تحتوي جملة <code>break</code> مباشرةً. ويمكننا اعتبار اسم اللافتة اسم كتلة تدفّق التحكم القابلة للكسر. وستجعل جملة <code>break</code> التنفيذ يقفز خارج كتلة تدفّق التحكم القابلة للكسر، حتى لو لم تكن كتلة تدفّق التحكم القابلة للكسر هي الكتلة الأكثر داخلية التي تحتوي جملة <code>break</code>.</p>
<p>إذا احتوت جملة <code>continue</code> على لافتة، فيجب أن تُعرَّف اللافتة قبل كتلة تدفّق تحكم حلقية تحتوي جملة <code>continue</code> مباشرةً. ويمكننا اعتبار اسم اللافتة اسم كتلة تدفّق التحكم الحلقية. وستنهي جملة <code>continue</code> دورة الحلقة الحالية لكتلة تدفّق التحكم الحلقية مبكراً، حتى لو لم تكن كتلة تدفّق التحكم الحلقية هي الكتلة الحلقية الأكثر داخلية التي تحتوي جملة <code>continue</code>.</p>
<p>فيما يلي مثال على استخدام جملتَي <code>break</code> و<code>continue</code> مع لافتات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">FindSmallestPrimeLargerThan</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
Outer:
	<span class="hljs-keyword">for</span> n++; ; n++{
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">2</span>; ; i++ {
			<span class="hljs-keyword">switch</span> {
			<span class="hljs-keyword">case</span> i * i &gt; n:
				<span class="hljs-keyword">break</span> Outer
			<span class="hljs-keyword">case</span> n % i == <span class="hljs-number">0</span>:
				<span class="hljs-keyword">continue</span> Outer
			}
		}
	}
	<span class="hljs-keyword">return</span> n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">90</span>; i &lt; <span class="hljs-number">100</span>; i++ {
		n := FindSmallestPrimeLargerThan(i)
		fmt.Print(<span class="hljs-string">&quot;The smallest prime number larger than &quot;</span>)
		fmt.Println(i, <span class="hljs-string">&quot;is&quot;</span>, n)
	}
}
</code></pre>
`,l={slug:s,group:n,title:a,headings:e,html:c};export{l as default,n as group,e as headings,c as html,s as slug,a as title};
