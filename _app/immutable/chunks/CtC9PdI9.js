const s="channel-closing",n="fundamentals",a="كيفية إغلاق القنوات بأناقة",t=[{depth:2,id:"مبدأ-إغلاق-القنوات",text:"مبدأ إغلاق القنوات"},{depth:2,id:"حلول-تغلق-القنوات-بوقاحة",text:"حلول تُغلق القنوات بوقاحة"},{depth:2,id:"حلول-تغلق-القنوات-بأدب",text:"حلول تُغلق القنوات بأدب"},{depth:2,id:"حلول-تغلق-القنوات-بأناقة",text:"حلول تُغلق القنوات بأناقة"},{depth:3,id:"1-عدد-m-من-المستقبلين-ومرسل-واحد-حيث-يقول-المرسل-لا-مزيد-من-الإرسال-بإغلاق-قناة-البيانات",text:"1. عدد M من المستقبِلين ومُرسِل واحد، حيث يقول المُرسِل «لا مزيد من الإرسال» بإغلاق قناة البيانات"},{depth:3,id:"2-مستقبل-واحد-وعدد-n-من-المرسلين-حيث-يقول-المستقبل-الوحيد-توقفوا-عن-الإرسال-من-فضلكم-بإغلاق-قناة-إشارة-إضافية",text:"2. مستقبِل واحد وعدد N من المُرسِلين، حيث يقول المستقبِل الوحيد «توقفوا عن الإرسال من فضلكم» بإغلاق قناة إشارة إضافية"},{depth:3,id:"3-عدد-m-من-المستقبلين-وعدد-n-من-المرسلين-حيث-يقول-أي-منهم-لننه-اللعبة-بإخطار-وسيط-moderator-لإغلاق-قناة-إشارة-إضافية",text:"3. عدد M من المستقبِلين وعدد N من المُرسِلين، حيث يقول أيٌّ منهم «لننهِ اللعبة» بإخطار وسيط (moderator) لإغلاق قناة إشارة إضافية"},{depth:3,id:"4-صيغة-مختلفة-من-حالة-عدد-m-من-المستقبلين-ومرسل-واحد-طلب-الإغلاق-يأتي-من-goroutine-طرف-ثالث",text:"4. صيغة مختلفة من حالة «عدد M من المستقبِلين ومُرسِل واحد»: طلب الإغلاق يأتي من goroutine طرف ثالث"},{depth:3,id:"5-صيغة-مختلفة-من-حالة-عدد-n-من-المرسلين-يجب-إغلاق-قناة-البيانات-لإخبار-المستقبلين-بانتهاء-إرسال-البيانات",text:"5. صيغة مختلفة من حالة «عدد N من المُرسِلين»: يجب إغلاق قناة البيانات لإخبار المستقبِلين بانتهاء إرسال البيانات"},{depth:3,id:"المزيد-من-الحالات",text:"المزيد من الحالات؟"},{depth:2,id:"الخاتمة",text:"الخاتمة"}],l=`<p>قبل عدة أيام، كتبت مقالاً يشرح <a href="/article/fundamentals/channel">قواعد القنوات في Go</a>. حصل ذلك المقال على أصوات كثيرة على <a href="https://www.reddit.com/r/golang/comments/5k489v/the_full_list_of_channel_rules_in_golang/">reddit</a> و<a href="https://news.ycombinator.com/item?id=13252416">HN</a>، لكن وُجّهت أيضًا بعض الانتقادات إلى تفاصيل تصميم قنوات Go.</p>
<p>جمعت بعض الانتقادات الموجّهة إلى التصاميم والقواعد التالية لقنوات Go:</p>
<ol>
<li>لا توجد طرق سهلة وعالمية للتحقق مما إذا كانت القناة مغلقة أم لا دون تعديل حالة القناة.</li>
<li>إغلاق قناة مغلقة سيؤدي إلى panic، لذا فمن الخطر إغلاق قناة إذا كان المُغلِقون لا يعرفون ما إذا كانت القناة مغلقة أم لا.</li>
<li>إرسال قيم إلى قناة مغلقة سيؤدي إلى panic، لذا فمن الخطر إرسال قيم إلى قناة إذا كان المُرسِلون لا يعرفون ما إذا كانت القناة مغلقة أم لا.</li>
</ol>
<p>تبدو هذه الانتقادات معقولة، لكنها في الحقيقة ليست كذلك. نعم، لا توجد فعلاً دالة مدمجة للتحقق مما إذا كانت القناة قد أُغلقت أم لا.</p>
<p>توجد بالفعل طريقة بسيطة للتحقق مما إذا كانت القناة مغلقة أم لا إذا استطعت التأكد من أنه لم تُرسَل (ولن تُرسَل) أي قيم إلى القناة على الإطلاق. وقد عُرضت هذه الطريقة في <a href="/article/fundamentals/channel-use-cases#check-closed-status">المقال السابق</a>. وهنا، ومن أجل تماسك أفضل، تُعرض الطريقة مرة أخرى في المثال التالي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IsClosed</span><span class="hljs-params">(ch &lt;-<span class="hljs-keyword">chan</span> T)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-ch:
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	<span class="hljs-keyword">default</span>:
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> T)
	fmt.Println(IsClosed(c)) <span class="hljs-comment">// false</span>
	<span class="hljs-built_in">close</span>(c)
	fmt.Println(IsClosed(c)) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>كما ذُكر أعلاه، هذه ليست طريقة عالمية للتحقق مما إذا كانت القناة مغلقة أم لا.</p>
<p>في الحقيقة، حتى لو وُجدت دالة مدمجة بسيطة باسم <code>closed</code> للتحقق مما إذا كانت القناة قد أُغلقت أم لا، فسيكون نفعها محدودًا جدًا، تمامًا مثل الدالة المدمجة <code>len</code> المستخدمة لمعرفة العدد الحالي للقيم المخزّنة في مخزن القيم المؤقت (value buffer) الخاص بقناة ما. والسبب هو أن حالة القناة التي جرى فحصها قد تتغيّر مباشرة بعد إرجاع استدعاء مثل هذه الدوال، بحيث لم تعد القيمة المُرجَعة قادرة على عكس الحالة الأحدث للقناة التي فُحصت للتو. ورغم أنه لا بأس في التوقف عن إرسال قيم إلى قناة <code>ch</code> إذا أرجع الاستدعاء <code>closed(ch)</code> القيمة <code>true</code>، فإنه ليس آمنًا إغلاق القناة أو الاستمرار في إرسال قيم إليها إذا أرجع الاستدعاء <code>closed(ch)</code> القيمة <code>false</code>.</p>
<h2 id="مبدأ-إغلاق-القنوات">مبدأ إغلاق القنوات</h2>
<p>أحد المبادئ العامة لاستخدام قنوات Go هو: لا تُغلق قناة من جهة المستقبِل، ولا تُغلق قناة إذا كان لها عدة مُرسِلين متزامنين. بعبارة أخرى، ينبغي أن نغلق قناة في goroutine الخاصة بالمُرسِل فقط إذا كان هذا المُرسِل هو المُرسِل الوحيد للقناة.</p>
<p>(في ما يلي، سنسمّي المبدأ أعلاه مبدأ إغلاق القنوات.)</p>
<p>بالطبع، هذا ليس مبدأً عالميًا لإغلاق القنوات. فالمبدأ العالمي هو: لا تُغلق القنوات المغلقة (ولا تُرسل قيمًا إليها). إذا استطعنا ضمان عدم قيام أي goroutines بإغلاق قناة غير مغلقة وغير nil أو إرسال قيم إليها بعد الآن، فيمكن لـ goroutine عندئذٍ إغلاق القناة بأمان. غير أن تقديم مثل هذه الضمانات من قِبَل المستقبِل أو من قِبَل أحد مُرسِلين متعددين للقناة يتطلب عادةً جهدًا كبيرًا، ويجعل الشيفرة معقّدة في كثير من الأحيان. وعلى العكس، من الأسهل بكثير الالتزام بمبدأ إغلاق القنوات المذكور أعلاه.</p>
<h2 id="حلول-تغلق-القنوات-بوقاحة">حلول تُغلق القنوات بوقاحة</h2>
<p>إذا كنت ستغلق قناة من جهة المستقبِل أو في أحد مُرسِلي القناة المتعددين على أي حال، فيمكنك استخدام <a href="/article/fundamentals/control-flows-more#panic-recover">آلية recover</a> لمنع الـ panic المحتمل من إسقاط برنامجك. إليك مثالاً (افترض أن نوع عنصر القناة هو <code>T</code>).</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SafeClose</span><span class="hljs-params">(ch <span class="hljs-keyword">chan</span> T)</span></span> (justClosed <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">if</span> <span class="hljs-built_in">recover</span>() != <span class="hljs-literal">nil</span> {
			<span class="hljs-comment">// يمكن تعديل نتيجة الإرجاع</span>
			<span class="hljs-comment">// في استدعاء دالة defer.</span>
			justClosed = <span class="hljs-literal">false</span>
		}
	}()

	<span class="hljs-comment">// افترض أن ch != nil هنا.</span>
	<span class="hljs-built_in">close</span>(ch)   <span class="hljs-comment">// panic إذا كانت ch مغلقة</span>
	<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span> <span class="hljs-comment">// &lt;=&gt; justClosed = true; return</span>
}
</code></pre>
<p>من الواضح أن هذا الحل يخرق مبدأ إغلاق القنوات.</p>
<p>يمكن استخدام الفكرة نفسها لإرسال قيم إلى قناة قد تكون مغلقة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SafeSend</span><span class="hljs-params">(ch <span class="hljs-keyword">chan</span> T, value T)</span></span> (closed <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">if</span> <span class="hljs-built_in">recover</span>() != <span class="hljs-literal">nil</span> {
			closed = <span class="hljs-literal">true</span>
		}
	}()

	ch &lt;- value  <span class="hljs-comment">// panic إذا كانت ch مغلقة</span>
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span> <span class="hljs-comment">// &lt;=&gt; closed = false; return</span>
}
</code></pre>
<p>لا يخرق الحل الوقح مبدأ إغلاق القنوات فحسب، بل قد تحدث أيضًا تسابقات على البيانات (data races) في هذه العملية.</p>
<h2 id="حلول-تغلق-القنوات-بأدب">حلول تُغلق القنوات بأدب</h2>
<p>يفضّل كثير من الناس استخدام <code>sync.Once</code> لإغلاق القنوات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> MyChannel <span class="hljs-keyword">struct</span> {
	C    <span class="hljs-keyword">chan</span> T
	once sync.Once
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewMyChannel</span><span class="hljs-params">()</span></span> *MyChannel {
	<span class="hljs-keyword">return</span> &amp;MyChannel{C: <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> T)}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mc *MyChannel)</span></span> SafeClose() {
	mc.once.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">close</span>(mc.C)
	})
}
</code></pre>
<p>بالطبع، يمكننا أيضًا استخدام <code>sync.Mutex</code> لتجنّب إغلاق قناة عدة مرات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> MyChannel <span class="hljs-keyword">struct</span> {
	C      <span class="hljs-keyword">chan</span> T
	closed <span class="hljs-type">bool</span>
	mutex  sync.Mutex
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewMyChannel</span><span class="hljs-params">()</span></span> *MyChannel {
	<span class="hljs-keyword">return</span> &amp;MyChannel{C: <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> T)}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mc *MyChannel)</span></span> SafeClose() {
	mc.mutex.Lock()
	<span class="hljs-keyword">defer</span> mc.mutex.Unlock()
	<span class="hljs-keyword">if</span> !mc.closed {
		<span class="hljs-built_in">close</span>(mc.C)
		mc.closed = <span class="hljs-literal">true</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mc *MyChannel)</span></span> IsClosed() <span class="hljs-type">bool</span> {
	mc.mutex.Lock()
	<span class="hljs-keyword">defer</span> mc.mutex.Unlock()
	<span class="hljs-keyword">return</span> mc.closed
}
</code></pre>
<p>قد تكون هذه الطرق مهذّبة، لكنها قد لا تتجنّب تسابقات البيانات. فحاليًا، لا تضمن مواصفة Go عدم حدوث تسابقات على البيانات عندما تُنفَّذ عملية إغلاق قناة وعملية إرسال إلى قناة بشكل متزامن. وإذا استُدعيت دالة <code>SafeClose</code> بشكل متزامن مع عملية إرسال إلى القناة نفسها، فقد تحدث تسابقات على البيانات (رغم أن مثل هذه التسابقات لا تُلحق أي ضرر عمومًا).</p>
<h2 id="حلول-تغلق-القنوات-بأناقة">حلول تُغلق القنوات بأناقة</h2>
<p>من عيوب دالة <code>SafeSend</code> أعلاه أن استدعاءاتها لا يمكن استخدامها كعمليات إرسال تتبع الكلمة المفتاحية <code>case</code> في كتل <code>select</code>. ومن العيوب الأخرى لدالتي <code>SafeSend</code> و<code>SafeClose</code> أعلاه أن كثيرًا من الناس، بمن فيهم أنا، سيرون أن الحلول السابقة باستخدام <code>panic</code>/<code>recover</code> وحزمة <code>sync</code> ليست أنيقة. وفي ما يلي، ستُقدَّم بعض الحلول الخالصة بالقنوات، دون استخدام <code>panic</code>/<code>recover</code> وحزمة <code>sync</code>، لجميع أنواع الحالات.</p>
<p>(في الأمثلة التالية، تُستخدم <code>sync.WaitGroup</code> لجعل الأمثلة كاملة. وقد لا يكون استخدامها ضروريًا دائمًا في الممارسة الفعلية.)</p>
<h3 id="1-عدد-m-من-المستقبلين-ومرسل-واحد-حيث-يقول-المرسل-لا-مزيد-من-الإرسال-بإغلاق-قناة-البيانات">1. عدد M من المستقبِلين ومُرسِل واحد، حيث يقول المُرسِل «لا مزيد من الإرسال» بإغلاق قناة البيانات</h3>
<p>هذه أبسط حالة؛ فما عليك سوى أن تدع المُرسِل يغلق قناة البيانات عندما لا يرغب في إرسال المزيد.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">const</span> Max = <span class="hljs-number">100000</span>
	<span class="hljs-keyword">const</span> NumReceivers = <span class="hljs-number">100</span>

	wgReceivers := sync.WaitGroup{}
	wgReceivers.Add(NumReceivers)

	<span class="hljs-comment">// ...</span>
	dataCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)

	<span class="hljs-comment">// the sender</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">for</span> {
			<span class="hljs-keyword">if</span> value := rand.Intn(Max); value == <span class="hljs-number">0</span> {
				<span class="hljs-comment">// المُرسِل الوحيد يمكنه إغلاق</span>
				<span class="hljs-comment">// القناة بأمان في أي وقت.</span>
				<span class="hljs-built_in">close</span>(dataCh)
				<span class="hljs-keyword">return</span>
			} <span class="hljs-keyword">else</span> {
				dataCh &lt;- value
			}
		}
	}()

	<span class="hljs-comment">// receivers</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumReceivers; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wgReceivers.Done()

			<span class="hljs-comment">// استقبل القيم حتى تُغلق dataCh</span>
			<span class="hljs-comment">// وتصبح قائمة انتظار مخزن القيم</span>
			<span class="hljs-comment">// الخاصة بـ dataCh فارغة.</span>
			<span class="hljs-keyword">for</span> value := <span class="hljs-keyword">range</span> dataCh {
				log.Println(value)
			}
		}()
	}

	wgReceivers.Wait()
}
</code></pre>
<h3 id="2-مستقبل-واحد-وعدد-n-من-المرسلين-حيث-يقول-المستقبل-الوحيد-توقفوا-عن-الإرسال-من-فضلكم-بإغلاق-قناة-إشارة-إضافية">2. مستقبِل واحد وعدد N من المُرسِلين، حيث يقول المستقبِل الوحيد «توقفوا عن الإرسال من فضلكم» بإغلاق قناة إشارة إضافية</h3>
<p>هذه حالة أكثر تعقيدًا قليلاً من الحالة السابقة. لا يمكننا أن ندع المستقبِل يغلق قناة البيانات لإيقاف نقل البيانات، لأن فعل ذلك سيخرق مبدأ إغلاق القنوات. لكن يمكننا أن ندع المستقبِل يغلق قناة إشارة إضافية لإخطار المُرسِلين بالتوقف عن إرسال القيم.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">const</span> Max = <span class="hljs-number">100000</span>
	<span class="hljs-keyword">const</span> NumSenders = <span class="hljs-number">1000</span>

	wgReceivers := sync.WaitGroup{}
	wgReceivers.Add(<span class="hljs-number">1</span>)

	<span class="hljs-comment">// ...</span>
	dataCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	stopCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
		<span class="hljs-comment">// stopCh هي قناة إشارة إضافية.</span>
		<span class="hljs-comment">// مُرسِلها هو مستقبِل القناة</span>
		<span class="hljs-comment">// dataCh، ومستقبِلوها هم</span>
		<span class="hljs-comment">// مُرسِلو القناة dataCh.</span>

	<span class="hljs-comment">// senders</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumSenders; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">for</span> {
				<span class="hljs-comment">// عملية محاولة الاستقبال (try-receive) هدفها</span>
				<span class="hljs-comment">// محاولة الخروج من الـ goroutine في أبكر</span>
				<span class="hljs-comment">// وقت ممكن. في هذا المثال المحدد،</span>
				<span class="hljs-comment">// ليست ضرورية.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">default</span>:
				}

				<span class="hljs-comment">// حتى لو أُغلقت stopCh، فقد لا يُختار الفرع</span>
				<span class="hljs-comment">// الأول في كتلة select الثانية في بعض</span>
				<span class="hljs-comment">// الدورات إذا كان الإرسال إلى dataCh</span>
				<span class="hljs-comment">// غير محجوب أيضًا. لكن هذا مقبول في</span>
				<span class="hljs-comment">// هذا المثال، لذا يمكن حذف كتلة select</span>
				<span class="hljs-comment">// الأولى أعلاه.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">case</span> dataCh &lt;- rand.Intn(Max):
				}
			}
		}()
	}

	<span class="hljs-comment">// the receiver</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> wgReceivers.Done()

		<span class="hljs-keyword">for</span> value := <span class="hljs-keyword">range</span> dataCh {
			<span class="hljs-keyword">if</span> value == Max<span class="hljs-number">-1</span> {
				<span class="hljs-comment">// مستقبِل القناة dataCh هو أيضًا</span>
				<span class="hljs-comment">// مُرسِل stopCh. من الآمن</span>
				<span class="hljs-comment">// إغلاق قناة stop هنا.</span>
				<span class="hljs-built_in">close</span>(stopCh)
				<span class="hljs-keyword">return</span>
			}

			log.Println(value)
		}
	}()

	<span class="hljs-comment">// ...</span>
	wgReceivers.Wait()
}
</code></pre>
<p>كما ذُكر في التعليقات، بالنسبة لقناة الإشارة الإضافية، فإن مُرسِلها هو مستقبِل قناة البيانات. وتُغلق قناة الإشارة الإضافية بواسطة مُرسِلها الوحيد، وهذا يحافظ على مبدأ إغلاق القنوات.</p>
<p>في هذا المثال، لا تُغلق القناة <code>dataCh</code> أبدًا. نعم، لا يلزم إغلاق القنوات. فالقناة ستُجمع في النهاية بواسطة جامع النفايات إذا لم تعد أي goroutines تشير إليها، سواء أُغلقت أم لا. لذا فإن أناقة إغلاق قناة هنا تكمن في عدم إغلاقها.</p>
<h3 id="3-عدد-m-من-المستقبلين-وعدد-n-من-المرسلين-حيث-يقول-أي-منهم-لننه-اللعبة-بإخطار-وسيط-moderator-لإغلاق-قناة-إشارة-إضافية">3. عدد M من المستقبِلين وعدد N من المُرسِلين، حيث يقول أيٌّ منهم «لننهِ اللعبة» بإخطار وسيط (moderator) لإغلاق قناة إشارة إضافية</h3>
<p>هذه هي الحالة الأكثر تعقيدًا. لا يمكننا أن ندع أيًّا من المستقبِلين والمُرسِلين يغلق قناة البيانات. ولا يمكننا أن ندع أيًّا من المستقبِلين يغلق قناة إشارة إضافية لإخطار جميع المُرسِلين والمستقبِلين بالخروج من اللعبة. ففعل أيٍّ من ذلك سيخرق مبدأ إغلاق القنوات. ومع ذلك، يمكننا إدخال دور وسيط لإغلاق قناة الإشارة الإضافية. ومن الحيل في المثال التالي كيفية استخدام عملية محاولة الإرسال (try-send) لإخطار الوسيط بإغلاق قناة الإشارة الإضافية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;strconv&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">const</span> Max = <span class="hljs-number">100000</span>
	<span class="hljs-keyword">const</span> NumReceivers = <span class="hljs-number">10</span>
	<span class="hljs-keyword">const</span> NumSenders = <span class="hljs-number">1000</span>

	wgReceivers := sync.WaitGroup{}
	wgReceivers.Add(NumReceivers)

	<span class="hljs-comment">// ...</span>
	dataCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	stopCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
		<span class="hljs-comment">// stopCh هي قناة إشارة إضافية.</span>
		<span class="hljs-comment">// مُرسِلها هو goroutine الوسيط الموضّح</span>
		<span class="hljs-comment">// أدناه، ومستقبِلوها هم جميع مُرسِلي</span>
		<span class="hljs-comment">// ومستقبِلي dataCh.</span>
	toStop := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>, <span class="hljs-number">1</span>)
		<span class="hljs-comment">// تُستخدم القناة toStop لإخطار</span>
		<span class="hljs-comment">// الوسيط بإغلاق قناة الإشارة</span>
		<span class="hljs-comment">// الإضافية (stopCh). مُرسِلوها هم أيٌّ من</span>
		<span class="hljs-comment">// مُرسِلي ومستقبِلي dataCh، ومستقبِلها هو</span>
		<span class="hljs-comment">// goroutine الوسيط الموضّح أدناه.</span>
		<span class="hljs-comment">// يجب أن تكون قناة ذات مخزن مؤقت.</span>

	<span class="hljs-keyword">var</span> stoppedBy <span class="hljs-type">string</span>

	<span class="hljs-comment">// moderator</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		stoppedBy = &lt;-toStop
		<span class="hljs-built_in">close</span>(stopCh)
	}()

	<span class="hljs-comment">// senders</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumSenders; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(id <span class="hljs-type">string</span>)</span></span> {
			<span class="hljs-keyword">for</span> {
				value := rand.Intn(Max)
				<span class="hljs-keyword">if</span> value == <span class="hljs-number">0</span> {
					<span class="hljs-comment">// هنا، عملية محاولة الإرسال</span>
					<span class="hljs-comment">// هدفها إخطار الوسيط بإغلاق</span>
					<span class="hljs-comment">// قناة الإشارة الإضافية.</span>
					<span class="hljs-keyword">select</span> {
					<span class="hljs-keyword">case</span> toStop &lt;- <span class="hljs-string">&quot;sender#&quot;</span> + id:
					<span class="hljs-keyword">default</span>:
					}
					<span class="hljs-keyword">return</span>
				}

				<span class="hljs-comment">// عملية محاولة الاستقبال هنا هدفها</span>
				<span class="hljs-comment">// محاولة الخروج من الـ goroutine الخاصة</span>
				<span class="hljs-comment">// بالمُرسِل في أبكر وقت ممكن. كتل select</span>
				<span class="hljs-comment">// لمحاولة الاستقبال ومحاولة الإرسال محسّنة</span>
				<span class="hljs-comment">// خصيصًا من قِبَل المصرِّف القياسي لـ Go،</span>
				<span class="hljs-comment">// لذا فهي فعّالة جدًا.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">default</span>:
				}

				<span class="hljs-comment">// حتى لو أُغلقت stopCh، فقد لا يُختار الفرع</span>
				<span class="hljs-comment">// الأول في كتلة select هذه في بعض الدورات</span>
				<span class="hljs-comment">// (وإلى الأبد نظريًا) إذا كان الإرسال</span>
				<span class="hljs-comment">// إلى dataCh غير محجوب أيضًا. إذا كان</span>
				<span class="hljs-comment">// هذا غير مقبول، فعملية محاولة الاستقبال</span>
				<span class="hljs-comment">// أعلاه ضرورية.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">case</span> dataCh &lt;- value:
				}
			}
		}(strconv.Itoa(i))
	}

	<span class="hljs-comment">// receivers</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumReceivers; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(id <span class="hljs-type">string</span>)</span></span> {
			<span class="hljs-keyword">defer</span> wgReceivers.Done()

			<span class="hljs-keyword">for</span> {
				<span class="hljs-comment">// كما في goroutine الخاصة بالمُرسِل،</span>
				<span class="hljs-comment">// عملية محاولة الاستقبال هنا هدفها</span>
				<span class="hljs-comment">// محاولة الخروج من goroutine الخاصة</span>
				<span class="hljs-comment">// بالمستقبِل في أبكر وقت ممكن.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">default</span>:
				}

				<span class="hljs-comment">// حتى لو أُغلقت stopCh، فقد لا يُختار الفرع</span>
				<span class="hljs-comment">// الأول في كتلة select هذه في بعض الدورات</span>
				<span class="hljs-comment">// (وإلى الأبد نظريًا) إذا كان الاستقبال</span>
				<span class="hljs-comment">// من dataCh غير محجوب أيضًا. إذا كان</span>
				<span class="hljs-comment">// هذا غير مقبول، فعملية محاولة الاستقبال</span>
				<span class="hljs-comment">// أعلاه ضرورية.</span>
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- stopCh:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">case</span> value := &lt;-dataCh:
					<span class="hljs-keyword">if</span> value == Max<span class="hljs-number">-1</span> {
						<span class="hljs-comment">// هنا، تُستخدم الحيلة نفسها</span>
						<span class="hljs-comment">// لإخطار الوسيط بإغلاق قناة</span>
						<span class="hljs-comment">// الإشارة الإضافية.</span>
						<span class="hljs-keyword">select</span> {
						<span class="hljs-keyword">case</span> toStop &lt;- <span class="hljs-string">&quot;receiver#&quot;</span> + id:
						<span class="hljs-keyword">default</span>:
						}
						<span class="hljs-keyword">return</span>
					}

					log.Println(value)
				}
			}
		}(strconv.Itoa(i))
	}

	<span class="hljs-comment">// ...</span>
	wgReceivers.Wait()
	log.Println(<span class="hljs-string">&quot;stopped by&quot;</span>, stoppedBy)
}
</code></pre>
<p>في هذا المثال، لا يزال مبدأ إغلاق القنوات محفوظًا.</p>
<p>يرجى ملاحظة أن حجم المخزن المؤقت (السعة) للقناة <code>toStop</code> هو واحد. والهدف من ذلك تجنّب فقدان الإخطار الأول عندما يُرسَل قبل أن يصبح goroutine الوسيط جاهزًا لاستقبال الإخطار من <code>toStop</code>.</p>
<p>يمكننا أيضًا ضبط سعة القناة <code>toStop</code> على مجموع عدد المُرسِلين والمستقبِلين، وعندئذٍ لن نحتاج إلى كتلة <code>select</code> لمحاولة الإرسال لإخطار الوسيط.</p>
<pre><code class="language-go">
...
toStop := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>, NumReceivers + NumSenders)
...
			value := rand.Intn(Max)
			<span class="hljs-keyword">if</span> value == <span class="hljs-number">0</span> {
				toStop &lt;- <span class="hljs-string">&quot;sender#&quot;</span> + id
				<span class="hljs-keyword">return</span>
			}
...
				<span class="hljs-keyword">if</span> value == Max<span class="hljs-number">-1</span> {
					toStop &lt;- <span class="hljs-string">&quot;receiver#&quot;</span> + id
					<span class="hljs-keyword">return</span>
				}
...
</code></pre>
<h3 id="4-صيغة-مختلفة-من-حالة-عدد-m-من-المستقبلين-ومرسل-واحد-طلب-الإغلاق-يأتي-من-goroutine-طرف-ثالث">4. صيغة مختلفة من حالة «عدد M من المستقبِلين ومُرسِل واحد»: طلب الإغلاق يأتي من goroutine طرف ثالث</h3>
<p>أحيانًا، يُطلب أن تصدر إشارة الإغلاق من goroutine طرف ثالث. في مثل هذه الحالات، يمكننا استخدام قناة إشارة إضافية لإخطار المُرسِل بإغلاق قناة البيانات. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">const</span> Max = <span class="hljs-number">100000</span>
	<span class="hljs-keyword">const</span> NumReceivers = <span class="hljs-number">100</span>
	<span class="hljs-keyword">const</span> NumThirdParties = <span class="hljs-number">15</span>

	wgReceivers := sync.WaitGroup{}
	wgReceivers.Add(NumReceivers)

	<span class="hljs-comment">// ...</span>
	dataCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	closing := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}) <span class="hljs-comment">// قناة إشارة</span>
	closed := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})

	<span class="hljs-comment">// يمكن استدعاء الدالة stop</span>
	<span class="hljs-comment">// عدة مرات بأمان.</span>
	stop := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> closing&lt;-<span class="hljs-keyword">struct</span>{}{}:
			&lt;-closed
		<span class="hljs-keyword">case</span> &lt;-closed:
		}
	}

	<span class="hljs-comment">// بعض goroutines الأطراف الثالثة</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumThirdParties; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			r := <span class="hljs-number">1</span> + rand.Intn(<span class="hljs-number">3</span>)
			time.Sleep(time.Duration(r) * time.Second)
			stop()
		}()
	}

	<span class="hljs-comment">// the sender</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">close</span>(closed)
			<span class="hljs-built_in">close</span>(dataCh)
		}()

		<span class="hljs-keyword">for</span> {
			<span class="hljs-keyword">select</span>{
			<span class="hljs-keyword">case</span> &lt;-closing: <span class="hljs-keyword">return</span>
			<span class="hljs-keyword">default</span>:
			}

			<span class="hljs-keyword">select</span>{
			<span class="hljs-keyword">case</span> &lt;-closing: <span class="hljs-keyword">return</span>
			<span class="hljs-keyword">case</span> dataCh &lt;- rand.Intn(Max):
			}
		}
	}()

	<span class="hljs-comment">// receivers</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumReceivers; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wgReceivers.Done()

			<span class="hljs-keyword">for</span> value := <span class="hljs-keyword">range</span> dataCh {
				log.Println(value)
			}
		}()
	}

	wgReceivers.Wait()
}
</code></pre>
<p>الفكرة المستخدمة في الدالة <code>stop</code> مأخوذة من <a href="https://groups.google.com/forum/#!msg/golang-nuts/lEKehHH7kZY/SRmCtXDZAAAJ">تعليق</a> كتبه Roger Peppe.</p>
<h3 id="5-صيغة-مختلفة-من-حالة-عدد-n-من-المرسلين-يجب-إغلاق-قناة-البيانات-لإخبار-المستقبلين-بانتهاء-إرسال-البيانات">5. صيغة مختلفة من حالة «عدد N من المُرسِلين»: يجب إغلاق قناة البيانات لإخبار المستقبِلين بانتهاء إرسال البيانات</h3>
<p>في الحلول الخاصة بحالات N من المُرسِلين أعلاه، وللحفاظ على مبدأ إغلاق القنوات، تجنّبنا إغلاق قنوات البيانات. غير أنه يُشترط أحيانًا أن تُغلق قنوات البيانات في النهاية لتُعلم المستقبِلين بانتهاء إرسال البيانات. في مثل هذه الحالات، يمكننا تحويل حالة N من المُرسِلين إلى حالة مُرسِل واحد باستخدام قناة وسيطة. فالقناة الوسيطة لها مُرسِل واحد فقط، لذا يمكننا إغلاقها بدلاً من إغلاق قناة البيانات الأصلية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;strconv&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">const</span> Max = <span class="hljs-number">1000000</span>
	<span class="hljs-keyword">const</span> NumReceivers = <span class="hljs-number">10</span>
	<span class="hljs-keyword">const</span> NumSenders = <span class="hljs-number">1000</span>
	<span class="hljs-keyword">const</span> NumThirdParties = <span class="hljs-number">15</span>

	wgReceivers := sync.WaitGroup{}
	wgReceivers.Add(NumReceivers)

	<span class="hljs-comment">// ...</span>
	dataCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)     <span class="hljs-comment">// ستُغلق</span>
	middleCh := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)   <span class="hljs-comment">// لن تُغلق أبدًا</span>
	closing := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>) <span class="hljs-comment">// قناة إشارة</span>
	closed := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})

	<span class="hljs-keyword">var</span> stoppedBy <span class="hljs-type">string</span>

	<span class="hljs-comment">// يمكن استدعاء الدالة stop</span>
	<span class="hljs-comment">// عدة مرات بأمان.</span>
	stop := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(by <span class="hljs-type">string</span>)</span></span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> closing &lt;- by:
			&lt;-closed
		<span class="hljs-keyword">case</span> &lt;-closed:
		}
	}

	<span class="hljs-comment">// the middle layer</span>
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		exit := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">int</span>, needSend <span class="hljs-type">bool</span>)</span></span> {
			<span class="hljs-built_in">close</span>(closed)
			<span class="hljs-keyword">if</span> needSend {
				dataCh &lt;- v
			}
			<span class="hljs-built_in">close</span>(dataCh)
		}

		<span class="hljs-keyword">for</span> {
			<span class="hljs-keyword">select</span> {
			<span class="hljs-keyword">case</span> stoppedBy = &lt;-closing:
				exit(<span class="hljs-number">0</span>, <span class="hljs-literal">false</span>)
				<span class="hljs-keyword">return</span>
			<span class="hljs-keyword">case</span> v := &lt;- middleCh:
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> stoppedBy = &lt;-closing:
					exit(v, <span class="hljs-literal">true</span>)
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">case</span> dataCh &lt;- v:
				}
			}
		}
	}()

	<span class="hljs-comment">// بعض goroutines الأطراف الثالثة</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumThirdParties; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(id <span class="hljs-type">string</span>)</span></span> {
			r := <span class="hljs-number">1</span> + rand.Intn(<span class="hljs-number">3</span>)
			time.Sleep(time.Duration(r) * time.Second)
			stop(<span class="hljs-string">&quot;3rd-party#&quot;</span> + id)
		}(strconv.Itoa(i))
	}

	<span class="hljs-comment">// senders</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; NumSenders; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(id <span class="hljs-type">string</span>)</span></span> {
			<span class="hljs-keyword">for</span> {
				value := rand.Intn(Max)
				<span class="hljs-keyword">if</span> value == <span class="hljs-number">0</span> {
					stop(<span class="hljs-string">&quot;sender#&quot;</span> + id)
					<span class="hljs-keyword">return</span>
				}

				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- closed:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">default</span>:
				}

				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> &lt;- closed:
					<span class="hljs-keyword">return</span>
				<span class="hljs-keyword">case</span> middleCh &lt;- value:
				}
			}
		}(strconv.Itoa(i))
	}

	<span class="hljs-comment">// receivers</span>
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> [NumReceivers]<span class="hljs-keyword">struct</span>{}{} {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wgReceivers.Done()

			<span class="hljs-keyword">for</span> value := <span class="hljs-keyword">range</span> dataCh {
				log.Println(value)
			}
		}()
	}

	<span class="hljs-comment">// ...</span>
	wgReceivers.Wait()
	log.Println(<span class="hljs-string">&quot;stopped by&quot;</span>, stoppedBy)
}
</code></pre>
<h3 id="المزيد-من-الحالات">المزيد من الحالات؟</h3>
<p>ينبغي أن توجد المزيد من صيغ الحالات، لكن الحالات المعروضة أعلاه هي الأكثر شيوعًا وأساسية. وباستخدام القنوات (وتقنيات البرمجة المتزامنة الأخرى) بذكاء، أعتقد أنه يمكن دائمًا إيجاد حل يحافظ على مبدأ إغلاق القنوات لكل صيغة حالة.</p>
<h2 id="الخاتمة">الخاتمة</h2>
<p>لا توجد حالات تجبرك على خرق مبدأ إغلاق القنوات. وإذا واجهت مثل هذه الحالة، فيرجى إعادة التفكير في تصميمك وإعادة كتابة شيفرتك.</p>
<p>البرمجة بقنوات Go تشبه صنع الفن.</p>
`,p={slug:s,group:n,title:a,headings:t,html:l};export{p as default,n as group,t as headings,l as html,s as slug,a as title};
