const s="panic-and-recover-use-cases",n="fundamentals",a="بعض حالات استخدام panic/recover",p=[{depth:2,id:"حالة-الاستخدام-1-تجنب-انهيار-البرامج-بسبب-الـ-panics",text:"حالة الاستخدام 1: تجنّب انهيار البرامج بسبب الـ panics"},{depth:2,id:"حالة-الاستخدام-2-إعادة-تشغيل-goroutine-منهارة-تلقائيا",text:"حالة الاستخدام 2: إعادة تشغيل goroutine منهارة تلقائياً"},{depth:2,id:"حالة-الاستخدام-3-استخدام-نداءات-panicrecover-لمحاكاة-جملات-القفز-الطويل",text:"حالة الاستخدام 3: استخدام نداءات panic/recover لمحاكاة جملات القفز الطويل"},{depth:2,id:"حالة-الاستخدام-4-استخدام-نداءات-panicrecover-لتقليل-فحوص-الأخطاء",text:"حالة الاستخدام 4: استخدام نداءات panic/recover لتقليل فحوص الأخطاء"}],l=`<p>قُدِّم كل من panic وrecover <a href="/article/fundamentals/control-flows-more#panic-recover">سابقاً</a>. سيقدّم ما يلي من هذا المقال بعض حالات استخدام panic/recover (الجيدة والسيئة).</p>
<h2 id="حالة-الاستخدام-1-تجنب-انهيار-البرامج-بسبب-الـ-panics">حالة الاستخدام 1: تجنّب انهيار البرامج بسبب الـ panics</h2>
<p>ينبغي أن تكون هذه أشهر حالة استخدام لـ panic/recover. وتُستخدم هذه الحالة كثيراً في البرامج المتزامنة، وخاصة برامج العميل-الخادم.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;errors&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;log&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;net&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	listener, err := net.Listen(<span class="hljs-string">&quot;tcp&quot;</span>, <span class="hljs-string">&quot;:12345&quot;</span>)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		log.Fatalln(err)
	}
	<span class="hljs-keyword">for</span> {
		conn, err := listener.Accept()
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			log.Println(err)
		}
		<span class="hljs-comment">// معالجة كل اتصال عميل</span>
		<span class="hljs-comment">// في goroutine جديدة.</span>
		<span class="hljs-keyword">go</span> ClientHandler(conn)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ClientHandler</span><span class="hljs-params">(c net.Conn)</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">if</span> v := <span class="hljs-built_in">recover</span>(); v != <span class="hljs-literal">nil</span> {
			log.Println(<span class="hljs-string">&quot;capture a panic:&quot;</span>, v)
			log.Println(<span class="hljs-string">&quot;avoid crashing the program&quot;</span>)
		}
		c.Close()
	}()
	<span class="hljs-built_in">panic</span>(errors.New(<span class="hljs-string">&quot;just a demo.&quot;</span>)) <span class="hljs-comment">// panic بغرض العرض التوضيحي</span>
}
</code></pre>
<p>ابدأ تشغيل الخادم ونفّذ <code>telnet localhost 12345</code> في طرفية أخرى، فيمكننا ملاحظة أن الخادم لن ينهار بسبب الـ panics الناشئة في كل goroutine من goroutines معالجة العملاء.</p>
<p>إذا لم نستعد (recover) من الـ panic المحتمل في كل goroutine من goroutines معالجة العملاء، فسيؤدي ذلك الـ panic المحتمل إلى انهيار البرنامج.</p>
<h2 id="حالة-الاستخدام-2-إعادة-تشغيل-goroutine-منهارة-تلقائيا">حالة الاستخدام 2: إعادة تشغيل goroutine منهارة تلقائياً</h2>
<p>عندما يُكتشف panic في goroutine، يمكننا إنشاء goroutine جديدة لها. مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;log&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">shouldNotExit</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> {
		<span class="hljs-comment">// محاكاة عبء عمل.</span>
		time.Sleep(time.Second)

		<span class="hljs-comment">// محاكاة panic غير متوقعة.</span>
		<span class="hljs-keyword">if</span> time.Now().UnixNano() &amp; <span class="hljs-number">0x3</span> == <span class="hljs-number">0</span> {
			<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;unexpected situation&quot;</span>)
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NeverExit</span><span class="hljs-params">(name <span class="hljs-type">string</span>, f <span class="hljs-keyword">func</span>()</span></span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">if</span> v := <span class="hljs-built_in">recover</span>(); v != <span class="hljs-literal">nil</span> {
			<span class="hljs-comment">// اكتُشفت panic.</span>
			log.Println(name, <span class="hljs-string">&quot;is crashed. Restart it now.&quot;</span>)
			<span class="hljs-keyword">go</span> NeverExit(name, f) <span class="hljs-comment">// إعادة التشغيل</span>
		}
	}()
	f()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	log.SetFlags(<span class="hljs-number">0</span>)
	<span class="hljs-keyword">go</span> NeverExit(<span class="hljs-string">&quot;job#A&quot;</span>, shouldNotExit)
	<span class="hljs-keyword">go</span> NeverExit(<span class="hljs-string">&quot;job#B&quot;</span>, shouldNotExit)
	<span class="hljs-keyword">select</span>{} <span class="hljs-comment">// انحباس هنا إلى الأبد</span>
}
</code></pre>
<h2 id="حالة-الاستخدام-3-استخدام-نداءات-panicrecover-لمحاكاة-جملات-القفز-الطويل">حالة الاستخدام 3: استخدام نداءات <code>panic</code>/<code>recover</code> لمحاكاة جملات القفز الطويل</h2>
<p>أحياناً، يمكننا استخدام panic/recover كطريقة لمحاكاة جملات القفز الطويل العابرة للدوال والإرجاعات العابرة للدوال، مع أن استخدام هذه الطريقة غير مُستحسن عموماً. تضرّ هذه الطريقة بكلٍّ من قابلية قراءة الشيفرة وكفاءة التنفيذ. والفائدة الوحيدة أنها قد تجعل الشيفرة تبدو أقل إطناباً في بعض الأحيان.</p>
<p>في المثال التالي، بمجرد نشوء panic في دالة داخلية، سينتقل التنفيذ إلى النداء المؤجَّل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	n := <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> (result <span class="hljs-type">int</span>)  {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">if</span> v := <span class="hljs-built_in">recover</span>(); v != <span class="hljs-literal">nil</span> {
				<span class="hljs-keyword">if</span> n, ok := v.(<span class="hljs-type">int</span>); ok {
					result = n
				}
			}
		}()

		<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
			<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
				<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">()</span></span> {
					<span class="hljs-comment">// ...</span>
					<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>) <span class="hljs-comment">// panic عند النجاح</span>
				}()
				<span class="hljs-comment">// ...</span>
			}()
		}()
		<span class="hljs-comment">// ...</span>
		<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
	}()
	fmt.Println(n) <span class="hljs-comment">// 123</span>
}
</code></pre>
<h2 id="حالة-الاستخدام-4-استخدام-نداءات-panicrecover-لتقليل-فحوص-الأخطاء">حالة الاستخدام 4: استخدام نداءات <code>panic</code>/<code>recover</code> لتقليل فحوص الأخطاء</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doSomething</span><span class="hljs-params">()</span></span> (err <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">switch</span> e := <span class="hljs-built_in">recover</span>().(<span class="hljs-keyword">type</span>) {
		<span class="hljs-keyword">case</span> <span class="hljs-literal">nil</span>:
		<span class="hljs-keyword">case</span> <span class="hljs-type">error</span>:
			err = e
		<span class="hljs-keyword">default</span>:
			<span class="hljs-built_in">panic</span>(e) <span class="hljs-comment">// إعادة إطلاق الـ panic</span>
		}
	}()

	doStep1()
	doStep2()
	doStep3()
	doStep4()
	doStep5()

	<span class="hljs-keyword">return</span>
}

<span class="hljs-comment">// في الواقع، قد تكون نماذج دوال doStepN</span>
<span class="hljs-comment">// مختلفة. هنا، لكل واحدة منها،</span>
<span class="hljs-comment">// * panic بقيمة nil عند النجاح وعدم الحاجة إلى المتابعة.</span>
<span class="hljs-comment">// * panic بقيمة error عند الفشل وعدم الحاجة إلى المتابعة.</span>
<span class="hljs-comment">// * عدم إحداث panic للمتابعة.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doStepN</span><span class="hljs-params">()</span></span> {
	...
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-built_in">panic</span>(err)
	}
	...
	<span class="hljs-keyword">if</span> done {
		<span class="hljs-built_in">panic</span>(<span class="hljs-literal">nil</span>)
	}
}
</code></pre>
<p>الشيفرة أعلاه أقل إطناباً من الشيفرة التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doSomething</span><span class="hljs-params">()</span></span> (err <span class="hljs-type">error</span>) {
	shouldContinue, err := doStep1()
	<span class="hljs-keyword">if</span> !shouldContinue {
		<span class="hljs-keyword">return</span> err
	}
	shouldContinue, err = doStep2()
	<span class="hljs-keyword">if</span> !shouldContinue {
		<span class="hljs-keyword">return</span> err
	}
	shouldContinue, err = doStep3()
	<span class="hljs-keyword">if</span> !shouldContinue {
		<span class="hljs-keyword">return</span> err
	}
	shouldContinue, err = doStep4()
	<span class="hljs-keyword">if</span> !shouldContinue {
		<span class="hljs-keyword">return</span> err
	}
	shouldContinue, err = doStep5()
	<span class="hljs-keyword">if</span> !shouldContinue {
		<span class="hljs-keyword">return</span> err
	}

	<span class="hljs-keyword">return</span>
}

<span class="hljs-comment">// إذا لم تكن err مساوية لـ nil، فيجب أن تكون shouldContinue صحيحة.</span>
<span class="hljs-comment">// إذا كانت shouldContinue صحيحة، فقد تكون err مساوية لـ nil أو غير مساوية له.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doStepN</span><span class="hljs-params">()</span></span> (shouldContinue <span class="hljs-type">bool</span>, err <span class="hljs-type">error</span>) {
	...
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>, err
	}
	...
	<span class="hljs-keyword">if</span> done {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>
	}
	<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>مع ذلك، عادةً لا يُستحسن استخدام نمط panic/recover هذا. فهو أقل انسجاماً مع أسلوب Go وأقل كفاءة.</p>
<p>ولاحظ من فضلك أنه منذ Go 1.21، أصبح نداء <code>panic(nil)</code> <a href="https://github.com/golang/go/issues/25448">مكافئاً لـ <code>panic(new(runtime.PanicNilError))</code></a>. لذا ينبغي منذ Go 1.21 كتابة نداء الدالة المؤجَّل أعلاه على النحو التالي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doSomething</span><span class="hljs-params">()</span></span> (err <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">switch</span> e := <span class="hljs-built_in">recover</span>().(<span class="hljs-keyword">type</span>) {
		<span class="hljs-keyword">case</span> <span class="hljs-literal">nil</span>, *runtime.PanicNilError:
		<span class="hljs-keyword">case</span> <span class="hljs-type">error</span>:
			err = e
		<span class="hljs-keyword">default</span>:
			<span class="hljs-built_in">panic</span>(e) <span class="hljs-comment">// إعادة إطلاق الـ panic</span>
		}
	}()

	doStep1()
	...
}
</code></pre>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
