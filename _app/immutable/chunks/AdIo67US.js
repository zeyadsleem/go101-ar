const s="make-dirty-byte-slices",n="q-and-a",a="كيف تنشئ شريحة بايتات بشكل غير نظيف (دون تصفير عناصر بايتاتها)؟",p=[],t=`<p>قبل Go 1.21، لا توجد طريقة لتحقيق ذلك، حتى بالطرق unsafe.</p>
<p>منذ Go 1.21، يستدعي تنفيذ <code>strings.Builder.Grow</code> دالة داخلية <code>bytealg.MakeNoZero</code> بدلاً من الدالة المضمّنة <code>make</code> التي كان التنفيذ القديم يستدعيها. في معظم الحالات، ستُصفّر الدالة المضمّنة <code>make</code> عناصر الشريحة الناتجة، لذا غالباً ما تكون أبطأ نسبياً.</p>
<p>مع تنفيذ 1.21+، أصبح لدينا الآن فرصة لإنشاء شرائح بايتات دون تهيئة عناصرها إلى الصفر (مع أن تحقيق هذه الوظيفة يتطلب استخدام دوال <code>unsafe</code>).</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;strings&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MakeDirtyByteSlice</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">var</span> b strings.Builder
	b.Grow(n)
	<span class="hljs-keyword">var</span> p = unsafe.StringData(b.String())
	<span class="hljs-keyword">return</span> unsafe.Slice(p, n)
}
</code></pre>
<p>لكن، لسبب غير معروف (يُرجَّح أنه متعلق بتنفيذ المصرِّف/وقت التشغيل الرسمي)، تُظهر نتائج قياس الأداء أن الدالة ليست بالسرعة المتوقعة عندما لا يكون طول شريحة البايتات المنشأة كبيراً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> ttt

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;strings&quot;</span>
	<span class="hljs-string">&quot;testing&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-keyword">const</span> Len = <span class="hljs-number">20000</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">init</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;=============== Len =&quot;</span>, Len)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MakeDirtyByteSlice</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">var</span> b strings.Builder
	b.Grow(n)
	<span class="hljs-keyword">var</span> p = unsafe.StringData(b.String())
	<span class="hljs-keyword">return</span> unsafe.Slice(p, n)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_MakeDirtyByteSlice</span><span class="hljs-params">(tb *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> tb.N {
		r = MakeDirtyByteSlice(Len)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_make</span><span class="hljs-params">(tb *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> tb.N {
		r = <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, Len)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MakeByteSlice</span><span class="hljs-params">(initialValues ...[]<span class="hljs-type">byte</span>)</span></span> []<span class="hljs-type">byte</span> {
	n := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> initialValues {
		n += <span class="hljs-built_in">len</span>(initialValues[i])
	}
	n, r := <span class="hljs-number">0</span>, MakeDirtyByteSlice(n)
	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> initialValues {
		n += <span class="hljs-built_in">copy</span>(r[n:], s)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-keyword">const</span> N = Len / <span class="hljs-number">4</span>

<span class="hljs-keyword">var</span> x = []<span class="hljs-type">byte</span>(strings.Repeat(<span class="hljs-string">&quot;x&quot;</span>, N))
<span class="hljs-keyword">var</span> y = []<span class="hljs-type">byte</span>(strings.Repeat(<span class="hljs-string">&quot;y&quot;</span>, N))
<span class="hljs-keyword">var</span> z = []<span class="hljs-type">byte</span>(strings.Repeat(<span class="hljs-string">&quot;z&quot;</span>, N))
<span class="hljs-keyword">var</span> w = []<span class="hljs-type">byte</span>(strings.Repeat(<span class="hljs-string">&quot;z&quot;</span>, N))
<span class="hljs-keyword">var</span> r []<span class="hljs-type">byte</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_MakeByteSlice</span><span class="hljs-params">(tb *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> tb.N {
		r = MakeByteSlice(x, y, z, w)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_make_append</span><span class="hljs-params">(tb *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> tb.N {
		r = <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">0</span>, Len)
		r = <span class="hljs-built_in">append</span>(r, x...)
		r = <span class="hljs-built_in">append</span>(r, y...)
		r = <span class="hljs-built_in">append</span>(r, z...)
		r = <span class="hljs-built_in">append</span>(r, w...)
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>
$ gotv . test -bench=. -benchmem
[Run]: $HOME/.cache/gotv/tag_go1.23rc1/bin/go test -bench=. -benchmem
=============== Len = 4000
goos: linux
goarch: amd64
pkg: example.com
cpu: Intel(R) Core(TM) i5-4210U CPU @ 1.70GHz
Benchmark_MakeDirtyByteSlice-4   	 1752531	       669.5 ns/op	    4096 B/op	       1 allocs/op
Benchmark_make-4                 	 1268131	       940.3 ns/op	    4096 B/op	       1 allocs/op
Benchmark_MakeByteSlice-4        	  913239	      1119 ns/op	    4096 B/op	       1 allocs/op
Benchmark_make_append-4          	 1142342	      1046 ns/op	    4096 B/op	       1 allocs/op

$ gotv . test -bench=. -benchmem
[Run]: $HOME/.cache/gotv/tag_go1.23rc1/bin/go test -bench=. -benchmem
=============== Len = 20000
goos: linux
goarch: amd64
pkg: example.com
cpu: Intel(R) Core(TM) i5-4210U CPU @ 1.70GHz
Benchmark_MakeDirtyByteSlice-4   	  628150	      1863 ns/op	   20480 B/op	       1 allocs/op
Benchmark_make-4                 	  320997	      3404 ns/op	   20480 B/op	       1 allocs/op
Benchmark_MakeByteSlice-4        	  262684	      4213 ns/op	   20480 B/op	       1 allocs/op
Benchmark_make_append-4          	  246081	      4525 ns/op	   20480 B/op	       1 allocs/op
</code></pre>
`,l={slug:s,group:n,title:a,headings:p,html:t};export{l as default,n as group,p as headings,t as html,s as slug,a as title};
