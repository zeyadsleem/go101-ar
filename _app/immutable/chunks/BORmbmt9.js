const s="control-flows-more",n="fundamentals",a="goroutines واستدعاءات الدوال المؤجَّلة وpanic/recover",p=[{depth:2,id:"الـgoroutines",text:"الـGoroutines"},{depth:2,id:"مزامنة-التزامن",text:"مزامنة التزامن"},{depth:2,id:"حالات-الـgoroutine",text:"حالات الـgoroutine"},{depth:2,id:"جدولة-الـgoroutine",text:"جدولة الـgoroutine"},{depth:2,id:"استدعاءات-الدوال-المؤجلة",text:"استدعاءات الدوال المؤجَّلة"},{depth:2,id:"يمكن-لاستدعاءات-الدوال-المؤجلة-تعديل-نتائج-الإرجاع-المسماة-للدوال-المحيطة",text:"يمكن لاستدعاءات الدوال المؤجَّلة تعديل نتائج الإرجاع المسمّاة للدوال المحيطة"},{depth:2,id:"لحظة-تقييم-معطيات-استدعاءات-الدوال-المؤجلة",text:"لحظة تقييم معطيات استدعاءات الدوال المؤجَّلة"},{depth:2,id:"ضرورة-ميزة-الدوال-المؤجلة",text:"ضرورة ميزة الدوال المؤجَّلة"},{depth:2,id:"panic-وrecover",text:"Panic وRecover"},{depth:2,id:"بعض-الأخطاء-الفادحة-ليست-حالات-panic-ولا-يمكن-الاستعادة-منها",text:"بعض الأخطاء الفادحة ليست حالات panic ولا يمكن الاستعادة منها"}],e=`<p>ستقدّم هذه المقالة الـgoroutines واستدعاءات الدوال المؤجَّلة (deferred function calls). إن الـgoroutine واستدعاء الدالة المؤجَّل ميزتان فريدتان في Go. تشرح هذه المقالة أيضاً آلية panic وrecover. ولا تُغطّي هذه المقالة كل المعرفة المتعلقة بهذه الميزات، بل سيُقدَّم المزيد في مقالات قادمة.</p>
<h2 id="الـgoroutines">الـGoroutines</h2>
<p>تحتوي المعالجات الحديثة (CPUs) غالباً على عدة أنوية، وبعض أنوية المعالج تدعم الخيوط الفائقة (hyper-threading). بعبارة أخرى، يمكن للمعالجات الحديثة معالجة عدة مسارات تعليمات في آنٍ واحد. وللاستفادة الكاملة من قدرة المعالجات الحديثة، نحتاج إلى البرمجة المتزامنة عند كتابة برامجنا.</p>
<p>الحوسبة المتزامنة شكل من أشكال الحوسبة تُنفَّذ فيه عدة عمليات حسابية خلال فترات زمنية متداخلة. تصوّر الصورة التالية حالتين من الحوسبة المتزامنة. في الصورة، يمثّل A وB عمليتين حسابيتين منفصلتين. وتُسمّى الحالة الثانية أيضاً الحوسبة المتوازية، وهي حالة خاصة من الحوسبة المتزامنة. أما في الحالة الأولى، فإن A وB متوازيان فقط خلال جزء صغير من الزمن.</p>
<p><img src="/images/go101/fundamentals/concurrent-vs-parallel.png" alt=""></p>
<p>قد تحدث الحوسبة المتزامنة في برنامج أو حاسوب أو شبكة. وفي Go 101، نتحدث فقط عن الحوسبة المتزامنة على نطاق البرنامج. والـgoroutine هي طريقة Go لإنشاء عمليات حسابية متزامنة في برمجة Go.</p>
<p>كثيراً ما يُطلق على الـgoroutines أيضاً اسم الخيوط الخضراء (green threads). تُدار الخيوط الخضراء وتُجدوَل بواسطة وقت تشغيل اللغة بدلاً من أنظمة التشغيل. وتكلفة استهلاك الذاكرة وتبديل السياق للـgoroutine أقل بكثير من خيط نظام التشغيل. لذا، ليست مشكلة أن يحتفظ برنامج Go بعشرات الآلاف من الـgoroutines في الوقت نفسه، ما دامت ذاكرة النظام كافية.</p>
<p>لا تدعم Go إنشاء خيوط النظام في شيفرة المستخدم. لذا، فإن استخدام الـgoroutines هو الطريقة الوحيدة للقيام بالبرمجة المتزامنة (على نطاق البرنامج) في Go.</p>
<p>يبدأ كل برنامج Go بـgoroutine واحدة فقط، نسمّيها الـgoroutine الرئيسية (main goroutine). ويمكن للـgoroutine إنشاء goroutines جديدة. إن إنشاء goroutine جديدة في Go سهل للغاية، ما عليك سوى استخدام الكلمة المفتاحية <code>go</code> متبوعة باستدعاء دالة. عندئذٍ يُنفَّذ استدعاء الدالة في goroutine مُنشأة حديثاً. وتنتهي الـgoroutine المُنشأة حديثاً مع انتهاء الدالة المستدعاة.</p>
<p>يجب إهمال جميع قيم النتائج لاستدعاء دالة الـgoroutine (إذا كانت الدالة المستدعاة تُرجع قيماً) في جملة استدعاء الدالة. وفي ما يلي مثال يُنشئ goroutines جديدتين في الـgoroutine الرئيسية. في المثال، <code>time.Duration</code> نوع مخصّص معرَّف في الحزمة القياسية <code>time</code>. ونوعه الكامن هو النوع المدمج <code>int64</code>. ستُشرح الأنواع الكامنة في <a href="/article/fundamentals/type-system-overview#underlying-type">المقالة التالية</a>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SayGreetings</span><span class="hljs-params">(greeting <span class="hljs-type">string</span>, times <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; times; i++ {
		log.Println(greeting)
		d := time.Second * time.Duration(rand.Intn(<span class="hljs-number">5</span>)) / <span class="hljs-number">2</span>
		time.Sleep(d) <span class="hljs-comment">// النوم من 0 إلى 2.5 ثانية</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)
	<span class="hljs-keyword">go</span> SayGreetings(<span class="hljs-string">&quot;hi!&quot;</span>, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">go</span> SayGreetings(<span class="hljs-string">&quot;hello!&quot;</span>, <span class="hljs-number">10</span>)
	time.Sleep(<span class="hljs-number">2</span> * time.Second)
}
</code></pre>
<p>سهل جداً، أليس كذلك؟ نحن الآن نبرمج بشكل متزامن! قد يكون للبرنامج أعلاه ثلاث goroutines من إنشاء المستخدم تعمل في وقت واحد عند ذروة تشغيله. لنشغّله. أحد النتائج المحتملة للإخراج:</p>
<pre><code>
hi!
hello!
hello!
hello!
hello!
hi!
</code></pre>
<p>عندما تنتهي الـgoroutine الرئيسية، ينتهي البرنامج كله أيضاً، حتى لو كانت هناك بعض الـgoroutines الأخرى التي لم تنتهِ بعد.</p>
<p>بخلاف المقالات السابقة، يستخدم هذا البرنامج دالة <code>Println</code> في الحزمة القياسية <code>log</code> بدلاً من الدالة المقابلة لها في الحزمة القياسية <code>fmt</code>. والسبب أن دوال الطباعة في الحزمة القياسية <code>log</code> متزامنة (سيشرح القسم التالي ما هي المزامنات)، لذا لن تختلط النصوص التي تطبعها الـgoroutines في سطر واحد (مع أن احتمال اختلاط النصوص المطبوعة باستخدام دوال الطباعة في الحزمة القياسية <code>fmt</code> ضعيف جداً في هذا البرنامج تحديداً).</p>
<h2 id="مزامنة-التزامن">مزامنة التزامن</h2>
<p>قد تتشارك العمليات الحسابية المتزامنة موارد، وهي عادةً مورد الذاكرة. وفي ما يلي بعض الحالات التي قد تحدث أثناء الحوسبة المتزامنة:</p>
<ul>
<li>في الفترة نفسها التي تكتب فيها عملية حسابية بيانات إلى مقطع ذاكرة، تقرأ عملية حسابية أخرى بيانات من مقطع الذاكرة نفسه. عندئذٍ قد لا تكون سلامة البيانات التي قرأتها العملية الأخرى محفوظة.</li>
<li>في الفترة نفسها التي تكتب فيها عملية حسابية بيانات إلى مقطع ذاكرة، تكتب عملية حسابية أخرى أيضاً بيانات إلى مقطع الذاكرة نفسه. عندئذٍ قد لا تكون سلامة البيانات المخزّنة في مقطع الذاكرة محفوظة.</li>
</ul>
<p>تُسمّى هذه الحالات تسابقات البيانات (data races). ومن واجبات البرمجة المتزامنة التحكم في مشاركة الموارد بين العمليات الحسابية المتزامنة، بحيث لا تحدث تسابقات البيانات أبداً. وتُسمّى الطرق التي تُنفَّذ بها هذه المهمة مزامنات التزامن، أو مزامنات البيانات، وسيُقدَّم كل منها على حدة في مقالات لاحقة من Go 101.</p>
<p>ومن الواجبات الأخرى في البرمجة المتزامنة</p>
<ul>
<li>تحديد عدد العمليات الحسابية المطلوبة.</li>
<li>تحديد متى تبدأ العملية الحسابية ومتى تُحجب ومتى تُفكّ حجبها ومتى تنتهي.</li>
<li>تحديد كيفية توزيع عبء العمل بين العمليات الحسابية المتزامنة.</li>
</ul>
<p>البرنامج المعروض في القسم السابق ليس مثالياً. فالـgoroutines الجديدتان تهدفان إلى طباعة عشر تحيات كل منهما. غير أن الـgoroutine الرئيسية ستنتهي بعد ثانيتين، لذا لا تسنح لكثير من التحيات فرصة الطبع. فكيف نجعل الـgoroutine الرئيسية تعرف متى أنجزت الـgoroutines الجديدتان مهامهما كلتاهما؟ يجب أن نستخدم شيئاً يُسمّى تقنيات مزامنة التزامن.</p>
<p>تدعم Go عدة <a href="/article/fundamentals/concurrent-synchronization-overview">تقنيات لمزامنة التزامن</a>. ومن بينها <a href="/article/fundamentals/channel">تقنية القنوات</a> هي الأكثر تفرداً وشيوعاً في الاستخدام. لكن للتبسيط، سنستخدم هنا تقنية أخرى، هي النوع <code>WaitGroup</code> في الحزمة القياسية <code>sync</code>، لمزامنة التنفيذ بين الـgoroutines الجديدتين والـgoroutine الرئيسية.</p>
<p>للنوع <code>WaitGroup</code> ثلاث طرق (دوال خاصة، ستُشرح لاحقاً): <code>Add</code> و<code>Done</code> و<code>Wait</code>. وسيُشرح هذا النوع بالتفصيل لاحقاً في مقال آخر. وهنا يمكننا ببساطة أن نعتبر</p>
<ul>
<li>أن الطريقة <code>Add</code> تُستخدم لتسجيل عدد المهام الجديدة.</li>
<li>أن الطريقة <code>Done</code> تُستخدم للإشعار بانتهاء مهمة.</li>
<li>أن الطريقة <code>Wait</code> تجعل الـgoroutine المستدعية في حالة حجب حتى تنتهي جميع المهام المسجّلة.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-keyword">var</span> wg sync.WaitGroup

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SayGreetings</span><span class="hljs-params">(greeting <span class="hljs-type">string</span>, times <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; times; i++ {
		log.Println(greeting)
		d := time.Second * time.Duration(rand.Intn(<span class="hljs-number">5</span>)) / <span class="hljs-number">2</span>
		time.Sleep(d)
	}
	<span class="hljs-comment">// الإشعار بانتهاء مهمة.</span>
	wg.Done() <span class="hljs-comment">// &lt;=&gt; wg.Add(-1)</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)
	wg.Add(<span class="hljs-number">2</span>) <span class="hljs-comment">// تسجيل مهمتين.</span>
	<span class="hljs-keyword">go</span> SayGreetings(<span class="hljs-string">&quot;hi!&quot;</span>, <span class="hljs-number">10</span>)
	<span class="hljs-keyword">go</span> SayGreetings(<span class="hljs-string">&quot;hello!&quot;</span>, <span class="hljs-number">10</span>)
	wg.Wait() <span class="hljs-comment">// الحجب حتى انتهاء جميع المهام.</span>
}
</code></pre>
<p>شغّله، فنجد أن كلاً من الـgoroutines الجديدتين تطبع عشر تحيات قبل انتهاء البرنامج.</p>
<h2 id="حالات-الـgoroutine">حالات الـgoroutine</h2>
<p>يُظهر المثال الأخير أن الـgoroutine الحيّة قد تبقى في حالتين، التشغيل والحجب، وتنتقل بينهما. وفي ذلك المثال، تدخل الـgoroutine الرئيسية حالة الحجب عند استدعاء الطريقة <code>wg.Wait</code>، وتدخل حالة التشغيل مجدداً عندما تنتهي الـgoroutines الأخريان من مهامهما.</p>
<p>تصوّر الصورة التالية دورة حياة محتملة للـgoroutine.</p>
<p><img src="/images/go101/fundamentals/goroutine-states.png" alt=""></p>
<p>لاحظ أن الـgoroutine لا تزال تُعدّ «قيد التشغيل» إذا كانت نائمة (بعد استدعاء الدالة <code>time.Sleep</code>) أو تنتظر استجابة استدعاء نظام أو اتصال شبكة.</p>
<p>عند إنشاء goroutine جديدة، تدخل حالة «التشغيل» تلقائياً. ولا يمكن للـgoroutines الخروج إلا من حالة التشغيل، وليس من حالة الحجب أبداً. وإذا بقيت الـgoroutine في حالة الحجب إلى الأبد لأي سبب، فلن تنتهي أبداً. وينبغي تجنّب مثل هذه الحالات في البرمجة المتزامنة، باستثناء بعض الحالات النادرة.</p>
<p>لا يمكن فكّ حجب goroutine محجوبة إلا بعملية تُجرى في goroutine أخرى. وإذا كانت جميع الـgoroutines في برنامج Go في حالة حجب، فستبقى كلها في حالة الحجب إلى الأبد. ويمكن اعتبار ذلك جموداً شاملاً (deadlock). وعندما يحدث هذا في برنامج، يحاول وقت تشغيل Go القياسي إسقاط البرنامج.</p>
<p>سيسقط البرنامج التالي بعد ثانيتين:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-keyword">var</span> wg sync.WaitGroup

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	wg.Add(<span class="hljs-number">1</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second * <span class="hljs-number">2</span>)
		wg.Wait()
	}()
	wg.Wait()
}
</code></pre>
<p>الناتج:</p>
<pre><code>
fatal error: all goroutines are asleep - deadlock!

...
</code></pre>
<p>لاحقاً، سنتعلّم المزيد من العمليات التي تجعل الـgoroutines تدخل حالة الحجب.</p>
<h2 id="جدولة-الـgoroutine">جدولة الـgoroutine</h2>
<p>ليست كل الـgoroutines في حالة التشغيل قيد التنفيذ في لحظة معيّنة. وفي أي لحظة، لن يتجاوز الحد الأقصى لعدد الـgoroutines قيد التنفيذ عدد المعالجات المنطقية (logical CPUs) المتاحة للبرنامج الحالي. ويمكننا استدعاء الدالة <a href="https://golang.org/pkg/runtime/#NumCPU"><code>runtime.NumCPU</code></a> للحصول على عدد المعالجات المنطقية المتاحة للبرنامج الحالي. ولا يمكن لكل معالج منطقي تنفيذ سوى goroutine واحدة في أي لحظة. ويجب على وقت تشغيل Go تبديل سياقات التنفيذ بين الـgoroutines بشكل متكرر لتمنح كل goroutine قيد التشغيل فرصة للتنفيذ. وهذا مشابه لكيفية تبديل أنظمة التشغيل لسياقات التنفيذ بين خيوط نظام التشغيل.</p>
<p>تصوّر الصورة التالية دورة حياة أكثر تفصيلاً للـgoroutine. وفي الصورة، تُقسَّم حالة التشغيل إلى عدة حالات فرعية. فالـgoroutine في الحالة الفرعية للانتظار في الطابور تنتظر التنفيذ. وقد تدخل الـgoroutine في الحالة الفرعية للتنفيذ إلى حالة الانتظار في الطابور مجدداً بعد تنفيذها لفترة (جزء صغير جداً من الزمن).</p>
<p><img src="/images/go101/fundamentals/goroutine-schedule.png" alt=""></p>
<p>يُرجى ملاحظة أن الحالات الفرعية الموضّحة في الصورة أعلاه لن تُذكر في مقالات أخرى من Go 101، للتبسيط. ومرة أخرى، في Go 101، لا تُعدّ الحالتان الفرعيتان للنوم واستدعاء النظام جزءاً من حالة الحجب.</p>
<p>يعتمد وقت تشغيل Go القياسي على <a href="https://docs.google.com/document/d/1TTj4T2JO42uD5ID9e89oa0sLKhJYD0Y_kqxDv3I3XMw">نموذج M-P-G</a> للقيام بمهمة جدولة الـgoroutines، حيث يمثّل M خيوط نظام التشغيل، ويمثّل P المعالجات المنطقية/الافتراضية (وليست المعالجات المنطقية CPUs)، ويمثّل G الـgoroutines. ويُنجَز معظم عمل الجدولة بواسطة المعالجات المنطقية (Ps)، التي تعمل كوسطاء بربط الـgoroutines (Gs) بخيوط نظام التشغيل (Ms). ولا يمكن ربط كل خيط نظام تشغيل بأكثر من goroutine واحدة في أي لحظة، ولا يمكن ربط كل goroutine بأكثر من خيط نظام تشغيل واحد في أي لحظة. ولا يمكن للـgoroutine أن تُنفَّذ إلا عندما تكون مرتبطة بخيط نظام تشغيل. وتحاول الـgoroutine التي نُفِّذت لفترة فصل نفسها عن خيط نظام التشغيل المقابل، حتى تسنح لـgoroutines أخرى قيد التشغيل فرصة الارتباط والتنفيذ.</p>
<p>في وقت التشغيل، يمكننا استدعاء الدالة <a href="https://golang.org/pkg/runtime/#GOMAXPROCS"><code>runtime.GOMAXPROCS</code></a> للحصول على عدد المعالجات المنطقية (Ps) وضبطه.</p>
<p>ويمكن أيضاً ضبط القيمة الأولية الافتراضية لـ<code>runtime.GOMAXPROCS</code> عبر متغير البيئة <code>GOMAXPROCS</code>.</p>
<p>في أي وقت، لا يتجاوز عدد الـgoroutines في الحالة الفرعية للتنفيذ أصغر القيمتين <code>runtime.NumCPU</code> و<code>runtime.GOMAXPROCS</code>.</p>
<h2 id="استدعاءات-الدوال-المؤجلة">استدعاءات الدوال المؤجَّلة</h2>
<p>استدعاء الدالة المؤجَّل هو استدعاء دالة تتبعه كلمة <code>defer</code> المفتاحية. وتشكّل كلمة <code>defer</code> المفتاحية واستدعاء الدالة المؤجَّل معاً جملة defer. ومثل استدعاءات دوال الـgoroutine، يجب إهمال جميع نتائج استدعاء الدالة (إذا كانت الدالة المستدعاة لها نتائج إرجاع) في جملة استدعاء الدالة.</p>
<p>عند تنفيذ جملة defer، لا يُنفَّذ استدعاء الدالة المؤجَّل فوراً. بل يُدفع إلى مكدس استدعاءات defer الذي يحتفظ به استدعاء الدالة الأعمق احتواءً. وبعد أن يعود استدعاء دالة <code>fc(...)</code> (لكنه لم يخرج تماماً بعد) ويدخل <a href="/article/fundamentals/function-declarations-and-calls#exiting-phase">مرحلة الخروج</a>، تُزال جميع استدعاءات الدوال المؤجَّلة المدفوعة إلى مكدس استدعاءات defer الخاص به من المكدس وتُنفَّذ، بترتيب أول داخل آخر خارج، أي عكس الترتيب الذي دُفعت به إلى مكدس استدعاءات defer. وبمجرد تنفيذ كل هذه الاستدعاءات المؤجَّلة، يخرج استدعاء الدالة <code>fc(...)</code> خروجاً تاماً.</p>
<p>في ما يلي مثال بسيط يوضّح كيفية استخدام استدعاءات الدوال المؤجَّلة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;The third line.&quot;</span>)
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;The second line.&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;The first line.&quot;</span>)
}
</code></pre>
<p>الناتج:</p>
<pre><code>
The first line.
The second line.
The third line.
</code></pre>
<p>وفي ما يلي مثال آخر أكثر تعقيداً قليلاً. سيطبع المثال الأعداد من <code>0</code> إلى <code>9</code>، كل عدد في سطر، بترتيبها الطبيعي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;9&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;0&quot;</span>)
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;8&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;1&quot;</span>)
	<span class="hljs-keyword">if</span> <span class="hljs-literal">false</span> {
		<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;not reachable&quot;</span>)
	}
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;7&quot;</span>)
		fmt.Println(<span class="hljs-string">&quot;3&quot;</span>)
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			fmt.Println(<span class="hljs-string">&quot;5&quot;</span>)
			fmt.Println(<span class="hljs-string">&quot;6&quot;</span>)
		}()
		fmt.Println(<span class="hljs-string">&quot;4&quot;</span>)
	}()
	fmt.Println(<span class="hljs-string">&quot;2&quot;</span>)
	<span class="hljs-keyword">return</span>
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;not reachable&quot;</span>)
}
</code></pre>
<h2 id="يمكن-لاستدعاءات-الدوال-المؤجلة-تعديل-نتائج-الإرجاع-المسماة-للدوال-المحيطة">يمكن لاستدعاءات الدوال المؤجَّلة تعديل نتائج الإرجاع المسمّاة للدوال المحيطة</h2>
<p>على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Triple</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		r += n <span class="hljs-comment">// تعديل قيمة الإرجاع</span>
	}()

	<span class="hljs-keyword">return</span> n + n <span class="hljs-comment">// &lt;=&gt; r = n + n; return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(Triple(<span class="hljs-number">5</span>)) <span class="hljs-comment">// 15</span>
}
</code></pre>
<h2 id="لحظة-تقييم-معطيات-استدعاءات-الدوال-المؤجلة">لحظة تقييم معطيات استدعاءات الدوال المؤجَّلة</h2>
<p>تُقيَّم جميع معطيات استدعاء الدالة المؤجَّل في اللحظة التي تُنفَّذ فيها جملة defer المقابلة (أي عندما يُدفع الاستدعاء المؤجَّل إلى مكدس استدعاءات defer). وتُستخدم نتائج التقييم عندما يُنفَّذ الاستدعاء المؤجَّل لاحقاً خلال مرحلة خروج الاستدعاء المحيط (مستدعي الاستدعاء المؤجَّل).</p>
<p>تُقيَّم التعابير داخل جسم استدعاء دالة مجهولة، سواء كان الاستدعاء عادياً أم مؤجَّلاً/خاصاً بـgoroutine، أثناء تنفيذ استدعاء الدالة المجهولة.</p>
<p>في ما يلي مثال.</p>
<pre><code class="language-go">
<span class="hljs-comment">// eval-moment.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">var</span> x = <span class="hljs-number">0</span>
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
			<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;a:&quot;</span>, i + x)
		}
		x = <span class="hljs-number">10</span>
	}()
	fmt.Println()
	<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">var</span> x = <span class="hljs-number">0</span>
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++ {
			<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
				fmt.Println(<span class="hljs-string">&quot;b:&quot;</span>, i + x)
			}()
		}
		x = <span class="hljs-number">10</span>
	}()
}
</code></pre>
<p>استخدم إصدارات مختلفة من سلسلة أدوات Go لتشغيل الشيفرة (<a href="/article/apps-and-libs/gotv">gotv</a> أداة تُستخدم لإدارة واستخدام تثبيتات متعددة متعايشة من إصدارات سلسلة أدوات Go الرسمية). النواتج:</p>
<pre><code>
$ gotv 1.21. run eval-moment.go
[Run]: $HOME/.cache/gotv/tag_go1.21.8/bin/go run eval-moment.go
a: 2
a: 1
a: 0

b: 13
b: 13
b: 13
$ gotv 1.22. run eval-moment.go
[Run]: $HOME/.cache/gotv/tag_go1.22.1/bin/go run eval-moment.go
a: 2
a: 1
a: 0

b: 12
b: 11
b: 10
</code></pre>
<p>يُرجى ملاحظة تغيّر السلوك الناتج عن <a href="/article/fundamentals/control-flows#for-semantic-change">التغيير الدلالي (لكتل حلقة <code>for</code>) الذي أُجري في Go 1.22</a>.</p>
<p>وتنطبق قواعد لحظة تقييم المعطيات نفسها أيضاً على استدعاءات دوال الـgoroutine. سيُخرج البرنامج التالي <code>123 789</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = <span class="hljs-number">123</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
		time.Sleep(time.Second)
		fmt.Println(x, a) <span class="hljs-comment">// 123 789</span>
	}(a)

	a = <span class="hljs-number">789</span>

	time.Sleep(<span class="hljs-number">2</span> * time.Second)
}
</code></pre>
<p>بالمناسبة، ليس من الجيد القيام بالمزامنة باستخدام استدعاءات <code>time.Sleep</code> في المشاريع الرسمية. فإذا شُغّل البرنامج على حاسوب تشغل معالجاته برامج أخرى كثيرة، فقد لا تسنح للـgoroutine المُنشأة حديثاً فرصة للتنفيذ قبل انتهاء البرنامج. وينبغي أن نستخدم تقنيات مزامنة التزامن المقدَّمة في مقال <a href="/article/fundamentals/concurrent-synchronization-overview">نظرة عامة على مزامنة التزامن</a> للقيام بالمزامنة في المشاريع الرسمية.</p>
<h2 id="ضرورة-ميزة-الدوال-المؤجلة">ضرورة ميزة الدوال المؤجَّلة</h2>
<p>في الأمثلة أعلاه، لم تكن استدعاءات الدوال المؤجَّلة ضرورية تماماً. غير أن ميزة استدعاء الدالة المؤجَّل ميزة ضرورية لآلية panic وrecover التي ستُقدَّم أدناه.</p>
<p>يمكن أن تساعدنا استدعاءات الدوال المؤجَّلة أيضاً في كتابة شيفرة أنظف وأكثر متانة. ويمكننا قراءة المزيد من أمثلة الشيفرة التي تستفيد من استدعاءات الدوال المؤجَّلة وتعلّم المزيد من التفاصيل عنها في مقال <a href="/article/fundamentals/defer-more">المزيد عن الدوال المؤجَّلة</a> لاحقاً. وسنستكشف الآن أهمية الدوال المؤجَّلة لـpanic والاستعادة.</p>
<h2 id="panic-وrecover">Panic وRecover</h2>
<p>لا تدعم Go طرح الاستثناءات والتقاطها، بل يُفضَّل استخدام معالجة الأخطاء الصريحة في برمجة Go. وفي الواقع، تدعم Go آلية شبيهة بطرح/التقاط الاستثناءات. وتُسمّى هذه الآلية panic/recover.</p>
<p>يمكننا استدعاء الدالة المدمجة <code>panic</code> لإنشاء panic لجعل الـgoroutine الحالية تدخل حالة panic.</p>
<p>إن الدخول في حالة panic طريقة أخرى لإرجاع دالة. فبمجرد حدوث panic في استدعاء دالة، يعود استدعاء الدالة فوراً ويدخل مرحلة خروجه.</p>
<p>وباستدعاء الدالة المدمجة <code>recover</code> في استدعاء مؤجَّل، يمكن إزالة panic قائمة في الـgoroutine الحالية بحيث تدخل الـgoroutine الحالية حالة الهدوء الطبيعية مجدداً.</p>
<p>وإذا انتهت goroutine في حالة panic دون استعادتها، فستجعل البرنامج كله يسقط.</p>
<p>تُعرَّف الدالتان المدمجتان <code>panic</code> و<code>recover</code> كما يلي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">panic</span><span class="hljs-params">(v <span class="hljs-keyword">interface</span>{})</span></span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">recover</span><span class="hljs-params">()</span></span> <span class="hljs-keyword">interface</span>{}
</code></pre>
<p>ستُشرح أنواع الواجهات وقيمها في مقال <a href="/article/fundamentals/interface">الواجهات في Go</a> لاحقاً. وهنا، نحتاج فقط إلى معرفة أن نوع الواجهة الفارغ <code>interface{}</code> يمكن اعتباره النوع <code>any</code> أو النوع <code>Object</code> في كثير من اللغات الأخرى. بعبارة أخرى، يمكننا تمرير قيمة من أي نوع إلى استدعاء الدالة <code>panic</code>.</p>
<p>القيمة التي يُرجعها استدعاء الدالة <code>recover</code> هي القيمة التي استهلكها استدعاء الدالة <code>panic</code>.</p>
<p>يوضّح المثال أدناه كيفية إنشاء panic وكيفية الاستعادة منه.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		fmt.Println(<span class="hljs-string">&quot;exit normally.&quot;</span>)
	}()
	fmt.Println(<span class="hljs-string">&quot;hi!&quot;</span>)
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		v := <span class="hljs-built_in">recover</span>()
		fmt.Println(<span class="hljs-string">&quot;recovered:&quot;</span>, v)
	}()
	<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye!&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;unreachable&quot;</span>)
}
</code></pre>
<p>الناتج:</p>
<pre><code>
hi!
recovered: bye!
exit normally.
</code></pre>
<p>وفي ما يلي مثال آخر يُظهر goroutine في حالة panic تنتهي دون استعادتها. لذا يسقط البرنامج كله.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;hi!&quot;</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second)
		<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
	}()

	<span class="hljs-keyword">for</span> {
		time.Sleep(time.Second)
	}
}
</code></pre>
<p>الناتج:</p>
<pre><code>
hi!
panic: 123

goroutine 5 [running]:
...
</code></pre>
<p>سينشئ وقت تشغيل Go حالات panic لبعض الظروف، مثل قسمة عدد صحيح على صفر. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a, b := <span class="hljs-number">1</span>, <span class="hljs-number">0</span>
	_ = a/b
}
</code></pre>
<p>الناتج:</p>
<pre><code>
panic: runtime error: integer divide by zero

goroutine 1 [running]:
...
</code></pre>
<p>ستُذكر المزيد من ظروف panic في وقت التشغيل في مقالات لاحقة من Go 101.</p>
<p>بشكل عام، تُستخدم حالات panic للأخطاء المنطقية، مثل الأخطاء البشرية الناتجة عن الإهمال. وينبغي ألا تحدث الأخطاء المنطقية أبداً في وقت التشغيل. وإذا حدثت، فلا بد أن تكون هناك عيوب في الشيفرة. ومن ناحية أخرى، يصعب تجنّب الأخطاء غير المنطقية تجنّباً مطلقاً في وقت التشغيل. بعبارة أخرى، الأخطاء غير المنطقية أخطاء تحدث في الواقع. وينبغي ألا تسبب مثل هذه الأخطاء حالات panic، بل ينبغي إرجاعها صراحةً ومعالجتها بشكل سليم.</p>
<p>يمكننا تعلّم <a href="/article/fundamentals/panic-and-recover-use-cases">بعض حالات استخدام panic/recover</a> و<a href="/article/fundamentals/panic-and-recover-more">المزيد عن آلية panic/recover</a> لاحقاً.</p>
<h2 id="بعض-الأخطاء-الفادحة-ليست-حالات-panic-ولا-يمكن-الاستعادة-منها">بعض الأخطاء الفادحة ليست حالات panic ولا يمكن الاستعادة منها</h2>
<p>بالنسبة إلى مصرِّف Go القياسي، لا يمكن الاستعادة من بعض الأخطاء الفادحة، مثل تجاوز سعة المكدس ونفاد الذاكرة. وبمجرد حدوثها، سيسقط البرنامج.</p>
`,t={slug:s,group:n,title:a,headings:p,html:e};export{t as default,n as group,p as headings,e as html,s as slug,a as title};
