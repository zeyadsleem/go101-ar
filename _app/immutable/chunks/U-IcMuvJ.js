const s="2025-03-15-some-facts-about-iterators",n="blog",a="بعض الحقائق عن مكرِّرات Go",p=[{depth:2,id:"مقدمة-بسيطة-عن-مكررات-go",text:"مقدمة بسيطة عن مكرِّرات Go"},{depth:2,id:"لا-تستدع-دالة-رد-النداء-yield-مرة-أخرى-إذا-أعاد-أي-استدعاء-للدالة-القيمة-false-من-قبل",text:"لا تستدعِ دالة رد النداء yield مرة أخرى إذا أعاد أي استدعاء للدالة القيمة false من قبل"},{depth:2,id:"لا-تستدع-دالة-رد-النداء-yield-لدالة-مكرر-إذا-كانت-دالة-المكرر-قد-أرجعت",text:"لا تستدعِ دالة رد النداء yield لدالة مكرِّر إذا كانت دالة المكرِّر قد أرجعت"},{depth:2,id:"استدعاء-دالة-رد-النداء-yield-بالتزامن-يحتاج-إلى-مزامنة-دقيقة",text:"استدعاء دالة رد النداء yield بالتزامن يحتاج إلى مزامنة دقيقة"},{depth:2,id:"ستنفذ-استدعاءات-الدوال-العليا-في-مكدس-الاستدعاءات-لـ-goroutine-بالتزامن-ولكن-ليس-في-الوقت-نفسه-أبدا-عند-المرور-على-دوال-المكررات",text:"ستُنفَّذ استدعاءات الدوال العليا في مكدس الاستدعاءات لـ goroutine بالتزامن ولكن ليس في الوقت نفسه أبداً عند المرور على دوال المكرِّرات"},{depth:2,id:"قد-يكون-استدعاء-دالة-المكرر-صراحة-مكافئا-للمرور-عليها-أو-غير-مكافئ",text:"قد يكون استدعاء دالة المكرِّر صراحةً مكافئاً للمرور عليها أو غير مكافئ"},{depth:2,id:"في-تصميم-المكررات-عيب",text:"في تصميم المكرِّرات عيب"},{depth:2,id:"لا-يزال-في-تطبيق-المكررات-بعض-الأخطاء",text:"لا يزال في تطبيق المكرِّرات بعض الأخطاء"},{depth:2,id:"لم-تثبت-أهمية-المكررات-بعد",text:"لم تُثبَت أهمية المكرِّرات بعد"}],l=`<p>المحتويات:</p>
<ul>
<li>مقدمة بسيطة عن مكرِّرات Go</li>
<li>لا تستدعِ دالة رد النداء
yield
مرة أخرى إذا أعاد أي استدعاء للدالة القيمة false من قبل</li>
<li>لا تستدعِ دالة رد النداء
yield
لدالة مكرِّر إذا كانت دالة المكرِّر قد أرجعت</li>
<li>استدعاء دالة رد النداء
yield
بالتزامن يحتاج إلى مزامنة دقيقة</li>
<li>ستُنفَّذ استدعاءات الدوال العليا في مكدس الاستدعاءات لـ goroutine بالتزامن ولكن ليس في الوقت نفسه أبداً عند المرور على دوال المكرِّرات</li>
<li>قد يكون استدعاء دالة المكرِّر صراحةً مكافئاً للمرور عليها أو غير مكافئ</li>
<li>في تصميم المكرِّرات عيب</li>
<li>لا يزال في تطبيق المكرِّرات بعض الأخطاء</li>
<li>لم تُثبَت أهمية المكرِّرات بعد</li>
</ul>
<h2 id="مقدمة-بسيطة-عن-مكررات-go">مقدمة بسيطة عن مكرِّرات Go</h2>
<p>قدّمت Go 1.23 <a href="https://go.dev/blog/range-functions">المكرِّرات</a> (iterators). المكرِّرات في Go دوال يمكن المرور عليها بحلقة range. وتحديداً، يمكن المرور على تعبيرات الدوال التي تكون أنواعها الكامنة بالصيغ التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-keyword">func</span>(V)</span></span> <span class="hljs-type">bool</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-keyword">func</span>(K, V)</span></span> <span class="hljs-type">bool</span>)

<span class="hljs-comment">// يمثل K و V كليهما نوعين.</span>
</code></pre>
<p>تأخذ جميع هذه الأنواع وسيط دالة رد نداء يُسمّى <code>yield</code> بالاصطلاح. وقد تأخذ دوال رد النداء هذه صفراً أو واحداً أو اثنين من الوسائط، وتُرجع دائماً نتيجة من النوع <code>bool</code>.</p>
<p>على سبيل المثال، يطبع برنامج Go التالي <code>abc</code> (منذ Go 1.23).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> abc {
		fmt.Print(v)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">if</span> yield(<span class="hljs-string">&quot;a&quot;</span>) {
		<span class="hljs-keyword">if</span> yield(<span class="hljs-string">&quot;b&quot;</span>) {
			yield(<span class="hljs-string">&quot;c&quot;</span>)
		}
	}
}
</code></pre>
<p>تُستخدم الدالة <code>abc</code> هنا كمكرِّر. ووسيطها <code>yield</code> دالة رد نداء تأخذ وسيطاً من النوع <code>string</code> وتُرجع نتيجة من النوع <code>bool</code>.</p>
<ul>
<li>تُمرَّر المعطيات الثلاثة <code>&quot;a&quot;</code> و<code>&quot;b&quot;</code> و<code>&quot;c&quot;</code> بالترتيب إلى الوسيط من النوع <code>string</code> وتُستخدم كقيم (لنسخ) متغير الحلقة <code>v</code>.</li>
<li>يمكن النظر إلى جسم الحلقة أساساً باعتباره جسم دالة <code>yield</code>. مع ملاحظة أنه إذا أنهى تنفيذ خطوة من خطوات الحلقة أثناء المرور على دالة مكرِّر الحلقة بأكملها (مثل <code>break</code> للخروج من الحلقة)، فإن استدعاء <code>yield</code> المقابل يُرجع false (إلى دالة المكرِّر)؛ وإلا فإن استدعاء <code>yield</code> المقابل يُرجع true.</li>
</ul>
<p>يمكن أيضاً كتابة دالة المكرِّر في المثال أعلاه على النحو التالي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	_ = yield(<span class="hljs-string">&quot;a&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;b&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;c&quot;</span>)
}
</code></pre>
<h2 id="لا-تستدع-دالة-رد-النداء-yield-مرة-أخرى-إذا-أعاد-أي-استدعاء-للدالة-القيمة-false-من-قبل">لا تستدعِ دالة رد النداء <code>yield</code> مرة أخرى إذا أعاد أي استدعاء للدالة القيمة false من قبل</h2>
<p>يجب عدم استدعاء دالة رد النداء الخاصة بدالة مكرِّر مرة أخرى إذا أعاد أي استدعاء لها القيمة false من قبل. على سبيل المثال، ينهار البرنامج التالي عند تشغيله.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> ab {
		fmt.Println(v)
		<span class="hljs-keyword">break</span> <span class="hljs-comment">// احذف هذا السطر لتجنّب الانهيار.</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ab</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">var</span> done = yield(<span class="hljs-string">&quot;a&quot;</span>)
	fmt.Println(done) <span class="hljs-comment">// false</span>

	yield(<span class="hljs-string">&quot;b&quot;</span>) <span class="hljs-comment">// خطأ وقت التشغيل: واصلت دالة range التكرار</span>
	           <span class="hljs-comment">// بعد أن أرجعت دالة جسم حلقة for</span>
	           <span class="hljs-comment">// القيمة false.</span>
}
</code></pre>
<p>لا يفحص المصرِّف Go الرسمي مثل هذه الاستخدامات غير الصالحة. لذا ينتج عن هذا الاستخدام غير الصالح خطأ وقت تشغيل (قابل للاستعادة).</p>
<p>لاحظ أن <code>go vet</code> أيضاً لا يفحص مثل هذه الاستخدامات غير الصالحة (حتى الإصدار v1.24.x).</p>
<h2 id="لا-تستدع-دالة-رد-النداء-yield-لدالة-مكرر-إذا-كانت-دالة-المكرر-قد-أرجعت">لا تستدعِ دالة رد النداء <code>yield</code> لدالة مكرِّر إذا كانت دالة المكرِّر قد أرجعت</h2>
<p>يجب عدم استدعاء دالة رد النداء الخاصة بدالة مكرِّر مرة أخرى إذا كانت دالة المكرِّر قد أرجعت بالفعل. على سبيل المثال، ينهار البرنامج التالي عند تشغيله.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> abc {
		fmt.Print(v)
	}
	f(<span class="hljs-string">&quot;d&quot;</span>) <span class="hljs-comment">// خطأ وقت التشغيل: واصلت دالة range</span>
	       <span class="hljs-comment">// التكرار بعد خروج الحلقة</span>
	       <span class="hljs-comment">// بأكملها</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	_ = yield(<span class="hljs-string">&quot;a&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;b&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;c&quot;</span>)
	f = yield
}
</code></pre>
<h2 id="استدعاء-دالة-رد-النداء-yield-بالتزامن-يحتاج-إلى-مزامنة-دقيقة">استدعاء دالة رد النداء <code>yield</code> بالتزامن يحتاج إلى مزامنة دقيقة</h2>
<p><a href="https://github.com/golang/go/issues/68897">الاستدعاءات المتوازية لدالة رد النداء <code>yield</code> ليست متزامنة</a> افتراضياً. وعليك القيام بالمزامنة بنفسك.</p>
<p>على سبيل المثال، ينهار البرنامج التالي بسبب panic مُربك.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">var</span> c = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// خطأ وقت التشغيل: واصلت دالة range التكرار بعد حدوث panic في جسم الحلقة</span>
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> oneHundred {
		&lt;-c
		fmt.Println(v)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">oneHundred</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> <span class="hljs-number">100</span> {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			yield(v)
		}()
	}
	<span class="hljs-built_in">close</span>(c)
	wg.Wait()
}
</code></pre>
<p>لجعله يعمل، ينبغي مزامنته، هكذا</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">var</span> mu sync.Mutex <span class="hljs-comment">// استخدم mutex للمزامنة</span>
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> <span class="hljs-number">100</span> {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			mu.Lock()         <span class="hljs-comment">// امنع استدعاء yield</span>
			<span class="hljs-keyword">defer</span> mu.Unlock() <span class="hljs-comment">// على التوازي.</span>
			yield(v)
		}()
	}
	<span class="hljs-built_in">close</span>(c)
	wg.Wait()
}
</code></pre>
<p>لكن يُوصى بشدة بعدم استخدام دوال رد النداء <code>yield</code> في goroutines أخرى.</p>
<h2 id="ستنفذ-استدعاءات-الدوال-العليا-في-مكدس-الاستدعاءات-لـ-goroutine-بالتزامن-ولكن-ليس-في-الوقت-نفسه-أبدا-عند-المرور-على-دوال-المكررات">ستُنفَّذ استدعاءات الدوال العليا في مكدس الاستدعاءات لـ goroutine بالتزامن ولكن ليس في الوقت نفسه أبداً عند المرور على دوال المكرِّرات</h2>
<p>عند المرور على دالة مكرِّر، تُستدعى ضمنياً. وأثناء المرور على دالة المكرِّر، تتنقل عملية تنفيذ الـ goroutine ذهاباً وإياباً بين استدعاء دالة المكرِّر وجسم الحلقة (جسم الحلقة جملة داخل مستدعي استدعاء دالة المكرِّر).</p>
<p>على سبيل المثال، يطبع البرنامج التالي <code>0a1b2c</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> abc {
		fmt.Print(v)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> <span class="hljs-string">&quot;abc&quot;</span> {
		fmt.Print(i)
		<span class="hljs-keyword">if</span> (!yield(<span class="hljs-type">string</span>(v))) {
			<span class="hljs-keyword">break</span>
		}
	}
}
</code></pre>
<p>فيما يلي مثال آخر، حيث تتنقل عملية تنفيذ الـ goroutine ذهاباً وإياباً بين 2<sup>22</sup> استدعاء لدالة مكرِّر وجسم الحلقة في الدالة <code>main</code>. وأخيراً، يطبع البرنامج <code>4194304</code> و<code>4194305</code> و<code>4194306</code> بالترتيب.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">wrap</span><span class="hljs-params">(it <span class="hljs-keyword">func</span>(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>)) <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">return</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
		<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> it {
			yield(v+<span class="hljs-number">1</span>)
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	iterator := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) {
		_ = yield(<span class="hljs-number">0</span>) &amp;&amp; yield(<span class="hljs-number">1</span>) &amp;&amp; yield (<span class="hljs-number">2</span>)
	}
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">22</span> { <span class="hljs-comment">// استخدام 23 يُسقط البرنامج</span>
		iterator = wrap(iterator)
	}
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> iterator {
		<span class="hljs-built_in">println</span>(v)
	}
}
</code></pre>
<h2 id="قد-يكون-استدعاء-دالة-المكرر-صراحة-مكافئا-للمرور-عليها-أو-غير-مكافئ">قد يكون استدعاء دالة المكرِّر صراحةً مكافئاً للمرور عليها أو غير مكافئ</h2>
<p>بالنسبة إلى دالة المكرِّر المعروضة أعلاه:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abc</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	_ = yield(<span class="hljs-string">&quot;a&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;b&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;c&quot;</span>)
}
</code></pre>
<p>فإن الطريقتين التاليتين لاستخدامها متكافئتان.</p>
<p>الطريقة 1</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> abc {
		fmt.Print(v)
	}
</code></pre>
<p>الطريقة 2</p>
<pre><code class="language-go">
	abc(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span> {
		fmt.Print(v)
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	})
</code></pre>
<p>لكن بالنسبة إلى دالة المكرِّر التالية:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">abcThenPanic</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>(<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span>) {
	_ = yield(<span class="hljs-string">&quot;a&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;b&quot;</span>) &amp;&amp; yield(<span class="hljs-string">&quot;c&quot;</span>)
	<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye&quot;</span>)
}
</code></pre>
<p>فإن الطريقتين التاليتين لاستخدامها غير متكافئتين.</p>
<p>الطريقة 1</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> abcThenPanic {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>()
		}()
		fmt.Print(v)
	}
</code></pre>
<p>الطريقة 2</p>
<pre><code class="language-go">
	abcThenPanic(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">bool</span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">recover</span>()
		}()
		fmt.Print(v)
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	})
</code></pre>
<p>وعندما تحتوي أجسام الحلقات على جملتي <code>goto</code> أو <code>return</code>، يصبح التكافؤ بين الطريقتين أقل احتمالاً.</p>
<h2 id="في-تصميم-المكررات-عيب">في تصميم المكرِّرات عيب</h2>
<p>ينبغي أن يتصرف البرنامجان التاليان بالطريقة نفسها، لكنهما لا يفعلان ذلك الآن (حتى سلسلة أدوات Go v1.24.1):</p>
<p>البرنامج 1</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">var</span> v = <span class="hljs-built_in">recover</span>()
		<span class="hljs-built_in">println</span>(v == <span class="hljs-number">123</span>)
	}()
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> iter {
		<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">iter</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>()
	}()
	yield()
}
</code></pre>
<p>يطبع البرنامج <code>false</code>.</p>
<p>البرنامج 2</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">var</span> v = <span class="hljs-built_in">recover</span>()
		<span class="hljs-built_in">println</span>(v == <span class="hljs-number">123</span>)
	}()
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> iter {}
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">iter</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>()
	}()
	yield()
}
</code></pre>
<p>يطبع البرنامج <code>true</code>.</p>
<p>سبب اختلاف السلوك، وفق التصميم الحالي، هو ما يلي:</p>
<ol>
<li><a href="https://github.com/golang/go/issues/71830">حالة panic الناشئة في جسم الحلقة عند المرور على دالة مكرِّر ستنتقل إلى دالة المكرِّر</a>.</li>
<li>ينبغي ألا تستعيد دالة المكرِّر حالة panic الناشئة في جسم الحلقة. فإذا استعادت دالة المكرِّر حالة panic المنتقلة من جسم الحلقة، فسينشئ وقت التشغيل حالة panic جديدة ضمنياً.</li>
</ol>
<p>إذا كان استدعاء yield يُرجع false فقط عندما يُنشئ جسم الحلقة حالة panic، فلن تكون هناك فروق في السلوك بين البرنامجين.</p>
<h2 id="لا-يزال-في-تطبيق-المكررات-بعض-الأخطاء">لا يزال في تطبيق المكرِّرات بعض الأخطاء</h2>
<p>على سبيل المثال، ينبغي أن يكون للبرنامجين التاليين السلوك نفسه، لكنهما لا يفعلان ذلك الآن (حتى سلسلة أدوات Go v1.24.1).</p>
<p>البرنامج 1</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> foo()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> iter {
		fmt.Println(<span class="hljs-built_in">recover</span>())
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">iter</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>) {
	yield()
}
</code></pre>
<p>يطبع البرنامج <code>&lt;nil&gt;</code> ثم ينهار.</p>
<p>البرنامج 2</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> foo()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> <span class="hljs-number">1</span> {
		fmt.Println(<span class="hljs-built_in">recover</span>())
	}
}
</code></pre>
<p>يطبع البرنامج <code>123</code> ثم ينتهي طبيعياً.</p>
<h2 id="لم-تثبت-أهمية-المكررات-بعد">لم تُثبَت أهمية المكرِّرات بعد</h2>
<p>للمكرِّرات بالتأكيد فائدة معينة. لكن لم يثبت بعد أن الأمر يستحق إضافة كل هذا التعقيد إلى اللغة.</p>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
