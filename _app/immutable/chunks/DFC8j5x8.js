const s="concurrent-synchronization-more",n="fundamentals",a="أساليب مزامنة التزامن الموفَّرة في الحزمة القياسية sync",c=[{depth:2,id:"النوع-syncwaitgroup",text:"النوع sync.WaitGroup"},{depth:2,id:"النوع-synconce",text:"النوع sync.Once"},{depth:2,id:"النوعان-syncmutex-وsyncrwmutex",text:"النوعان sync.Mutex وsync.RWMutex"},{depth:2,id:"النوع-synccond",text:"النوع sync.Cond"}],o=`<p>تستعرض مقالة <a href="/article/fundamentals/channel-use-cases">حالات استخدام القنوات</a> حالات استخدام كثيرة تُستخدَم فيها القنوات لإجراء مزامنات تزامن بين الـgoroutines. في الواقع، القنوات ليست أسلوب المزامنة الوحيد الموفَّر في Go، فهناك بعض أساليب المزامنة الأخرى التي تدعمها Go. وفي بعض الظروف المحدَّدة، يكون استخدام أساليب المزامنة بخلاف القناة أكثر كفاءة ووضوحاً من استخدام القنوات. وفيما يلي سنقدّم أساليب المزامنة الموفَّرة في الحزمة القياسية <code>sync</code>.</p>
<p>تقدّم الحزمة القياسية <code>sync</code> عدة أنواع يمكن استخدامها لإجراء مزامنات في بعض الظروف المتخصّصة وضمان بعض ترتيبات الذاكرة المتخصّصة. وفي الظروف المتخصّصة، تكون هذه الأساليب أكثر كفاءة وأكثر نظافة في المظهر من طرق القنوات.</p>
<p>(يُرجى ملاحظة أنه لتجنّب سلوكيات غير طبيعية، من الأفضل ألا تنسخ أبداً قيم الأنواع الموجودة في الحزمة القياسية <code>sync</code>.)</p>
<h2 id="النوع-syncwaitgroup">النوع <code>sync.WaitGroup</code></h2>
<p>تحتفظ كل قيمة <code>sync.WaitGroup</code> داخلياً بعدّاد. والقيمة الابتدائية للعدّاد صفر.</p>
<p>للنوع <code>*WaitGroup</code> <a href="https://golang.org/pkg/sync/#WaitGroup">ثلاث طرق</a>: <code>Add(delta int)</code> و<code>Done()</code> و<code>Wait()</code>.</p>
<p>لقيمة <code>WaitGroup</code> قابلة للعنونة <code>wg</code>،</p>
<ul>
<li>يمكننا استدعاء الطريقة <code>wg.Add(delta)</code> لتغيير قيمة العدّاد التي تحتفظ بها <code>wg</code>.</li>
<li>استدعاء الطريقة <code>wg.Done()</code> مكافئ تماماً لاستدعاء الطريقة <code>wg.Add(-1)</code>.</li>
<li>إذا عدّل استدعاء <code>wg.Add(delta)</code> (أو <code>wg.Done()</code>) العدّاد الذي تحتفظ به <code>wg</code> إلى قيمة سالبة، فسيحدث panic.</li>
<li>عندما تستدعي goroutine الدالة <code>wg.Wait()</code>، إذا كان العدّاد الذي تحتفظ به <code>wg</code> صفراً بالفعل، فيمكن النظر إلى الاستدعاء <code>wg.Wait()</code> كعملية لا فعل لها.</li>
<li>وإلا (أي إذا كان العدّاد موجباً)، فستدخل الـgoroutine حالة الحجب. وستدخل حالة التشغيل مجدداً (أي يُرجع الاستدعاء <code>wg.Wait()</code>) عندما تعدّل goroutine أخرى العدّاد إلى الصفر، عموماً باستدعاء <code>wg.Done()</code>.</li>
</ul>
<p>يُرجى ملاحظة أن <code>wg.Add(delta)</code> و<code>wg.Done()</code> و<code>wg.Wait()</code> صيغ مختصرة لـ <code>(&amp;wg).Add(delta)</code> و<code>(&amp;wg).Done()</code> و<code>(&amp;wg).Wait()</code> على الترتيب.</p>
<p>عموماً، تُستخدَم قيمة <code>WaitGroup</code> في السيناريو الذي تنتظر فيه goroutine واحدة حتى تُنهي عدة goroutines أخرى مهامها الخاصة. مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">5</span>
	<span class="hljs-keyword">var</span> values [N]<span class="hljs-type">int32</span>

	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	wg.Add(N)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> {
			values[n] = <span class="hljs-number">50</span> + rand.Int31n(<span class="hljs-number">50</span>)
			log.Println(<span class="hljs-string">&quot;Done:&quot;</span>, n)
			wg.Done() <span class="hljs-comment">// &lt;=&gt; wg.Add(-1)</span>
		}(i)
	}

	wg.Wait()
	<span class="hljs-comment">// نضمن الآن تهيئة جميع</span>
	<span class="hljs-comment">// العناصر.</span>
	log.Println(<span class="hljs-string">&quot;values:&quot;</span>, values)
}
</code></pre>
<p>في المثال أعلاه، تنتظر الـgoroutine الرئيسية حتى تكون جميع الـgoroutines الـ<code>N</code> الأخرى قد ملأت قيمة عنصرها المقابل في مصفوفة <code>values</code>. وفيما يلي إحدى نتائج الإخراج المحتملة:</p>
<pre><code>
Done: 4
Done: 1
Done: 3
Done: 0
Done: 2
values: [71 89 50 62 60]
</code></pre>
<p>يمكننا تقسيم استدعاء الطريقة <code>Add</code> الوحيد في المثال أعلاه إلى استدعاءات متعددة.</p>
<pre><code class="language-go">
...
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		wg.Add(<span class="hljs-number">1</span>) <span class="hljs-comment">// سيُستدعى N مرة</span>
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> {
			values[n] = <span class="hljs-number">50</span> + rand.Int31n(<span class="hljs-number">50</span>)
			wg.Done()
		}(i)
	}
...
</code></pre>
<p>يمكن استدعاء الطريقة <code>Wait</code> في عدة goroutines. وعندما يصبح العدّاد صفراً، ستُخطَر جميعها، بطريقة بثّية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">5</span>
	<span class="hljs-keyword">var</span> values [N]<span class="hljs-type">int32</span>

	<span class="hljs-keyword">var</span> wgA, wgB sync.WaitGroup
	wgA.Add(N)
	wgB.Add(<span class="hljs-number">1</span>)

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> {
			wgB.Wait() <span class="hljs-comment">// انتظار إشعار</span>
			log.Printf(<span class="hljs-string">&quot;values[%v]=%v \\n&quot;</span>, n, values[n])
			wgA.Done()
		}(i)
	}

	<span class="hljs-comment">// نضمن انتهاء الحلقة قبل أن يعود</span>
	<span class="hljs-comment">// أي من استدعاءات wg.Wait أعلاه.</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		values[i] = <span class="hljs-number">50</span> + rand.Int31n(<span class="hljs-number">50</span>)
	}
	<span class="hljs-comment">// إجراء إشعار بثّي.</span>
	wgB.Done()
	wgA.Wait()
}
</code></pre>
<p>يمكن إعادة استخدام قيمة <code>WaitGroup</code> بعد عودة استدعاء واحد لطريقتها <code>Wait</code>. لكن يُرجى ملاحظة أن كل استدعاء للطريقة <code>Add</code> بزيادة موجبة يحدث عندما يكون العدّاد صفراً يجب أن يحدث قبل بدء أي استدعاء لـ <code>Wait</code>، وإلا فقد تحدث تسابقات بيانات.</p>
<h2 id="النوع-synconce">النوع <code>sync.Once</code></h2>
<p>تحتوي قيمة <code>*sync.Once</code> على طريقة <code>Do(f func())</code>، تأخذ وسيطاً وحيداً نوعه <code>func()</code>.</p>
<p>لقيمة <code>Once</code> قابلة للعنونة <code>o</code>، يمكن تنفيذ استدعاء الطريقة <code>o.Do()</code>، وهو صيغة مختصرة لـ <code>(&amp;o).Do()</code>، بشكل متزامن عدة مرات في عدة goroutines. ويجب أن تكون معطيات استدعاءات <code>o.Do()</code> هذه (لكن لا يُشترط ذلك) قيمة الدالة نفسها.</p>
<p>من بين استدعاءات الطريقة <code>o.Do</code> هذه، ستُستدعى دالة معطى واحدة فقط بالضبط. ونضمن خروج دالة المعطى المُستدعاة قبل عودة أي استدعاء للطريقة <code>o.Do</code>. وبعبارة أخرى، نضمن تنفيذ الشيفرة في دالة المعطى المُستدعاة قبل عودة أي استدعاء للطريقة <code>o.Do</code>.</p>
<p>عموماً، تُستخدَم قيمة <code>Once</code> لضمان تنفيذ قطعة شيفرة مرة واحدة بالضبط في البرمجة المتزامنة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;log&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)

	x := <span class="hljs-number">0</span>
	doSomething := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		x++
		log.Println(<span class="hljs-string">&quot;Hello&quot;</span>)
	}

	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">var</span> once sync.Once
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			once.Do(doSomething)
			log.Println(<span class="hljs-string">&quot;world!&quot;</span>)
		}()
	}

	wg.Wait()
	log.Println(<span class="hljs-string">&quot;x =&quot;</span>, x) <span class="hljs-comment">// x = 1</span>
}
</code></pre>
<p>في المثال أعلاه، ستُطبَع <code>Hello</code> مرة واحدة، لكن <code>world!</code> ستُطبَع خمس مرات. ونضمن طباعة <code>Hello</code> قبل جميع مرات طباعة <code>world!</code> الخمس.</p>
<h2 id="النوعان-syncmutex-وsyncrwmutex">النوعان <code>sync.Mutex</code> و<code>sync.RWMutex</code></h2>
<p>يُنفِّذ كلا النوعين <code>*sync.Mutex</code> و<code>*sync.RWMutex</code> <a href="https://golang.org/pkg/sync/#Locker">الواجهة <code>sync.Locker</code></a>. لذا لكلٍّ منهما طريقتان، <code>Lock</code> و<code>Unlock</code>، لمنع عدة مستخدمي بيانات من استخدام قطعة بيانات بشكل متزامن.</p>
<p>إلى جانب الطريقتين <code>Lock</code> و<code>Unlock</code>، يحتوي النوع <code>*RWMutex</code> على طريقتين أخريين، <code>RLock</code> و<code>RUnlock</code>، لتجنّب استخدام بعض مستخدمي البيانات (سواء كُتّاب أو قُرّاء) وكاتب بيانات واحد لقطعة بيانات في الوقت نفسه، مع السماح لبعض قُرّاء البيانات بالوصول إلى قطعة البيانات في الوقت نفسه.</p>
<p>(لاحظ أن المصطلحين قارئ بيانات وكاتب بيانات هنا لا ينبغي تفسيرهما حرفياً؛ فما هما إلا لأغراض الشرح. فقد يعدّل قارئ البيانات بيانات، وقد يكتفي كاتب البيانات بالقراءة.)</p>
<p>غالباً ما تُسمّى قيمة <code>Mutex</code> قفل استبعاد متبادل. وقيمة <code>Mutex</code> الصفرية قفل غير مقفَل. ولا يمكن قفل قيمة <code>Mutex</code> إلا عندما تكون في حالة غير مقفَلة. وبعبارة أخرى، بمجرد نجاح قفل قيمة <code>Mutex</code> قابلة للعنونة <code>m</code> (أي عودة استدعاء الطريقة <code>m.Lock()</code>)، فإن أي محاولة جديدة من goroutine لقفل قيمة <code>Mutex</code> ستجعل الـgoroutine تدخل حالة الحجب، حتى تُفتَح قيمة <code>Mutex</code> (عبر استدعاء <code>m.Unlock()</code> لاحق).</p>
<p>يُرجى ملاحظة أن <code>m.Lock()</code> و<code>m.Unlock()</code> صيغتان مختصرتان لـ <code>(&amp;m).Lock()</code> و<code>(&amp;m).Unlock()</code> على الترتيب.</p>
<p>مثال على استخدام <code>sync.Mutex</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;runtime&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-keyword">type</span> Counter <span class="hljs-keyword">struct</span> {
	m sync.Mutex
	n <span class="hljs-type">uint64</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Value() <span class="hljs-type">uint64</span> {
	c.m.Lock()
	<span class="hljs-keyword">defer</span> c.m.Unlock()
	<span class="hljs-keyword">return</span> c.n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Increase(delta <span class="hljs-type">uint64</span>) {
	c.m.Lock()
	c.n += delta
	c.m.Unlock()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c Counter
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">100</span>; i++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">for</span> k := <span class="hljs-number">0</span>; k &lt; <span class="hljs-number">100</span>; k++ {
				c.Increase(<span class="hljs-number">1</span>)
			}
		}()
	}

	<span class="hljs-comment">// الحلقة لأغراض العرض فقط.</span>
	<span class="hljs-keyword">for</span> c.Value() &lt; <span class="hljs-number">10000</span> {
		runtime.Gosched()
	}
	fmt.Println(c.Value()) <span class="hljs-comment">// 10000</span>
}
</code></pre>
<p>في المثال أعلاه، تستخدم قيمة <code>Counter</code> حقلاً من نوع <code>Mutex</code> لضمان عدم استخدام حقل <code>n</code> في قيمة <code>Counter</code> من قبل عدة goroutines في الوقت نفسه.</p>
<p>غالباً ما تُسمّى قيمة <code>RWMutex</code> قفل استبعاد متبادل للقارئ+الكاتب. وله قفلان: قفل الكتابة وقفل القراءة. وقفلا قيمة <code>RWMutex</code> الصفرية كلاهما غير مقفَلين. ولقيمة <code>RWMutex</code> قابلة للعنونة <code>rwm</code>، يمكن لكُتّاب البيانات قفل قفل الكتابة في <code>rwm</code> عبر استدعاءات الطريقة <code>rwm.Lock()</code>، ويمكن لقُرّاء البيانات قفل قفل القراءة في <code>rwm</code> عبر استدعاءات الطريقة <code>rwm.RLock()</code>. ويُستخدَم استدعاءا الطريقتين <code>rwm.Unlock()</code> و<code>rwm.RUnlock()</code> لفتح قفلي الكتابة والقراءة في <code>rwm</code>. ويحتفظ قفل القراءة في <code>rwm</code> بعدّاد أقفال، يزداد بمقدار واحد عند نجاح استدعاء <code>rwm.Lock()</code> وينقص بمقدار واحد عند نجاح استدعاء <code>rwm.Unlock()</code>. ويعني عدّاد الأقفال الصفري أن قفل القراءة في حالة غير مقفَلة، ويعني العدّاد غير الصفري (الذي يجب أن يكون أكبر من واحد) أن قفل القراءة مقفَل.</p>
<p>يُرجى ملاحظة أن <code>rwm.Lock()</code> و<code>rwm.Unlock()</code> و<code>rwm.RLock()</code> و<code>rwm.RUnlock()</code> صيغ مختصرة لـ <code>(&amp;m).Lock()</code> و<code>(&amp;m).Unlock()</code> و<code>(&amp;m).RLock()</code> و<code>(&amp;m).RUnlock()</code> على الترتيب.</p>
<p>لقيمة <code>RWMutex</code> قابلة للعنونة <code>rwm</code>، توجد القواعد التالية.</p>
<ul>
<li>لا يجوز قفل قفل الكتابة في <code>rwm</code> إلا إذا لم يكن أي من قفل القراءة وقفل الكتابة في <code>rwm</code> في حالة مقفَلة. وبعبارة أخرى، لا يجوز أن يحمل قفل الكتابة في <code>rwm</code> أكثر من كاتب واحد في أي لحظة معيّنة، ولا يجوز حمل قفل القراءة وقفل الكتابة في <code>rwm</code> في الوقت نفسه.</li>
<li>عندما يكون قفل الكتابة في <code>rwm</code> في حالة مقفَلة، ستُحجَب أي محاولات أحدث لقفل قفل الكتابة أو قفل القراءة في <code>rwm</code> حتى يُفتَح قفل الكتابة الأولي.</li>
<li>عندما يكون قفل القراءة في <code>rwm</code> في حالة مقفَلة، ستُحجَب أي محاولات أحدث لقفل قفل الكتابة حتى يُفتَح قفل القراءة. ومع ذلك، ستنجح المحاولات الأحدث لقفل قفل القراءة ما دامت تُنفَّذ قبل أي محاولات محجوبة لقفل قفل الكتابة (انظر القاعدة التالية للتفاصيل). وبعبارة أخرى، قد يحمل قفل القراءة أكثر من قارئ واحد في الوقت نفسه. وسيعود قفل القراءة إلى حالة غير مقفَلة عندما يعود عدّاد أقفاله إلى الصفر.</li>
<li>افترض أن قفل القراءة للقيمة <code>rwm</code> في حالة مقفَلة الآن؛ لتجنّب قفل القراءة اللانهائي، ستُحجَب أي محاولات أحدث لقفل قفل القراءة بعد محاولة محجوبة لقفل قفل الكتابة.</li>
<li>افترض أن قفل الكتابة للقيمة <code>rwm</code> في حالة مقفَلة الآن؛ وبالنسبة إلى مصرِّف Go القياسي الرسمي، لتجنّب قفل الكتابة اللانهائي، ستنجح حتماً محاولات قفل قفل القراءة قبل إطلاق قفل الكتابة بمجرد فتح قفل الكتابة، حتى لو جُعلت بعض هذه المحاولات بعد بعض المحاولات التي ما زالت محجوبة لقفل قفل الكتابة.</li>
</ul>
<p>تهدف القاعدتان الأخيرتان إلى ضمان حصول كلٍّ من القُرّاء والكُتّاب على فرص لحيازة الأقفال.</p>
<p>يُرجى ملاحظة أن الأقفال ليست مرتبطة بالـgoroutines. فقد يُقفَل قفل في goroutine ويُفتَح في goroutine أخرى لاحقاً. وبعبارة أخرى، لا يعرف القفل أي goroutine نجحت في قفله أو فتحه.</p>
<p>يمكن تغيير نوع الحقل <code>m</code> في النوع <code>Counter</code> في المثال الأخير إلى <code>sync.RWMutex</code>، كما تُظهر الشيفرة التالية، للحصول على أداء أفضل عندما تُستدعى الطريقة <code>Value</code> بتكرار كبير لكن الطريقة <code>Increase</code> لا تُستدعى إلا قليلاً.</p>
<pre><code class="language-go">
...
<span class="hljs-keyword">type</span> Counter <span class="hljs-keyword">struct</span> {
	<span class="hljs-comment">//m sync.Mutex</span>
	m sync.RWMutex
	n <span class="hljs-type">uint64</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Value() <span class="hljs-type">uint64</span> {
	<span class="hljs-comment">//c.m.Lock()</span>
	<span class="hljs-comment">//defer c.m.Unlock()</span>
	c.m.RLock()
	<span class="hljs-keyword">defer</span> c.m.RUnlock()
	<span class="hljs-keyword">return</span> c.n
}
...
</code></pre>
<p>من سيناريوهات الاستخدام الأخرى لقيم <code>sync.RWMutex</code> تقسيم مهمة كتابة إلى عدة مهام صغيرة. يُرجى قراءة القسم التالي للحصول على مثال.</p>
<p>بفضل القاعدتين الأخيرتين المذكورتين أعلاه، من المرجّح جداً أن يُخرج البرنامج التالي <code>abdc</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m sync.RWMutex
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		m.RLock()
		fmt.Print(<span class="hljs-string">&quot;a&quot;</span>)
		time.Sleep(time.Second)
		m.RUnlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second * <span class="hljs-number">1</span> / <span class="hljs-number">4</span>)
		m.Lock()
		fmt.Print(<span class="hljs-string">&quot;b&quot;</span>)
		time.Sleep(time.Second)
		m.Unlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second * <span class="hljs-number">2</span> / <span class="hljs-number">4</span>)
		m.Lock()
		fmt.Print(<span class="hljs-string">&quot;c&quot;</span>)
		m.Unlock()
	}()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
		time.Sleep(time.Second * <span class="hljs-number">3</span> / <span class="hljs-number">4</span>)
		m.RLock()
		fmt.Print(<span class="hljs-string">&quot;d&quot;</span>)
		m.RUnlock()
	}()
	time.Sleep(time.Second * <span class="hljs-number">3</span>)
	fmt.Println()
}
</code></pre>
<p>يُرجى ملاحظة أن المثال أعلاه لأغراض الشرح فقط. فهو يستخدم استدعاءات <code>time.Sleep</code> لإجراء مزامنات تزامن، وهذه <a href="/article/fundamentals/concurrent-common-mistakes#sleep">ممارسة سيئة في شيفرة الإنتاج</a>.</p>
<p>يمكن أيضاً استخدام قيم <code>sync.Mutex</code> و<code>sync.RWMutex</code> لإجراء إشعارات، رغم وجود طرق أخرى كثيرة أفضل للقيام بالمهمة نفسها. وفيما يلي مثال يُجري إشعاراً باستخدام قيمة <code>sync.Mutex</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m sync.Mutex
	m.Lock()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second)
		fmt.Println(<span class="hljs-string">&quot;Hi&quot;</span>)
		m.Unlock() <span class="hljs-comment">// إجراء إشعار</span>
	}()
	m.Lock() <span class="hljs-comment">// انتظار الإشعار</span>
	fmt.Println(<span class="hljs-string">&quot;Bye&quot;</span>)
}
</code></pre>
<p>في المثال أعلاه، نضمن طباعة النص <code>Hi</code> قبل النص <code>Bye</code>. ولمعرفة ضمانات ترتيب الذاكرة التي تقدّمها قيم <code>sync.Mutex</code> و<code>sync.RWMutex</code>، يُرجى قراءة <a href="/article/fundamentals/memory-model#mutex">ضمانات ترتيب الذاكرة في Go</a>.</p>
<h2 id="النوع-synccond">النوع <code>sync.Cond</code></h2>
<p>يقدّم النوع <code>sync.Cond</code> طريقة فعّالة لإجراء إشعارات بين الـgoroutines.</p>
<p>تحتوي كل قيمة <code>sync.Cond</code> على حقل <code>sync.Locker</code> اسمه <code>L</code>. وغالباً ما تكون قيمة الحقل من النوع <code>*sync.Mutex</code> أو <code>*sync.RWMutex</code>.</p>
<p>للنوع <code>*sync.Cond</code> <a href="https://golang.org/pkg/sync/#Cond">ثلاث طرق</a>: <code>Wait()</code> و<code>Signal()</code> و<code>Broadcast()</code>.</p>
<p>تحتفظ كل قيمة <code>sync.Cond</code> أيضاً بطابور انتظار للـgoroutines بنظام FIFO (الوارد أولاً يُخدم أولاً). ولقيمة <code>sync.Cond</code> قابلة للعنونة <code>c</code>،</p>
<ul>
<li>يجب استدعاء <code>c.Wait()</code> عندما يكون <code>c.L</code> مقفَلاً، وإلا فسيُسبِّب استدعاء <code>c.Wait()</code> حالة panic. وسيقوم استدعاء <code>c.Wait()</code> بما يلي: 1. أولاً يدفع goroutine المستدعي الحالية إلى طابور انتظار الـgoroutines الذي تحتفظ به <code>c</code>،</li>
</ul>
<ol start="2">
<li>ثم يستدعي <code>c.L.Unlock()</code> لفتح/إطلاق القفل <code>c.L</code>.</li>
<li>ثم يجعل goroutine المستدعي الحالية تدخل حالة الحجب. <sup>(1)</sup>
(ستُفكّ حجب goroutine المستدعي بواسطة goroutine أخرى عبر استدعاء <code>c.Signal()</code> أو <code>c.Broadcast()</code> لاحقاً.)
وبمجرد فكّ حجب goroutine المستدعي ودخولها حالة التشغيل مجدداً، سيُستدعى <code>c.L.Lock()</code> (في استدعاء <code>c.Wait()</code> المستأنف) لمحاولة قفل القفل <code>c.L</code> وحمله مجدداً، وسينتهي استدعاء <code>c.Wait()</code> بعد عودة استدعاء <code>c.L.Lock()</code>.</li>
</ol>
<ul>
<li>سيؤدي استدعاء <code>c.Signal()</code> إلى فكّ حجب أول goroutine في طابور انتظار الـgoroutines الذي تحتفظ به <code>c</code> (وإزالتها منه)، إذا لم يكن الطابور فارغاً.</li>
<li>سيؤدي استدعاء <code>c.Broadcast()</code> إلى فكّ حجب جميع الـgoroutines في طابور انتظار الـgoroutines الذي تحتفظ به <code>c</code> (وإزالتها منه)، إذا لم يكن الطابور فارغاً.</li>
</ul>
<p>يُرجى ملاحظة أن <code>c.Wait()</code> و<code>c.Signal()</code> و<code>c.Broadcast()</code> صيغ مختصرة لـ <code>(&amp;c).Wait()</code> و<code>(&amp;c).Signal()</code> و<code>(&amp;c).Broadcast()</code> على الترتيب.</p>
<p>غالباً ما تُستخدَم <code>c.Signal()</code> و<code>c.Broadcast()</code> للإشعار بتغيّر حالة شرط. وعموماً، ينبغي استدعاء <code>c.Wait()</code> في حلقة تتحقق مما إذا كان شرط قد تحقق أم لا.</p>
<p>في حالة استخدام نمطية لقيمة <code>sync.Cond</code>، عموماً، تنتظر goroutine واحدة تغيّرات شرط معيّن، وتغيّر بعض الـgoroutines الأخرى الشرط وترسل إشعارات. وفيما يلي مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	rand.Seed(time.Now().UnixNano()) <span class="hljs-comment">// مطلوبة قبل Go 1.20</span>

	<span class="hljs-keyword">const</span> N = <span class="hljs-number">10</span>
	<span class="hljs-keyword">var</span> values [N]<span class="hljs-type">string</span>

	cond := sync.NewCond(&amp;sync.Mutex{})

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		d := time.Second * time.Duration(rand.Intn(<span class="hljs-number">10</span>)) / <span class="hljs-number">10</span>
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(i <span class="hljs-type">int</span>)</span></span> {
			time.Sleep(d) <span class="hljs-comment">// محاكاة عبء عمل</span>

			<span class="hljs-comment">// يجب إجراء التغييرات عندما</span>
			<span class="hljs-comment">// يكون cond.L مقفَلاً.</span>
			cond.L.Lock()
			values[i] = <span class="hljs-type">string</span>(<span class="hljs-string">&#x27;a&#x27;</span> + i)

			<span class="hljs-comment">// أرسل إشعاراً عندما يكون قفل cond.L مقفَلاً.</span>
			cond.Broadcast()
			cond.L.Unlock()

			<span class="hljs-comment">// يمكن أيضاً وضع &quot;cond.Broadcast()&quot;</span>
			<span class="hljs-comment">// هنا، عندما يكون قفل cond.L غير مقفَل.</span>
			<span class="hljs-comment">//cond.Broadcast()</span>
		}(i)
	}

	<span class="hljs-comment">// يجب استدعاء هذه الدالة عندما</span>
	<span class="hljs-comment">// يكون cond.L مقفَلاً.</span>
	checkCondition := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
		fmt.Println(values)
		<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
			<span class="hljs-keyword">if</span> values[i] == <span class="hljs-string">&quot;&quot;</span> {
				<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
			}
		}
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	}

	cond.L.Lock()
	<span class="hljs-keyword">defer</span> cond.L.Unlock()
	<span class="hljs-keyword">for</span> !checkCondition() {
		<span class="hljs-comment">// يجب استدعاؤها عندما يكون cond.L مقفَلاً.</span>
		cond.Wait()
	}
}
</code></pre>
<p>إحدى نتائج الإخراج المحتملة:</p>
<pre><code>
[         ]
[     f    ]
[  c   f    ]
[  c   f  h  ]
[ b c   f  h  ]
[a b c   f  h  j]
[a b c   f g h i j]
[a b c  e f g h i j]
[a b c d e f g h i j]
</code></pre>
<p>بما أنه لا توجد إلا goroutine واحدة (الـgoroutine الرئيسية) تنتظر فكّ الحجب في هذا المثال، فيمكن استبدال استدعاء <code>cond.Broadcast()</code> بـ <code>cond.Signal()</code>. وكما تشير التعليقات، لا يُشترط استدعاء <code>cond.Broadcast()</code> و<code>cond.Signal()</code> عندما يكون <code>cond.L</code> مقفَلاً.</p>
<p>لتجنّب تسابقات البيانات، ينبغي عدم تعديل أي جزء من الأجزاء العشرة للشرط المعرَّف من المستخدم إلا عندما يكون <code>cond.L</code> مقفَلاً. وينبغي أيضاً استدعاء الدالة <code>checkCondition</code> والطريقة <code>cond.Wait</code> عندما يكون <code>cond.L</code> مقفَلاً.</p>
<p>في الواقع، وبالنسبة إلى المثال المحدّد أعلاه، يمكن أيضاً أن يكون الحقل <code>cond.L</code> قيمة <code>*sync.RWMutex</code>، ويمكن تعديل كل جزء من الأجزاء العشرة للشرط المعرَّف من المستخدم عندما يكون قفل القراءة في <code>cond.L</code> محمولاً، تماماً كما تُظهر الشيفرة التالية:</p>
<pre><code class="language-go">
...
	cond := sync.NewCond(&amp;sync.RWMutex{})
	cond.L.Lock()

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; N; i++ {
		d := time.Second * time.Duration(rand.Intn(<span class="hljs-number">10</span>)) / <span class="hljs-number">10</span>
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(i <span class="hljs-type">int</span>)</span></span> {
			time.Sleep(d)
			cond.L.(*sync.RWMutex).RLock()
			values[i] = <span class="hljs-type">string</span>(<span class="hljs-string">&#x27;a&#x27;</span> + i)
			cond.L.(*sync.RWMutex).RUnlock()
			cond.Signal()
		}(i)
	}
...
</code></pre>
<p>في المثال أعلاه، تُستخدَم قيمة <code>sync.RWMutex</code> على نحو غير معتاد. فقفل قراءتها تحمله بعض الـgoroutines التي تعدّل عناصر المصفوفة، وقفل كتابتها تستخدمه الـgoroutine الرئيسية لقراءة عناصر المصفوفة.</p>
<p>قد يكون الشرط المعرَّف من المستخدم الذي تراقبه قيمة <code>Cond</code> عدمياً (void). وفي مثل هذه الحالات، تُستخدَم قيمة <code>Cond</code> للإشعارات فحسب. على سبيل المثال، سيطبع البرنامج التالي <code>abc</code> أو <code>bac</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	wg := sync.WaitGroup{}
	wg.Add(<span class="hljs-number">1</span>)
	cond := sync.NewCond(&amp;sync.Mutex{})
	cond.L.Lock()
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		cond.L.Lock()
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			cond.L.Lock()
			cond.Broadcast()
			cond.L.Unlock()
		}()
		cond.Wait()
		fmt.Print(<span class="hljs-string">&quot;a&quot;</span>)
		cond.L.Unlock()
		wg.Done()
	}()
	cond.Wait()
	fmt.Print(<span class="hljs-string">&quot;b&quot;</span>)
	cond.L.Unlock()
	wg.Wait()
	fmt.Println(<span class="hljs-string">&quot;c&quot;</span>)
}
</code></pre>
<p>إذا لزم الأمر، يمكن لعدة قيم <code>sync.Cond</code> أن تتشارك قيمة <code>sync.Locker</code> نفسها. لكن مثل هذه الحالات نادرة في الممارسة.</p>
`,e={slug:s,group:n,title:a,headings:c,html:o};export{e as default,n as group,c as headings,o as html,s as slug,a as title};
