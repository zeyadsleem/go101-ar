const s="concurrent-common-mistakes",n="fundamentals",a="أخطاء شائعة في البرمجة المتزامنة",e=[{depth:2,id:"عدم-استخدام-المزامنة-عند-الحاجة-إليها",text:"عدم استخدام المزامنة عند الحاجة إليها"},{depth:2,id:"استخدام-استدعاءات-timesleep-لتحقيق-المزامنة",text:"استخدام استدعاءات time.Sleep لتحقيق المزامنة"},{depth:2,id:"ترك-الـ-goroutines-معلقة",text:"ترك الـ goroutines معلّقة"},{depth:2,id:"نسخ-قيم-الأنواع-في-الحزمة-القياسية-sync",text:"نسخ قيم الأنواع في الحزمة القياسية sync"},{depth:2,id:"استدعاء-طريقة-syncwaitgroupadd-في-أماكن-خاطئة",text:"استدعاء طريقة sync.WaitGroup.Add في أماكن خاطئة"},{depth:2,id:"استخدام-القنوات-كـ-futurespromises-بشكل-غير-صحيح",text:"استخدام القنوات كـ futures/promises بشكل غير صحيح"},{depth:2,id:"إغلاق-القنوات-من-غير-آخر-goroutine-مرسلة-نشطة",text:"إغلاق القنوات من غير آخر goroutine مُرسِلة نشطة"},{depth:2,id:"إجراء-عمليات-atomic-64-بت-على-قيم-غير-مضمون-أن-تكون-بمحاذاة-8-بايت",text:"إجراء عمليات atomic 64-بت على قيم غير مضمون أن تكون بمحاذاة 8 بايت"},{depth:2,id:"عدم-الانتباه-إلى-استهلاك-استدعاءات-الدالة-timeafter-لموارد-كثيرة-جدا",text:"عدم الانتباه إلى استهلاك استدعاءات الدالة time.After لموارد كثيرة جدًا"},{depth:2,id:"استخدام-قيم-timetimer-بشكل-خاطئ",text:"استخدام قيم time.Timer بشكل خاطئ"}],t=`<p>Go لغة تدعم البرمجة المتزامنة المدمجة. فباستخدام الكلمة المفتاحية <code>go</code> لإنشاء goroutines (خيوط خفيفة الوزن)، وبـ<a href="/article/fundamentals/channel-use-cases">استخدام</a> <a href="/article/fundamentals/channel">القنوات</a> و<a href="/article/fundamentals/concurrent-atomic-operation">التزامن</a> <a href="/article/fundamentals/concurrent-synchronization-more">وتقنيات المزامنة</a> الأخرى التي توفّرها Go، تصبح البرمجة المتزامنة سهلة ومرنة وممتعة.</p>
<p>من ناحية أخرى، لا تمنع Go مبرمجيها من ارتكاب بعض أخطاء البرمجة المتزامنة الناتجة عن الإهمال أو نقص الخبرة. ستعرض بقية هذه المقالة بعض الأخطاء الشائعة في البرمجة المتزامنة بلغة Go، لمساعدة مبرمجي Go على تجنّب ارتكاب مثل هذه الأخطاء.</p>
<h2 id="عدم-استخدام-المزامنة-عند-الحاجة-إليها">عدم استخدام المزامنة عند الحاجة إليها</h2>
<p>قد <a href="/article/fundamentals/memory-model">لا تُنفَّذ أسطر الشيفرة حسب ترتيب ظهورها</a>.</p>
<p>يوجد خطآن في البرنامج التالي.</p>
<ul>
<li>أولًا، قد تتسبب قراءة <code>b</code> في الـ goroutine الرئيسية وكتابة <code>b</code> في الـ goroutine الجديدة في حدوث تسابقات بيانات.</li>
<li>ثانيًا، لا يمكن للشرط <code>b == true</code> أن يضمن أن <code>a != nil</code> في الـ goroutine الرئيسية. فقد يقوم المصرِّف ووحدات CPU بتحسينات عبر <a href="/article/fundamentals/memory-model">إعادة ترتيب التعليمات</a> في الـ goroutine الجديدة، لذا قد يحدث إسناد <code>b</code> قبل إسناد <code>a</code> في وقت التشغيل، مما يجعل الشريحة <code>a</code> لا تزال <code>nil</code> عند تعديل عناصر <code>a</code> في الـ goroutine الرئيسية.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;time&quot;</span>
	<span class="hljs-string">&quot;runtime&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a []<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	<span class="hljs-keyword">var</span> b <span class="hljs-type">bool</span>  <span class="hljs-comment">// false</span>

	<span class="hljs-comment">// goroutine جديدة</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
		a = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>)
		b = <span class="hljs-literal">true</span> <span class="hljs-comment">// كتابة b</span>
	}()

	<span class="hljs-keyword">for</span> !b { <span class="hljs-comment">// قراءة b</span>
		time.Sleep(time.Second)
		runtime.Gosched()
	}
	a[<span class="hljs-number">0</span>], a[<span class="hljs-number">1</span>], a[<span class="hljs-number">2</span>] = <span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span> <span class="hljs-comment">// قد يحدث panic</span>
}
</code></pre>
<p>قد يعمل البرنامج أعلاه جيدًا على حاسوب ما، لكنه قد يحدث فيه panic على حاسوب آخر، أو يعمل جيدًا عند تصريفه بمصرِّف معيّن، لكنه يحدث فيه panic عند استخدام مصرِّف آخر.</p>
<p>ينبغي أن نستخدم القنوات أو تقنيات المزامنة التي توفّرها الحزمة القياسية <code>sync</code> لضمان ترتيبات الذاكرة. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a []<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
		a = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>)
		c &lt;- <span class="hljs-keyword">struct</span>{}{}
	}()

	&lt;-c
	<span class="hljs-comment">// لن يحدث panic في السطر التالي بالتأكيد.</span>
	a[<span class="hljs-number">0</span>], a[<span class="hljs-number">1</span>], a[<span class="hljs-number">2</span>] = <span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>
}
</code></pre>
<h2 id="استخدام-استدعاءات-timesleep-لتحقيق-المزامنة">استخدام استدعاءات <code>time.Sleep</code> لتحقيق المزامنة</h2>
<p>لنلقِ نظرة على مثال بسيط.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">123</span>

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		x = <span class="hljs-number">789</span> <span class="hljs-comment">// كتابة x</span>
	}()

	time.Sleep(time.Second)
	fmt.Println(x) <span class="hljs-comment">// قراءة x</span>
}
</code></pre>
<p>نتوقّع أن يطبع هذا البرنامج <code>789</code>. في الواقع، إنه يطبع <code>789</code> فعلًا، في جميع الحالات تقريبًا، أثناء التشغيل. لكن هل هو برنامج بمزامنة جيدة؟ لا! السبب هو أن وقت تشغيل Go لا يضمن حدوث كتابة <code>x</code> قبل قراءة <code>x</code> بشكل مؤكد. وفي ظروف معيّنة، مثل استهلاك معظم موارد CPU بواسطة برامج أخرى كثيفة الحساب تعمل على نظام التشغيل نفسه، قد تحدث كتابة <code>x</code> بعد قراءة <code>x</code>. لهذا ينبغي ألا نستخدم أبدًا استدعاءات <code>time.Sleep</code> لتحقيق المزامنة في المشاريع الرسمية.</p>
<p>لنلقِ نظرة على مثال آخر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n = <span class="hljs-number">123</span>

	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		c &lt;- n + <span class="hljs-number">0</span>
	}()

	time.Sleep(time.Second)
	n = <span class="hljs-number">789</span>
	fmt.Println(&lt;-c)
}
</code></pre>
<p>ما الذي تتوقّع أن يطبعه البرنامج؟ <code>123</code> أم <code>789</code>؟ في الواقع، يعتمد المخرج على المصرِّف. فبالنسبة إلى مصرِّف Go القياسي 1.25.n، من المحتمل جدًا أن يطبع البرنامج <code>123</code>. لكن من الناحية النظرية، قد يطبع أيضًا <code>789</code>.</p>
<p>الآن، لنغيّر <code>c &lt;- n + 0</code> إلى <code>c &lt;- n</code> ونشغّل البرنامج مرة أخرى، ستجد أن المخرج يصبح <code>789</code> (بالنسبة إلى مصرِّف Go القياسي 1.25.n). ومرة أخرى، يعتمد المخرج على المصرِّف.</p>
<p>نعم، توجد تسابقات بيانات في البرنامج أعلاه. فقد يُقيَّم التعبير <code>n</code> قبل جملة الإسناد <code>n = 789</code> أو بعدها أو أثناء معالجتها. ولا يمكن لاستدعاء <code>time.Sleep</code> أن يضمن حدوث تقييم <code>n</code> قبل معالجة الإسناد.</p>
<p>في هذا المثال تحديدًا، ينبغي تخزين القيمة المراد إرسالها في قيمة مؤقتة قبل إنشاء الـ goroutine الجديدة، ثم إرسال القيمة المؤقتة بدلًا منها في الـ goroutine الجديدة لإزالة تسابقات البيانات.</p>
<pre><code class="language-go">
...
	tmp := n
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		c &lt;- tmp
	}()
...
</code></pre>
<h2 id="ترك-الـ-goroutines-معلقة">ترك الـ goroutines معلّقة</h2>
<p>الـ goroutines المعلّقة هي الـ goroutines التي تبقى في حالة حجب إلى الأبد. وهناك أسباب كثيرة تؤدي إلى تعليق الـ goroutines. على سبيل المثال،</p>
<ul>
<li>أن تحاول goroutine استقبال قيمة من قناة لن ترسل إليها أي goroutines أخرى قيمًا بعد الآن.</li>
<li>أن تحاول goroutine إرسال قيمة إلى قناة nil أو إلى قناة لن تستقبل منها أي goroutines أخرى قيمًا بعد الآن.</li>
<li>أن تُصاب goroutine بجمود من نفسها.</li>
<li>أن تُصاب مجموعة من الـ goroutines بجمود متبادل.</li>
<li>أن تُحجب goroutine عند تنفيذ كتلة شيفرة <code>select</code> بدون فرع <code>default</code>، وتبقى جميع عمليات القنوات التابعة للكلمات المفتاحية <code>case</code> في كتلة الشيفرة <code>select</code> محجوبة إلى الأبد.</li>
</ul>
<p>باستثناء أننا نترك أحيانًا الـ goroutine الرئيسية في برنامج ما معلّقة عن قصد لتجنّب خروج البرنامج، فإن معظم حالات تعليق الـ goroutines الأخرى غير متوقّعة. ويصعب على وقت تشغيل Go أن يحكم على ما إذا كانت goroutine في حالة حجب معلّقة أم أنها تبقى في حالة الحجب مؤقتًا، لذا لن يُحرّر وقت تشغيل Go أبدًا الموارد التي تستهلكها goroutine معلّقة.</p>
<p>في حالة استخدام القناة <a href="/article/fundamentals/channel-use-cases#first-response-wins">الأولوية لأول استجابة</a>، إذا لم تكن سعة القناة المستخدمة كـ future كبيرة بما يكفي، فستُعلَّق بعض الـ goroutines الأبطأ في الاستجابة عند محاولة إرسال نتيجة إلى قناة الـ future. على سبيل المثال، إذا استُدعيت الدالة التالية، فستبقى 4 goroutines في حالة حجب إلى الأبد.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">request</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> {
			c &lt;- n <span class="hljs-comment">// ستُعلَّق 4 goroutines هنا.</span>
		}(i)
	}
	<span class="hljs-keyword">return</span> &lt;-c
}
</code></pre>
<p>لتجنّب تعليق الـ goroutines الأربع، يجب أن تكون سعة القناة <code>c</code> على الأقل <code>4</code>.</p>
<p>في <a href="/article/fundamentals/channel-use-cases#first-response-wins-2">الطريقة الثانية لتنفيذ الأولوية لأول استجابة</a>، إذا كانت القناة المستخدمة كـ future/promise قناة غير مُخزَّنة، كما تُظهر الشيفرة التالية، فمن الممكن أن يفوت مستقبِل القناة جميع الاستجابات ويُعلَّق.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">request</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> {
			<span class="hljs-keyword">select</span> {
			<span class="hljs-keyword">case</span> c &lt;- n:
			<span class="hljs-keyword">default</span>:
			}
		}(i)
	}
	<span class="hljs-keyword">return</span> &lt;-c <span class="hljs-comment">// قد يُعلَّق هنا</span>
}
</code></pre>
<p>السبب في أن goroutine المستقبِلة قد تُعلَّق هو أنه إذا حدثت عمليات الإرسال التجريبية الخمس كلها قبل أن تصبح عملية الاستقبال <code>&lt;-c</code> جاهزة، فستفشل عمليات الإرسال التجريبية الخمس كلها في إرسال قيم، بحيث لن تتلقى goroutine المستدعية قيمة أبدًا.</p>
<p>سيضمن تحويل القناة <code>c</code> إلى قناة مُخزَّنة نجاح واحدة على الأقل من عمليات الإرسال التجريبية الخمس، بحيث لن تُعلَّق goroutine المستدعية أبدًا في الدالة أعلاه.</p>
<h2 id="نسخ-قيم-الأنواع-في-الحزمة-القياسية-sync">نسخ قيم الأنواع في الحزمة القياسية <code>sync</code></h2>
<p>عمليًا، ينبغي ألا تُنسخ أبدًا قيم الأنواع (باستثناء قيم الواجهة <code>Locker</code>) في الحزمة القياسية <code>sync</code>. ينبغي أن ننسخ فقط مؤشرات هذه القيم.</p>
<p>المثال التالي مثال سيئ للبرمجة المتزامنة. في هذا المثال، عند استدعاء طريقة <code>Counter.Value</code>، ستُنسخ قيمة مستقبِل من النوع <code>Counter</code>. وبوصف حقل <code>Mutex</code> المقابل في قيمة مستقبِل <code>Counter</code> حقلًا في قيمة المستقبِل، فسيُنسخ هو أيضًا. والنسخ غير متزامن، لذا قد تتلف قيمة <code>Mutex</code> المنسوخة. وحتى إن لم تتلف، فإن ما تحميه هو استخدام الحقل المنسوخ <code>n</code>، وهو أمر بلا معنى عمومًا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> Counter <span class="hljs-keyword">struct</span> {
	sync.Mutex
	n <span class="hljs-type">int64</span>
}

<span class="hljs-comment">// هذه الطريقة سليمة.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Increase(d <span class="hljs-type">int64</span>) (r <span class="hljs-type">int64</span>) {
	c.Lock()
	c.n += d
	r = c.n
	c.Unlock()
	<span class="hljs-keyword">return</span>
}

<span class="hljs-comment">// هذه الطريقة سيئة. عند استدعائها،</span>
<span class="hljs-comment">// ستُنسخ قيمة مستقبِل Counter.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c Counter)</span></span> Value() (r <span class="hljs-type">int64</span>) {
	c.Lock()
	r = c.n
	c.Unlock()
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>ينبغي أن نغيّر نوع مستقبِل طريقة <code>Value</code> إلى نوع المؤشر <code>*Counter</code> لتجنّب نسخ قيم <code>sync.Mutex</code>.</p>
<p>سيبلّغ أمر <code>go vet</code> الموفَّر في سلسلة أدوات Go عن عمليات نسخ القيم السيئة المحتملة.</p>
<h2 id="استدعاء-طريقة-syncwaitgroupadd-في-أماكن-خاطئة">استدعاء طريقة <code>sync.WaitGroup.Add</code> في أماكن خاطئة</h2>
<p>تحافظ كل قيمة <code>sync.WaitGroup</code> داخليًا على عدّاد، والقيمة الابتدائية لهذا العدّاد هي صفر. إذا كان عدّاد قيمة <code>WaitGroup</code> صفرًا، فلن يُحجب استدعاء طريقة <code>Wait</code> لتلك القيمة، وإلا فسيُحجب الاستدعاء حتى تصبح قيمة العدّاد صفرًا.</p>
<p>وليكون استخدام قيمة <code>WaitGroup</code> ذا معنى، عندما يكون عدّاد قيمة <code>WaitGroup</code> صفرًا، يجب أن يحدث الاستدعاء التالي لطريقة <code>Add</code> لتلك القيمة قبل الاستدعاء التالي لطريقة <code>Wait</code> لتلك القيمة.</p>
<p>على سبيل المثال، في البرنامج التالي، تُستدعى طريقة <code>Add</code> في مكان غير مناسب، مما يجعل الرقم المطبوع نهائيًا ليس دائمًا <code>100</code>. في الواقع، قد يكون الرقم المطبوع نهائيًا للبرنامج أي عدد اعتباطي في المجال <code>[0, 100)</code>. والسبب هو أنه لا يُضمن حدوث أي من استدعاءات طريقة <code>Add</code> قبل استدعاء طريقة <code>Wait</code>، مما يؤدي إلى عدم ضمان حدوث أي من استدعاءات طريقة <code>Done</code> قبل عودة استدعاء طريقة <code>Wait</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">var</span> x <span class="hljs-type">int32</span> = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">100</span>; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			wg.Add(<span class="hljs-number">1</span>)
			atomic.AddInt32(&amp;x, <span class="hljs-number">1</span>)
			wg.Done()
		}()
	}

	fmt.Println(<span class="hljs-string">&quot;Wait ...&quot;</span>)
	wg.Wait()
	fmt.Println(atomic.LoadInt32(&amp;x))
}
</code></pre>
<p>وليسلك البرنامج كما هو متوقّع، ينبغي نقل استدعاءات طريقة <code>Add</code> خارج الـ goroutines الجديدة المنشأة في حلقة <code>for</code>، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go">
...
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">100</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			atomic.AddInt32(&amp;x, <span class="hljs-number">1</span>)
			wg.Done()
		}()
	}
...
</code></pre>
<h2 id="استخدام-القنوات-كـ-futurespromises-بشكل-غير-صحيح">استخدام القنوات كـ futures/promises بشكل غير صحيح</h2>
<p>من مقالة <a href="/article/fundamentals/channel-use-cases">حالات استخدام القنوات</a>، نعلم أن بعض الدوال تُرجع <a href="/article/fundamentals/channel-use-cases#future-promise">قنوات كـ futures</a>. لنفترض أن <code>fa</code> و<code>fb</code> دالتان من هذا النوع، فإن الاستدعاء التالي يستخدم معطيات future بشكل غير صحيح.</p>
<pre><code class="language-go">
doSomethingWithFutureArguments(&lt;-fa(), &lt;-fb())
</code></pre>
<p>في سطر الشيفرة أعلاه، تُعالَج توليدات المعطيين بالتتابع بدلًا من التزامن.</p>
<p>ينبغي تعديله كما يلي لمعالجتهما بشكل متزامن.</p>
<pre><code class="language-go">
ca, cb := fa(), fb()
doSomethingWithFutureArguments(&lt;-ca, &lt;-cb)
</code></pre>
<h2 id="إغلاق-القنوات-من-غير-آخر-goroutine-مرسلة-نشطة">إغلاق القنوات من غير آخر goroutine مُرسِلة نشطة</h2>
<p>من الأخطاء الشائعة التي يرتكبها مبرمجو Go إغلاق قناة بينما لا تزال هناك بعض الـ goroutines الأخرى التي قد ترسل قيمًا إلى القناة لاحقًا. وعندما يحدث هذا الإرسال المحتمل (إلى القناة المغلقة) فعلًا، قد يحدث panic.</p>
<p>لقد ارتُكب هذا الخطأ سابقًا في بعض مشاريع Go الشهيرة، مثل <a href="https://github.com/kubernetes/kubernetes/pull/45291/files?diff=split">هذا الخطأ</a> و<a href="https://github.com/kubernetes/kubernetes/pull/39479/files?diff=split">هذا الخطأ</a> في مشروع kubernetes.</p>
<p>يُرجى قراءة <a href="/article/fundamentals/channel-closing">هذه المقالة</a> للحصول على شروح حول كيفية إغلاق القنوات بأمان ورشاقة.</p>
<h2 id="إجراء-عمليات-atomic-64-بت-على-قيم-غير-مضمون-أن-تكون-بمحاذاة-8-بايت">إجراء عمليات atomic 64-بت على قيم غير مضمون أن تكون بمحاذاة 8 بايت</h2>
<p>يُشترط أن يكون عنوان القيمة المتضمنة في عملية atomic 64-بت غير منهجية (non-method) بمحاذاة 8 بايت. وقد يؤدي الإخفاق في ذلك إلى حدوث panic في الـ goroutine الحالية. وبالنسبة إلى مصرِّف Go القياسي، لا يمكن أن يحدث هذا الإخفاق إلا <a href="https://golang.org/pkg/sync/atomic/#pkg-note-BUG">على معماريات 32-بت</a>. ومنذ Go 1.19، يمكننا استخدام عمليات atomic منهجية 64-بت لتجنّب هذا العيب. يُرجى قراءة <a href="/article/fundamentals/memory-layout">تخطيطات الذاكرة</a> لمعرفة كيفية ضمان محاذاة عناوين الكلمات 64-بت على 8 بايت في أنظمة التشغيل 32-بت.</p>
<h2 id="عدم-الانتباه-إلى-استهلاك-استدعاءات-الدالة-timeafter-لموارد-كثيرة-جدا">عدم الانتباه إلى استهلاك استدعاءات الدالة <code>time.After</code> لموارد كثيرة جدًا</h2>
<p>تُرجع الدالة <code>After</code> في الحزمة القياسية <code>time</code> <a href="/article/fundamentals/channel-use-cases#timer">قناة لإشعار تأخير</a>. والدالة مريحة، لكن كل استدعاء لها سيُنشئ قيمة جديدة من النوع <code>time.Timer</code>. وقبل Go 1.23، تظل قيمة <code>Timer</code> المنشأة حديثًا حيّة طوال المدة المحدّدة بالمعطى الممرَّر إلى الدالة <code>After</code>. وإذا استُدعيت الدالة مرات كثيرة في فترة معيّنة، فستتراكم قيم <code>Timer</code> حيّة كثيرة بحيث يُستهلك الكثير من الذاكرة والحساب.</p>
<p>على سبيل المثال، (قبل Go 1.23)، إذا استُدعيت الدالة <code>longRunning</code> التالية وكانت هناك ملايين الرسائل الواردة في دقيقة واحدة، فستكون هناك ملايين قيم <code>Timer</code> حيّة في فترة قصيرة معيّنة (بضع ثوانٍ)، حتى لو أصبح معظم قيم <code>Timer</code> هذه بلا فائدة بالفعل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-comment">// ستُرجع الدالة إذا كانت الفترة الفاصلة</span>
<span class="hljs-comment">// بين وصول الرسائل أكبر من دقيقة واحدة.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">longRunning</span><span class="hljs-params">(messages &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">for</span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> &lt;-time.After(time.Minute):
			<span class="hljs-keyword">return</span>
		<span class="hljs-keyword">case</span> msg := &lt;-messages:
			fmt.Println(msg)
		}
	}
}
</code></pre>
<p>ملاحظة: منذ Go 1.23، اختفت هذه المشكلة. لأن قيمة <code>Timer</code> منذ Go 1.23 يمكن جمعها دون انتهاء صلاحيتها أو إيقافها.</p>
<p>قبل Go 1.23، لتجنّب إنشاء قيم <code>Timer</code> كثيرة جدًا في الشيفرة أعلاه، كان ينبغي استخدام قيمة <code>Timer</code> واحدة (وإعادة استخدامها) للقيام بالمهمة نفسها.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">longRunning</span><span class="hljs-params">(messages &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)</span></span> {
	timer := time.NewTimer(time.Minute)
	<span class="hljs-keyword">defer</span> timer.Stop()

	<span class="hljs-keyword">for</span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> &lt;-timer.C: <span class="hljs-comment">// تنتهي صلاحيتها (مهلة)</span>
			<span class="hljs-keyword">return</span>
		<span class="hljs-keyword">case</span> msg := &lt;-messages:
			fmt.Println(msg)

			<span class="hljs-comment">// كتلة &quot;if&quot; هذه مهمة.</span>
			<span class="hljs-keyword">if</span> !timer.Stop() {
				&lt;-timer.C
			}
		}

		<span class="hljs-comment">// إعادة الضبط لإعادة الاستخدام.</span>
		timer.Reset(time.Minute)
	}
}
</code></pre>
<p>لاحظ أن كتلة الشيفرة <code>if</code> تُستخدم لتجاهل/تفريغ إشعار المؤقّت المحتمل الذي يُرسل في الفترة القصيرة عند تنفيذ كتلة شيفرة الفرع الثاني (منذ Go 1.23، أصبح هذا غير ضروري).</p>
<p>ملاحظة: منذ Go 1.23، ستتجاهل طريقة <code>Timer.Reset</code> تلقائيًا / ستفرّغ إشعار المؤقّت القديم المحتمل. لذا يمكن تبسيط الشيفرة أعلاه إلى</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">longRunning</span><span class="hljs-params">(messages &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)</span></span> {
	timer := time.NewTimer(time.Minute)
	<span class="hljs-comment">// defer timer.Stop() // أصبح غير ضروري منذ Go 1.23</span>

	<span class="hljs-keyword">for</span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> &lt;-timer.C:
			<span class="hljs-keyword">return</span>
		<span class="hljs-keyword">case</span> msg := &lt;-messages:
			fmt.Println(msg)
		}

		timer.Reset(time.Minute)
	}
}
</code></pre>
<h2 id="استخدام-قيم-timetimer-بشكل-خاطئ">استخدام قيم <code>time.Timer</code> بشكل خاطئ</h2>
<p>(ملاحظة: المشكلات الموصوفة في هذا القسم لم تكن موجودة إلا قبل Go 1.23. ومنذ Go 1.23، اختفت.)</p>
<p>عُرض مثال على الاستخدام الاصطلاحي لقيم <code>time.Timer</code> في القسم الأخير. وفيما يلي بعض الشروح:</p>
<ul>
<li>تُرجع طريقة <code>Stop</code> لقيمة <code>*Timer</code> القيمة <code>false</code> إذا كانت قيمة <code>Timer</code> المقابلة قد انتهت صلاحيتها أو أُوقفت بالفعل. وإذا علمنا أن قيمة <code>Timer</code> لم تُوقف بعد، وأرجعت طريقة <code>Stop</code> القيمة <code>false</code>، فلا بد أن قيمة <code>Timer</code> قد انتهت صلاحيتها بالفعل.</li>
<li>قبل Go 1.23، بعد إيقاف قيمة <code>Timer</code>، لا يمكن أن يحتوي حقل القناة <code>C</code> الخاص بها على أكثر من إشعار مهلة واحد.</li>
<li>قبل Go 1.23، كان ينبغي إخراج إشعار المهلة، إن لم يكن قد أُخرج، من قيمة <code>Timer</code> منتهية الصلاحية بعد إيقاف قيمة <code>Timer</code> وقبل إعادة ضبط قيمة <code>Timer</code> وإعادة استخدامها. وهذا هو معنى كتلة الشيفرة <code>if</code> في مثال القسم الأخير.</li>
</ul>
<p>يجب استدعاء طريقة <code>Reset</code> لقيمة <code>*Timer</code> عندما تكون قيمة <code>Timer</code> المقابلة قد انتهت صلاحيتها أو أُوقفت بالفعل، وإلا فقد يحدث تسابق بيانات بين استدعاء <code>Reset</code> وإرسال إشعار محتمل إلى حقل القناة <code>C</code> لقيمة <code>Timer</code> (قبل Go 1.23).</p>
<p>إذا اختير فرع <code>case</code> الأول في كتلة <code>select</code>، فهذا يعني أن قيمة <code>Timer</code> قد انتهت صلاحيتها بالفعل، لذا لا نحتاج إلى إيقافها، لأن الإشعار المُرسل قد أُخرج بالفعل. لكن يجب علينا إيقاف المؤقّت في الفرع الثاني للتحقق مما إذا كان إشعار مهلة موجودًا. وإذا كان موجودًا، ينبغي تفريغه قبل إعادة استخدام المؤقّت، وإلا فسيُطلق الإشعار فورًا في خطوة الحلقة التالية.</p>
<p>على سبيل المثال، من المحتمل جدًا أن ينتهي البرنامج التالي في نحو ثانية واحدة بدلًا من عشر ثوانٍ. والأهم من ذلك، أن البرنامج ليس خاليًا من تسابقات البيانات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	start := time.Now()
	timer := time.NewTimer(time.Second/<span class="hljs-number">2</span>)
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-timer.C:
	<span class="hljs-keyword">default</span>:
		<span class="hljs-comment">// على الأرجح يذهب إلى هنا.</span>
		time.Sleep(time.Second)
	}
	<span class="hljs-comment">// تسابق بيانات محتمل في السطر التالي.</span>
	timer.Reset(time.Second * <span class="hljs-number">10</span>)
	&lt;-timer.C
	fmt.Println(time.Since(start)) <span class="hljs-comment">// نحو 1 ثانية</span>
}
</code></pre>
<p>يمكن ترك قيمة <code>time.Timer</code> في حالة عدم إيقاف عندما لا تُستخدم بعد الآن، لكن يُوصى بإيقافها في النهاية.</p>
<p>استخدام قيمة <code>time.Timer</code> بشكل متزامن بين عدة goroutines عرضة للأخطاء وغير موصى به.</p>
<p>ينبغي ألا نعتمد على القيمة المُرجعة من استدعاء طريقة <code>Reset</code>. فنتيجة الإرجاع لطريقة <code>Reset</code> موجودة لغرض التوافق فقط.</p>
`,c={slug:s,group:n,title:a,headings:e,html:t};export{c as default,n as group,e as headings,t as html,s as slug,a as title};
