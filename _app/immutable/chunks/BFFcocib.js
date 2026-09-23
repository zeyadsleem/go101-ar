const s="line-break-rules",n="fundamentals",a="قواعد فواصل الأسطر في Go",p=[{depth:2,id:"قواعد-إدراج-الفاصلة-المنقوطة",text:"قواعد إدراج الفاصلة المنقوطة"},{depth:2,id:"الفاصلة-لن-تدرج-تلقائيا",text:"الفاصلة (,) لن تُدرج تلقائيًا"},{depth:2,id:"كلمة-أخيرة",text:"كلمة أخيرة"}],l=`<p>إذا كنت قد كتبت شيفرة Go كثيرًا، فلا بد أنك تعلم أننا لا نستطيع استخدام أساليب شيفرة اعتباطية في برمجة Go. وبشكل أكثر تحديدًا، لا يمكننا كسر سطر شيفرة عند موضع اعتباطي لمحرف مسافة. وسيسرد ما تبقّى من هذه المقالة قواعد فواصل الأسطر التفصيلية في Go.</p>
<h2 id="قواعد-إدراج-الفاصلة-المنقوطة">قواعد إدراج الفاصلة المنقوطة</h2>
<p>من القواعد التي كثيرًا ما نلتزم بها عمليًا ألّا نضع القوس المعقوف الافتتاحي (<code>{</code>) لأي كتلة شيفرة صريحة في سطر جديد. على سبيل المثال، تفشل كتلة شيفرة حلقة <code>for</code> التالية في التصريف.</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">5</span>; i &gt; <span class="hljs-number">0</span>; i--
	{ <span class="hljs-comment">// سطر جديد غير متوقع، كان يتوقع { بعد عبارة for</span>
	}
</code></pre>
<p>ولجعلها تُصرَّف بنجاح، يجب ألّا يوضع القوس المعقوف الافتتاحي في سطر جديد، كما يلي:</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">5</span>; i &gt; <span class="hljs-number">0</span>; i-- {
	}
</code></pre>
<p>مع ذلك، توجد بعض الاستثناءات للقاعدة المذكورة أعلاه. على سبيل المثال، تُصرَّف كتلة حلقة <code>for</code> المجرّدة التالية بنجاح.</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span>
	{
		<span class="hljs-comment">// افعل شيئًا ...</span>
	}
</code></pre>
<p>إذن، ما القواعد الأساسية لكسر الأسطر في برمجة Go؟ قبل الإجابة عن هذا السؤال، ينبغي أن نعرف حقيقة مفادها أن قواعد Go النحوية الرسمية تستخدم الفواصل المنقوطة <code>;</code> كعلامات إنهاء لأسطر الشيفرة. لكننا نادرًا ما نستخدم الفواصل المنقوطة في شيفرة Go لدينا. لماذا؟ السبب هو أن معظم الفواصل المنقوطة اختيارية ويمكن حذفها. وستدرج المصرِّفات الفواصل المنقوطة المحذوفة عنا تلقائيًا عند التصريف.</p>
<p>على سبيل المثال، الفواصل المنقوطة العشر في البرنامج التالي كلها اختيارية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main;

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>;

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> (
		i   <span class="hljs-type">int</span>;
		sum <span class="hljs-type">int</span>;
	);
	<span class="hljs-keyword">for</span> i &lt; <span class="hljs-number">6</span> {
		sum += i;
		i++;
	};
	fmt.Println(sum);
};
</code></pre>
<p>افترض أن البرنامج أعلاه مخزّن في ملف اسمه <code>semicolons.go</code>، يمكننا تشغيل <code>go fmt semicolons.go</code> لإزالة جميع الفواصل المنقوطة غير الضرورية من ذلك الملف. وستعيد المصرِّفات إدراج الفواصل المنقوطة المُزالة (في الذاكرة) تلقائيًا عند تصريف الشيفرة المصدرية.</p>
<p>ما قواعد إدراج الفواصل المنقوطة في Go؟ لنقرأ <a href="https://golang.org/ref/spec#Semicolons">قواعد الفواصل المنقوطة المدرجة في مواصفات Go</a>.</p>
<p>تستخدم القواعد النحوية الرسمية الفواصل المنقوطة &quot;;&quot; كعلامات إنهاء في عدد من القواعد الإنتاجية. ويمكن لبرامج Go حذف معظم هذه الفواصل المنقوطة باستخدام القاعدتين التاليتين:</p>
<ol>
<li>عند تقسيم المدخل إلى رموز (tokens)، تُدرج فاصلة منقوطة تلقائيًا في تدفق الرموز مباشرة بعد الرمز الأخير في السطر إذا كان ذلك الرمز - <a href="/article/fundamentals/keywords-and-identifiers#identifier">معرّفًا</a></li>
</ol>
<ul>
<li>أو <a href="/article/fundamentals/basic-types-and-value-literals#basic-value-literals">قيمة حرفية</a> لعدد صحيح أو عدد عشري أو عدد تخيلي أو rune أو نص</li>
<li>أو إحدى الكلمات المفتاحية <code>break</code> أو <code>continue</code> أو <code>fallthrough</code> أو <code>return</code></li>
<li>أو أحد المعاملات وعلامات الترقيم <code>++</code> أو <code>--</code> أو <code>)</code> أو <code>]</code> أو <code>}</code></li>
</ul>
<ol start="2">
<li>للسماح للجمل المركّبة بأن تشغل سطرًا واحدًا، يمكن حذف الفاصلة المنقوطة قبل قوس الإغلاق <code>)</code> أو <code>}</code>.</li>
</ol>
<p>بالنسبة للحالات المدرجة في القاعدة الأولى، يمكننا بالتأكيد إدراج الفواصل المنقوطة يدويًا أيضًا، تمامًا مثل الفواصل المنقوطة في مثال الشيفرة الأخير. وبعبارة أخرى، هذه الفواصل المنقوطة اختيارية في البرمجة.</p>
<p>تعني القاعدة الثانية أن الفاصلة المنقوطة الأخيرة في تعريف متعدد العناصر قبل علامة الإغلاق <code>)</code>، والفاصلة المنقوطة الأخيرة داخل كتلة شيفرة أو تعريف نوع (بنية أو واجهة) قبل علامة الإغلاق <code>}</code>، اختياريتان. وإذا كانت الفاصلة المنقوطة الأخيرة غائبة، فستعيد المصرِّفات إدراجها تلقائيًا.</p>
<p>تتيح لنا القاعدة الثانية كتابة الشيفرة الصحيحة التالية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> (_ <span class="hljs-string">&quot;math&quot;</span>; <span class="hljs-string">&quot;fmt&quot;</span>)
<span class="hljs-keyword">var</span> (a <span class="hljs-type">int</span>; b <span class="hljs-type">string</span>)
<span class="hljs-keyword">const</span> (M = <span class="hljs-literal">iota</span>; N)
<span class="hljs-keyword">type</span> (MyInt <span class="hljs-type">int</span>; T <span class="hljs-keyword">struct</span>{x <span class="hljs-type">bool</span>; y <span class="hljs-type">int32</span>})
<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span>{m1(<span class="hljs-type">int</span>) <span class="hljs-type">int</span>; m2() <span class="hljs-type">string</span>}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a&quot;</span>); <span class="hljs-built_in">panic</span>(<span class="hljs-literal">nil</span>)}
</code></pre>
<p>ستدرج المصرِّفات الفواصل المنقوطة المحذوفة عنا تلقائيًا، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> (a <span class="hljs-type">int</span>; b <span class="hljs-type">string</span>;);
<span class="hljs-keyword">const</span> (M = <span class="hljs-literal">iota</span>; N;);
<span class="hljs-keyword">type</span> (MyInt <span class="hljs-type">int</span>; T <span class="hljs-keyword">struct</span>{x <span class="hljs-type">bool</span>; y <span class="hljs-type">int32</span>;};);
<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span>{m1(<span class="hljs-type">int</span>) <span class="hljs-type">int</span>; m2() <span class="hljs-type">string</span>;};
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a&quot;</span>); <span class="hljs-built_in">panic</span>(<span class="hljs-literal">nil</span>);};
</code></pre>
<p>لن تدرج المصرِّفات فواصل منقوطة في أي حالات أخرى. ويجب علينا إدراج الفواصل المنقوطة يدويًا حسب الحاجة في الحالات الأخرى. على سبيل المثال، الفواصل المنقوطة الأولى في كل سطر من مثال الشيفرة الأخير كلها مطلوبة. والفواصل المنقوطة في المثال التالي مطلوبة أيضًا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> a = <span class="hljs-number">1</span>; <span class="hljs-keyword">var</span> b = <span class="hljs-literal">true</span>
a++; b = !b
<span class="hljs-built_in">print</span>(a); <span class="hljs-built_in">print</span>(b)
</code></pre>
<p>من القاعدتين، نعلم أنه لن تُدرج فاصلة منقوطة أبدًا مباشرة بعد الكلمة المفتاحية <code>for</code>. ولهذا السبب يكون مثال حلقة <code>for</code> المجرّدة المعروض أعلاه صحيحًا.</p>
<p>من نتائج قواعد إدراج الفاصلة المنقوطة أن عمليتي الزيادة الذاتية والإنقاص الذاتي يجب أن تظهرا كجملتين. فلا يمكن استخدامهما كتعبيرين. على سبيل المثال، الشيفرة التالية غير صحيحة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	a := <span class="hljs-number">0</span>
	<span class="hljs-comment">// يفشل السطران التاليان في التصريف.</span>
	<span class="hljs-built_in">println</span>(a++) <span class="hljs-comment">// ++ غير متوقع، كان يتوقع فاصلة أو )</span>
	<span class="hljs-built_in">println</span>(a--) <span class="hljs-comment">// -- غير متوقع، كان يتوقع فاصلة أو )</span>
}
</code></pre>
<p>السبب في أن الشيفرة أعلاه غير صحيحة هو أن المصرِّفات ستنظر إليها كما يلي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	a := <span class="hljs-number">0</span>;
	<span class="hljs-built_in">println</span>(a++;);
	<span class="hljs-built_in">println</span>(a--;);
}
</code></pre>
<p>من النتائج الأخرى لقواعد إدراج الفاصلة المنقوطة أننا لا نستطيع كسر سطر قبل النقطة <code>.</code> في المُحدِّد (selector). بل يمكننا فقط كسر سطر بعد النقطة، كما تُظهر الشيفرة التالية</p>
<pre><code class="language-go">
	anObject.
		MethodA().
		MethodB().
		MethodC()
</code></pre>
<p>في حين تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
	anObject
		.MethodA()
		.MethodB()
		.MethodC()
</code></pre>
<p>ستدرج المصرِّفات فاصلة منقوطة في نهاية كل سطر في النسخة المعدّلة، لذا فإن الشيفرة أعلاه مكافئة للشيفرة التالية غير الصحيحة بوضوح.</p>
<pre><code class="language-go">
	anObject;
		.MethodA();
		.MethodB();
		.MethodC();
</code></pre>
<p>تجعلنا قواعد إدراج الفاصلة المنقوطة نكتب شيفرة أنظف. كما تجعل من الممكن كتابة بعض الشيفرة الصحيحة لكن الغريبة قليلًا. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">alwaysFalse</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span>
	i := <span class="hljs-number">0</span>
	i &lt; <span class="hljs-number">6</span>
	i++ {
		<span class="hljs-comment">// استخدم i ...</span>
	}

	<span class="hljs-keyword">if</span> x := alwaysFalse()
	!x {
		<span class="hljs-comment">// افعل شيئًا ...</span>
	}

	<span class="hljs-keyword">switch</span> alwaysFalse()
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
}
</code></pre>
<p>كتل التحكم في التدفق الثلاث كلها صحيحة. وستدرج المصرِّفات فاصلة منقوطة في نهاية كل من الأسطر 9 و10 و15 و20.</p>
<p>يُرجى ملاحظة أن كتلة <code>switch-case</code> في المثال أعلاه ستطبع <code>true</code> بدلًا من <code>false</code>. وهي مختلفة عن</p>
<pre><code class="language-go">
	<span class="hljs-keyword">switch</span> alwaysFalse() {
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
</code></pre>
<p>إذا استخدمنا الأمر <code>go fmt</code> لتنسيق الأولى، فستُضاف فاصلة منقوطة تلقائيًا بعد استدعاء <code>alwaysFalse()</code>، فتصبح</p>
<pre><code class="language-go">
	<span class="hljs-keyword">switch</span> alwaysFalse();
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
</code></pre>
<p>النسخة المعدّلة مكافئة للنسخة التالية.</p>
<pre><code class="language-go">
	<span class="hljs-keyword">switch</span> alwaysFalse(); <span class="hljs-literal">true</span> {
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
</code></pre>
<p>ولهذا السبب ستطبع <code>true</code>.</p>
<p>من العادات الجيدة تشغيل <code>go fmt</code> و<code>go vet</code> باستمرار على شيفرتك.</p>
<p>في حالة نادرة، تجعل قواعد إدراج الفاصلة المنقوطة أيضًا بعض الشيفرة تبدو صحيحة لكنها غير صحيحة في الواقع. على سبيل المثال، يفشل مقتطف الشيفرة التالي في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">switch</span> x {
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>:
	{
		<span class="hljs-keyword">goto</span> A
		A: <span class="hljs-comment">// يُصرَّف بنجاح</span>
	}
	<span class="hljs-keyword">case</span> <span class="hljs-number">2</span>:
		<span class="hljs-keyword">goto</span> B
		B: <span class="hljs-comment">// خطأ نحوي: جملة مفقودة بعد التسمية</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>:
		<span class="hljs-keyword">goto</span> C
		C: <span class="hljs-comment">// يُصرَّف بنجاح</span>
	}
}
</code></pre>
<p>تشير رسالة خطأ التصريف إلى أنه يجب أن توجد جملة تلي تعريف التسمية. لكن يبدو أنه لا توجد تسمية في المثال أعلاه يتبعها جملة. فلماذا يكون تعريف التسمية <code>B:</code> وحده غير صحيح؟ السبب هو أنه بموجب قاعدة إدراج الفاصلة المنقوطة الثانية المذكورة أعلاه، ستدرج المصرِّفات فاصلة منقوطة قبل كل محرف <code>}</code> يلي تعريفي التسميتين <code>A:</code> و<code>C:</code>، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">switch</span> x {
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>:
	{
		<span class="hljs-keyword">goto</span> A
		A:
	;} <span class="hljs-comment">// تُدرج فاصلة منقوطة هنا</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">2</span>:
		<span class="hljs-keyword">goto</span> B
		B: <span class="hljs-comment">// خطأ نحوي: جملة مفقودة بعد التسمية</span>
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>:
		<span class="hljs-keyword">goto</span> C
		C:
	;} <span class="hljs-comment">// تُدرج فاصلة منقوطة هنا</span>
}
</code></pre>
<p>تمثّل الفاصلة المنقوطة المنفردة <a href="/article/fundamentals/expressions-and-statements#simple-statements">جملة فارغة</a> في الواقع، ولهذا يكون تعريفا التسميتين <code>A:</code> و<code>C:</code> صحيحين كلاهما. ومن ناحية أخرى، يلي تعريف التسمية <code>B:</code> التعبير <code>case 0:</code>، وهو ليس جملة، لذا فإن تعريف التسمية <code>B:</code> غير صحيح.</p>
<p>يمكننا إدراج فاصلة منقوطة يدويًا (جملة فارغة) في نهاية تعريف التسمية <code>B:</code> لجعله يُصرَّف بنجاح.</p>
<h2 id="الفاصلة-لن-تدرج-تلقائيا">الفاصلة (<code>,</code>) لن تُدرج تلقائيًا</h2>
<p>في بعض الصيغ النحوية التي تحتوي على عدة عناصر متشابهة، تُستخدم الفواصل كفواصل بينها، مثل القيم الحرفية المركّبة وقوائم معطيات الدوال وقوائم وسائط الدوال وقوائم نتائج الدوال. وفي مثل هذه الصيغة النحوية، يمكن دائمًا أن تلي الفاصلة العنصر الأخير. وإذا كانت الفاصلة التالية هي آخر محرف فعّال في سطر الشيفرة الخاص بها، فإن الفاصلة مطلوبة، وإلا فهي اختيارية. ولن تدرج المصرِّفات الفواصل تلقائيًا في أي حالة.</p>
<p>على سبيل المثال، مقتطف الشيفرة التالي صحيح.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>,)</span></span> (x <span class="hljs-type">bool</span>, y <span class="hljs-type">int</span>,) {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>, <span class="hljs-number">789</span>
}
<span class="hljs-keyword">var</span> f2 <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>)</span></span> (x <span class="hljs-type">bool</span>, y <span class="hljs-type">int</span>)
<span class="hljs-keyword">var</span> f3 <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>, // الفاصلة الأخيرة مطلوبة
)</span></span> (x <span class="hljs-type">bool</span>, y <span class="hljs-type">int</span>,             <span class="hljs-comment">// الفاصلة الأخيرة مطلوبة</span>
)
<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">9</span>,} <span class="hljs-comment">// الفاصلة الأخيرة اختيارية</span>
<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">9</span>,  <span class="hljs-comment">// الفاصلة الأخيرة مطلوبة</span>
}
<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">9</span>}
<span class="hljs-keyword">var</span> _, _ = f1(<span class="hljs-number">123</span>, <span class="hljs-string">&quot;Go&quot;</span>,) <span class="hljs-comment">// الفاصلة الأخيرة اختيارية</span>
<span class="hljs-keyword">var</span> _, _ = f1(<span class="hljs-number">123</span>, <span class="hljs-string">&quot;Go&quot;</span>,  <span class="hljs-comment">// الفاصلة الأخيرة مطلوبة</span>
)
<span class="hljs-keyword">var</span> _, _ = f1(<span class="hljs-number">123</span>, <span class="hljs-string">&quot;Go&quot;</span>)
<span class="hljs-comment">// الأمر نفسه ينطبق على التحويلات الصريحة.</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-type">string</span>(<span class="hljs-number">65</span>,) <span class="hljs-comment">// الفاصلة الأخيرة اختيارية</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-type">string</span>(<span class="hljs-number">65</span>,  <span class="hljs-comment">// الفاصلة الأخيرة مطلوبة</span>
)
</code></pre>
<p>لكن مقتطف الشيفرة التالي غير صحيح، لأن المصرِّفات ستدرج فاصلة منقوطة في كل سطر من الشيفرة، باستثناء السطر الثاني. فهناك ثلاثة أسطر ستسبب أخطاء نحوية <code>unexpected newline</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">(a <span class="hljs-type">int</span>, b <span class="hljs-type">string</span>,)</span></span> (x <span class="hljs-type">bool</span>, y <span class="hljs-type">int</span> <span class="hljs-comment">// خطأ</span>
) {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>, <span class="hljs-number">789</span>
}
<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span> <span class="hljs-comment">// خطأ: سطر جديد غير متوقع</span>
}
<span class="hljs-keyword">var</span> _, _ = f1(<span class="hljs-number">123</span>, <span class="hljs-string">&quot;Go&quot;</span> <span class="hljs-comment">// خطأ: سطر جديد غير متوقع</span>
)
</code></pre>
<h2 id="كلمة-أخيرة">كلمة أخيرة</h2>
<p>في الختام، لنصف قواعد فواصل الأسطر في Go وفقًا للشروح أعلاه.</p>
<p>في Go، يكون فاصل السطر مقبولًا (ولن يؤثر على سلوك الشيفرة) إذا:</p>
<ul>
<li>حدث مباشرة بعد كلمة مفتاحية غير <code>break</code> و<code>continue</code> و<code>return</code>، أو بعد أي من الكلمات المفتاحية الثلاث التي لا تليها تسميات أو نتائج إرجاع؛</li>
<li>حدث مباشرة بعد فاصلة منقوطة، سواء أُدرجت الفاصلة المنقوطة صراحةً أم ضمنيًا؛</li>
<li>لم يؤدِّ إلى إدراج فاصلة منقوطة ضمنية.</li>
</ul>
<p>وكما هي الحال مع بعض التفاصيل التصميمية الأخرى في Go، تلقى قواعد إدراج الفاصلة المنقوطة ثناءً ونقدًا معًا. فبعض المبرمجين لا يحبون هذه القواعد، لأنهم يرون أنها تقيّد حرية أساليب الشيفرة. أما المادحون فيعتقدون أن القواعد تجعل تصريف الشيفرة أسرع، وتجعل الشيفرة التي يكتبها مبرمجون مختلفون تبدو متشابهة، بحيث يسهل على كل منهم فهم الشيفرة التي كتبها الآخر.</p>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
