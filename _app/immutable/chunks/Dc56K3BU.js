const s="panic-and-recover-more",n="fundamentals",a="شرح آلية panic/recover بالتفصيل",p=[{depth:2,id:"أطوار-الخروج-لنداءات-الدوال",text:"أطوار الخروج لنداءات الدوال"},{depth:2,id:"ارتباط-حالات-panic-وإشارات-goexit-بنداءات-الدوال",text:"ارتباط حالات panic وإشارات Goexit بنداءات الدوال"},{depth:2,id:"بعض-نداءات-recover-بلا-تأثير",text:"بعض نداءات recover بلا تأثير"},{depth:2,id:"الخلاصة",text:"الخلاصة"}],c=`<p>قد <a href="/article/fundamentals/control-flows-more#panic-recover">قُدّمت آلية panic و recover سابقاً</a>، وعُرضت عدة حالات لاستخدام panic/recover في <a href="/article/fundamentals/panic-and-recover-use-cases">المقال السابق</a>. سيشرح هذا المقال الحالي آلية panic/recover بالتفصيل. كما ستُشرح أطوار الخروج لنداءات الدوال بالتفصيل.</p>
<h2 id="أطوار-الخروج-لنداءات-الدوال">أطوار الخروج لنداءات الدوال</h2>
<p>في Go، قد يمرّ نداء دالة بطور خروج قبل أن يخرج تماماً. في طور الخروج، تُنفَّذ نداءات الدوال المؤجلة التي دُفعت إلى مكدس نداءات defer أثناء تنفيذ نداء الدالة (بترتيب الدفع العكسي). وعندما تخرج جميع النداءات المؤجلة تماماً، ينتهي طور الخروج ويخرج نداء الدالة أيضاً تماماً.</p>
<p>قد تُسمّى أطوار الخروج أطوار العودة أيضاً في مواضع أخرى.</p>
<p>قد يدخل نداء الدالة في طور خروجه (أو يخرج مباشرةً) عبر ثلاث طرق:</p>
<ol>
<li>بعد أن يعود النداء عودة طبيعية.</li>
<li>عند حدوث حالة panic في النداء.</li>
<li>بعد استدعاء الدالة <code>runtime.Goexit</code> وخروجها تماماً في النداء.</li>
</ol>
<p>على سبيل المثال، في مقطع الشيفرة التالي،</p>
<ul>
<li>سيدخل نداء الدالة <code>f0</code> أو <code>f1</code> طور خروجه بعد أن يعود عودة طبيعية.</li>
<li>سيدخل نداء الدالة <code>f2</code> طور خروجه بعد حدوث حالة panic القسمة على صفر.</li>
<li>سيدخل نداء الدالة <code>f3</code> طور خروجه بعد أن يخرج نداء الدالة <code>runtime.Goexit</code> تماماً.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;runtime&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f0</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">1</span>
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;exits normally:&quot;</span>, x)
	x++
	<span class="hljs-keyword">return</span> x
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">1</span>
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;exits normally:&quot;</span>, x)
	x++
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x, y = <span class="hljs-number">1</span>, <span class="hljs-number">0</span>
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;exits for panicking:&quot;</span>, x)
	x = x / y <span class="hljs-comment">// سيحدث panic</span>
	x++       <span class="hljs-comment">// غير قابل للوصول</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	x := <span class="hljs-number">1</span>
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;exits for Goexiting:&quot;</span>, x)
	x++
	runtime.Goexit()
	<span class="hljs-keyword">return</span> x+x <span class="hljs-comment">// غير قابل للوصول</span>
}
</code></pre>
<p>بالمناسبة، الدالة <code>runtime.Goexit()</code> ليست مخصصة للاستدعاء في الـ goroutine الرئيسية للبرنامج.</p>
<h2 id="ارتباط-حالات-panic-وإشارات-goexit-بنداءات-الدوال">ارتباط حالات panic وإشارات Goexit بنداءات الدوال</h2>
<p>عندما تحدث حالة panic مباشرةً في نداء دالة، نقول إن حالة panic (غير المستردّة) تبدأ بالارتباط بنداء الدالة. وبالمثل، عندما تُستدعى الدالة <code>runtime.Goexit</code> في نداء دالة، نقول إن إشارة Goexit تبدأ بالارتباط بنداء الدالة بعد أن يخرج نداء <code>runtime.Goexit</code> تماماً. وكما شُرح في القسم السابق، فإن ارتباط حالة panic أو إشارة Goexit بنداء دالة سيجعل نداء الدالة يدخل طور خروجه فوراً.</p>
<p>لقد تعلمنا أنه <a href="/article/fundamentals/control-flows-more#panic-recover">يمكن استرداد حالات panic</a>. ومع ذلك، لا توجد طرق لإلغاء إشارة Goexit.</p>
<p>في أي وقت، قد يرتبط نداء دالة بحالة panic واحدة غير مستردّة على الأكثر. وإذا كان النداء مرتبطاً بحالة panic غير مستردّة، فإن:</p>
<ul>
<li>لن يرتبط النداء بأي حالة panic عندما تُستردّ حالة panic غير المستردّة.</li>
<li>عندما تحدث حالة panic جديدة في نداء الدالة، ستحل الجديدة محل القديمة لتصبح حالة panic غير المستردّة المرتبطة بنداء الدالة.</li>
</ul>
<p>على سبيل المثال، في البرنامج التالي، حالة panic المستردّة هي panic 3، وهي آخر حالة panic ترتبط بنداء الدالة <code>main</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		fmt.Println(<span class="hljs-built_in">recover</span>()) <span class="hljs-comment">// 3</span>
	}()

	<span class="hljs-keyword">defer</span> <span class="hljs-built_in">panic</span>(<span class="hljs-number">3</span>) <span class="hljs-comment">// ستحل محل حالة panic 2</span>
	<span class="hljs-keyword">defer</span> <span class="hljs-built_in">panic</span>(<span class="hljs-number">2</span>) <span class="hljs-comment">// ستحل محل حالة panic 1</span>
	<span class="hljs-keyword">defer</span> <span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>) <span class="hljs-comment">// ستحل محل حالة panic 0</span>
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">0</span>)
}
</code></pre>
<p>بما أن إشارات Goexit لا يمكن إلغاؤها، فليس من الضروري الجدال حول ما إذا كان نداء دالة قد يرتبط بإشارة Goexit واحدة على الأكثر أم بأكثر من واحدة.</p>
<p>رغم أن ذلك غير معتاد، قد تتعايش عدة حالات panic غير مستردّة في goroutine واحدة في آن واحد. ترتبط كل واحدة منها بنداء دالة لم يخرج بعد في مكدس نداءات الـ goroutine. وعندما يخرج نداء متداخل تماماً ولا يزال مرتبطاً بحالة panic غير مستردّة، ستنتشر حالة panic غير المستردّة إلى النداء المُحتضِن (مستدعي النداء المتداخل). والتأثير هو نفسه كأن حالة panic حدثت مباشرةً في النداء المُحتضِن. وهذا يعني:</p>
<ul>
<li>إذا كانت هناك حالة panic غير مستردّة قديمة مرتبطة بالنداء المُحتضِن من قبل، فستحل المنتشرة محل القديمة. في هذه الحالة، لا بد أن النداء المُحتضِن قد دخل طور خروجه بالفعل، لذا سيُستدعى نداء الدالة المؤجل التالي في مكدس نداءات defer الخاص به.</li>
<li>إذا لم تكن هناك حالة panic غير مستردّة مرتبطة بالنداء المُحتضِن من قبل، فسترتبط المنتشرة بالنداء المُحتضِن. في هذه الحالة، قد يكون النداء المُحتضِن قد دخل طور خروجه أو لم يدخله. وإذا لم يكن قد دخل، فسيدخله فوراً.</li>
</ul>
<p>إذن، عندما تنتهي goroutine من الخروج، قد توجد حالة panic واحدة غير مستردّة على الأكثر في الـ goroutine. وإذا خرجت الـ goroutine مع حالة panic غير مستردّة، ينهار البرنامج بأكمله، وستُبلَّغ معلومات حالة panic غير المستردّة. وإلا، تخرج الـ goroutine بشكل طبيعي (بسلام).</p>
<p>عند استدعاء دالة، لا توجد في البداية أي حالة panic ولا أي إشارة Goexit مرتبطة بندائها، بصرف النظر عمّا إذا كان مستدعيها (النداء المُحتضِن) قد دخل طور الخروج أم لا. وبالطبع، قد تحدث حالات panic أو قد تُستدعى الدالة <code>runtime.Goexit</code> لاحقاً أثناء تنفيذ النداء، لذا قد ترتبط حالات panic وإشارات Goexit بالنداء لاحقاً.</p>
<p>سينهار البرنامج المثال التالي إذا عمل، لأن حالة panic 2 لا تزال غير مستردّة عندما تخرج الـ goroutine الجديدة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// الـ goroutine الجديدة.</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// هذا نداء مؤجل مجهول.</span>
		<span class="hljs-comment">// عندما يخرج تماماً، ستنتشر حالة panic 2</span>
		<span class="hljs-comment">// إلى نداء الدالة الابتدائية للـ goroutine</span>
		<span class="hljs-comment">// الجديدة، وتحل محل حالة panic 0. ولن</span>
		<span class="hljs-comment">// تُستردّ حالة panic 2 أبداً.</span>
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-comment">// كما شُرح في المثال السابق،</span>
			<span class="hljs-comment">// ستحل حالة panic 2 محل حالة panic 1.</span>
			<span class="hljs-keyword">defer</span> <span class="hljs-built_in">panic</span>(<span class="hljs-number">2</span>)

			<span class="hljs-comment">// عندما يخرج نداء الدالة المجهولة تماماً،</span>
			<span class="hljs-comment">// ستنتشر حالة panic 1 إلى النداء المؤجل</span>
			<span class="hljs-comment">// المجهول المُحتضِن (وترتبط به).</span>
			<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
				<span class="hljs-comment">// بمجرد حدوث حالة panic 1، ستكون هناك</span>
				<span class="hljs-comment">// حالتا panic غير مستردّتين متعايشتان</span>
				<span class="hljs-comment">// في الـ goroutine الجديدة. إحداهما</span>
				<span class="hljs-comment">// (panic 0) مرتبطة بنداء الدالة الابتدائية</span>
				<span class="hljs-comment">// للـ goroutine الجديدة، والأخرى (panic 1)</span>
				<span class="hljs-comment">// مرتبطة بنداء الدالة المجهولة الحالي.</span>
				<span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
			}()
		}()
		<span class="hljs-built_in">panic</span>(<span class="hljs-number">0</span>)
	}()

	<span class="hljs-keyword">select</span>{}
}
</code></pre>
<p>المخرجات (عند تصريف البرنامج أعلاه بالمصرِّف القياسي لـ Go الإصدار v1.25.n):</p>
<pre><code>
panic: 0
	panic: 1
	panic: 2

...
</code></pre>
<p>صيغة المخرجات ليست مثالية، وقد تدفع بعض الناس إلى الاعتقاد بأن حالة panic 0 هي حالة panic النهائية غير المستردّة، بينما حالة panic النهائية غير المستردّة هي في الواقع panic 2.</p>
<p>وبالمثل، عندما يخرج نداء متداخل تماماً وهو مرتبط بإشارة Goexit، فستنتشر إشارة Goexit أيضاً إلى النداء المُحتضِن (وترتبط به). وسيجعل ذلك النداء المُحتضِن يدخل طور خروجه فوراً (إن لم يكن قد دخله).</p>
<p>عندما ترتبط إشارة Goexit بنداء دالة، إذا كان نداء الدالة مرتبطاً بحالة panic غير مستردّة، فسيُستردّ الـ panic (بصراحة، هذا غريب بالنسبة لي). على سبيل المثال، سيخرج البرنامج التالي بسلام، لأن حالة panic «bye» ستُستردّ بواسطة إشارة Goexit.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;runtime&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// ستُعطّل إشارة Goexit حالة panic &quot;bye&quot;.</span>
	<span class="hljs-keyword">defer</span> runtime.Goexit()
	<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye&quot;</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> f()

	<span class="hljs-keyword">for</span> runtime.NumGoroutine() &gt; <span class="hljs-number">1</span> {
		runtime.Gosched()
	}
}
</code></pre>
<h2 id="بعض-نداءات-recover-بلا-تأثير">بعض نداءات <code>recover</code> بلا تأثير</h2>
<p>يجب استدعاء الدالة المدمجة <code>recover</code> في مواضع مناسبة لتؤثّر. وإلا، تكون النداءات بلا تأثير. على سبيل المثال، لا يستردّ أي من نداءات <code>recover</code> في المثال التالي حالة panic «bye».</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
		}()
	}()
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
		}()
	}()
	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
		}()
	}()
	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
	}()
	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
	}()
	<span class="hljs-built_in">recover</span>()       <span class="hljs-comment">// بلا تأثير</span>
	<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>
	<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye&quot;</span>)
}
</code></pre>
<p>نعلم بالفعل أن نداء <code>recover</code> التالي يؤثّر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// يؤثّر</span>
	}()

	<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye&quot;</span>)
}
</code></pre>
<p>فلماذا لا تؤثّر نداءات <code>recover</code> تلك في المثال الأول من القسم الحالي؟ لنقرأ النسخة الحالية من <a href="https://golang.org/ref/spec#Handling_panics">مواصفات Go</a>:</p>
<blockquote>
<p>تكون القيمة المُرجَعة من <code>recover</code> هي <code>nil</code> إذا تحقق أي من الشروط التالية:</p>
<ul>
<li>كانت معطى <code>panic</code> هو nil؛</li>
<li>الـ goroutine ليست في حالة panic؛</li>
<li>لم تُستدعَ <code>recover</code> مباشرةً بواسطة دالة مؤجلة.</li>
</ul>
</blockquote>
<p>يوجد <a href="/article/fundamentals/panic-and-recover-use-cases#avoid-verbose">مثال</a> يوضّح حالة الشرط الأول في المقال السابق.</p>
<p>معظم نداءات <code>recover</code> في المثال الأول من القسم الحالي تحقق الشرط الثاني أو الثالث المذكورين في مواصفات Go، باستثناء النداء الأول. نعم، هنا، الأوصاف الحالية ليست دقيقة بعد. ينبغي وصف الشرط الثالث على النحو التالي:</p>
<ul>
<li>لم تُستدعَ <code>recover</code> مباشرةً بواسطة نداء دالة مؤجلة استُدعي مباشرةً بواسطة نداء الدالة المرتبط بحالة panic المتوقّع استردادها.</li>
</ul>
<p>في المثال الأول من القسم الحالي، حالة panic المتوقّع استردادها مرتبطة بنداء الدالة <code>main</code>. النداء الأول لـ <code>recover</code> يُستدعى مباشرةً بواسطة نداء دالة مؤجلة، لكن نداء الدالة المؤجلة هذا ليس مستدعىً مباشرةً بواسطة نداء الدالة <code>main</code>. لهذا السبب يكون النداء الأول لـ <code>recover</code> بلا تأثير.</p>
<p>في الواقع، لا تشرح مواصفات Go الحالية جيداً أيضاً سبب عدم تأثير النداء الثاني لـ <code>recover</code> (بحسب ترتيب أسطر الشيفرة)، المتوقّع أن يستردّ حالة panic 1، في المثال التالي.</p>
<pre><code class="language-go">
<span class="hljs-comment">// هذا البرنامج يخرج دون استرداد حالة panic 1.</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// هذه تستردّ حالة panic 2</span>
		}()

		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>() <span class="hljs-comment">// بلا تأثير</span>

		<span class="hljs-built_in">panic</span>(<span class="hljs-number">2</span>)
	}()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	demo()
}
</code></pre>
<p>ما لا تذكره مواصفات Go هو أن كل نداء <code>recover</code> يُنظر إليه كمحاولة لاسترداد أحدث حالة panic غير مستردّة في الـ goroutine الحالية.</p>
<p>يرى وقت تشغيل Go أن النداء الثاني لـ <code>recover</code> في المثال أعلاه يحاول استرداد أحدث حالة panic غير مستردّة، أي panic 2، وهي مرتبطة بنداء المستدعي للنداء الثاني لـ <code>recover</code>. والنداء الثاني لـ <code>recover</code> ليس مستدعىً مباشرةً بواسطة نداء دالة مؤجلة استدعته الدالة المرتبطة، بل يُستدعى مباشرةً بواسطة الدالة المرتبطة. لهذا السبب يكون النداء الثاني لـ <code>recover</code> بلا تأثير.</p>
<h2 id="الخلاصة">الخلاصة</h2>
<p>حسناً، الآن، لنجرّب صياغة وصف موجز لأي نداءات <code>recover</code> ستؤثّر:</p>
<p>لا يؤثّر نداء <code>recover</code> إلا إذا كان المستدعي المباشر لنداء <code>recover</code> نداءً مؤجلاً، وكان المستدعي المباشر للنداء المؤجل مرتبطاً بأحدث حالة panic غير مستردّة في الـ goroutine الحالية. ونداء <code>recover</code> الفعّال يفصل أحدث حالة panic غير مستردّة عن نداء الدالة المرتبط بها، ويُرجع القيمة التي مُرّرت إلى نداء <code>panic</code> الذي أنتج أحدث حالة panic غير مستردّة.</p>
`,l={slug:s,group:n,title:a,headings:p,html:c};export{l as default,n as group,p as headings,c as html,s as slug,a as title};
