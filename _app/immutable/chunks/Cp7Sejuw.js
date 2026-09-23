const s="memory-model",n="fundamentals",a="ضمانات ترتيب الذاكرة في Go",l=[{depth:2,id:"عن-ترتيب-الذاكرة",text:"عن ترتيب الذاكرة"},{depth:2,id:"نموذج-ذاكرة-go",text:"نموذج ذاكرة Go"},{depth:3,id:"إنشاء-الـ-goroutine-يحدث-قبل-تنفيذ-الـ-goroutine",text:"إنشاء الـ goroutine يحدث قبل تنفيذ الـ goroutine"},{depth:3,id:"ضمانات-الترتيب-المتعلقة-بعمليات-القنوات",text:"ضمانات الترتيب المتعلقة بعمليات القنوات"},{depth:3,id:"ضمانات-الترتيب-المتعلقة-بـ-mutex",text:"ضمانات الترتيب المتعلقة بـ mutex"},{depth:3,id:"ضمانات-الترتيب-التي-تقدمها-قيم-syncwaitgroup",text:"ضمانات الترتيب التي تقدِّمها قيم sync.WaitGroup"},{depth:3,id:"ضمانات-الترتيب-التي-تقدمها-قيم-synconce",text:"ضمانات الترتيب التي تقدِّمها قيم sync.Once"},{depth:3,id:"ضمانات-الترتيب-التي-تقدمها-قيم-synccond",text:"ضمانات الترتيب التي تقدِّمها قيم sync.Cond"},{depth:3,id:"ضمانات-الترتيب-المتعلقة-بالعمليات-الذرية",text:"ضمانات الترتيب المتعلقة بالعمليات الذرية"},{depth:3,id:"ضمانات-الترتيب-المتعلقة-بالمنهيات-finalizers",text:"ضمانات الترتيب المتعلقة بالمنهيات (finalizers)"}],p=`<h2 id="عن-ترتيب-الذاكرة">عن ترتيب الذاكرة</h2>
<p>كثيراً ما يُجري العديد من المصرِّفات (في وقت التصريف) ومعالجات CPU (في وقت التشغيل) بعض التحسينات عبر تعديل ترتيبات التعليمات، بحيث قد تختلف ترتيبات تنفيذ التعليمات عن الترتيبات المعروضة في الشيفرة. ويُسمى ترتيب التعليمات أيضاً غالباً <a href="https://en.wikipedia.org/wiki/Memory_ordering">ترتيب الذاكرة</a>.</p>
<p>بطبيعة الحال، لا يمكن أن تكون إعادة ترتيب التعليمات عشوائية. فالشرط الأساسي لإعادة الترتيب داخل goroutine معينة هو ألا تكون إعادة الترتيب قابلة للكشف من قِبل الـ goroutine نفسها إذا لم تشارك هذه الـ goroutine بيانات مع goroutines أخرى. بعبارة أخرى، من منظور هذه الـ goroutine، يمكنها أن تعتبر ترتيب تنفيذ تعليماتها دائماً مطابقاً للترتيب المحدد في الشيفرة، حتى لو حدثت إعادة ترتيب التعليمات فعلاً في داخلها.</p>
<p>لكن إذا شاركت بعض الـ goroutines في بعض البيانات، فإن إعادة ترتيب التعليمات التي تحدث داخل إحدى هذه الـ goroutines قد تلاحظها الـ goroutines الأخرى، وتؤثر في سلوكيات كل هذه الـ goroutines. ومشاركة البيانات بين الـ goroutines شائعة في البرمجة المتزامنة. وإذا تجاهلنا النتائج الناتجة عن إعادة ترتيب التعليمات، فقد تصبح سلوكيات برامجنا المتزامنة معتمدة على المصرِّف وCPU، وغالباً غير طبيعية.</p>
<p>إليك برنامج Go غير احترافي لا يراعي إعادة ترتيب التعليمات. وقد وُسِّع البرنامج من مثال في الوثائق الرسمية <a href="https://golang.org/ref/mem">نموذج ذاكرة Go 1</a>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;log&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;runtime&quot;</span>

<span class="hljs-keyword">var</span> a <span class="hljs-type">string</span>
<span class="hljs-keyword">var</span> done <span class="hljs-type">bool</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">setup</span><span class="hljs-params">()</span></span> {
	a = <span class="hljs-string">&quot;hello, world&quot;</span>
	done = <span class="hljs-literal">true</span>
	<span class="hljs-keyword">if</span> done {
		log.Println(<span class="hljs-built_in">len</span>(a)) <span class="hljs-comment">// يطبع دائماً 12 عند طباعته</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> setup()

	<span class="hljs-keyword">for</span> !done {
		runtime.Gosched()
	}
	log.Println(a) <span class="hljs-comment">// المتوقع طباعته: hello, world</span>
}
</code></pre>
<p>من المحتمل جداً أن يكون سلوك هذا البرنامج كما نتوقع، أي سيُطبع النص <code>hello, world</code>. لكن سلوك هذا البرنامج يعتمد على المصرِّف وCPU. فإذا صُرِّف البرنامج بمصرِّف مختلف، أو بإصدار لاحق من المصرِّف، أو شُغِّل على معمارية مختلفة، فقد لا يُطبع النص <code>hello, world</code>، أو قد يُطبع نص مختلف عن <code>hello, world</code>. والسبب أن المصرِّفات ووحدات CPU قد تتبادل ترتيبات تنفيذ أول سطرين في الدالة <code>setup</code>، بحيث قد تصبح النتيجة النهائية للدالة <code>setup</code> هي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">setup</span><span class="hljs-params">()</span></span> {
	done = <span class="hljs-literal">true</span>
	a = <span class="hljs-string">&quot;hello, world&quot;</span>
	<span class="hljs-keyword">if</span> done {
		log.Println(<span class="hljs-built_in">len</span>(a))
	}
}
</code></pre>
<p>لا تستطيع الـ goroutine الخاصة بالدالة <code>setup</code> في البرنامج أعلاه ملاحظة إعادة الترتيب، لذا سيطبع السطر <code>log.Println(len(a))</code> دائماً <code>12</code> (إذا نُفِّذ هذا السطر قبل خروج البرنامج). لكن الـ goroutine الرئيسية قد تلاحظ إعادة الترتيب، ولهذا قد لا يكون النص المطبوع <code>hello, world</code>.</p>
<p>إلى جانب مشكلة تجاهل إعادة ترتيب الذاكرة، توجد تسابقات بيانات في البرنامج. فلم تُجرَ أي عمليات مزامنة عند استخدام المتغيرين <code>a</code> و<code>done</code>. لذا فإن البرنامج أعلاه مثال مليء بأخطاء البرمجة المتزامنة. ولا ينبغي لمبرمج Go محترف أن يرتكب هذه الأخطاء.</p>
<p>يمكننا استخدام الأمر <code>go build -race</code> الموفَّر في سلسلة أدوات Go (Go Toolchain) لبناء برنامج، ثم تشغيل الملف التنفيذي الناتج للتحقق مما إذا كانت هناك تسابقات بيانات في البرنامج أم لا.</p>
<h2 id="نموذج-ذاكرة-go">نموذج ذاكرة Go</h2>
<p>أحياناً نحتاج إلى ضمان أن تنفيذ بعض أسطر الشيفرة في goroutine ما يجب أن يحدث قبل (أو بعد) تنفيذ بعض أسطر الشيفرة في goroutine أخرى (من منظور أيٍّ من الـ goroutineين)، للحفاظ على صحة البرنامج. وقد تسبب إعادة ترتيب التعليمات بعض المتاعب في مثل هذه الحالات. فكيف ينبغي أن نتصرف لمنع إعادة ترتيب تعليمات معينة محتملة؟</p>
<p>توفِّر معماريات CPU المختلفة تعليمات سياج (fence instructions) مختلفة لمنع أنواع مختلفة من إعادة ترتيب التعليمات. وتوفِّر بعض لغات البرمجة دوال مقابلة لإدراج تعليمات السياج هذه في الشيفرة. لكن فهم تعليمات السياج واستخدامها استخداماً صحيحاً يرفع سقف البرمجة المتزامنة.</p>
<p>فلسفة تصميم Go هي استخدام أقل عدد ممكن من الميزات لدعم أكبر عدد ممكن من حالات الاستخدام، مع ضمان كفاءة تنفيذ شيفرة جيدة بما يكفي إجمالاً. لذا لا توفِّر ميزات Go المدمجة والحزم القياسية طرقاً مباشرة لاستخدام تعليمات سياج CPU. في الواقع، تُستخدم تعليمات سياج CPU في تنفيذ جميع أنواع تقنيات المزامنة المدعومة في Go. لذا ينبغي أن نستخدم تقنيات المزامنة هذه لضمان ترتيبات تنفيذ الشيفرة المتوقعة.</p>
<p>سيسرد ما تبقى من هذا المقال بعض ترتيبات تنفيذ الشيفرة المضمونة (وغير المضمونة) في Go، والتي ذُكرت أو لم تُذكر في <a href="https://golang.org/ref/mem">نموذج ذاكرة Go 1</a> ووثائق Go الرسمية الأخرى.</p>
<p>في الأوصاف التالية، إذا قلنا إن الحدث <code>A</code> مضمون الحدوث قبل الحدث <code>B</code>، فهذا يعني أن أيَّاً من الـ goroutines المشاركة في الحدثين ستلاحظ أن أي جملة معروضة قبل الحدث <code>A</code> في الشيفرة المصدرية ستُنفَّذ قبل أي جملة معروضة بعد الحدث <code>B</code> في الشيفرة المصدرية. أما الـ goroutines الأخرى غير المعنية، فقد تختلف الترتيبات التي تلاحظها عمّا وُصف للتو.</p>
<h3 id="إنشاء-الـ-goroutine-يحدث-قبل-تنفيذ-الـ-goroutine">إنشاء الـ goroutine يحدث قبل تنفيذ الـ goroutine</h3>
<p>في الدالة التالية، سيُنفَّذ الإسناد <code>x, y = 123, 789</code> قبل النداء <code>fmt.Println(x)</code>، وسيُنفَّذ النداء <code>fmt.Println(x)</code> قبل النداء <code>fmt.Println(y)</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x, y <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">()</span></span> {
	x, y = <span class="hljs-number">123</span>, <span class="hljs-number">789</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		fmt.Println(x)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			fmt.Println(y)
		}()
	}()
}
</code></pre>
<p>لكن ترتيبات تنفيذ الجمل الثلاث في الدالة التالية غير حتمية. وتوجد تسابقات بيانات في هذه الدالة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x, y <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// قد يطبع 0 أو 123 أو غير ذلك.</span>
		fmt.Println(x)
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// قد يطبع 0 أو 789 أو غير ذلك.</span>
		fmt.Println(y)
	}()
	x, y = <span class="hljs-number">123</span>, <span class="hljs-number">789</span>
}
</code></pre>
<h3 id="ضمانات-الترتيب-المتعلقة-بعمليات-القنوات">ضمانات الترتيب المتعلقة بعمليات القنوات</h3>
<p>يسرد نموذج ذاكرة Go 1 ضمانات الترتيب الثلاث التالية المتعلقة بالقنوات.</p>
<ol>
<li>الإرسال الناجح رقم n إلى قناة يحدث قبل اكتمال الاستقبال الناجح رقم n من تلك القناة، سواء كانت القناة مخزّنة أم غير مخزّنة.</li>
<li>الاستقبال الناجح رقم n من قناة سعتها m يحدث قبل اكتمال الإرسال الناجح رقم (n+m) إلى تلك القناة. وعلى وجه الخصوص، إذا كانت تلك القناة غير مخزّنة (<code>m == 0</code>)، فإن الاستقبال الناجح رقم n من تلك القناة يحدث قبل اكتمال الإرسال الناجح رقم n إلى تلك القناة.</li>
<li>إغلاق قناة يحدث قبل اكتمال استقبال إذا أرجع هذا الاستقبال القيمة الصفرية لأن القناة مغلقة.</li>
</ol>
<p>في الواقع، اكتمال الإرسال الناجح رقم n إلى قناة واكتمال الاستقبال الناجح رقم n من القناة نفسها هما الحدث نفسه.</p>
<p>إليك مثالاً يُظهر بعض ترتيبات تنفيذ الشيفرة المضمونة عند استخدام قناة غير مخزّنة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> c = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		a = <span class="hljs-number">1</span>
		c &lt;- <span class="hljs-literal">true</span>
		<span class="hljs-keyword">if</span> b != <span class="hljs-number">1</span> { <span class="hljs-comment">// مستحيل</span>
			<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;b != 1&quot;</span>) <span class="hljs-comment">// لن يحدث أبداً</span>
		}
	}()

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		b = <span class="hljs-number">1</span>
		&lt;-c
		<span class="hljs-keyword">if</span> a != <span class="hljs-number">1</span>  { <span class="hljs-comment">// مستحيل</span>
			<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;a != 1&quot;</span>) <span class="hljs-comment">// لن يحدث أبداً</span>
		}
	}()
}
</code></pre>
<p>هنا، بالنسبة إلى الـ goroutineين الجديدتين المُنشأتين، تُضمَن الترتيبات التالية:</p>
<ul>
<li>ينتهي تنفيذ الإسناد <code>b = 1</code> قطعاً قبل تقييم الشرط <code>b != 1</code>.</li>
<li>ينتهي تنفيذ الإسناد <code>a = 1</code> قطعاً قبل تقييم الشرط <code>a != 1</code>.</li>
</ul>
<p>لذا لن يُنفَّذ أيٌّ من نداءَي <code>panic</code> في المثال أعلاه أبداً. لكن نداءات <code>panic</code> في المثال التالي قد تُنفَّذ.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b, x, y <span class="hljs-type">int</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		a = <span class="hljs-number">1</span>
		c &lt;- <span class="hljs-literal">true</span>
		x = <span class="hljs-number">1</span>
	}()

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		b = <span class="hljs-number">1</span>
		&lt;-c
		y = <span class="hljs-number">1</span>
	}()

	<span class="hljs-comment">// توجد تسابقات بيانات كثيرة في هذه الـ goroutine.</span>
	<span class="hljs-comment">// لا تكتب شيفرة كهذه.</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">if</span> x == <span class="hljs-number">1</span> {
			<span class="hljs-keyword">if</span> a != <span class="hljs-number">1</span> { <span class="hljs-comment">// محتمل</span>
				<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;a != 1&quot;</span>) <span class="hljs-comment">// قد يحدث</span>
			}
			<span class="hljs-keyword">if</span> b != <span class="hljs-number">1</span> { <span class="hljs-comment">// محتمل</span>
				<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;b != 1&quot;</span>) <span class="hljs-comment">// قد يحدث</span>
			}
		}

		<span class="hljs-keyword">if</span> y == <span class="hljs-number">1</span> {
			<span class="hljs-keyword">if</span> a != <span class="hljs-number">1</span> { <span class="hljs-comment">// محتمل</span>
				<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;a != 1&quot;</span>) <span class="hljs-comment">// قد يحدث</span>
			}
			<span class="hljs-keyword">if</span> b != <span class="hljs-number">1</span> { <span class="hljs-comment">// محتمل</span>
				<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;b != 1&quot;</span>) <span class="hljs-comment">// قد يحدث</span>
			}
		}
	}()
}
</code></pre>
<p>هنا، بالنسبة إلى الـ goroutine الثالثة، وهي غير معنية بالعمليات على القناة <code>c</code>، لن يُضمَن لها ملاحظة الترتيبات التي لاحظتها الـ goroutineان الجديدتان الأولى والثانية. لذا قد يُنفَّذ أيٌّ من نداءات <code>panic</code> الأربعة.</p>
<p>في الواقع، تضمن معظم تطبيقات المصرِّفات عدم تنفيذ نداءات <code>panic</code> الأربعة في المثال أعلاه أبداً، لكن وثائق Go الرسمية لا تقدِّم هذه الضمانات قط. لذا فالشيفرة في المثال أعلاه ليست متوافقة بين المصرِّفات المختلفة ولا بين إصدارات المصرِّف المختلفة. ينبغي أن نلتزم بوثائق Go الرسمية لكتابة شيفرة Go احترافية.</p>
<p>إليك مثالاً يستخدم قناة مخزّنة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> k, l, m, n, x, y <span class="hljs-type">int</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>, <span class="hljs-number">2</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		k = <span class="hljs-number">1</span>
		c &lt;- <span class="hljs-literal">true</span>
		l = <span class="hljs-number">1</span>
		c &lt;- <span class="hljs-literal">true</span>
		m = <span class="hljs-number">1</span>
		c &lt;- <span class="hljs-literal">true</span>
		n = <span class="hljs-number">1</span>
	}()

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		x = <span class="hljs-number">1</span>
		&lt;-c
		y = <span class="hljs-number">1</span>
	}()
}
</code></pre>
<p>تُضمَن الترتيبات التالية:</p>
<ul>
<li>ينتهي تنفيذ <code>k = 1</code> قبل تنفيذ <code>y = 1</code>.</li>
<li>ينتهي تنفيذ <code>x = 1</code> قبل تنفيذ <code>n = 1</code>.</li>
</ul>
<p>لكن تنفيذ <code>x = 1</code> ليس مضموناً حدوثه قبل تنفيذ <code>l = 1</code> و<code>m = 1</code>، كما أن تنفيذ <code>l = 1</code> و<code>m = 1</code> ليس مضموناً حدوثه قبل تنفيذ <code>y = 1</code>.</p>
<p>فيما يلي مثال على إغلاق قناة. في هذا المثال، يُضمَن انتهاء تنفيذ <code>k = 1</code> قبل تنفيذ <code>y = 1</code>، لكن ليس مضموناً انتهاؤه قبل تنفيذ <code>x = 1</code>،</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f6</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> k, x, y <span class="hljs-type">int</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>, <span class="hljs-number">1</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		c &lt;- <span class="hljs-literal">true</span>
		k = <span class="hljs-number">1</span>
		<span class="hljs-built_in">close</span>(c)
	}()

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		&lt;-c
		x = <span class="hljs-number">1</span>
		&lt;-c
		y = <span class="hljs-number">1</span>
	}()
}
</code></pre>
<h3 id="ضمانات-الترتيب-المتعلقة-بـ-mutex">ضمانات الترتيب المتعلقة بـ mutex</h3>
<p>فيما يلي ضمانات الترتيب المتعلقة بـ mutex في Go.</p>
<ol>
<li>بالنسبة إلى قيمة قابلة للعنونة <code>m</code> من النوع <code>Mutex</code> أو <code>RWMutex</code> في الحزمة القياسية <code>sync</code>، فإن نداء الطريقة <code>m.Unlock()</code> الناجح رقم n يحدث قبل إرجاع نداء الطريقة <code>m.Lock()</code> رقم (n+1).</li>
<li>بالنسبة إلى قيمة قابلة للعنونة <code>rw</code> من النوع <code>RWMutex</code>، إذا كان نداء الطريقة <code>rw.Lock()</code> رقم n قد أُرجع، فإن نداء الطريقة <code>rw.Unlock()</code> الناجح رقم n يحدث قبل إرجاع أي نداء للطريقة <code>rw.RLock()</code> مضمون الحدوث بعد إرجاع نداء الطريقة <code>rw.Lock()</code> رقم n.</li>
<li>بالنسبة إلى قيمة قابلة للعنونة <code>rw</code> من النوع <code>RWMutex</code>، إذا كان نداء الطريقة <code>rw.RLock()</code> رقم n قد أُرجع، فإن نداء الطريقة <code>rw.RUnlock()</code> الناجح رقم m، حيث <code>m &lt;= n</code>، يحدث قبل إرجاع أي نداء للطريقة <code>rw.Lock()</code> مضمون الحدوث بعد إرجاع نداء الطريقة <code>rw.RLock()</code> رقم n.</li>
</ol>
<p>في المثال التالي، تُضمَن الترتيبات التالية:</p>
<ul>
<li>ينتهي تنفيذ <code>a = 1</code> قبل تنفيذ <code>b = 1</code>. 1. ينتهي تنفيذ <code>m = 1</code> قبل تنفيذ <code>n = 1</code>.</li>
</ul>
<ol start="2">
<li>ينتهي تنفيذ <code>x = 1</code> قبل تنفيذ <code>y = 1</code>.</li>
</ol>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fab</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> l sync.Mutex <span class="hljs-comment">// أو sync.RWMutex</span>

	l.Lock()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		l.Lock()
		b = <span class="hljs-number">1</span>
		l.Unlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		a = <span class="hljs-number">1</span>
		l.Unlock()
	}()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fmn</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m, n <span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> l sync.RWMutex

	l.RLock()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		l.Lock()
		n = <span class="hljs-number">1</span>
		l.Unlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		m = <span class="hljs-number">1</span>
		l.RUnlock()
	}()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fxy</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x, y <span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> l sync.RWMutex

	l.Lock()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		l.RLock()
		y = <span class="hljs-number">1</span>
		l.RUnlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		x = <span class="hljs-number">1</span>
		l.Unlock()
	}()
}
</code></pre>
<p>لاحظ أنه في الشيفرة التالية، وفق وثائق Go الرسمية، لا يُضمَن انتهاء تنفيذ <code>p = 1</code> قبل تنفيذ <code>q = 1</code>، مع أن معظم المصرِّفات تقدِّم هذه الضمانات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> p, q <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fpq</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> l sync.Mutex
	p = <span class="hljs-number">1</span>
	l.Lock()
	l.Unlock()
	q = <span class="hljs-number">1</span>
}
</code></pre>
<h3 id="ضمانات-الترتيب-التي-تقدمها-قيم-syncwaitgroup">ضمانات الترتيب التي تقدِّمها قيم <code>sync.WaitGroup</code></h3>
<p>في لحظة معينة، افترض أن العداد الذي تحتفظ به قيمة قابلة للعنونة <code>wg</code> من النوع <code>sync.WaitGroup</code> ليس صفراً. إذا وُجدت مجموعة من نداءات الطريقة <code>wg.Add(n)</code> تُستدعى بعد تلك اللحظة، ويمكننا التأكد من أن آخر نداء مُرجَع فقط بين مجموعة النداءات هو الذي سيعدِّل العداد الذي تحتفظ به <code>wg</code> إلى الصفر، فإن كل نداء من مجموعة النداءات مضمون الحدوث قبل إرجاع نداء الطريقة <code>wg.Wait</code> المستدعى بعد تلك اللحظة.</p>
<p>لاحظ أن <code>wg.Done()</code> مكافئ لـ <code>wg.Add(-1)</code>.</p>
<p>يرجى قراءة <a href="/article/fundamentals/concurrent-synchronization-more#waitgroup">شروح النوع <code>sync.WaitGroup</code></a> لمعرفة كيفية استخدام قيم <code>sync.WaitGroup</code>.</p>
<h3 id="ضمانات-الترتيب-التي-تقدمها-قيم-synconce">ضمانات الترتيب التي تقدِّمها قيم <code>sync.Once</code></h3>
<p>يرجى قراءة <a href="/article/fundamentals/concurrent-synchronization-more#once">شروح النوع <code>sync.Once</code></a> لمعرفة ضمانات الترتيب التي تقدِّمها قيم <code>sync.Once</code> وكيفية استخدام قيم <code>sync.Once</code>.</p>
<h3 id="ضمانات-الترتيب-التي-تقدمها-قيم-synccond">ضمانات الترتيب التي تقدِّمها قيم <code>sync.Cond</code></h3>
<p>من الصعب بعض الشيء تقديم وصف واضح لضمانات الترتيب التي تقدِّمها قيم <code>sync.Cond</code>. يرجى قراءة <a href="/article/fundamentals/concurrent-synchronization-more#cond">شروح النوع <code>sync.Cond</code></a> لمعرفة كيفية استخدام قيم <code>sync.Cond</code>.</p>
<h3 id="ضمانات-الترتيب-المتعلقة-بالعمليات-الذرية">ضمانات الترتيب المتعلقة بالعمليات الذرية</h3>
<p>منذ Go 1.19، تنص وثائق نموذج ذاكرة Go 1 رسمياً على أن جميع العمليات الذرية المنفَّذة في برامج Go تتصرف كما لو نُفِّذت بترتيب متسق تسلسلياً ما. وإذا لاحظت عملية ذرية B أثر عملية ذرية A، فإن A تكون متزامنة قبل B.</p>
<p>وفقاً للأوصاف، في الشيفرة التالية، يُضمَن حدوث عملية الكتابة الذرية على المتغير <code>b</code> قبل عملية القراءة الذرية التي نتيجتها <code>1</code> على المتغير نفسه. وبالتالي، يُضمَن أيضاً حدوث عملية الكتابة على المتغير <code>a</code> قبل عملية القراءة على المتغير نفسه. لذا يُضمَن أن يطبع البرنامج التالي <code>2</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;runtime&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int32</span> = <span class="hljs-number">0</span>, <span class="hljs-number">0</span>

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		a = <span class="hljs-number">2</span>
		atomic.StoreInt32(&amp;b, <span class="hljs-number">1</span>)
	}()

	<span class="hljs-keyword">for</span> {
		<span class="hljs-keyword">if</span> n := atomic.LoadInt32(&amp;b); n == <span class="hljs-number">1</span> {
			<span class="hljs-comment">// يطبع السطر التالي دائماً 2.</span>
			fmt.Println(a)
			<span class="hljs-keyword">break</span>
		}
		runtime.Gosched()
	}
}
</code></pre>
<p>يرجى قراءة <a href="/article/fundamentals/concurrent-atomic-operation">هذا المقال</a> لمعرفة كيفية إجراء العمليات الذرية.</p>
<h3 id="ضمانات-الترتيب-المتعلقة-بالمنهيات-finalizers">ضمانات الترتيب المتعلقة بالمنهيات (finalizers)</h3>
<p>نداء <code>runtime.SetFinalizer(x, f)</code> يحدث قبل نداء الإنهاء <code>f(x)</code>.</p>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
