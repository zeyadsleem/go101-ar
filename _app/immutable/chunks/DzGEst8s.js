const s="channel-use-cases",n="fundamentals",a="حالات استخدام القنوات",l=[{depth:2,id:"استخدام-القنوات-كـfuturespromises",text:"استخدام القنوات كـFutures/Promises"},{depth:3,id:"إرجاع-قنوات-استقبال-فقط-كنتائج",text:"إرجاع قنوات استقبال فقط كنتائج"},{depth:3,id:"تمرير-قنوات-إرسال-فقط-كمعطيات",text:"تمرير قنوات إرسال فقط كمعطيات"},{depth:3,id:"فوز-أول-استجابة",text:"فوز أول استجابة"},{depth:3,id:"المزيد-من-صيغ-الطلب-الاستجابة",text:"المزيد من صيغ الطلب-الاستجابة"},{depth:2,id:"استخدام-القنوات-للإشعارات",text:"استخدام القنوات للإشعارات"},{depth:3,id:"إشعار-من-1-إلى-1-بإرسال-قيمة-إلى-قناة",text:"إشعار من 1 إلى 1 بإرسال قيمة إلى قناة"},{depth:3,id:"إشعار-من-1-إلى-1-باستقبال-قيمة-من-قناة",text:"إشعار من 1 إلى 1 باستقبال قيمة من قناة"},{depth:3,id:"إشعارات-من-n-إلى-1-ومن-1-إلى-n",text:"إشعارات من N إلى 1 ومن 1 إلى N"},{depth:3,id:"إشعارات-البث-من-1-إلى-n-بإغلاق-قناة",text:"إشعارات البثّ (من 1 إلى N) بإغلاق قناة"},{depth:3,id:"المؤقت-إشعار-مجدول",text:"المؤقّت: إشعار مجدول"},{depth:2,id:"استخدام-القنوات-كأقفال-mutex",text:"استخدام القنوات كأقفال mutex"},{depth:2,id:"استخدام-القنوات-كسيمافورات-عدية",text:"استخدام القنوات كسيمافورات عدّية"},{depth:2,id:"الحوار-ping-pong",text:"الحوار (Ping-Pong)"},{depth:2,id:"قناة-مغلفة-داخل-قناة",text:"قناة مغلَّفة داخل قناة"},{depth:2,id:"فحص-أطوال-القنوات-وسعاتها",text:"فحص أطوال القنوات وسعاتها"},{depth:2,id:"حجب-الـgoroutine-الحالية-إلى-الأبد",text:"حجب الـgoroutine الحالية إلى الأبد"},{depth:2,id:"الإرسال-المحاول-والاستقبال-المحاول",text:"الإرسال المحاوِل والاستقبال المحاوِل"},{depth:3,id:"فحص-ما-إذا-كانت-قناة-مغلقة-دون-حجب-الـgoroutine-الحالية",text:"فحص ما إذا كانت قناة مغلقة دون حجب الـgoroutine الحالية"},{depth:3,id:"تحديد-الذروةالاندفاع",text:"تحديد الذروة/الاندفاع"},{depth:3,id:"طريقة-أخرى-لتنفيذ-حالة-استخدام-فوز-أول-استجابة",text:"طريقة أخرى لتنفيذ حالة استخدام فوز أول استجابة"},{depth:3,id:"الطريقة-الثالثة-لتنفيذ-حالة-استخدام-فوز-أول-استجابة",text:"الطريقة الثالثة لتنفيذ حالة استخدام فوز أول استجابة"},{depth:3,id:"المهلة-الزمنية",text:"المهلة الزمنية"},{depth:3,id:"المؤقت-الدوري",text:"المؤقّت الدوري"},{depth:3,id:"تحديد-المعدل",text:"تحديد المعدل"},{depth:3,id:"التبديلات",text:"التبديلات"},{depth:3,id:"التحكم-في-أوزان-احتمال-تنفيذ-الشيفرة",text:"التحكم في أوزان احتمال تنفيذ الشيفرة"},{depth:3,id:"select-من-عدد-ديناميكي-من-الحالات",text:"select من عدد ديناميكي من الحالات"},{depth:2,id:"التعامل-مع-تدفقات-البيانات",text:"التعامل مع تدفّقات البيانات"},{depth:3,id:"توليدجمعتحميل-البيانات",text:"توليد/جمع/تحميل البيانات"},{depth:3,id:"تجميع-البيانات",text:"تجميع البيانات"},{depth:3,id:"تقسيم-البيانات",text:"تقسيم البيانات"},{depth:3,id:"تركيب-البيانات",text:"تركيب البيانات"},{depth:3,id:"تفكيك-البيانات",text:"تفكيك البيانات"},{depth:3,id:"تكرارنشر-البيانات",text:"تكرار/نشر البيانات"},{depth:3,id:"حسابتحليل-البيانات",text:"حساب/تحليل البيانات"},{depth:3,id:"التحقق-من-البياناتتصفيتها",text:"التحقق من البيانات/تصفيتها"},{depth:3,id:"تقديمحفظ-البيانات",text:"تقديم/حفظ البيانات"},{depth:3,id:"تجميع-نظام-تدفق-البيانات",text:"تجميع نظام تدفّق البيانات"}],p=`<p>قبل قراءة هذا المقال، يُرجى قراءة مقالة <a href="/article/fundamentals/channel">القنوات في Go</a>، التي تشرح أنواع القنوات وقيمها بالتفصيل. وقد يحتاج المبرمجون الجدد على Go إلى قراءة تلك المقالة وهذه المقالة عدة مرات لإتقان برمجة القنوات في Go.</p>
<p>سيعرض ما تبقّى من هذا المقال العديد من حالات استخدام القنوات. وآمل أن يُقنعك هذا المقال بأن</p>
<ul>
<li>البرمجة غير المتزامنة والمتزامنة بقنوات Go سهلة وممتعة.</li>
<li>تقنية مزامنة القنوات لها نطاق استخدامات أوسع وتنوّعات أكثر من حلول المزامنة المستخدمة في بعض اللغات الأخرى، مثل <a href="https://en.wikipedia.org/wiki/Actor_model">نموذج الفاعل</a> و<a href="https://en.wikipedia.org/wiki/Async/await">نمط async/await</a>.</li>
</ul>
<p>يُرجى ملاحظة أن الهدف من هذا المقال هو عرض أكبر عدد ممكن من حالات استخدام القنوات. وينبغي أن نعلم أن القناة ليست تقنية مزامنة التزامن الوحيدة المدعومة في Go، وقد لا يكون أسلوب القناة أفضل حل في بعض الحالات. يُرجى قراءة <a href="/article/fundamentals/concurrent-atomic-operation">العمليات الذرية</a> و<a href="/article/fundamentals/concurrent-synchronization-more">بعض تقنيات المزامنة الأخرى</a> لمزيد من تقنيات مزامنة التزامن في Go.</p>
<h2 id="استخدام-القنوات-كـfuturespromises">استخدام القنوات كـFutures/Promises</h2>
<p>تُستخدم الـFutures والـPromises في العديد من اللغات الشائعة الأخرى. وغالباً ما ترتبط بالطلبات والاستجابات.</p>
<h3 id="إرجاع-قنوات-استقبال-فقط-كنتائج">إرجاع قنوات استقبال فقط كنتائج</h3>
<p>في المثال التالي، تُطلَب قيمتا معطَي استدعاء الدالة <code>sumSquares</code> بشكل متزامن. وستحجب كل عملية استقبال من القناتين حتى تُنفَّذ عملية إرسال على القناة المقابلة. ويستغرق إرجاع النتيجة النهائية نحو ثلاث ثوانٍ بدلاً من ست ثوانٍ.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">longTimeRequest</span><span class="hljs-params">()</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span> {
	r := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// محاكاة عبء عمل.</span>
		time.Sleep(time.Second * <span class="hljs-number">3</span>)
		r &lt;- rand.Int31n(<span class="hljs-number">100</span>)
	}()

	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">sumSquares</span><span class="hljs-params">(a, b <span class="hljs-type">int32</span>)</span></span> <span class="hljs-type">int32</span> {
	<span class="hljs-keyword">return</span> a*a + b*b
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a, b := longTimeRequest(), longTimeRequest()
	fmt.Println(sumSquares(&lt;-a, &lt;-b))
}
</code></pre>
<h3 id="تمرير-قنوات-إرسال-فقط-كمعطيات">تمرير قنوات إرسال فقط كمعطيات</h3>
<p>مثل المثال السابق، في المثال التالي، تُطلَب قيمتا معطَي استدعاء الدالة <code>sumSquares</code> بشكل متزامن. وخلافاً للمثال السابق، تأخذ الدالة <code>longTimeRequest</code> قناة إرسال فقط كوسيط بدلاً من إرجاع قناة استقبال فقط كنتيجة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">longTimeRequest</span><span class="hljs-params">(r <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int32</span>)</span></span>  {
	<span class="hljs-comment">// محاكاة عبء عمل.</span>
	time.Sleep(time.Second * <span class="hljs-number">3</span>)
	r &lt;- rand.Int31n(<span class="hljs-number">100</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">sumSquares</span><span class="hljs-params">(a, b <span class="hljs-type">int32</span>)</span></span> <span class="hljs-type">int32</span> {
	<span class="hljs-keyword">return</span> a*a + b*b
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	ra, rb := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>)
	<span class="hljs-keyword">go</span> longTimeRequest(ra)
	<span class="hljs-keyword">go</span> longTimeRequest(rb)

	fmt.Println(sumSquares(&lt;-ra, &lt;-rb))
}
</code></pre>
<p>في الواقع، لا نحتاج في المثال المذكور أعلاه إلى قناتين لنقل النتائج؛ فاستخدام قناة واحدة كافٍ.</p>
<pre><code class="language-go">
...

	<span class="hljs-comment">// يمكن أن تكون القناة مخزّنة أو غير مخزّنة.</span>
	results := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>, <span class="hljs-number">2</span>)
	<span class="hljs-keyword">go</span> longTimeRequest(results)
	<span class="hljs-keyword">go</span> longTimeRequest(results)

	fmt.Println(sumSquares(&lt;-results, &lt;-results))
}
</code></pre>
<p>هذا نوع من تجميع البيانات سيُقدَّم خصيصاً أدناه.</p>
<h3 id="فوز-أول-استجابة">فوز أول استجابة</h3>
<p>هذا تحسين للصيغة التي تستخدم قناة واحدة فقط في المثال السابق.</p>
<p>أحياناً، يمكن استقبال قطعة بيانات من عدة مصادر لتجنّب زمن استجابة مرتفع. ولأسباب كثيرة، قد تتفاوت مدد استجابة هذه المصادر كثيراً. وحتى بالنسبة إلى مصدر بعينه، فإن مدد استجابته ليست ثابتة أيضاً. ولجعل مدة الاستجابة أقصر ما يمكن، يمكننا إرسال طلب إلى كل مصدر في goroutine منفصلة. ولن تُستخدم إلا أول استجابة، وستُهمَل الاستجابات الأبطأ الأخرى.</p>
<p>لاحظ أنه إذا كان هناك N من المصادر، فيجب أن تكون سعة قناة التواصل N-1 على الأقل، لتجنّب بقاء الـgoroutines المقابلة للاستجابات المُهمَلة محجوبة إلى الأبد.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">source</span><span class="hljs-params">(c <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int32</span>)</span></span> {
	ra, rb := rand.Int31(), rand.Intn(<span class="hljs-number">3</span>) + <span class="hljs-number">1</span>
	<span class="hljs-comment">// النوم 1 ثانية/2 ثانية/3 ثوانٍ.</span>
	time.Sleep(time.Duration(rb) * time.Second)
	c &lt;- ra
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	startTime := time.Now()
	<span class="hljs-comment">// يجب أن تكون c قناة مخزّنة.</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>, <span class="hljs-number">5</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">cap</span>(c); i++ {
		<span class="hljs-keyword">go</span> source(c)
	}
	<span class="hljs-comment">// لن تُستخدم إلا أول استجابة.</span>
	rnd := &lt;- c
	fmt.Println(time.Since(startTime))
	fmt.Println(rnd)
}
</code></pre>
<p>هناك طرق أخرى لتنفيذ حالة استخدام فوز أول استجابة، باستخدام آلية select وقناة مخزّنة سعتها واحد. وستُقدَّم طرق أخرى أدناه.</p>
<h3 id="المزيد-من-صيغ-الطلب-الاستجابة">المزيد من صيغ الطلب-الاستجابة</h3>
<p>يمكن تخزين قنوات المعطيات والنتائج حتى لا تحتاج جهات الاستجابة إلى انتظار جهات الطلب لأخذ القيم المنقولة.</p>
<p>أحياناً، لا يُضمَن أن يُستجاب للطلب بقيمة صالحة؛ فلأسباب متنوعة قد يُرجَع خطأ بدلاً منها. وفي مثل هذه الحالات، يمكننا استخدام نوع بنية مثل <code>struct{v T; err error}</code> أو نوع واجهة فارغة كنوع عنصر القناة.</p>
<p>أحياناً، ولأسباب معينة، قد تحتاج الاستجابة إلى وقت أطول بكثير من المتوقع للوصول، أو قد لا تصل أبداً. ويمكننا استخدام آلية المهلة الزمنية المُقدَّمة أدناه للتعامل مع مثل هذه الظروف.</p>
<p>أحياناً، قد تُرجَع سلسلة من القيم من جهة الاستجابة، وهذا نوع من آلية تدفّق البيانات المذكورة لاحقاً أدناه.</p>
<h2 id="استخدام-القنوات-للإشعارات">استخدام القنوات للإشعارات</h2>
<p>يمكن اعتبار الإشعارات طلبات/استجابات خاصة لا تكون فيها القيم المُستجاب بها مهمة. وعموماً، نستخدم نوع البنية الفارغة <code>struct{}</code> كنوع عنصر لقنوات الإشعار، لأن حجم النوع <code>struct{}</code> صفر، ومن ثمّ لا تستهلك قيم <code>struct{}</code> ذاكرة.</p>
<h3 id="إشعار-من-1-إلى-1-بإرسال-قيمة-إلى-قناة">إشعار من 1 إلى 1 بإرسال قيمة إلى قناة</h3>
<p>إذا لم تكن هناك قيم يمكن استقبالها من قناة، فستحجب عملية الاستقبال التالية على القناة حتى ترسل goroutine أخرى قيمة إلى القناة. لذا يمكننا إرسال قيمة إلى قناة لإشعار goroutine أخرى تنتظر استقبال قيمة من القناة نفسها.</p>
<p>في المثال التالي، تُستخدم القناة <code>done</code> كقناة إشارة لتنفيذ الإشعارات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;crypto/rand&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;os&quot;</span>
	<span class="hljs-string">&quot;sort&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	values := <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">32</span> * <span class="hljs-number">1024</span> * <span class="hljs-number">1024</span>)
	<span class="hljs-keyword">if</span> _, err := rand.Read(values); err != <span class="hljs-literal">nil</span> {
		fmt.Println(err)
		os.Exit(<span class="hljs-number">1</span>)
	}

	done := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}) <span class="hljs-comment">// يمكن أن تكون مخزّنة أو غير مخزّنة</span>

	<span class="hljs-comment">// الـgoroutine الخاصة بالترتيب</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		sort.Slice(values, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(i, j <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
			<span class="hljs-keyword">return</span> values[i] &lt; values[j]
		})
		<span class="hljs-comment">// الإشعار بأن الترتيب انتهى.</span>
		done &lt;- <span class="hljs-keyword">struct</span>{}{}
	}()

	<span class="hljs-comment">// القيام بأشياء أخرى ...</span>

	&lt;- done <span class="hljs-comment">// الانتظار هنا حتى الإشعار</span>
	fmt.Println(values[<span class="hljs-number">0</span>], values[<span class="hljs-built_in">len</span>(values)<span class="hljs-number">-1</span>])
}
</code></pre>
<h3 id="إشعار-من-1-إلى-1-باستقبال-قيمة-من-قناة">إشعار من 1 إلى 1 باستقبال قيمة من قناة</h3>
<p>إذا كان طابور مخزن القيم لقناة ممتلئاً (وطابور مخزن القيم لقناة غير مخزّنة ممتلئ دائماً)، فستحجب عملية إرسال على القناة حتى تستقبل goroutine أخرى قيمة من القناة. لذا يمكننا استقبال قيمة من قناة لإشعار goroutine أخرى تنتظر إرسال قيمة إلى القناة نفسها. وعموماً، ينبغي أن تكون القناة غير مخزّنة.</p>
<p>وتُستخدم طريقة الإشعار هذه أقل بكثير من الطريقة المُقدَّمة في المثال السابق.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	done := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
		<span class="hljs-comment">// يمكن أن تكون سعة قناة الإشارة</span>
		<span class="hljs-comment">// واحداً أيضاً. وإذا كان الأمر كذلك،</span>
		<span class="hljs-comment">// فيجب إرسال قيمة إلى القناة قبل</span>
		<span class="hljs-comment">// إنشاء الـgoroutine التالية.</span>

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		fmt.Print(<span class="hljs-string">&quot;Hello&quot;</span>)
		<span class="hljs-comment">// محاكاة عبء عمل.</span>
		time.Sleep(time.Second * <span class="hljs-number">2</span>)

		<span class="hljs-comment">// استقبل قيمة من القناة done،</span>
		<span class="hljs-comment">// لفكّ حجب الإرسال الثاني في</span>
		<span class="hljs-comment">// الـgoroutine main.</span>
		&lt;- done
	}()

	<span class="hljs-comment">// محجوب هنا، في انتظار إشعار.</span>
	done &lt;- <span class="hljs-keyword">struct</span>{}{}
	fmt.Println(<span class="hljs-string">&quot; world!&quot;</span>)
}
</code></pre>
<p>في الواقع، لا فروق جوهرية بين استقبال القيم أو إرسالها لتنفيذ الإشعارات؛ ويمكن تلخيص كلتيهما بأن الأسرع يتلقّى الإشعار من الأبطأ.</p>
<h3 id="إشعارات-من-n-إلى-1-ومن-1-إلى-n">إشعارات من N إلى 1 ومن 1 إلى N</h3>
<p>بتوسيع حالتي الاستخدام أعلاه قليلاً، يسهل تنفيذ إشعارات من N إلى 1 ومن 1 إلى N.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;log&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-keyword">type</span> T = <span class="hljs-keyword">struct</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">worker</span><span class="hljs-params">(id <span class="hljs-type">int</span>, ready &lt;-<span class="hljs-keyword">chan</span> T, done <span class="hljs-keyword">chan</span>&lt;- T)</span></span> {
	&lt;-ready <span class="hljs-comment">// احجب هنا وانتظر إشعاراً</span>
	log.Print(<span class="hljs-string">&quot;Worker#&quot;</span>, id, <span class="hljs-string">&quot; starts.&quot;</span>)
	<span class="hljs-comment">// محاكاة عبء عمل.</span>
	time.Sleep(time.Second * time.Duration(id+<span class="hljs-number">1</span>))
	log.Print(<span class="hljs-string">&quot;Worker#&quot;</span>, id, <span class="hljs-string">&quot; job done.&quot;</span>)
	<span class="hljs-comment">// إشعار الـgoroutine main (من N إلى 1)،</span>
	done &lt;- T{}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	ready, done := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> T), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> T)
	<span class="hljs-keyword">go</span> worker(<span class="hljs-number">0</span>, ready, done)
	<span class="hljs-keyword">go</span> worker(<span class="hljs-number">1</span>, ready, done)
	<span class="hljs-keyword">go</span> worker(<span class="hljs-number">2</span>, ready, done)

	<span class="hljs-comment">// محاكاة مرحلة تهيئة.</span>
	time.Sleep(time.Second * <span class="hljs-number">3</span> / <span class="hljs-number">2</span>)
	<span class="hljs-comment">// إشعارات من 1 إلى N.</span>
	ready &lt;- T{}; ready &lt;- T{}; ready &lt;- T{}
	<span class="hljs-comment">// تلقّي إشعار من N إلى 1.</span>
	&lt;-done; &lt;-done; &lt;-done
}
</code></pre>
<p>في الواقع، لا تُستخدم طرق تنفيذ الإشعارات من 1 إلى N ومن N إلى 1 المُقدَّمة في هذا القسم الفرعي كثيراً في الممارسة. ففي الممارسة، نستخدم غالباً <code>sync.WaitGroup</code> لتنفيذ إشعارات من N إلى 1، وننفّذ إشعارات من 1 إلى N بإغلاق القنوات. يُرجى قراءة القسم الفرعي التالي للتفاصيل.</p>
<h3 id="إشعارات-البث-من-1-إلى-n-بإغلاق-قناة">إشعارات البثّ (من 1 إلى N) بإغلاق قناة</h3>
<p>نادراً ما تُستخدم طريقة تنفيذ الإشعارات من 1 إلى N المعروضة في القسم الفرعي السابق في الممارسة، لوجود طريقة أفضل. فبالاستفادة من ميزة إمكانية استقبال عدد لا نهائي من القيم من قناة مغلقة، يمكننا إغلاق قناة لبثّ الإشعارات.</p>
<p>بالمثال الوارد في القسم الفرعي السابق، يمكننا استبدال عمليات إرسال القناة الثلاث <code>ready &lt;- struct{}{}</code> في المثال السابق بعملية إغلاق قناة واحدة <code>close(ready)</code> لتنفيذ إشعارات من 1 إلى N.</p>
<pre><code class="language-go">
...
	<span class="hljs-built_in">close</span>(ready) <span class="hljs-comment">// بثّ الإشعارات</span>
...
</code></pre>
<p>بالطبع، يمكننا أيضاً إغلاق قناة لتنفيذ إشعار من 1 إلى 1. وفي الواقع، هذه هي طريقة الإشعار الأكثر استخداماً في Go.</p>
<p>ستُستغلّ ميزة إمكانية استقبال عدد لا نهائي من القيم من قناة مغلقة في العديد من حالات الاستخدام الأخرى المُقدَّمة أدناه. وفي الواقع، تُستخدم هذه الميزة على نطاق واسع في الحزم القياسية. فمثلاً، تستخدم حزمة <code>context</code> هذه الميزة لتأكيد الإلغاءات.</p>
<h3 id="المؤقت-إشعار-مجدول">المؤقّت: إشعار مجدول</h3>
<p>يسهل استخدام القنوات لتنفيذ مؤقّتات تُستخدم مرة واحدة.</p>
<p>تنفيذ مخصّص لمؤقّت يُستخدم مرة واحدة:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">AfterDuration</span><span class="hljs-params">(d time.Duration)</span></span> &lt;- <span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{} {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}, <span class="hljs-number">1</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(d)
		c &lt;- <span class="hljs-keyword">struct</span>{}{}
	}()
	<span class="hljs-keyword">return</span> c
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;Hi!&quot;</span>)
	&lt;- AfterDuration(time.Second)
	fmt.Println(<span class="hljs-string">&quot;Hello!&quot;</span>)
	&lt;- AfterDuration(time.Second)
	fmt.Println(<span class="hljs-string">&quot;Bye!&quot;</span>)
}
</code></pre>
<p>في الواقع، توفّر الدالة <code>After</code> في الحزمة القياسية <code>time</code> الوظيفة نفسها بتنفيذ أعلى كفاءة بكثير. وينبغي استخدام تلك الدالة بدلاً منها لتبدو الشيفرة نظيفة.</p>
<p>يُرجى ملاحظة أن <code>&lt;-time.After(aDuration)</code> سيجعل الـgoroutine الحالية تدخل حالة الحجب، بينما استدعاء الدالة <code>time.Sleep(aDuration)</code> لن يفعل ذلك.</p>
<p>غالباً ما يُستخدم <code>&lt;-time.After(aDuration)</code> في آلية المهلة الزمنية التي ستُقدَّم أدناه.</p>
<h2 id="استخدام-القنوات-كأقفال-mutex">استخدام القنوات كأقفال mutex</h2>
<p>ذكر أحد الأمثلة أعلاه أنه يمكن استخدام قنوات مخزّنة بسعة واحد كـ<a href="https://en.wikipedia.org/wiki/Semaphore_(programming)">سيمافور ثنائي</a> يُستخدم مرة واحدة. وفي الواقع، يمكن استخدام مثل هذه القنوات أيضاً كسيمافورات ثنائية تُستخدم عدة مرات، أي أقفال mutex، رغم أن أقفال mutex هذه ليست بكفاءة أقفال mutex الموفَّرة في الحزمة القياسية <code>sync</code>.</p>
<p>هناك طريقتان لاستخدام قنوات مخزّنة بسعة واحد كأقفال mutex.</p>
<ol>
<li>القفل عبر إرسال، وفتح القفل عبر استقبال.</li>
<li>القفل عبر استقبال، وفتح القفل عبر إرسال.</li>
</ol>
<p>في ما يلي مثال على القفل عبر الإرسال.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// يجب أن تكون السعة واحداً.</span>
	mutex := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}, <span class="hljs-number">1</span>)

	counter := <span class="hljs-number">0</span>
	increase := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		mutex &lt;- <span class="hljs-keyword">struct</span>{}{} <span class="hljs-comment">// قفل</span>
		counter++
		&lt;-mutex <span class="hljs-comment">// فتح القفل</span>
	}

	increase1000 := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(done <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-keyword">struct</span>{})</span></span> {
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">1000</span>; i++ {
			increase()
		}
		done &lt;- <span class="hljs-keyword">struct</span>{}{}
	}

	done := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
	<span class="hljs-keyword">go</span> increase1000(done)
	<span class="hljs-keyword">go</span> increase1000(done)
	&lt;-done; &lt;-done
	fmt.Println(counter) <span class="hljs-comment">// 2000</span>
}
</code></pre>
<p>في ما يلي مثال على القفل عبر الاستقبال. وهو يعرض فقط الجزء المعدَّل بناءً على مثال القفل عبر الإرسال أعلاه.</p>
<pre><code class="language-go">
...
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	mutex := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}, <span class="hljs-number">1</span>)
	mutex &lt;- <span class="hljs-keyword">struct</span>{}{} <span class="hljs-comment">// هذا السطر مطلوب.</span>

	counter := <span class="hljs-number">0</span>
	increase := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		&lt;-mutex <span class="hljs-comment">// قفل</span>
		counter++
		mutex &lt;- <span class="hljs-keyword">struct</span>{}{} <span class="hljs-comment">// فتح القفل</span>
	}
...
</code></pre>
<h2 id="استخدام-القنوات-كسيمافورات-عدية">استخدام القنوات كسيمافورات عدّية</h2>
<p>يمكن استخدام القنوات المخزّنة كـ<a href="https://en.wikipedia.org/wiki/Semaphore_(programming)">سيمافورات عدّية</a>. ويمكن اعتبار السيمافورات العدّية أقفالاً متعددة المالكين. فإذا كانت سعة قناة هي <code>N</code>، فيمكن اعتبارها قفلاً يمكن أن يكون له <code>N</code> من المالكين على الأكثر في أي وقت. والسيمافورات الثنائية (أقفال mutex) سيمافورات عدّية خاصة، إذ يمكن أن يكون لكل سيمافور ثنائي مالك واحد على الأكثر في أي وقت.</p>
<p>غالباً ما تُستخدم السيمافورات العدّية لفرض حدّ أقصى لعدد الطلبات المتزامنة.</p>
<p>ومثل استخدام القنوات كأقفال mutex، هناك أيضاً طريقتان لاكتساب حصة ملكية واحدة من سيمافور قناة.</p>
<ol>
<li>اكتساب الملكية عبر إرسال، وتحريرها عبر استقبال.</li>
<li>اكتساب الملكية عبر استقبال، وتحريرها عبر إرسال.</li>
</ol>
<p>مثال على اكتساب الملكية عبر استقبال قيم من قناة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-keyword">type</span> Seat <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> Bar <span class="hljs-keyword">chan</span> Seat

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(bar Bar)</span></span> ServeCustomer(c <span class="hljs-type">int</span>) {
	log.Print(<span class="hljs-string">&quot;customer#&quot;</span>, c, <span class="hljs-string">&quot; enters the bar&quot;</span>)
	seat := &lt;- bar <span class="hljs-comment">// يحتاج مقعداً ليشرب</span>
	log.Print(<span class="hljs-string">&quot;++ customer#&quot;</span>, c, <span class="hljs-string">&quot; drinks at seat#&quot;</span>, seat)
	time.Sleep(time.Second * time.Duration(<span class="hljs-number">2</span> + rand.Intn(<span class="hljs-number">6</span>)))
	log.Print(<span class="hljs-string">&quot;-- customer#&quot;</span>, c, <span class="hljs-string">&quot; frees seat#&quot;</span>, seat)
	bar &lt;- seat <span class="hljs-comment">// حرّر المقعد واترك الحانة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// الحانة فيها 10 مقاعد.</span>
	bar24x7 := <span class="hljs-built_in">make</span>(Bar, <span class="hljs-number">10</span>)
	<span class="hljs-comment">// ضع المقاعد في الحانة.</span>
	<span class="hljs-keyword">for</span> seatId := <span class="hljs-number">0</span>; seatId &lt; <span class="hljs-built_in">cap</span>(bar24x7); seatId++ {
		<span class="hljs-comment">// لن تحجب أي من عمليات الإرسال.</span>
		bar24x7 &lt;- Seat(seatId)
	}

	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second)
		<span class="hljs-keyword">go</span> bar24x7.ServeCustomer(customerId)
	}

	<span class="hljs-comment">// النوم != الحجب</span>
	<span class="hljs-keyword">for</span> {time.Sleep(time.Second)}
}
</code></pre>
<p>في المثال أعلاه، لا يمكن للعملاء الشرب إلا إذا حصل كل منهم على مقعد. لذا سيكون هناك عشرة عملاء على الأكثر يشربون في أي وقت معيّن.</p>
<p>الحلقة <code>for</code> الأخيرة في الدالة <code>main</code> موجودة لتجنّب خروج البرنامج. وهناك طريقة أفضل، ستُقدَّم أدناه، للقيام بالمهمة.</p>
<p>في المثال أعلاه، رغم أنه سيكون هناك عشرة عملاء على الأكثر يشربون في أي وقت معيّن، فقد يُخدَم أكثر من عشرة عملاء في الحانة في الوقت نفسه. فبعض العملاء ينتظرون مقاعد شاغرة. ومع أن كل goroutine خاصة بعميل تستهلك موارد أقل بكثير من خيط نظام، فإن الموارد الإجمالية التي تستهلكها أعداد كبيرة من الـgoroutines ليست مهملة. لذا من الأفضل إنشاء goroutine لعميل فقط عند توفّر مقعد شاغر.</p>
<pre><code class="language-go">
... <span class="hljs-comment">// نفس شيفرة المثال أعلاه</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(bar Bar)</span></span> ServeCustomerAtSeat(c <span class="hljs-type">int</span>, seat Seat) {
	log.Print(<span class="hljs-string">&quot;++ customer#&quot;</span>, c, <span class="hljs-string">&quot; drinks at seat#&quot;</span>, seat)
	time.Sleep(time.Second * time.Duration(<span class="hljs-number">2</span> + rand.Intn(<span class="hljs-number">6</span>)))
	log.Print(<span class="hljs-string">&quot;-- customer#&quot;</span>, c, <span class="hljs-string">&quot; frees seat#&quot;</span>, seat)
	bar &lt;- seat <span class="hljs-comment">// حرّر المقعد واترك الحانة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	bar24x7 := <span class="hljs-built_in">make</span>(Bar, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">for</span> seatId := <span class="hljs-number">0</span>; seatId &lt; <span class="hljs-built_in">cap</span>(bar24x7); seatId++ {
		bar24x7 &lt;- Seat(seatId)
	}

	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second)
		<span class="hljs-comment">// نحتاج مقعداً لخدمة العميل التالي.</span>
		seat := &lt;- bar24x7
		<span class="hljs-keyword">go</span> bar24x7.ServeCustomerAtSeat(customerId, seat)
	}
	<span class="hljs-keyword">for</span> {time.Sleep(time.Second)}
}
</code></pre>
<p>سيكون هناك نحو عشرة goroutines حيّة للعملاء على الأكثر متعايشة في النسخة المحسَّنة أعلاه (لكن سيظل هناك الكثير من الـgoroutines الخاصة بالعملاء تُنشأ خلال عمر البرنامج).</p>
<p>في التنفيذ الأكثر كفاءة المعروض أدناه، ستُنشأ عشرة goroutines لخدمة العملاء على الأكثر خلال عمر البرنامج.</p>
<pre><code class="language-go">
... <span class="hljs-comment">// نفس شيفرة المثال أعلاه</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(bar Bar)</span></span> ServeCustomerAtSeat(consumers <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">for</span> c := <span class="hljs-keyword">range</span> consumers {
		seatId := &lt;- bar
		log.Print(<span class="hljs-string">&quot;++ customer#&quot;</span>, c, <span class="hljs-string">&quot; drinks at seat#&quot;</span>, seatId)
		time.Sleep(time.Second * time.Duration(<span class="hljs-number">2</span> + rand.Intn(<span class="hljs-number">6</span>)))
		log.Print(<span class="hljs-string">&quot;-- customer#&quot;</span>, c, <span class="hljs-string">&quot; frees seat#&quot;</span>, seatId)
		bar &lt;- seatId <span class="hljs-comment">// حرّر المقعد واترك الحانة</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	bar24x7 := <span class="hljs-built_in">make</span>(Bar, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">for</span> seatId := <span class="hljs-number">0</span>; seatId &lt; <span class="hljs-built_in">cap</span>(bar24x7); seatId++ {
		bar24x7 &lt;- Seat(seatId)
	}

	consumers := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">cap</span>(bar24x7); i++ {
		<span class="hljs-keyword">go</span> bar24x7.ServeCustomerAtSeat(consumers)
	}

	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second)
		consumers &lt;- customerId
	}
}
</code></pre>
<p>خارج الموضوع: بالطبع، إذا لم نكن نهتم بمعرّفات المقاعد (وهو أمر شائع في الممارسة)، فإن سيمافور <code>bar24x7</code> ليس ضرورياً على الإطلاق:</p>
<pre><code class="language-go">
... <span class="hljs-comment">// نفس شيفرة المثال أعلاه</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ServeCustomer</span><span class="hljs-params">(consumers <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> c := <span class="hljs-keyword">range</span> consumers {
		log.Print(<span class="hljs-string">&quot;++ customer#&quot;</span>, c, <span class="hljs-string">&quot; drinks at the bar&quot;</span>)
		time.Sleep(time.Second * time.Duration(<span class="hljs-number">2</span> + rand.Intn(<span class="hljs-number">6</span>)))
		log.Print(<span class="hljs-string">&quot;-- customer#&quot;</span>, c, <span class="hljs-string">&quot; leaves the bar&quot;</span>)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> BarSeatCount = <span class="hljs-number">10</span>
	consumers := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; BarSeatCount; i++ {
		<span class="hljs-keyword">go</span> ServeCustomer(consumers)
	}

	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second)
		consumers &lt;- customerId
	}
}
</code></pre>
<p>طريقة اكتساب ملكية السيمافور عبر الإرسال أبسط نسبياً، ولا حاجة فيها إلى خطوة وضع المقاعد.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-keyword">type</span> Customer <span class="hljs-keyword">struct</span>{id <span class="hljs-type">int</span>}
<span class="hljs-keyword">type</span> Bar <span class="hljs-keyword">chan</span> Customer

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(bar Bar)</span></span> ServeCustomer(c Customer) {
	log.Print(<span class="hljs-string">&quot;++ customer#&quot;</span>, c.id, <span class="hljs-string">&quot; starts drinking&quot;</span>)
	time.Sleep(time.Second * time.Duration(<span class="hljs-number">3</span> + rand.Intn(<span class="hljs-number">16</span>)))
	log.Print(<span class="hljs-string">&quot;-- customer#&quot;</span>, c.id, <span class="hljs-string">&quot; leaves the bar&quot;</span>)
	&lt;- bar <span class="hljs-comment">// يترك الحانة ويوفّر مكاناً</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// يمكن للحانة خدمة 10 عملاء</span>
	<span class="hljs-comment">// على الأكثر في الوقت نفسه.</span>
	bar24x7 := <span class="hljs-built_in">make</span>(Bar, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second * <span class="hljs-number">2</span>)
		customer := Customer{customerId}
		<span class="hljs-comment">// انتظر الدخول إلى الحانة.</span>
		bar24x7 &lt;- customer
		<span class="hljs-keyword">go</span> bar24x7.ServeCustomer(customer)
	}
	<span class="hljs-keyword">for</span> {time.Sleep(time.Second)}
}
</code></pre>
<h2 id="الحوار-ping-pong">الحوار (Ping-Pong)</h2>
<p>يمكن لـgoroutinتين التحاور عبر قناة. وفي ما يلي مثال سيطبع سلسلة من أعداد فيبوناتشي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;os&quot;</span>

<span class="hljs-keyword">type</span> Ball <span class="hljs-type">uint64</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Play</span><span class="hljs-params">(playerName <span class="hljs-type">string</span>, table <span class="hljs-keyword">chan</span> Ball)</span></span> {
	<span class="hljs-keyword">var</span> lastValue Ball = <span class="hljs-number">1</span>
	<span class="hljs-keyword">for</span> {
		ball := &lt;- table <span class="hljs-comment">// استلم الكرة</span>
		fmt.Println(playerName, ball)
		ball += lastValue
		<span class="hljs-keyword">if</span> ball &lt; lastValue { <span class="hljs-comment">// تجاوز سعة</span>
			os.Exit(<span class="hljs-number">0</span>)
		}
		lastValue = ball
		table &lt;- ball <span class="hljs-comment">// أعد ضرب الكرة</span>
		time.Sleep(time.Second)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	table := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> Ball)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		table &lt;- <span class="hljs-number">1</span> <span class="hljs-comment">// ارمِ الكرة على الطاولة</span>
	}()
	<span class="hljs-keyword">go</span> Play(<span class="hljs-string">&quot;A:&quot;</span>, table)
	Play(<span class="hljs-string">&quot;B:&quot;</span>, table)
}
</code></pre>
<h2 id="قناة-مغلفة-داخل-قناة">قناة مغلَّفة داخل قناة</h2>
<p>أحياناً، يمكننا استخدام نوع قناة كنوع عنصر نوع قناة آخر. وفي المثال التالي، <code>chan chan&lt;- int</code> نوع قناة نوع عنصره نوع قناة إرسال فقط <code>chan&lt;- int</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> counter = <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int</span> {
	requests := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> request := <span class="hljs-keyword">range</span> requests {
			<span class="hljs-keyword">if</span> request == <span class="hljs-literal">nil</span> {
				n++ <span class="hljs-comment">// زيادة</span>
			} <span class="hljs-keyword">else</span> {
				request &lt;- n <span class="hljs-comment">// أخذ</span>
			}
		}
	}()

	<span class="hljs-comment">// يُحوَّل ضمنياً إلى chan&lt;- (chan&lt;- int)</span>
	<span class="hljs-keyword">return</span> requests
}(<span class="hljs-number">0</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	increase1000 := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(done <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-keyword">struct</span>{})</span></span> {
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">1000</span>; i++ {
			counter &lt;- <span class="hljs-literal">nil</span>
		}
		done &lt;- <span class="hljs-keyword">struct</span>{}{}
	}

	done := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
	<span class="hljs-keyword">go</span> increase1000(done)
	<span class="hljs-keyword">go</span> increase1000(done)
	&lt;-done; &lt;-done

	request := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">1</span>)
	counter &lt;- request
	fmt.Println(&lt;-request) <span class="hljs-comment">// 2000</span>
}
</code></pre>
<p>مع أن تنفيذ التغليف هنا قد لا يكون الطريقة الأكثر كفاءة للمثال المذكور أعلاه، فقد تكون حالة الاستخدام مفيدة في بعض السيناريوهات الأخرى.</p>
<h2 id="فحص-أطوال-القنوات-وسعاتها">فحص أطوال القنوات وسعاتها</h2>
<p>يمكننا استخدام الدالتين المدمجتين <code>len</code> و<code>cap</code> لفحص طول قناة وسعتها. لكننا نادراً ما نفعل ذلك في الممارسة. وسبب قلّة استخدامنا الدالة <code>len</code> لفحص طول قناة هو أن طول القناة قد يتغيّر بعد إرجاع استدعاء الدالة <code>len</code>. وسبب قلّة استخدامنا الدالة <code>cap</code> لفحص سعة قناة هو أن سعة القناة غالباً معروفة أو غير مهمة.</p>
<p>لكن هناك بالفعل بعض السيناريوهات التي نحتاج فيها إلى استخدام الدالتين. فمثلاً، أحياناً نريد استقبال جميع القيم المخزّنة في قناة غير مغلقة <code>c</code> لن يرسل إليها أحد قيماً بعد الآن، ويمكننا حينها استخدام الشيفرة التالية لاستقبال القيم المتبقية.</p>
<pre><code class="language-go">
<span class="hljs-comment">// افترض أن الـgoroutine الحالية هي الـgoroutine</span>
<span class="hljs-comment">// الوحيدة التي تحاول استقبال قيم من</span>
<span class="hljs-comment">// القناة c في الوقت الحالي.</span>
<span class="hljs-keyword">for</span> <span class="hljs-built_in">len</span>(c) &gt; <span class="hljs-number">0</span> {
	value := &lt;-c
	<span class="hljs-comment">// استخدم القيمة ...</span>
}
</code></pre>
<p>يمكننا أيضاً استخدام آلية الاستقبال المحاوِل المُقدَّمة أدناه للقيام بالمهمة نفسها. وكفاءة الطريقتين متقاربة تقريباً. وميزة آلية الاستقبال المحاوِل أن الـgoroutine الحالية غير مطلوب منها أن تكون الـgoroutine المستقبِلة الوحيدة.</p>
<p>أحياناً، قد تريد goroutine كتابة بعض القيم إلى قناة مخزّنة <code>c</code> حتى تمتلئ دون الدخول في حالة الحجب في النهاية، وكانت الـgoroutine هي المرسِلة الوحيدة للقناة، ويمكننا حينها استخدام الشيفرة التالية للقيام بهذه المهمة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> <span class="hljs-built_in">len</span>(c) &lt; <span class="hljs-built_in">cap</span>(c) {
	c &lt;- aValue
}
</code></pre>
<p>بالطبع، يمكننا أيضاً استخدام آلية الإرسال المحاوِل المُقدَّمة أدناه للقيام بالمهمة نفسها.</p>
<h2 id="حجب-الـgoroutine-الحالية-إلى-الأبد">حجب الـgoroutine الحالية إلى الأبد</h2>
<p>آلية select ميزة فريدة في Go. وهي تجلب العديد من الأنماط والحِيَل للبرمجة المتزامنة. ولمعرفة قواعد تنفيذ الشيفرة في آلية select، يُرجى قراءة مقالة <a href="/article/fundamentals/channel#select">القنوات في Go</a>.</p>
<p>يمكننا استخدام كتلة select فارغة <code>select{}</code> لحجب الـgoroutine الحالية إلى الأبد. وهذه أبسط حالة استخدام لآلية select. وفي الواقع، يمكن استبدال بعض استخدامات <code>for {time.Sleep(time.Second)}</code> في بعض الأمثلة أعلاه بـ<code>select{}</code>.</p>
<p>عموماً، يُستخدم <code>select{}</code> لمنع الـgoroutine main من الخروج، لأن البرنامج كله سيخرج أيضاً إذا خرجت الـgoroutine main.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;runtime&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">DoSomething</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> {
		<span class="hljs-comment">// قم بشيء ما ...</span>

		runtime.Gosched() <span class="hljs-comment">// تجنّب الجشع</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> DoSomething()
	<span class="hljs-keyword">go</span> DoSomething()
	<span class="hljs-keyword">select</span>{}
}
</code></pre>
<p>بالمناسبة، هناك <a href="/article/fundamentals/summaries#block-forever">بعض الطرق الأخرى</a> لإبقاء goroutine في حالة الحجب إلى الأبد. لكن طريقة <code>select{}</code> هي الأبسط.</p>
<h2 id="الإرسال-المحاول-والاستقبال-المحاول">الإرسال المحاوِل والاستقبال المحاوِل</h2>
<p>تُسمّى كتلة <code>select</code> ذات فرع <code>default</code> واحد وفرع <code>case</code> واحد فقط عملية إرسال محاوِل أو استقبال محاوِل، حسب ما إذا كانت عملية القناة التالية للكلمة المفتاحية <code>case</code> عملية إرسال إلى قناة أم عملية استقبال من قناة.</p>
<ul>
<li>إذا كانت العملية التالية للكلمة المفتاحية <code>case</code> عملية إرسال، فتُسمّى كتلة <code>select</code> عملية إرسال محاوِل. وإذا كانت عملية الإرسال ستحجب، فسيُنفَّذ فرع <code>default</code> (فشل الإرسال)، وإلا ينجح الإرسال ويُنفَّذ فرع <code>case</code> الوحيد.</li>
<li>إذا كانت العملية التالية للكلمة المفتاحية <code>case</code> عملية استقبال، فتُسمّى كتلة <code>select</code> عملية استقبال محاوِل. وإذا كانت عملية الاستقبال ستحجب، فسيُنفَّذ فرع <code>default</code> (فشل الاستقبال)، وإلا ينجح الاستقبال ويُنفَّذ فرع <code>case</code> الوحيد.</li>
</ul>
<p>لا تحجب عمليتا الإرسال المحاوِل والاستقبال المحاوِل أبداً.</p>
<p>يُجري مصرِّف Go القياسي تحسينات خاصة لكتل select الخاصة بالإرسال المحاوِل والاستقبال المحاوِل، وكفاءة تنفيذها أعلى بكثير من كتل select متعددة الفروع.</p>
<p>في ما يلي مثال يوضّح كيفية عمل الإرسال المحاوِل والاستقبال المحاوِل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span>{id <span class="hljs-type">int</span>}
	bookshelf := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> Book, <span class="hljs-number">3</span>)

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">cap</span>(bookshelf) * <span class="hljs-number">2</span>; i++ {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> bookshelf &lt;- Book{id: i}:
			fmt.Println(<span class="hljs-string">&quot;succeeded to put book&quot;</span>, i)
		<span class="hljs-keyword">default</span>:
			fmt.Println(<span class="hljs-string">&quot;failed to put book&quot;</span>)
		}
	}

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">cap</span>(bookshelf) * <span class="hljs-number">2</span>; i++ {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> book := &lt;-bookshelf:
			fmt.Println(<span class="hljs-string">&quot;succeeded to get book&quot;</span>, book.id)
		<span class="hljs-keyword">default</span>:
			fmt.Println(<span class="hljs-string">&quot;failed to get book&quot;</span>)
		}
	}
}
</code></pre>
<p>ناتج البرنامج أعلاه:</p>
<pre><code>
succeed to put book 0
succeed to put book 1
succeed to put book 2
failed to put book
failed to put book
failed to put book
succeed to get book 0
succeed to get book 1
succeed to get book 2
failed to get book
failed to get book
failed to get book
</code></pre>
<p>ستعرض الأقسام الفرعية التالية المزيد من حالات استخدام الإرسال المحاوِل والاستقبال المحاوِل.</p>
<h3 id="فحص-ما-إذا-كانت-قناة-مغلقة-دون-حجب-الـgoroutine-الحالية">فحص ما إذا كانت قناة مغلقة دون حجب الـgoroutine الحالية</h3>
<p>بافتراض ضمان عدم إرسال أي قيم إلى قناة قطّ (ولن تُرسل)، يمكننا استخدام الشيفرة التالية لفحص ما إذا كانت القناة مغلقة بالفعل (بشكل متزامن وآمن) دون حجب الـgoroutine الحالية، حيث <code>T</code> نوع عنصر نوع القناة المقابل.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IsClosed</span><span class="hljs-params">(c <span class="hljs-keyword">chan</span> T)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-c:
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	<span class="hljs-keyword">default</span>:
	}
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}
</code></pre>
<p>تُستخدم طريقة فحص ما إذا كانت قناة مغلقة على نطاق واسع في برمجة Go المتزامنة للتحقق مما إذا كان إشعار قد وصل. ويُرسَل الإشعار بإغلاق القناة في goroutine أخرى.</p>
<h3 id="تحديد-الذروةالاندفاع">تحديد الذروة/الاندفاع</h3>
<p>يمكننا تنفيذ تحديد الذروة بالجمع بين <a href="#semaphore">استخدام القنوات كسيمافورات عدّية</a> والإرسال/الاستقبال المحاوِل. وغالباً ما يُستخدم تحديد الذروة (أو تحديد الاندفاع) لتحديد عدد الطلبات المتزامنة دون حجب أي طلب.</p>
<p>في ما يلي نسخة معدَّلة من المثال الأخير في قسم <a href="#semaphore">استخدام القنوات كسيمافورات عدّية</a>.</p>
<pre><code class="language-go">
...
	<span class="hljs-comment">// يمكن خدمة 10 عملاء على الأكثر في الوقت نفسه</span>
	bar24x7 := <span class="hljs-built_in">make</span>(Bar, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">for</span> customerId := <span class="hljs-number">0</span>; ; customerId++ {
		time.Sleep(time.Second)
		customer := Consumer{customerId}
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> bar24x7 &lt;- customer: <span class="hljs-comment">// حاول الدخول إلى الحانة</span>
			<span class="hljs-keyword">go</span> bar24x7.ServeConsumer(customer)
		<span class="hljs-keyword">default</span>:
			log.Print(<span class="hljs-string">&quot;customer#&quot;</span>, customerId, <span class="hljs-string">&quot; goes elsewhere&quot;</span>)
		}
	}
...
</code></pre>
<h3 id="طريقة-أخرى-لتنفيذ-حالة-استخدام-فوز-أول-استجابة">طريقة أخرى لتنفيذ حالة استخدام فوز أول استجابة</h3>
<p>كما ذُكر أعلاه، يمكننا استخدام آلية select (الإرسال المحاوِل) مع قناة مخزّنة سعتها واحد (على الأقل) لتنفيذ حالة استخدام فوز أول استجابة. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">source</span><span class="hljs-params">(c <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int32</span>)</span></span> {
	ra, rb := rand.Int31(), rand.Intn(<span class="hljs-number">3</span>)+<span class="hljs-number">1</span>
	<span class="hljs-comment">// النوم 1 أو 2 أو 3 ثوانٍ.</span>
	time.Sleep(time.Duration(rb) * time.Second)
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> c &lt;- ra:
	<span class="hljs-keyword">default</span>:
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// يجب أن تكون السعة 1 على الأقل.</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>, <span class="hljs-number">1</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++ {
		<span class="hljs-keyword">go</span> source(c)
	}
	rnd := &lt;-c <span class="hljs-comment">// لا تُستخدم إلا أول استجابة</span>
	fmt.Println(rnd)
}
</code></pre>
<p>يُرجى ملاحظة أن سعة القناة المستخدمة في المثال أعلاه يجب أن تكون واحداً على الأقل، حتى لا تُفوَّت أول عملية إرسال إذا لم تكن جهة الاستقبال/الطلب قد استعدّت في الوقت المناسب.</p>
<h3 id="الطريقة-الثالثة-لتنفيذ-حالة-استخدام-فوز-أول-استجابة">الطريقة الثالثة لتنفيذ حالة استخدام فوز أول استجابة</h3>
<p>في حالة استخدام فوز أول استجابة، إذا كان عدد المصادر صغيراً، مثلاً مصدرين أو ثلاثة، فيمكننا استخدام كتلة شيفرة <code>select</code> لاستقبال استجابات المصادر في الوقت نفسه. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">source</span><span class="hljs-params">()</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span> {
	<span class="hljs-comment">// يجب أن تكون c قناة مخزّنة.</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int32</span>, <span class="hljs-number">1</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		ra, rb := rand.Int31(), rand.Intn(<span class="hljs-number">3</span>)+<span class="hljs-number">1</span>
		time.Sleep(time.Duration(rb) * time.Second)
		c &lt;- ra
	}()
	<span class="hljs-keyword">return</span> c
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> rnd <span class="hljs-type">int32</span>
	<span class="hljs-comment">// الحجب هنا حتى تستجيب إحدى المصادر.</span>
	<span class="hljs-keyword">select</span>{
	<span class="hljs-keyword">case</span> rnd = &lt;-source():
	<span class="hljs-keyword">case</span> rnd = &lt;-source():
	<span class="hljs-keyword">case</span> rnd = &lt;-source():
	}
	fmt.Println(rnd)
}
</code></pre>
<p>ملاحظة: إذا كانت القناة المستخدمة في المثال أعلاه قناة غير مخزّنة، فسيبقى هناك goroutinتان معلّقتان إلى الأبد بعد تنفيذ كتلة شيفرة <code>select</code>. وهذه <a href="/article/fundamentals/memory-leaking#hanging-goroutine">حالة تسرّب ذاكرة</a>.</p>
<p>يمكن أيضاً استخدام الطريقتين المُقدَّمتين في هذا القسم الفرعي والقسم الفرعي السابق لتنفيذ إشعارات من N إلى 1.</p>
<h3 id="المهلة-الزمنية">المهلة الزمنية</h3>
<p>في بعض سيناريوهات الطلب-الاستجابة، ولأسباب متنوعة، قد يحتاج الطلب إلى وقت طويل للاستجابة، وأحياناً لن يستجيب أبداً. وفي مثل هذه الحالات، ينبغي إرجاع رسالة خطأ إلى جهة العميل باستخدام حلّ مهلة زمنية. ويمكن تنفيذ حلّ المهلة الزمنية هذا بآلية select.</p>
<p>توضّح الشيفرة التالية كيفية إرسال طلب مع مهلة زمنية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">requestWithTimeout</span><span class="hljs-params">(timeout time.Duration)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">error</span>) {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-comment">// قد يستغرق الحصول على الاستجابة وقتاً طويلاً.</span>
	<span class="hljs-keyword">go</span> doRequest(c)

	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> data := &lt;-c:
		<span class="hljs-keyword">return</span> data, <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">case</span> &lt;-time.After(timeout):
		<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>, errors.New(<span class="hljs-string">&quot;timeout&quot;</span>)
	}
}
</code></pre>
<h3 id="المؤقت-الدوري">المؤقّت الدوري</h3>
<p>يمكننا استخدام آلية الإرسال المحاوِل لتنفيذ مؤقّت دوري.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Tick</span><span class="hljs-params">(d time.Duration)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{} {
	<span class="hljs-comment">// من الأفضل ضبط سعة c على واحد.</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}, <span class="hljs-number">1</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> {
			time.Sleep(d)
			<span class="hljs-keyword">select</span> {
			<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-keyword">struct</span>{}{}:
			<span class="hljs-keyword">default</span>:
			}
		}
	}()
	<span class="hljs-keyword">return</span> c
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := time.Now()
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> Tick(time.Second) {
		fmt.Println(time.Since(t))
	}
}
</code></pre>
<p>في الواقع، هناك دالة <code>Tick</code> في الحزمة القياسية <code>time</code> توفّر الوظيفة نفسها بتنفيذ أعلى كفاءة بكثير. وينبغي استخدام تلك الدالة بدلاً منها لتبدو الشيفرة نظيفة وتعمل بكفاءة.</p>
<h3 id="تحديد-المعدل">تحديد المعدل</h3>
<p>عرض أحد الأقسام أعلاه كيفية استخدام الإرسال المحاوِل لتنفيذ <a href="#peak-limiting">تحديد الذروة</a>. ويمكننا أيضاً استخدام الإرسال المحاوِل لتنفيذ تحديد المعدل (بمساعدة مؤقّت دوري). وفي الممارسة، غالباً ما يكون تحديد المعدل لتجنّب تجاوز الحصة واستنزاف الموارد.</p>
<p>يعرض ما يلي مثالاً من هذا القبيل مقتبساً من jh oh <a href="https://go.dev/wiki/RateLimiting">ويكي Go الرسمي</a>. وفي هذا المثال، لن يتجاوز عدد الطلبات المُعالَجة في أي مدة دقيقة واحدة 200.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-keyword">type</span> Request <span class="hljs-keyword">interface</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">handle</span><span class="hljs-params">(r Request)</span></span> {fmt.Println(r.(<span class="hljs-type">int</span>))}

<span class="hljs-keyword">const</span> RateLimitPeriod = time.Minute
<span class="hljs-keyword">const</span> RateLimit = <span class="hljs-number">200</span> <span class="hljs-comment">// 200 طلب على الأكثر في دقيقة واحدة</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">handleRequests</span><span class="hljs-params">(requests &lt;-<span class="hljs-keyword">chan</span> Request)</span></span> {
	quotas := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> time.Time, RateLimit)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		tick := time.NewTicker(RateLimitPeriod / RateLimit)
		<span class="hljs-keyword">defer</span> tick.Stop()
		<span class="hljs-keyword">for</span> t := <span class="hljs-keyword">range</span> tick.C {
			<span class="hljs-keyword">select</span> {
			<span class="hljs-keyword">case</span> quotas &lt;- t:
			<span class="hljs-keyword">default</span>:
			}
		}
	}()

	<span class="hljs-keyword">for</span> r := <span class="hljs-keyword">range</span> requests {
		&lt;-quotas
		<span class="hljs-keyword">go</span> handle(r)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	requests := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> Request)
	<span class="hljs-keyword">go</span> handleRequests(requests)
	<span class="hljs-comment">// time.Sleep(time.Minute)</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; ; i++ {requests &lt;- i}
}
</code></pre>
<p>في الممارسة، غالباً ما نستخدم تحديد المعدل وتحديد الذروة/الاندفاع معاً.</p>
<h3 id="التبديلات">التبديلات</h3>
<p>تعلّمنا من مقالة <a href="/article/fundamentals/channel">القنوات في Go</a> أن إرسال قيمة إلى قناة nil أو استقبال قيمة منها عمليتان حاجبتان. وبالاستفادة من هذه الحقيقة، يمكننا تغيير القنوات المتضمنة في عمليات <code>case</code> في كتلة شيفرة <code>select</code> للتأثير في اختيار الفروع في كتلة شيفرة <code>select</code>.</p>
<p>في ما يلي مثال آخر لكرة الطاولة منفَّذ باستخدام آلية select. وفي هذا المثال، يكون أحد متغيرَي القناة المتضمنين في كتلة select هو <code>nil</code>. ولن يُختار فرع <code>case</code> المقابل للقناة nil بالتأكيد. ويمكننا اعتبار فروع <code>case</code> هذه في حالة إيقاف. وفي نهاية كل خطوة من الحلقة، تُبدَّل حالتا التشغيل/الإيقاف لفرعَي <code>case</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;os&quot;</span>

<span class="hljs-keyword">type</span> Ball <span class="hljs-type">uint8</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Play</span><span class="hljs-params">(playerName <span class="hljs-type">string</span>, table <span class="hljs-keyword">chan</span> Ball, serve <span class="hljs-type">bool</span>)</span></span> {
	<span class="hljs-keyword">var</span> receive, send <span class="hljs-keyword">chan</span> Ball
	<span class="hljs-keyword">if</span> serve {
		receive, send = <span class="hljs-literal">nil</span>, table
	} <span class="hljs-keyword">else</span> {
		receive, send = table, <span class="hljs-literal">nil</span>
	}
	<span class="hljs-keyword">var</span> lastValue Ball = <span class="hljs-number">1</span>
	<span class="hljs-keyword">for</span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> send &lt;- lastValue:
		<span class="hljs-keyword">case</span> value := &lt;- receive:
			fmt.Println(playerName, value)
			value += lastValue
			<span class="hljs-keyword">if</span> value &lt; lastValue { <span class="hljs-comment">// تجاوز سعة</span>
				os.Exit(<span class="hljs-number">0</span>)
			}
			lastValue = value
		}
		<span class="hljs-comment">// بدّل التشغيل/الإيقاف.</span>
		receive, send = send, receive
		time.Sleep(time.Second)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	table := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> Ball)
	<span class="hljs-keyword">go</span> Play(<span class="hljs-string">&quot;A:&quot;</span>, table, <span class="hljs-literal">false</span>)
	Play(<span class="hljs-string">&quot;B:&quot;</span>, table, <span class="hljs-literal">true</span>)
}
</code></pre>
<p>في ما يلي مثال آخر (غير متزامن) أبسط بكثير ويعرض أيضاً تأثير التبديل. وسيطبع هذا المثال <code>1212...</code> عند تشغيله. وليس له فائدة كبيرة في الممارسة، وهو معروض هنا لغرض التعلّم فقط.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}, <span class="hljs-number">1</span>); <span class="hljs-literal">true</span>; {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-keyword">struct</span>{}{}:
			fmt.Print(<span class="hljs-string">&quot;1&quot;</span>)
		<span class="hljs-keyword">case</span> &lt;-c:
			fmt.Print(<span class="hljs-string">&quot;2&quot;</span>)
		}
		time.Sleep(time.Second)
	}
}
</code></pre>
<h3 id="التحكم-في-أوزان-احتمال-تنفيذ-الشيفرة">التحكم في أوزان احتمال تنفيذ الشيفرة</h3>
<p>يمكننا تكرار فرع <code>case</code> في كتلة شيفرة <code>select</code> لزيادة وزن احتمال تنفيذ الشيفرة المقابلة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	foo, bar := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
	<span class="hljs-built_in">close</span>(foo); <span class="hljs-built_in">close</span>(bar) <span class="hljs-comment">// لغرض العرض</span>
	x, y := <span class="hljs-number">0.0</span>, <span class="hljs-number">0.0</span>
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{x++}
	g := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{y++}
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">100000</span>; i++ {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> &lt;-foo: f()
		<span class="hljs-keyword">case</span> &lt;-foo: f()
		<span class="hljs-keyword">case</span> &lt;-bar: g()
		}
	}
	fmt.Println(x/y) <span class="hljs-comment">// نحو 2</span>
}
</code></pre>
<p>احتمال استدعاء الدالة <code>f</code> نحو ضعف احتمال استدعاء الدالة <code>g</code>.</p>
<h3 id="select-من-عدد-ديناميكي-من-الحالات">select من عدد ديناميكي من الحالات</h3>
<p>مع أن عدد الفروع في كتلة <code>select</code> ثابت، يمكننا استخدام الوظائف الموفَّرة في الحزمة القياسية <code>reflect</code> لبناء كتلة select في وقت التشغيل. ويمكن أن تحتوي كتلة select المُنشأة ديناميكياً على عدد اعتباطي من فروع case. لكن يُرجى ملاحظة أن طريقة الانعكاس أقل كفاءة من الطريقة الثابتة.</p>
<p>توفّر الحزمة القياسية <code>reflect</code> أيضاً الدالتين <code>TrySend</code> و<code>TryRecv</code> لتنفيذ كتل select ذات فرع case واحد بالإضافة إلى default.</p>
<h2 id="التعامل-مع-تدفقات-البيانات">التعامل مع تدفّقات البيانات</h2>
<p>سيقدّم هذا القسم بعض حالات استخدام التعامل مع تدفّقات البيانات باستخدام القنوات.</p>
<p>عموماً، يتكوّن تطبيق تدفّق بيانات من وحدات كثيرة. وتؤدي الوحدات المختلفة مهامّ مختلفة. وقد تملك كل وحدة عاملاً واحداً أو عدة عمال (goroutines) يؤدون بشكل متزامن المهمة نفسها المحدّدة لتلك الوحدة. وفي ما يلي قائمة ببعض أمثلة مهامّ الوحدات في الممارسة:</p>
<ul>
<li>توليد/جمع/تحميل البيانات.</li>
<li>تقديم/حفظ البيانات.</li>
<li>حساب/تحليل البيانات.</li>
<li>التحقق من البيانات/تصفيتها.</li>
<li>تجميع/تقسيم البيانات</li>
<li>تركيب/تفكيك البيانات.</li>
<li>تكرار/نشر البيانات.</li>
</ul>
<p>قد يستقبل عامل في وحدة بيانات من عدة وحدات أخرى كمدخلات، ويرسل بيانات لخدمة وحدات أخرى كمخرجات. وبعبارة أخرى، يمكن أن تكون الوحدة مستهلكة بيانات ومنتجة بيانات معاً. وتُسمّى الوحدة التي ترسل بيانات فقط إلى بعض الوحدات الأخرى ولا تستقبل بيانات منها قطّ وحدة منتِجة فقط. وتُسمّى الوحدة التي تستقبل بيانات فقط من بعض الوحدات الأخرى ولا ترسل بيانات إليها قطّ وحدة مستهلكة فقط.</p>
<p>وتشكّل وحدات كثيرة معاً نظام تدفّق بيانات.</p>
<p>سيعرض ما يلي بعض تنفيذات عمال وحدات تدفّق البيانات. وهذه التنفيذات لغرض الشرح، لذا فهي بسيطة جداً وقد لا تكون فعّالة.</p>
<h3 id="توليدجمعتحميل-البيانات">توليد/جمع/تحميل البيانات</h3>
<p>هناك كل أنواع الوحدات المنتِجة فقط. وقد ينتج عامل وحدة منتِجة فقط تدفّق بيانات</p>
<ul>
<li>بتحميل ملف، أو قراءة قاعدة بيانات، أو الزحف على الويب.</li>
<li>بجمع كل أنواع المقاييس من نظام برمجي أو كل أنواع العتاد.</li>
<li>بتوليد أرقام عشوائية.</li>
<li>إلخ.</li>
</ul>
<p>هنا، نستخدم مولّد أرقام عشوائية كمثال. وتُرجع دالة التوليد نتيجة واحدة لكنها لا تأخذ أي وسائط.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;crypto/rand&quot;</span>
	<span class="hljs-string">&quot;encoding/binary&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">RandomGenerator</span><span class="hljs-params">()</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		rnds := <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">8</span>)
		<span class="hljs-keyword">for</span> {
			_, err := rand.Read(rnds)
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-built_in">close</span>(c)
				<span class="hljs-keyword">break</span>
			}
			c &lt;- binary.BigEndian.Uint64(rnds)
		}
	}()
	<span class="hljs-keyword">return</span> c
}
</code></pre>
<p>في الواقع، مولّد الأرقام العشوائية هو future/promise متعدد الإرجاع.</p>
<p>قد يغلق منتِج البيانات قناة تدفّق المخرجات في أي وقت لإنهاء توليد البيانات.</p>
<h3 id="تجميع-البيانات">تجميع البيانات</h3>
<p>يجمع عامل وحدة تجميع البيانات عدة تدفّقات بيانات من نوع البيانات نفسه في تدفّق واحد. وبافتراض أن نوع البيانات هو <code>int64</code>، ستجمع الدالة التالية عدداً اعتباطياً من تدفّقات البيانات في تدفّق واحد.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Aggregator</span><span class="hljs-params">(inputs ...&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	out := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">for</span> _, in := <span class="hljs-keyword">range</span> inputs {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(in &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> {
			<span class="hljs-keyword">for</span> {
				out &lt;- &lt;-in <span class="hljs-comment">// &lt;=&gt; out &lt;- (&lt;-in)</span>
			}
		}(in)
	}
	<span class="hljs-keyword">return</span> out
}
</code></pre>
<p>ينبغي أن يراعي التنفيذ الأفضل ما إذا كان تدفّق مدخلات قد أُغلق أم لا. (وهذا صالح أيضاً لتنفيذات عمال الوحدات الأخرى التالية.)</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Aggregator</span><span class="hljs-params">(inputs ...&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	output := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> _, in := <span class="hljs-keyword">range</span> inputs {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">int</span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			<span class="hljs-comment">// إذا أُغلقت in، فستنتهي</span>
			<span class="hljs-comment">// الحلقة في النهاية.</span>
			<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> in {
				output &lt;- x
			}
		}(in)
	}
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		wg.Wait()
		<span class="hljs-built_in">close</span>(output)
	}()
	<span class="hljs-keyword">return</span> output
}
</code></pre>
<p>إذا كان عدد تدفّقات البيانات المجمَّعة صغيراً جداً (اثنان أو ثلاثة)، فيمكننا استخدام كتلة <code>select</code> لتجميع تدفّقات البيانات هذه.</p>
<pre><code class="language-go">
<span class="hljs-comment">// افترض أن عدد تدفّقات المدخلات اثنان.</span>
...
	output := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		inA, inB := inputs[<span class="hljs-number">0</span>], inputs[<span class="hljs-number">1</span>]
		<span class="hljs-keyword">for</span> {
			<span class="hljs-keyword">select</span> {
			<span class="hljs-keyword">case</span> v := &lt;- inA: output &lt;- v
			<span class="hljs-keyword">case</span> v := &lt;- inB: output &lt;- v
			}
		}
	}
...
</code></pre>
<h3 id="تقسيم-البيانات">تقسيم البيانات</h3>
<p>يؤدي عامل وحدة تقسيم البيانات عكس ما يؤديه عامل وحدة تجميع البيانات. ويسهل تنفيذ عامل تقسيم، لكن عوامل التقسيم ليست مفيدة كثيراً ونادراً ما تُستخدم في الممارسة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Divisor</span><span class="hljs-params">(input &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, outputs ...<span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">uint64</span>)</span></span> {
	<span class="hljs-keyword">for</span> _, out := <span class="hljs-keyword">range</span> outputs {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(o <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">uint64</span>)</span></span> {
			<span class="hljs-keyword">for</span> {
				o &lt;- &lt;-input <span class="hljs-comment">// &lt;=&gt; o &lt;- (&lt;-input)</span>
			}
		}(out)
	}
}
</code></pre>
<h3 id="تركيب-البيانات">تركيب البيانات</h3>
<p>يدمج عامل تركيب البيانات عدة قطع بيانات من تدفّقات بيانات مدخلات مختلفة في قطعة بيانات واحدة.</p>
<p>في ما يلي مثال لعامل تركيب، تدمج فيه قيمتان من نوع <code>uint64</code> من تدفّق واحد وقيمة واحدة من نوع <code>uint64</code> من تدفّق آخر في قيمة <code>uint64</code> جديدة. وبالطبع، أنواع عناصر قنوات هذه التدفّقات مختلفة عموماً في الممارسة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Composer</span><span class="hljs-params">(inA, inB &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	output := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> {
			a1, b, a2 := &lt;-inA, &lt;-inB, &lt;-inA
			output &lt;- a1 ^ b &amp; a2
		}
	}()
	<span class="hljs-keyword">return</span> output
}
</code></pre>
<h3 id="تفكيك-البيانات">تفكيك البيانات</h3>
<p>تفكيك البيانات هو العملية العكسية لتركيب البيانات. ويأخذ تنفيذ دالة عامل التفكيك وسيط تدفّق بيانات مدخلات واحداً ويُرجع عدة نتائج لتدفّقات بيانات. ولن تُعرض أمثلة على تفكيك البيانات هنا.</p>
<h3 id="تكرارنشر-البيانات">تكرار/نشر البيانات</h3>
<p>يمكن اعتبار تكرار (نشر) البيانات تفكيكاً خاصاً للبيانات. إذ تُكرَّر قطعة بيانات وتُرسَل كل نسخة من البيانات المكرَّرة إلى تدفّق بيانات مخرجات مختلف.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Duplicator</span><span class="hljs-params">(in &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> (&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>) {
	outA, outB := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>), <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> in {
			outA &lt;- x
			outB &lt;- x
		}
	}()
	<span class="hljs-keyword">return</span> outA, outB
}
</code></pre>
<h3 id="حسابتحليل-البيانات">حساب/تحليل البيانات</h3>
<p>تتفاوت وظائف وحدات حساب البيانات وتحليلها وكل منها محدّد جداً. وعموماً، تحوّل دالة عامل في مثل هذه الوحدات كل قطعة بيانات مدخلات إلى قطعة بيانات مخرجات أخرى.</p>
<p>لغرض عرض بسيط، يُعرض هنا مثال لعامل يقلب كل بت في كل قيمة <code>uint64</code> منقولة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Calculator</span><span class="hljs-params">(in &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, out <span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> (&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>) {
	<span class="hljs-keyword">if</span> out == <span class="hljs-literal">nil</span> {
		out = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	}
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> in {
			out &lt;- ^x
		}
	}()
	<span class="hljs-keyword">return</span> out
}
</code></pre>
<h3 id="التحقق-من-البياناتتصفيتها">التحقق من البيانات/تصفيتها</h3>
<p>تُهمل وحدة التحقق من البيانات أو تصفيتها بعض البيانات المنقولة في تدفّق. فمثلاً، تُهمل دالة العامل التالية جميع الأعداد غير الأولية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;math/big&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Filter0</span><span class="hljs-params">(input &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, output <span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	<span class="hljs-keyword">if</span> output == <span class="hljs-literal">nil</span> {
		output = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
	}
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		bigInt := big.NewInt(<span class="hljs-number">0</span>)
		<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> input {
			bigInt.SetUint64(x)
			<span class="hljs-keyword">if</span> bigInt.ProbablyPrime(<span class="hljs-number">1</span>) {
				output &lt;- x
			}
		}
	}()
	<span class="hljs-keyword">return</span> output
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Filter</span><span class="hljs-params">(input &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
	<span class="hljs-keyword">return</span> Filter0(input, <span class="hljs-literal">nil</span>)
}
</code></pre>
<p>يُرجى ملاحظة أن كلاً من التنفيذين يُستخدم في أحد المثالين الأخيرين المعروضين أدناه.</p>
<h3 id="تقديمحفظ-البيانات">تقديم/حفظ البيانات</h3>
<p>عموماً، تكون وحدة تقديم البيانات أو حفظها هي وحدة المخرجات الأخيرة في نظام تدفّق البيانات. ويُقدَّم هنا فقط عامل بسيط يطبع كل قطعة بيانات مستَقبَلة من تدفّق المدخلات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Printer</span><span class="hljs-params">(input &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)</span></span> {
	<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> input {
		fmt.Println(x)
	}
}
</code></pre>
<h3 id="تجميع-نظام-تدفق-البيانات">تجميع نظام تدفّق البيانات</h3>
<p>الآن، لنستخدم دوال عمال الوحدات أعلاه لتجميع عدة أنظمة تدفّق بيانات. وتجميع نظام تدفّق بيانات هو مجرد إنشاء بعض عمال الوحدات المختلفة، وتحديد تدفّقات المدخلات لكل عامل.</p>
<p>مثال 1 لنظام تدفّق البيانات (خط أنابيب خطي):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

... <span class="hljs-comment">// دوال العمال المعلنة أعلاه.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	Printer(
		Filter(
			Calculator(
				RandomGenerator(), <span class="hljs-literal">nil</span>,
			),
		),
	)
}
</code></pre>
<p>يُصوَّر نظام تدفّق البيانات أعلاه في المخطّط التالي.</p>
<p><img src="/images/go101/fundamentals/data-flow-linear.png" alt=""></p>
<p>مثال 2 لنظام تدفّق البيانات (خط أنابيب برسم بياني موجّه لا دوري):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

... <span class="hljs-comment">// دوال العمال المعلنة أعلاه.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	filterA := Filter(RandomGenerator())
	filterB := Filter(RandomGenerator())
	filterC := Filter(RandomGenerator())
	filter := Aggregator(filterA, filterB, filterC)
	calculatorA := Calculator(filter, <span class="hljs-literal">nil</span>)
	calculatorB := Calculator(filter, <span class="hljs-literal">nil</span>)
	calculator := Aggregator(calculatorA, calculatorB)
	Printer(calculator)
}
</code></pre>
<p>يُصوَّر نظام تدفّق البيانات أعلاه في المخطّط التالي.</p>
<p><img src="/images/go101/fundamentals/data-flow-dag.png" alt=""></p>
<p>قد تكون طوبولوجيا تدفّق البيانات الأكثر تعقيداً رسوماً بيانية اعتباطية. فمثلاً، قد يكون لنظام تدفّق بيانات عدة مخرجات نهائية. لكن أنظمة تدفّق البيانات ذات الطوبولوجيا الرسومية الدورية نادراً ما تُستخدم في الواقع.</p>
<p>من المثالين أعلاه، يمكننا أن نجد أنه من السهل جداً والبديهي بناء أنظمة تدفّق بيانات بالقنوات.</p>
<p>ومن المثال الأخير، يمكننا أن نجد أنه بمساعدة المجمِّعات، يسهل تنفيذ التجميع والتوزيع (fan-in وfan-out) لعدد عمال وحدة معيّنة.</p>
<p>في الواقع، يمكننا استخدام قناة بسيطة لتحلّ محلّ دور المجمِّع. فمثلاً، يستبدل المثال التالي المجمِّعين بقناتين.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

... <span class="hljs-comment">// دوال العمال المعلنة أعلاه.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c1 := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, <span class="hljs-number">100</span>)
	Filter0(RandomGenerator(), c1) <span class="hljs-comment">// filterA</span>
	Filter0(RandomGenerator(), c1) <span class="hljs-comment">// filterB</span>
	Filter0(RandomGenerator(), c1) <span class="hljs-comment">// filterC</span>
	c2 := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>, <span class="hljs-number">100</span>)
	Calculator(c1, c2) <span class="hljs-comment">// calculatorA</span>
	Calculator(c1, c2) <span class="hljs-comment">// calculatorB</span>
	Printer(c2)
}
</code></pre>
<p>يُصوَّر نظام تدفّق البيانات المعدَّل في المخطّط التالي.</p>
<p><img src="/images/go101/fundamentals/data-flow-dag-b.png" alt=""></p>
<p>لا تراعي الشروح أعلاه لأنظمة تدفّق البيانات كثيراً كيفية إغلاق تدفّقات البيانات. يُرجى قراءة <a href="/article/fundamentals/channel-closing">هذه المقالة</a> لمعرفة كيفية إغلاق القنوات بأناقة.</p>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
