const s="nstd",n="apps-and-libs",a="nstd (مكتبة Go غير القياسية)",p=[{depth:2,id:"بعض-الأمثلة-على-استخدام-nstd",text:"بعض الأمثلة على استخدام nstd"}],t=`<p><code>nstd</code> وحدة go ذات حزمة واحدة توفّر بعض الأنواع والدوال المفقودة في المكتبة القياسية.</p>
<p>صفحة المشروع: <a href="https://github.com/go101/nstd">https://github.com/go101/nstd</a></p>
<p>صفحة التوثيق: <a href="https://docs.go101.org/std/pkg/go101.org/nstd.html">https://docs.go101.org/std/pkg/go101.org/nstd.html</a></p>
<p>مسار الوحدة: go101.org/nstd</p>
<p>تابع <a href="https://x.com/zigo_101">@zigo_101</a> للحصول على آخر أخبار <code>nstd</code> (وكل أنواع تفاصيل/حقائق/نصائح Go...).</p>
<h2 id="بعض-الأمثلة-على-استخدام-nstd">بعض الأمثلة على استخدام <code>nstd</code></h2>
<p>المثال 1:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;go101.org/nstd&quot;</span>
	<span class="hljs-string">&quot;log&quot;</span>
)

<span class="hljs-keyword">const</span> debug = <span class="hljs-literal">true</span>

<span class="hljs-keyword">const</span> foo = <span class="hljs-string">&quot;foo&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">debugPrint</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">if</span> debug {
		log.Print(s)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> bar = <span class="hljs-string">&quot;bar&quot;</span>
	_ = debug &amp;&amp; nstd.Logf(foo + <span class="hljs-string">&quot;:&quot;</span> + bar)
	<span class="hljs-comment">// إنه أنظف من</span>
	<span class="hljs-comment">//    if debug {</span>
	<span class="hljs-comment">//         log.Print(foo + &quot; &quot; + bar)</span>
	<span class="hljs-comment">//    }</span>
	<span class="hljs-comment">//</span>
	<span class="hljs-comment">// وهو أعلى أداءً من</span>
	<span class="hljs-comment">//    debugPrint(foo + &quot; &quot; + bar)</span>
	<span class="hljs-comment">// عندما تكون debug مساوية false.</span>
}
</code></pre>
<p>المثال 2:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;go101.org/nstd&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ExampleMutexAndWaitGroup</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">1000</span>
	<span class="hljs-keyword">var</span> n = <span class="hljs-number">0</span>
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		nstd.Printfln(<span class="hljs-string">&quot;n = %d&quot;</span>, n) <span class="hljs-comment">// سيطبع سطراً جديداً في النهاية</span>
		<span class="hljs-keyword">if</span> expected := N*<span class="hljs-number">7</span>; n != expected {
			nstd.Panicf(<span class="hljs-string">&quot;n (%d) != %d&quot;</span>, n, expected) <span class="hljs-comment">// panic مع تنسيق</span>
		}
	}()

	<span class="hljs-keyword">var</span> wg nstd.WaitGroup
	<span class="hljs-keyword">defer</span> wg.Wait()

	<span class="hljs-keyword">var</span> m nstd.Mutex
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> [<span class="hljs-number">1000</span>]<span class="hljs-keyword">struct</span>{}{} {
		<span class="hljs-comment">// تبدأ WaitGroup.Go عدة مهام.</span>
		wg.Go(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> m.Lock().Unlock() <span class="hljs-comment">// استدعِ Lock وUnlock بسلسلة</span>
			n += <span class="hljs-number">2</span>
		}, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> m.Lock().Unlock()
			n += <span class="hljs-number">1</span>
		})

		<span class="hljs-comment">// تبدأ WaitGroup.GoN مهمة واحدة عدة مرات.</span>
		wg.GoN(<span class="hljs-number">3</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> m.Lock().Unlock()
			n += <span class="hljs-number">1</span>
		})
	}

	<span class="hljs-comment">// تحرس Mutex.Do تنفيذ دالة.</span>
	m.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		n += N
	})
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	ExampleMutexAndWaitGroup()
}
</code></pre>
<p>المثال 3:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;go101.org/nstd&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	pInt := nstd.New(<span class="hljs-number">123</span>)
	nstd.Printfln(<span class="hljs-string">&quot;%T: %v&quot;</span>, pInt, *pInt) <span class="hljs-comment">// *int: 123</span>
	pBool := nstd.New(<span class="hljs-literal">true</span>)
	nstd.Printfln(<span class="hljs-string">&quot;%T: %v&quot;</span>, pBool, *pBool) <span class="hljs-comment">// *bool: true</span>

	nstd.Printfln(<span class="hljs-string">&quot;%v&quot;</span>, nstd.ZeroOf[<span class="hljs-type">int</span>]())  <span class="hljs-comment">// 0</span>
	nstd.Printfln(<span class="hljs-string">&quot;%v&quot;</span>, nstd.ZeroOf[<span class="hljs-type">bool</span>]()) <span class="hljs-comment">// false</span>

	nstd.Zero(pInt)
	nstd.Printfln(<span class="hljs-string">&quot;%v&quot;</span>, *pInt) <span class="hljs-comment">// 0</span>
	nstd.Zero(pBool)
	nstd.Printfln(<span class="hljs-string">&quot;%v&quot;</span>, *pBool) <span class="hljs-comment">// false</span>
}
</code></pre>
<p>المثال 4:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;go101.org/nstd&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> aCondition = <span class="hljs-literal">true</span>

	<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;Zig&quot;</span>: <span class="hljs-number">2016</span>}
	_ = aCondition &amp;&amp; nstd.HasEntry(m, <span class="hljs-string">&quot;Go&quot;</span>)
	<span class="hljs-comment">// وبذلك، لا حاجة لكتابته في سطرين:</span>
	<span class="hljs-comment">//     _, ok := m[&quot;Go&quot;]</span>
	<span class="hljs-comment">//     _ = aCondition &amp;&amp; ok</span>

	<span class="hljs-keyword">var</span> x any = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> n <span class="hljs-type">int</span>
	_ = aCondition &amp;&amp; nstd.TypeAssert(x, &amp;n)
	<span class="hljs-comment">// وبذلك، لا حاجة لكتابته في سطرين:</span>
	<span class="hljs-comment">//     n, ok := x.(int)</span>
	<span class="hljs-comment">//      _ = aCondition &amp;&amp; ok</span>
	nstd.Printfln(<span class="hljs-string">&quot;n = %v&quot;</span>, n) <span class="hljs-comment">// n = 123</span>
	_ = aCondition &amp;&amp; nstd.TypeAssert[<span class="hljs-type">int</span>](x, <span class="hljs-literal">nil</span>)
	_ = aCondition &amp;&amp; nstd.TypeAssert(x, (*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>))
}
</code></pre>
<p>المثال 5:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;reflect&quot;</span>
	<span class="hljs-string">&quot;go101.org/nstd&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n <span class="hljs-type">int</span> = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> x any = n

	nstd.Printfln(<span class="hljs-string">&quot;type of x: %s&quot;</span>, reflect.TypeOf(x)) <span class="hljs-comment">// type of x: int</span>
	nstd.Printfln(<span class="hljs-string">&quot;type of x: %s&quot;</span>, nstd.TypeOf(x))    <span class="hljs-comment">// type of x: interface {}</span>

	nstd.Printfln(<span class="hljs-string">&quot;type of x: %s&quot;</span>, reflect.ValueOf(x).Type()) <span class="hljs-comment">// type of x: int</span>
	nstd.Printfln(<span class="hljs-string">&quot;type of x: %s&quot;</span>, nstd.ValueOf(x).Type())    <span class="hljs-comment">// type of x: interface {}</span>
}
</code></pre>
`,l={slug:s,group:n,title:a,headings:p,html:t};export{l as default,n as group,p as headings,t as html,s as slug,a as title};
