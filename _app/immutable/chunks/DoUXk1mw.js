const s="5-bce",n="optimizations",a="BCE (إزالة فحص الحدود)",p=[{depth:2,id:"مثال-1",text:"مثال 1"},{depth:2,id:"مثال-2",text:"مثال 2"},{depth:2,id:"مثال-3",text:"مثال 3"},{depth:2,id:"مثال-4",text:"مثال 4"},{depth:2,id:"مثال-5",text:"مثال 5"},{depth:2,id:"أحيانا-يحتاج-المصرف-إلى-بعض-التلميحات-لإزالة-بعض-فحوص-الحدود",text:"أحياناً، يحتاج المصرِّف إلى بعض التلميحات لإزالة بعض فحوص الحدود"},{depth:2,id:"اكتب-شيفرة-صديقة-لـ-bce",text:"اكتب شيفرة صديقة لـ BCE"},{depth:2,id:"المصرف-القياسي-الرسمي-الحالي-لـ-go-يفشل-في-إزالة-بعض-فحوص-الحدود-غير-الضرورية",text:"المصرِّف القياسي الرسمي الحالي لـ Go يفشل في إزالة بعض فحوص الحدود غير الضرورية"}],l=`<p>Go لغة آمنة للذاكرة. ففي عمليات فهرسة عناصر المصفوفة/الشريحة/النص والعمليات الفرعية على الشرائح، سيتحقق وقت تشغيل Go مما إذا كانت الفهارس المعنية خارج النطاق أم لا. وإذا كان أحد الفهارس خارج النطاق، فسيُنشأ panic لمنع الفهرس غير الصالح من إحداث ضرر. ويسمى هذا فحص الحدود.</p>
<p>تجعل فحوص الحدود شيفرتنا تعمل بأمان، لكنها من ناحية أخرى تجعلها تعمل أبطأ قليلاً. وهذه مقايضة يجب أن تقبلها أي لغة آمنة.</p>
<p>منذ سلسلة أدوات Go v1.7، بدأ المصرِّف القياسي لـ Go يدعم BCE (إزالة فحص الحدود). ويستطيع BCE تجنّب بعض فحوص الحدود غير الضرورية، بحيث يستطيع المصرِّف القياسي لـ Go توليد برامج أكثر كفاءة.</p>
<p>وفيما يلي بعض الأمثلة التي توضّح الحالات التي يعمل فيها BCE والحالات التي لا يعمل فيها.</p>
<p>ويمكننا استخدام خيار المصرِّف <code>-d=ssa/check_bce</code> لإظهار أسطر الشيفرة التي تحتاج إلى فحوص حدود.</p>
<h2 id="مثال-1">مثال 1</h2>
<p>مثال بسيط:</p>
<pre><code class="language-go"><span class="hljs-comment">// example1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1a</span><span class="hljs-params">(s []<span class="hljs-keyword">struct</span>{}, index <span class="hljs-type">int</span>)</span></span> {
	_ = s[index] <span class="hljs-comment">// السطر 5: وُجد IsInBounds</span>
	_ = s[index]
	_ = s[index:]
	_ = s[:index+<span class="hljs-number">1</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1b</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>, index <span class="hljs-type">int</span>)</span></span> {
	s[index<span class="hljs-number">-1</span>] = <span class="hljs-string">&#x27;a&#x27;</span> <span class="hljs-comment">// السطر 12: وُجد IsInBounds</span>
	_ = s[:index]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1c</span><span class="hljs-params">(a [5]<span class="hljs-type">int</span>)</span></span> {
	_ = a[<span class="hljs-number">0</span>]
	_ = a[<span class="hljs-number">4</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1d</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(s) &gt; <span class="hljs-number">2</span> {
	    _, _, _ = s[<span class="hljs-number">0</span>], s[<span class="hljs-number">1</span>], s[<span class="hljs-number">2</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1g</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	middle := <span class="hljs-built_in">len</span>(s) / <span class="hljs-number">2</span>
	_ = s[:middle]
	_ = s[middle:]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>لنشغّله مع خيار المصرِّف <code>-d=ssa/check_bce</code>:</p>
<pre><code>$ go run -gcflags=&quot;-d=ssa/check_bce&quot; example1.go
./example1.go:5:7: Found IsInBounds
./example1.go:12:3: Found IsInBounds
</code></pre>
<p>تُظهر المخرجات أن سطري شيفرة فقط يحتاجان إلى فحوص حدود في شيفرة المثال أعلاه.</p>
<p>لاحظ أن: سلاسل أدوات Go بإصدارات أقل من 1.21 فشلت في إزالة فحوص الحدود في الدالة <code>f1g</code>.</p>
<p>ولاحظ أنه حتى الآن (سلسلة أدوات Go v1.24.n)، لا يفحص المصرِّف القياسي الرسمي BCE لعملية في دالة عامة إذا كانت العملية تتضمن وسائط نوع ولم تُجسَّد الدالة العامة قط. مثلاً، لن يُبلّغ الأمر <code>go run -gcflags=-d=ssa/check_bce bar.go</code> عن أي شيء.</p>
<pre><code class="language-go"><span class="hljs-comment">// bar.go</span>
<span class="hljs-keyword">package</span> bar

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(s []E)</span></span> {
	_ = s[<span class="hljs-number">0</span>] <span class="hljs-comment">// السطر 5</span>
	_ = s[<span class="hljs-number">1</span>] <span class="hljs-comment">// السطر 6</span>
	_ = s[<span class="hljs-number">2</span>] <span class="hljs-comment">// السطر 7</span>
}

<span class="hljs-comment">// var _ = foo[bool]</span>
</code></pre>
<p>ومع ذلك، إذا فُعّل سطر تعريف المتغير، فسيُبلّغ المصرِّف عن:</p>
<pre><code>./bar.go:5:7: Found IsInBounds
./bar.go:6:7: Found IsInBounds
./bar.go:7:7: Found IsInBounds
./bar.go:4:6: Found IsInBounds
</code></pre>
<h2 id="مثال-2">مثال 2</h2>
<p>تُزال جميع فحوص الحدود في عمليات فهرسة عناصر الشريحة والعمليات الفرعية على الشرائح الموضحة في المثال التالي.</p>
<pre><code class="language-go"><span class="hljs-comment">// example2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2a</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> s {
		_ = s[i]
		_ = s[i:<span class="hljs-built_in">len</span>(s)]
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2b</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {
		_ = s[i]
		_ = s[i:<span class="hljs-built_in">len</span>(s)]
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2c</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">1</span>; i &gt;= <span class="hljs-number">0</span>; i-- {
		_ = s[i]
		_ = s[i:<span class="hljs-built_in">len</span>(s)]
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2d</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-built_in">len</span>(s); i &gt; <span class="hljs-number">0</span>; {
		i--
		_ = s[i]
		_ = s[i:<span class="hljs-built_in">len</span>(s)]
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2e</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">1</span>; i += <span class="hljs-number">2</span> {
		_ = s[i]
		_ = s[i:<span class="hljs-built_in">len</span>(s)]
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>إذا شغّلناه، سنجد أنه لا يُطبع أي شيء. نعم، المصرِّف القياسي الرسمي لـ Go ذكي جداً بحيث يجد أن جميع فحوص الحدود يمكن إزالتها في شيفرة المثال أعلاه.</p>
<pre><code>$ go run -gcflags=&quot;-d=ssa/check_bce&quot; example2.go
</code></pre>
<p>ملاحظة: قبل الإصدار 1.24، فشل المصرِّف القياسي لـ Go في إزالة فحوص الحدود في الحلقتين التاليتين.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2g</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">1</span>; i &gt;= <span class="hljs-number">0</span>; i-- {
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2h</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt;= <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">1</span>; i++ {
		_ = s[:i+<span class="hljs-number">1</span>]
	}
}
</code></pre>
<h2 id="مثال-3">مثال 3</h2>
<p>ينبغي أن نحاول تقييم عملية فهرسة العنصر أو العملية الفرعية على الشريحة ذات أكبر فهرس في أقرب وقت ممكن لتقليل عدد فحوص الحدود.</p>
<p>في المثال التالي، إذا قُيّم التعبير <code>s[3]</code> دون حدوث panic، فيمكن إزالة فحوص الحدود الخاصة بـ <code>s[0]</code> و<code>s[1]</code> و<code>s[2]</code>.</p>
<pre><code class="language-go"><span class="hljs-comment">// example3.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3a</span><span class="hljs-params">(s []<span class="hljs-type">int32</span>)</span></span> <span class="hljs-type">int32</span> {
	<span class="hljs-keyword">return</span> s[<span class="hljs-number">0</span>] | <span class="hljs-comment">// وُجد IsInBounds (السطر 5)</span>
		s[<span class="hljs-number">1</span>] | <span class="hljs-comment">// وُجد IsInBounds</span>
		s[<span class="hljs-number">2</span>] | <span class="hljs-comment">// وُجد IsInBounds</span>
		s[<span class="hljs-number">3</span>]   <span class="hljs-comment">// وُجد IsInBounds</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3b</span><span class="hljs-params">(s []<span class="hljs-type">int32</span>)</span></span> <span class="hljs-type">int32</span> {
	<span class="hljs-keyword">return</span> s[<span class="hljs-number">3</span>] | <span class="hljs-comment">// وُجد IsInBounds (السطر 12)</span>
		s[<span class="hljs-number">0</span>] |
		s[<span class="hljs-number">1</span>] |
		s[<span class="hljs-number">2</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
}
</code></pre>
<p>نشغّله، فنحصل على:</p>
<pre><code>./example3.go:5:10: Found IsInBounds
./example3.go:6:4: Found IsInBounds
./example3.go:7:4: Found IsInBounds
./example3.go:8:4: Found IsInBounds
./example3.go:12:10: Found IsInBounds
</code></pre>
<p>من المخرجات، نعلم أن في الدالة <code>f3a</code> أربعة فحوص حدود، لكن في الدالة <code>f3b</code> فحصاً واحداً فقط.</p>
<h2 id="مثال-4">مثال 4</h2>
<p>منذ سلسلة أدوات Go v1.19، أُزيل فحص الحدود في الدالة <code>f5a</code> بنجاح،</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5a</span><span class="hljs-params">(isa []<span class="hljs-type">int</span>, isb []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(isa) &gt; <span class="hljs-number">0xFFF</span> {
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> isb {
			_ = isa[n &amp; <span class="hljs-number">0xFFF</span>]
		}
	}
}
</code></pre>
<p>ومع ذلك، قبل سلسلة أدوات Go v1.19، لم يكن الفحص يُزال. وكانت المصرِّفات قبل الإصدار 1.19 تحتاج إلى تلميح لإزالته، كما هو موضح في الدالة <code>f5b</code>:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5b</span><span class="hljs-params">(isa []<span class="hljs-type">int</span>, isb []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(isa) &gt; <span class="hljs-number">0xFFF</span> {
		<span class="hljs-comment">// تلميح ناجح (لمصرِّفات v1.18 وما قبلها)</span>
		isa = isa[:<span class="hljs-number">0xFFF</span>+<span class="hljs-number">1</span>]
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> isb {
			_ = isa[n &amp; <span class="hljs-number">0xFFF</span>] <span class="hljs-comment">// أُزيل فحص الحدود!</span>
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5c</span><span class="hljs-params">(isa []<span class="hljs-type">int</span>, isb []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(isa) &gt; <span class="hljs-number">0xFFF</span> {
		<span class="hljs-comment">// تلميح غير فعّال (لمصرِّفات v1.18 وما قبلها)</span>
		_ = isa[:<span class="hljs-number">0xFFF</span>+<span class="hljs-number">1</span>]
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> isb {
			_ = isa[n &amp; <span class="hljs-number">0xFFF</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f5d</span><span class="hljs-params">(isa []<span class="hljs-type">int</span>, isb []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(isa) &gt; <span class="hljs-number">0xFFF</span> {
		<span class="hljs-comment">// تلميح غير فعّال (لمصرِّفات v1.18 وما قبلها)</span>
		_ = isa[<span class="hljs-number">0xFFF</span>]
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> isb {
			_ = isa[n &amp; <span class="hljs-number">0xFFF</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		}
	}
}
</code></pre>
<p>يعرض القسم التالي حالات أخرى تحتاج إلى تلميحات المصرِّف لتجنّب بعض فحوص الحدود غير الضرورية.</p>
<h2 id="مثال-5">مثال 5</h2>
<p>قبل سلسلة أدوات Go v1.24، كانت هناك بعض فحوص الحدود غير الضرورية في الشيفرة التالية:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fz</span><span class="hljs-params">(s, x, y []<span class="hljs-type">byte</span>)</span></span> {
	n := <span class="hljs-built_in">copy</span>(s, x)
	<span class="hljs-built_in">copy</span>(s[n:], y) <span class="hljs-comment">// وُجد IsSliceInBounds (1.24-)</span>
	_ = x[n:]      <span class="hljs-comment">// وُجد IsSliceInBounds (1.24-)</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fy</span><span class="hljs-params">(a, b []<span class="hljs-type">byte</span>)</span></span> {
    <span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> min(<span class="hljs-built_in">len</span>(a), <span class="hljs-built_in">len</span>(b)) {
        _ = a[i] <span class="hljs-comment">// وُجد IsInBounds (1.24-)</span>
        _ = b[i] <span class="hljs-comment">// وُجد IsInBounds (1.24-)</span>
    }
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fx</span><span class="hljs-params">(a [256]<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">128</span>; i++ {
		_ = a[<span class="hljs-number">2</span>*i] <span class="hljs-comment">// وُجد IsInBounds (1.24-)</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4a</span><span class="hljs-params">(is []<span class="hljs-type">int</span>, bs []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(is) &gt;= <span class="hljs-number">256</span> {
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> bs {
			_ = is[n] <span class="hljs-comment">// وُجد IsInBounds (1.24-)</span>
		}
	}
}
</code></pre>
<p>ومنذ الإصدار 1.24، أُزيلت جميعها.</p>
<p>وقبل الإصدار 1.24، كان علينا إضافة سطر تلميح لإزالة فحص الحدود في الدالة <code>f4a</code>:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4a</span><span class="hljs-params">(is []<span class="hljs-type">int</span>, bs []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(is) &gt;= <span class="hljs-number">256</span> {
		is = is[:<span class="hljs-number">256</span>] <span class="hljs-comment">// تلميح ناجح</span>
		<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> bs {
			_ = is[n] <span class="hljs-comment">// أُزيل فحص الحدود!</span>
		}
	}
}
</code></pre>
<p>ومنذ الإصدار 1.24، أصبح سطر التلميح غير ضروري.</p>
<h2 id="أحيانا-يحتاج-المصرف-إلى-بعض-التلميحات-لإزالة-بعض-فحوص-الحدود">أحياناً، يحتاج المصرِّف إلى بعض التلميحات لإزالة بعض فحوص الحدود</h2>
<p>لا يزال المصرِّف القياسي الرسمي لـ Go غير ذكي بما يكفي لإزالة جميع فحوص الحدود غير الضرورية. وأحياناً، يحتاج المصرِّف إلى إعطائه بعض التلميحات لإزالة بعض فحوص الحدود.</p>
<p>في المثال التالي، بإضافة كتلة شيفرة <code>if</code> زائدة في الدالة <code>NumSameBytes_2</code>، تُزال جميع فحوص الحدود في الحلقة.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> T = <span class="hljs-type">string</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NumSameBytes_1</span><span class="hljs-params">(x, y T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &gt; <span class="hljs-built_in">len</span>(y) {
		x, y = y, x
	}
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(x); i++ {
		<span class="hljs-keyword">if</span> x[i] !=
			y[i] { <span class="hljs-comment">// وُجد IsInBounds</span>
			<span class="hljs-keyword">return</span> i
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NumSameBytes_2</span><span class="hljs-params">(x, y T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &gt; <span class="hljs-built_in">len</span>(y) {
		x, y = y, x
	}

	<span class="hljs-comment">// تلميح ناجح</span>
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &gt; <span class="hljs-built_in">len</span>(y) {
		<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;unreachable&quot;</span>)
	}

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(x); i++ {
		<span class="hljs-keyword">if</span> x[i] != y[i] { <span class="hljs-comment">// أُزيل فحص الحدود!</span>
			<span class="hljs-keyword">return</span> i
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x)
}
</code></pre>
<p>يعمل التلميح أعلاه عندما يكون <code>T</code> نوع نص أو نوع شريحة، بينما يعمل كل من التلميحين التاليين لحالة واحدة فقط (اعتباراً من سلسلة أدوات Go v1.24.n).</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NumSameBytes_3</span><span class="hljs-params">(x, y T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &gt; <span class="hljs-built_in">len</span>(y) {
		x, y = y, x
	}

	y = y[:<span class="hljs-built_in">len</span>(x)] <span class="hljs-comment">// تلميح، يعمل فقط إذا كان T نوع شريحة</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(x); i++ {
		<span class="hljs-keyword">if</span> x[i] != y[i] {
			<span class="hljs-keyword">return</span> i
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NumSameBytes_4</span><span class="hljs-params">(x, y T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(x) &gt; <span class="hljs-built_in">len</span>(y) {
		x, y = y, x
	}

	_ = y[:<span class="hljs-built_in">len</span>(x)] <span class="hljs-comment">// تلميح، يعمل فقط إذا كان T نوع نص</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(x); i++ {
		<span class="hljs-keyword">if</span> x[i] != y[i] {
			<span class="hljs-keyword">return</span> i
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x)
}
</code></pre>
<p>لاحظ أن الإصدارات المستقبلية من المصرِّف القياسي الرسمي لـ Go ستصبح أذكى بحيث تصبح التلميحات أعلاه غير ضرورية لاحقاً.</p>
<h2 id="اكتب-شيفرة-صديقة-لـ-bce">اكتب شيفرة صديقة لـ BCE</h2>
<p>في المثال التالي، تُجري الدالتان <code>f7b</code> و<code>f7c</code> ثلاثة فحوص حدود أقل من <code>f7a</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f7a</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>, i <span class="hljs-type">int</span>)</span></span> {
	_ = s[i+<span class="hljs-number">3</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
	_ = s[i+<span class="hljs-number">2</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
	_ = s[i+<span class="hljs-number">1</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
	_ = s[i]   <span class="hljs-comment">// وُجد IsInBounds</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f7b</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>, i <span class="hljs-type">int</span>)</span></span> {
	s = s[i:i+<span class="hljs-number">4</span>] <span class="hljs-comment">// وُجد IsSliceInBounds</span>
	_ = s[<span class="hljs-number">3</span>]
	_ = s[<span class="hljs-number">2</span>]
	_ = s[<span class="hljs-number">1</span>]
	_ = s[<span class="hljs-number">0</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f7c</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>, i <span class="hljs-type">int</span>)</span></span> {
	s = s[i:i+<span class="hljs-number">4</span>:i+<span class="hljs-number">4</span>] <span class="hljs-comment">// وُجد IsSliceInBounds</span>
	_ = s[<span class="hljs-number">3</span>]
	_ = s[<span class="hljs-number">2</span>]
	_ = s[<span class="hljs-number">1</span>]
	_ = s[<span class="hljs-number">0</span>]
}
</code></pre>
<p>ومع ذلك، لاحظ أنه قد توجد <a href="/category/optimizations#specify-capacity">بعض العوامل الأخرى</a> التي تؤثر في أداء البرنامج. وعلى جهازي (Intel i5-4210U CPU @ 1.70GHz، Linux/amd64)، فإن الدالة <code>f7b</code> هي الأقل أداءً فعلاً بين الدوال الثلاث أعلاه.</p>
<pre><code class="language-go">Benchmark_f7a<span class="hljs-number">-4</span>  <span class="hljs-number">3861</span> ns/op
Benchmark_f7b<span class="hljs-number">-4</span>  <span class="hljs-number">4223</span> ns/op
Benchmark_f7c<span class="hljs-number">-4</span>  <span class="hljs-number">3477</span> ns/op
</code></pre>
<p>عملياً، يُستحسن استخدام صيغة الشريحة الفرعية ثلاثية الفهارس (<code>f7c</code>).</p>
<p>في المثال التالي، تُظهر نتائج قياس الأداء أن</p>
<ul>
<li>الدالة f8z هي الأعلى أداءً (كما هو متوقع)</li>
<li>لكن الدالة f8y تضاهي الدالة f8x في الأداء (وهو أمر غير متوقع).</li>
</ul>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f8x</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">var</span> n = <span class="hljs-built_in">len</span>(s)
	s = s[:n]
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt;= n - <span class="hljs-number">4</span>; i += <span class="hljs-number">4</span> {
		_ = s[i+<span class="hljs-number">3</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s[i+<span class="hljs-number">2</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s[i+<span class="hljs-number">1</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s[i]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f8y</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt;= <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">4</span>; i += <span class="hljs-number">4</span> {
		s2 := s[i:]
		_ = s2[<span class="hljs-number">3</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s2[<span class="hljs-number">2</span>]
		_ = s2[<span class="hljs-number">1</span>]
		_ = s2[<span class="hljs-number">0</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f8z</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; <span class="hljs-built_in">len</span>(s) &gt;= <span class="hljs-number">4</span>; i += <span class="hljs-number">4</span> {
		_ = s[<span class="hljs-number">3</span>]
		_ = s[<span class="hljs-number">2</span>]
		_ = s[<span class="hljs-number">1</span>]
		_ = s[<span class="hljs-number">0</span>]
		s = s[<span class="hljs-number">4</span>:]
	}
}
</code></pre>
<p>في الواقع، تُظهر نتائج قياس الأداء أيضاً أن الدالة <code>f8y3</code> التالية تضاهي الدالة <code>f8z</code> في الأداء، وأن أداء الدالة <code>f8y2</code> يوازي أداء الدالة <code>f8y</code>. لذا يُستحسن عملياً استخدام صيغ الشريحة الفرعية ثلاثية الفهارس في مثل هذه الحالات.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f8y2</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">3</span>; i += <span class="hljs-number">4</span> {
		s2 := s[i:i+<span class="hljs-number">4</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s2[<span class="hljs-number">3</span>]
		_ = s2[<span class="hljs-number">2</span>]
		_ = s2[<span class="hljs-number">1</span>]
		_ = s2[<span class="hljs-number">0</span>]
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f8y3</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s) - <span class="hljs-number">3</span>; i += <span class="hljs-number">4</span> {
		s2 := s[i:i+<span class="hljs-number">4</span>:i+<span class="hljs-number">4</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s2[<span class="hljs-number">3</span>]
		_ = s2[<span class="hljs-number">2</span>]
		_ = s2[<span class="hljs-number">1</span>]
		_ = s2[<span class="hljs-number">0</span>]
	}
}
</code></pre>
<p>في المثال التالي، لا توجد فحوص حدود في الدالتين <code>f9b</code> و<code>f9c</code>، لكن يوجد فحص واحد في الدالة <code>f9a</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f9a</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	buf := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, n+<span class="hljs-number">1</span>)
	k := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt;= n; i++ {
		buf[i] = k <span class="hljs-comment">// وُجد IsInBounds</span>
		k++
	}
	<span class="hljs-keyword">return</span> buf
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f9b</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	buf := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, n+<span class="hljs-number">1</span>)
	k := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(buf); i++ {
		buf[i] = k
		k++
	}
	<span class="hljs-keyword">return</span> buf
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f9c</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	buf := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, n+<span class="hljs-number">1</span>)
	k := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; n+<span class="hljs-number">1</span>; i++ {
		buf[i] = k
		k++
	}
	<span class="hljs-keyword">return</span> buf
}
</code></pre>
<p>في الشيفرة التالية، الدالة <code>f6b</code> أعلى أداءً من <code>f6a</code>، لكن كلتيهما أقل أداءً بكثير من <code>f6c</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">const</span> N = <span class="hljs-number">3</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f6a</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s)-(N<span class="hljs-number">-1</span>); i += N {
		_ = s[i+N<span class="hljs-number">-1</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f6b</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := N<span class="hljs-number">-1</span>; i &lt; <span class="hljs-built_in">len</span>(s); i += N {
		_ = s[i] <span class="hljs-comment">// وُجد IsInBounds</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f6c</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-type">uint</span>(N<span class="hljs-number">-1</span>); i &lt; <span class="hljs-type">uint</span>(<span class="hljs-built_in">len</span>(s)); i += N {
		_ = s[i]
	}
}
</code></pre>
<p>كثيراً ما تكون الشرائح العامة (على مستوى الحزمة) غير صديقة لـ BCE، لذا ينبغي أن نحاول إسنادها إلى شرائح محلية لإزالة بعض فحوص الحدود غير الضرورية. مثلاً، في الشيفرة التالية، تُجري الدالة <code>fa0</code> فحص حدود واحداً أكثر من الدالتين <code>fa1</code> و<code>fa2</code>، لذا فإن نداءي الدالتين <code>fa1()</code> و<code>fa2(s)</code> أعلى أداءً من <code>fa0()</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> s = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">5</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa0</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> s {
		s[i] = i <span class="hljs-comment">// وُجد IsInBounds</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa1</span><span class="hljs-params">()</span></span> {
	s := s
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> s {
		s[i] = i
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa2</span><span class="hljs-params">(x []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> x {
		x[i] = i
	}
}
</code></pre>
<p>كثيراً ما تكون المصفوفات أكثر ملاءمة لـ BCE من الشرائح. في الشيفرة التالية، لا تحتاج دالتا نسخة المصفوفة (<code>fb2</code> و<code>fc2</code>) إلى فحوص حدود.</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> s = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">256</span>)
<span class="hljs-keyword">var</span> a = [<span class="hljs-number">256</span>]<span class="hljs-type">int</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fb1</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
    <span class="hljs-keyword">return</span> s[<span class="hljs-number">100</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fb2</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
    <span class="hljs-keyword">return</span> a[<span class="hljs-number">100</span>]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fc1</span><span class="hljs-params">(n <span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">int</span> {
    <span class="hljs-keyword">return</span> s[n] <span class="hljs-comment">// وُجد IsInBounds</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fc2</span><span class="hljs-params">(n <span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">int</span> {
    <span class="hljs-keyword">return</span> a[n]
}
</code></pre>
<p>قبل سلسلة أدوات Go v1.24، كانت الدالة <code>f0b</code> في الشيفرة التالية أعلى أداءً بكثير من <code>f0a</code>، لأن في الدالة <code>f0a</code> بعض فحوص الحدود غير الضرورية. ومنذ سلسلة أدوات Go v1.24، أُزيلت جميع فحوص الحدود غير الضرورية في الدالة <code>f0a</code>، فتحسّن أداء الدالة <code>f0a</code> كثيراً (رغم أنها لا تزال أبطأ قليلاً من <code>f0b</code>).</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f0a</span><span class="hljs-params">(x [16]<span class="hljs-type">byte</span>)</span></span> (r [<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>){
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">4</span>; i++ {
		r[i] =
			x[i*<span class="hljs-number">4</span>+<span class="hljs-number">3</span>] ^
			x[i*<span class="hljs-number">4</span>+<span class="hljs-number">2</span>] ^
			x[i*<span class="hljs-number">4</span>+<span class="hljs-number">1</span>] ^
			x[i*<span class="hljs-number">4</span>]
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f0b</span><span class="hljs-params">(x [16]<span class="hljs-type">byte</span>)</span></span> (r [<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>){
	r[<span class="hljs-number">0</span>] = x[<span class="hljs-number">3</span>] ^ x[<span class="hljs-number">2</span>] ^ x[<span class="hljs-number">1</span>] ^ x[<span class="hljs-number">0</span>]
	r[<span class="hljs-number">1</span>] = x[<span class="hljs-number">7</span>] ^ x[<span class="hljs-number">6</span>] ^ x[<span class="hljs-number">5</span>] ^ x[<span class="hljs-number">4</span>]
	r[<span class="hljs-number">2</span>] = x[<span class="hljs-number">11</span>] ^ x[<span class="hljs-number">10</span>] ^ x[<span class="hljs-number">9</span>] ^ x[<span class="hljs-number">8</span>]
	r[<span class="hljs-number">3</span>] = x[<span class="hljs-number">15</span>] ^ x[<span class="hljs-number">14</span>] ^ x[<span class="hljs-number">13</span>] ^ x[<span class="hljs-number">12</span>]
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>لاحظ أن الإصدارات المستقبلية من المصرِّف القياسي الرسمي لـ Go ستصبح أذكى بحيث قد تصبح شيفرة أكثر غير صديقة لـ BCE صديقة له لاحقاً.</p>
<h2 id="المصرف-القياسي-الرسمي-الحالي-لـ-go-يفشل-في-إزالة-بعض-فحوص-الحدود-غير-الضرورية">المصرِّف القياسي الرسمي الحالي لـ Go يفشل في إزالة بعض فحوص الحدود غير الضرورية</h2>
<p>اعتباراً من سلسلة أدوات Go v1.24.n، لا يزيل المصرِّف القياسي الرسمي لـ Go فحوص الحدود غير الضرورية التالية.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fd</span><span class="hljs-params">(data []<span class="hljs-type">int</span>, check <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> k = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> data {
		<span class="hljs-keyword">if</span> check(v) {
			data[k] = v <span class="hljs-comment">// وُجد IsInBounds</span>
			k++
		}
	}
	<span class="hljs-keyword">return</span> data[:k] <span class="hljs-comment">// وُجد IsSliceInBounds</span>
}

<span class="hljs-comment">// بالنسبة إلى فحص الحدود الوحيد في الدالة التالية،</span>
<span class="hljs-comment">// * إذا كان N == 1، فسيُزال دائماً.</span>
<span class="hljs-comment">// * إذا كان N قوة للعدد 2، فتستطيع سلسلة أدوات Go 1.19+ إزالته.</span>
<span class="hljs-comment">// * في الحالات الأخرى، تفشل سلسلة أدوات Go في إزالته.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fe</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">const</span> N = <span class="hljs-number">3</span>
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(s) &gt;= N {
		r := <span class="hljs-built_in">len</span>(s) % N
		_ = s[r] <span class="hljs-comment">// وُجد IsInBounds</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ff</span><span class="hljs-params">(s []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {
		_ = s[i/<span class="hljs-number">2</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
		_ = s[i/<span class="hljs-number">3</span>] <span class="hljs-comment">// وُجد IsInBounds</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fg</span><span class="hljs-params">(src, dst []<span class="hljs-type">byte</span>)</span></span> {
	dst = dst[:<span class="hljs-built_in">len</span>(src)]
	<span class="hljs-keyword">for</span> <span class="hljs-built_in">len</span>(src) &gt;= <span class="hljs-number">4</span> {
		dst[<span class="hljs-number">1</span>] = <span class="hljs-comment">// وُجد IsInBounds</span>
			src[<span class="hljs-number">0</span>]
		dst[<span class="hljs-number">0</span>] = src[<span class="hljs-number">1</span>]
		src = src[<span class="hljs-number">4</span>:]
		dst = dst[<span class="hljs-number">4</span>:] <span class="hljs-comment">// وُجد IsSliceInBounds</span>
	}
}
</code></pre>
<p>ستصبح الإصدارات المستقبلية من المصرِّف القياسي الرسمي لـ Go أذكى بحيث تُزال فحوص الحدود غير الضرورية أعلاه لاحقاً.</p>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
