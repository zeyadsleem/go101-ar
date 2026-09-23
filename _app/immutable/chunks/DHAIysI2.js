const s="defer-more",n="fundamentals",a="المزيد عن استدعاءات الدوال المؤجَّلة",l=[{depth:2,id:"لا-يمكن-تأجيل-استدعاءات-كثير-من-الدوال-المدمجة-ذات-نتائج-الإرجاع",text:"لا يمكن تأجيل استدعاءات كثير من الدوال المدمجة ذات نتائج الإرجاع"},{depth:2,id:"لحظة-تقييم-قيم-الدوال-المؤجلة",text:"لحظة تقييم قيم الدوال المؤجَّلة"},{depth:2,id:"لحظة-تقييم-معطيات-المستقبل-في-استدعاءات-الطرق-المؤجلة",text:"لحظة تقييم معطيات المستقبِل في استدعاءات الطرق المؤجَّلة"},{depth:2,id:"الاستدعاءات-المؤجلة-تجعل-الشيفرة-أنظف-وأقل-عرضة-للأخطاء",text:"الاستدعاءات المؤجَّلة تجعل الشيفرة أنظف وأقل عرضة للأخطاء"},{depth:2,id:"خسائر-الأداء-الناتجة-عن-تأجيل-استدعاءات-الدوال",text:"خسائر الأداء الناتجة عن تأجيل استدعاءات الدوال"},{depth:2,id:"نوع-من-تسرب-الموارد-بسبب-تأجيل-استدعاءات-الدوال",text:"نوع من تسرّب الموارد بسبب تأجيل استدعاءات الدوال"}],p=`<p>قُدّمت استدعاءات الدوال المؤجَّلة <a href="/article/fundamentals/control-flows-more#defer">سابقاً</a>. ونظراً لمحدودية المعرفة بـGo في ذلك الوقت، لم تتناول تلك المقالة بعض التفاصيل وحالات الاستخدام الإضافية لاستدعاءات الدوال المؤجَّلة. وستُتناول هذه التفاصيل وحالات الاستخدام في ما تبقّى من هذه المقالة.</p>
<h2 id="لا-يمكن-تأجيل-استدعاءات-كثير-من-الدوال-المدمجة-ذات-نتائج-الإرجاع">لا يمكن تأجيل استدعاءات كثير من الدوال المدمجة ذات نتائج الإرجاع</h2>
<p>في Go، يمكن إهمال جميع قيم نتائج استدعاء الدوال المخصّصة (أي حذفها). لكن بالنسبة إلى الدوال المدمجة ذات قوائم نتائج الإرجاع غير الفارغة، <a href="/article/fundamentals/exceptions#discard-return-results">يجب ألا تكون قيم نتائج استدعاءاتها مهملة</a>، باستثناء الاستدعاءات إلى الدالتين المدمجتين <code>copy</code> و<code>recover</code>. ومن جهة أخرى، تعلّمنا أنه يجب إهمال قيم نتائج استدعاء الدالة المؤجَّل، لذا لا يمكن تأجيل استدعاءات كثير من الدوال المدمجة.</p>
<p>لحسن الحظ، نادراً ما نحتاج عملياً إلى تأجيل استدعاءات الدوال المدمجة (ذات قوائم نتائج الإرجاع غير الفارغة). وعلى حدّ علمي، قد يلزم أحياناً تأجيل الاستدعاءات إلى الدالة المدمجة <code>append</code> فقط. وفي هذه الحالة، يمكننا تأجيل استدعاء دالة مجهولة تغلّف استدعاء <code>append</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;a&quot;</span>, <span class="hljs-string">&quot;b&quot;</span>, <span class="hljs-string">&quot;c&quot;</span>, <span class="hljs-string">&quot;d&quot;</span>}
	<span class="hljs-keyword">defer</span> fmt.Println(s) <span class="hljs-comment">// [a x y d]</span>
	<span class="hljs-comment">// defer append(s[:1], &quot;x&quot;, &quot;y&quot;) // خطأ</span>
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		_ = <span class="hljs-built_in">append</span>(s[:<span class="hljs-number">1</span>], <span class="hljs-string">&quot;x&quot;</span>, <span class="hljs-string">&quot;y&quot;</span>)
	}()
}
</code></pre>
<h2 id="لحظة-تقييم-قيم-الدوال-المؤجلة">لحظة تقييم قيم الدوال المؤجَّلة</h2>
<p>تُقيَّم الدالة المستدعاة (قيمتها) في استدعاء الدالة المؤجَّل عند دفع الاستدعاء إلى مكدس استدعاءات defer الخاص بالـgoroutine الحالية. على سبيل المثال، سيطبع البرنامج التالي <code>false</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> f = <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
		fmt.Println(<span class="hljs-literal">false</span>)
	}
	<span class="hljs-keyword">defer</span> f()
	f = <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
		fmt.Println(<span class="hljs-literal">true</span>)
	}
}
</code></pre>
<p>قد تكون الدالة المستدعاة في استدعاء الدالة المؤجَّل قيمة دالة nil. وفي هذه الحالة، سيحدث panic عند استدعاء الدالة nil، بدلاً من حدوثه عند دفع الاستدعاء إلى مكدس استدعاءات defer الخاص بالـgoroutine الحالية. مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;reachable 1&quot;</span>)
	<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-comment">// قيمة f هي nil افتراضياً</span>
	<span class="hljs-keyword">defer</span> f()    <span class="hljs-comment">// panic هنا</span>
	<span class="hljs-comment">// الأسطر التالية يمكن الوصول إليها أيضاً.</span>
	fmt.Println(<span class="hljs-string">&quot;reachable 2&quot;</span>)
	f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {} <span class="hljs-comment">// لا جدوى منه لتجنّب حدوث panic</span>
}
</code></pre>
<h2 id="لحظة-تقييم-معطيات-المستقبل-في-استدعاءات-الطرق-المؤجلة">لحظة تقييم معطيات المستقبِل في استدعاءات الطرق المؤجَّلة</h2>
<p>كما شُرح سابقاً، تُقيَّم معطيات استدعاء الدالة المؤجَّل <a href="/article/fundamentals/control-flows-more#argument-evaluation-moment">أيضاً عند</a> دفع الاستدعاء المؤجَّل إلى مكدس استدعاءات defer الخاص بالـgoroutine الحالية.</p>
<p>معطيات مستقبِل الطرق ليست استثناءً من ذلك أيضاً. على سبيل المثال، يطبع البرنامج التالي <code>1342</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M(n <span class="hljs-type">int</span>) T {
  <span class="hljs-built_in">print</span>(n)
  <span class="hljs-keyword">return</span> t
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-comment">// &quot;t.M(1)&quot; هو معطى المستقبِل لاستدعاء</span>
	<span class="hljs-comment">// الطريقة &quot;.M(2)&quot;، لذا يُقيَّم عند دفع</span>
	<span class="hljs-comment">// الاستدعاء &quot;.M(2)&quot; إلى مكدس استدعاءات defer.</span>
	<span class="hljs-keyword">defer</span> t.M(<span class="hljs-number">1</span>).M(<span class="hljs-number">2</span>)
	t.M(<span class="hljs-number">3</span>).M(<span class="hljs-number">4</span>)
}
</code></pre>
<h2 id="الاستدعاءات-المؤجلة-تجعل-الشيفرة-أنظف-وأقل-عرضة-للأخطاء">الاستدعاءات المؤجَّلة تجعل الشيفرة أنظف وأقل عرضة للأخطاء</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;os&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">withoutDefers</span><span class="hljs-params">(filepath <span class="hljs-type">string</span>, head, body []<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">error</span> {
	f, err := os.Open(filepath)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	_, err = f.Seek(<span class="hljs-number">16</span>, <span class="hljs-number">0</span>)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		f.Close()
		<span class="hljs-keyword">return</span> err
	}

	_, err = f.Write(head)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		f.Close()
		<span class="hljs-keyword">return</span> err
	}

	_, err = f.Write(body)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		f.Close()
		<span class="hljs-keyword">return</span> err
	}

	err = f.Sync()
	f.Close()
	<span class="hljs-keyword">return</span> err
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">withDefers</span><span class="hljs-params">(filepath <span class="hljs-type">string</span>, head, body []<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">error</span> {
	f, err := os.Open(filepath)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}
	<span class="hljs-keyword">defer</span> f.Close()

	_, err = f.Seek(<span class="hljs-number">16</span>, <span class="hljs-number">0</span>)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	_, err = f.Write(head)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	_, err = f.Write(body)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	<span class="hljs-keyword">return</span> f.Sync()
}
</code></pre>
<p>أيّهما يبدو أنظف؟ من الواضح أن الذي يستخدم الاستدعاءات المؤجَّلة، وإن كان أنظف قليلاً فقط. وهو أقل عرضة للأخطاء أيضاً، لأن في الدالة التي لا تستخدم الاستدعاءات المؤجَّلة عدداً كبيراً جداً من استدعاءات <code>f.Close()</code>، ما يزيد احتمال نسيان أحدها.</p>
<p>في ما يلي مثال آخر يُظهر أن الاستدعاءات المؤجَّلة يمكن أن تجعل الشيفرة أقل عرضة للأخطاء. إذا حدث panic في استدعاءات <code>doSomething</code> في المثال التالي، فستخرج الدالة <code>f2</code> دون تحرير قيمة <code>Mutex</code>. لذا فإن الدالة <code>f1</code> أقل عرضة للأخطاء.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> m sync.Mutex

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">()</span></span> {
	m.Lock()
	<span class="hljs-keyword">defer</span> m.Unlock()
	doSomething()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">()</span></span> {
	m.Lock()
	doSomething()
	m.Unlock()
}
</code></pre>
<h2 id="خسائر-الأداء-الناتجة-عن-تأجيل-استدعاءات-الدوال">خسائر الأداء الناتجة عن تأجيل استدعاءات الدوال</h2>
<p>ليس استخدام استدعاءات الدوال المؤجَّلة جيداً دائماً. فبالنسبة إلى مصرِّف Go الرسمي، قبل الإصدار 1.13، كانت استدعاءات الدوال المؤجَّلة تسبّب بعض خسائر الأداء في وقت التشغيل. ومنذ سلسلة أدوات Go 1.13، حُسّنت كثير من حالات استخدام defer الشائعة تحسيناً كبيراً، بحيث لا نحتاج عموماً إلى الاهتمام بمشكلة خسائر الأداء الناتجة عن الاستدعاءات المؤجَّلة. الشكر لـDan Scales على التحسينات الرائعة التي أجراها.</p>
<h2 id="نوع-من-تسرب-الموارد-بسبب-تأجيل-استدعاءات-الدوال">نوع من تسرّب الموارد بسبب تأجيل استدعاءات الدوال</h2>
<p>قد يستهلك مكدس استدعاءات defer الضخم جداً ذاكرة كبيرة أيضاً، وقد لا تُحرَّر بعض الموارد في الوقت المناسب إذا تأخّرت بعض الاستدعاءات كثيراً.</p>
<p>على سبيل المثال، إذا لزمت معالجة ملفات كثيرة في استدعاء للدالة التالية، فلن يُحرَّر عدد كبير من معالِجات الملفات قبل خروج الدالة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">writeManyFiles</span><span class="hljs-params">(files []File)</span></span> <span class="hljs-type">error</span> {
	<span class="hljs-keyword">for</span> _, file := <span class="hljs-keyword">range</span> files {
		f, err := os.Open(file.path)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			<span class="hljs-keyword">return</span> err
		}
		<span class="hljs-keyword">defer</span> f.Close()

		_, err = f.WriteString(file.content)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			<span class="hljs-keyword">return</span> err
		}

		err = f.Sync()
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			<span class="hljs-keyword">return</span> err
		}
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
<p>في مثل هذه الحالات، يمكننا استخدام دالة مجهولة لتغليف الاستدعاءات المؤجَّلة بحيث تُنفَّذ استدعاءات الدوال المؤجَّلة أبكر. على سبيل المثال، يمكن إعادة كتابة الدالة أعلاه وتحسينها كما يلي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">writeManyFiles</span><span class="hljs-params">(files []File)</span></span> <span class="hljs-type">error</span> {
	<span class="hljs-keyword">for</span> _, file := <span class="hljs-keyword">range</span> files {
		<span class="hljs-keyword">if</span> err := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">error</span> {
			f, err := os.Open(file.path)
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-keyword">return</span> err
			}
			<span class="hljs-comment">// ستُستدعى الطريقة Close عند</span>
			<span class="hljs-comment">// نهاية خطوة الحلقة الحالية.</span>
			<span class="hljs-keyword">defer</span> f.Close()

			_, err = f.WriteString(file.content)
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-keyword">return</span> err
			}

			<span class="hljs-keyword">return</span> f.Sync()
		}(); err != <span class="hljs-literal">nil</span> {
			<span class="hljs-keyword">return</span> err
		}
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
