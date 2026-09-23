const s="2022-08-22-some-undocumented-changes-in-go-1.18-and-1.19",n="blog",a="بعض التغييرات غير الموثّقة في Go 1.18 و1.19",p=[{depth:2,id:"gotv",text:"GoTV"},{depth:2,id:"توضيح-تعريف-مصطلح-شريحة-البايتات-slice-of-bytes",text:"توضيح تعريف مصطلح شريحة البايتات (slice of bytes)"},{depth:2,id:"تفصيل-دقيق-في-تعريفات-الثوابت-المحلية",text:"تفصيل دقيق في تعريفات الثوابت المحلية"},{depth:2,id:"إصلاح-خطأ-طويل-الأمد-متعلق-بالأسماء-المستعارة-للأنواع",text:"إصلاح خطأ طويل الأمد متعلق بالأسماء المستعارة للأنواع"},{depth:2,id:"عودة-مصطلح-النوع-المسمى-إلى-مواصفة-go",text:"عودة مصطلح النوع المسمّى إلى مواصفة Go"},{depth:2,id:"قد-تلغي-إشارات-goexit-حالات-panic-التي-حدثت-بالفعل-القابلة-للاستعادة",text:"قد تُلغي إشارات Goexit حالات panic التي حدثت بالفعل (القابلة للاستعادة)"},{depth:2,id:"المزيد-من-التغييرات-الصغيرة-في-المصرف-ووقت-التشغيل",text:"المزيد من التغييرات الصغيرة في المصرِّف ووقت التشغيل"}],o=`<p>عند إصدار نسخة جديدة من Go، تُدرَج التغييرات في هذه النسخة عادةً في ملاحظات الإصدار الخاص بها. لكن تغيب أحياناً بعض التغييرات عن ملاحظات الإصدار.</p>
<p>تسرد هذه المقالة عدة تغييرات غائبة عن ملاحظات إصداري Go <a href="https://go.dev/doc/go1.18">1.18</a> و<a href="https://go.dev/doc/go1.19">1.19</a>.</p>
<h2 id="gotv">GoTV</h2>
<p>نستخدم GoTV <sup><a href="#fn:gotv">[1]</a></sup> لعرض التغييرات غير المذكورة في هذه المقالة. GoTV (اختصار Go Toolchain Version) أداة تُستخدم لإدارة عدة تنصيبات متجاورة لنسخ سلسلة أدوات Go الرسمية واستخدامها معاً بانسجام ويسر.</p>
<p>إن لم تكن قد نصّبته بعد، يمكنك تنصيب GoTV بتشغيل</p>
<pre><code>
go install go101.org/gotv@latest
</code></pre>
<p>ثم شغّل الأوامر التالية لتنصيب أحدث الإصدارات من سلاسل أدوات Go 1.17 وGo 1.18 وGo 1.19.</p>
<pre><code>
gotv 1.17. version
gotv 1.18. version
gotv 1.19. version
</code></pre>
<p>يحتاج أول تنفيذ للأمر <code>gotv</code> إلى سحب مشروع لغة Go، لذا قد يستغرق إتمامه عدة دقائق.</p>
<h2 id="توضيح-تعريف-مصطلح-شريحة-البايتات-slice-of-bytes">توضيح تعريف مصطلح <mark>شريحة البايتات</mark> (slice of bytes)</h2>
<p>تنص مواصفة Go على أنه <mark>يمكن تحويل قيمة غير ثابتة <code>x</code> إلى النوع <code>T</code> إذا كانت <code>x</code> نصاً وكان <code>T</code> شريحة بايتات، والعكس صحيح</mark>.</p>
<p>لكن ما هي <mark>شريحة البايتات</mark>؟ هناك تفسيران:</p>
<ol>
<li>أي نوع يكون نوعه الكامن هو <code>[]byte</code>.</li>
<li>أي نوع شريحة يكون النوع الكامن لنوع عناصره هو <code>byte</code>.</li>
</ol>
<p>قبل Go 1.18، كان المصرِّف Go القياسي الرسمي يتبنّى التفسير الأول أحياناً والتفسير الثاني أحياناً أخرى. ومنذ Go 1.18، أصبح المصرِّف Go القياسي الرسمي يتبنّى التفسير الثاني دائماً. وقد اعترفت Go 1.19 رسمياً بأن تنفيذ الإصدارات 1.18+ هو الصحيح.</p>
<p>على سبيل المثال، يرى المصرِّف Go القياسي الرسمي 1.17 أن الدالة <code>f</code> في الشيفرة التالية صالحة، لكنه يرى أن الدالة <code>g</code> غير صالحة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-type">byte</span>

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> []T {
	<span class="hljs-keyword">return</span> []T(s)
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">(x []T)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-type">string</span>(x) <span class="hljs-comment">// خطأ (السطر 12)</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_ = f(<span class="hljs-string">&quot;Go&quot;</span>)
	_ = g([]T{<span class="hljs-number">71</span>, <span class="hljs-number">111</span>})
}
</code></pre>
<p>منذ سلسلة أدوات Go 1.18، تُصرَّف كلتا الدالتين بلا مشكلة. فيما يلي مخرجات المصرِّف Go القياسي الرسمي 1.17 و1.18 للبرنامج أعلاه.</p>
<pre><code>
$ gotv 1.17. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.17.13/bin/go run main.go
# command-line-arguments
./main.go:12:15: cannot use &lt;node SPTR&gt; (type *T) as type *byte in argument to runtime.slicebytetostring

$ gotv 1.18. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.18.7/bin/go main main.go
</code></pre>
<p>يرى المصرِّف Go القياسي الرسمي 1.17 أحياناً أن <code>[]T</code> <mark>شريحة بايتات</mark> (في الدالة <code>f</code>)، وأحياناً لا يراها كذلك (في الدالة <code>g</code>). وإذا غُيّر تعريف النوع <code>type T byte</code> إلى تعريف الاسم المستعار للنوع <code>type T = byte</code>، فستُعتبر الدالة <code>g</code> أيضاً صالحة من قِبل المصرِّف Go القياسي الرسمي 1.17.</p>
<p>وحدث الوضع نفسه مع <mark>شرائح rune</mark> (أو <mark>شريحة rune</mark>).</p>
<p>لاحظ أنه حتى الآن (Go 1.19)، لم تُحدَّث الحزمة القياسية <code>reflect</code> وفقاً لذلك. على سبيل المثال، يطبع البرنامج التالي <code>false</code> مرتين، لكن ينبغي أن يطبع <code>true</code> مرتين بدلاً من ذلك.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-type">byte</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s <span class="hljs-type">string</span>
	<span class="hljs-keyword">var</span> x []T
	<span class="hljs-keyword">var</span> sType = reflect.TypeOf(s)
	<span class="hljs-keyword">var</span> xType = reflect.TypeOf(x)
	<span class="hljs-built_in">println</span>(sType.ConvertibleTo(xType))
	<span class="hljs-built_in">println</span>(xType.ConvertibleTo(sType))
}
</code></pre>
<p>المراجع:</p>
<ul>
<li><a href="https://github.com/golang/go/issues/23536">https://github.com/golang/go/issues/23536</a></li>
<li><a href="https://github.com/golang/go/issues/23814">https://github.com/golang/go/issues/23814</a></li>
<li><a href="https://github.com/golang/go/issues/53523">https://github.com/golang/go/issues/53523</a></li>
</ul>
<h2 id="تفصيل-دقيق-في-تعريفات-الثوابت-المحلية">تفصيل دقيق في تعريفات الثوابت المحلية</h2>
<p>ماذا ينبغي أن يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> (
		<span class="hljs-literal">iota</span> = <span class="hljs-literal">iota</span>
		Y
	)
	<span class="hljs-built_in">println</span>(Y)
}
</code></pre>
<p>يعتقد بعض الـ gophers أنه ينبغي أن يطبع <code>1</code>، وهو في الواقع جواب المصرِّف Go القياسي الرسمي 1.17.13-. لكن منذ المصرِّف Go القياسي الرسمي 1.18، أصبح الجواب <code>0</code>. فيما يلي المخرجات مع نسخ مختلفة من المصرِّف:</p>
<pre><code>
$ gotv 1.17. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.17.13/bin/go run main.go
1

$ gotv 1.18. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.18.7/bin/go run main.go
0
</code></pre>
<p>أي الجوابين صحيح؟</p>
<p>تقول مواصفة Go:</p>
<blockquote>
<p>داخل قائمة تعريف ثوابت محاطة بأقواس، يمكن حذف قائمة التعبيرات من أي ConstSpec عدا الأول. وتكافئ هذه القائمة الفارغة الاستبدال النصي بأول قائمة تعبيرات غير فارغة تسبقها مع نوعها إن وُجد. لذا، فإن حذف قائمة التعبيرات يكافئ تكرار القائمة السابقة.</p>
</blockquote>
<p>يشير الوصف إلى أن جواب الإصدارات 1.18+ هو الصحيح، لأن البرنامج أعلاه يكافئ</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> (
		<span class="hljs-literal">iota</span> = <span class="hljs-literal">iota</span>
		Y    = <span class="hljs-literal">iota</span>
	)
	<span class="hljs-built_in">println</span>(Y)
}
</code></pre>
<p>آخر <code>iota</code> هو <code>iota</code> المعرَّف محلياً، وقيمته <code>0</code>.</p>
<p>أكّدت Go 1.19 أنه كان خطأً في نسخ 1.17.13-.</p>
<p>المرجع: <a href="https://github.com/golang/go/issues/49157">https://github.com/golang/go/issues/49157</a></p>
<h2 id="إصلاح-خطأ-طويل-الأمد-متعلق-بالأسماء-المستعارة-للأنواع">إصلاح خطأ طويل الأمد متعلق بالأسماء المستعارة للأنواع</h2>
<p>مع إدخال الاسم المستعار للنوع في Go 1.8، أُدخل أيضاً خطأ في المقارنة.</p>
<p>ينبغي أن يطبع البرنامج التالي <code>false</code>، لكنه يطبع <code>true</code> عند استخدام المصرِّف Go القياسي الرسمي من الإصدار 1.8 إلى 1.17.13.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{}
<span class="hljs-keyword">type</span> S = T

<span class="hljs-keyword">type</span> A = <span class="hljs-keyword">struct</span>{ T }
<span class="hljs-keyword">type</span> B = <span class="hljs-keyword">struct</span>{ S }

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a A
	<span class="hljs-keyword">var</span> b B
	<span class="hljs-built_in">println</span>(<span class="hljs-keyword">interface</span>{}(b) == <span class="hljs-keyword">interface</span>{}(a))
}
</code></pre>
<p>يشير الاسمان المستعاران <code>A</code> و<code>B</code> إلى نوعين مختلفين (بأسماء حقول مختلفة)، ولهذا ينبغي أن تكون نتيجة المقارنة <code>false</code>.</p>
<p>أُصلح الخطأ في Go 1.18.</p>
<p>فيما يلي المخرجات مع نسخ مختلفة من المصرِّف:</p>
<pre><code>
$ gotv 1.17. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.17.13/bin/go run main.go
true

$ gotv 1.18. run main.go
[Run]: $HOME/.cache/gotv/tag_go1.18.7/bin/go run main.go
false
</code></pre>
<p>المرجع: <a href="https://github.com/golang/go/issues/24721">https://github.com/golang/go/issues/24721</a></p>
<h2 id="عودة-مصطلح-النوع-المسمى-إلى-مواصفة-go">عودة مصطلح <mark>النوع المسمّى</mark> إلى مواصفة Go</h2>
<p>مع إدخال الاسم المستعار للنوع في Go 1.8، أُزيل مصطلح <mark>النوع المسمّى</mark> من مواصفة Go. وقُدّم مصطلح جديد هو <mark>النوع المعرَّف</mark> لسدّ الفراغ الناتج عن إزالة <mark>النوع المسمّى</mark>. غير أن <a href="https://github.com/golang/go/issues/35091">ذلك جعل العديد من دروس ومقالات Go القديمة عتيقة وجلب عدة مساوئ أخرى</a>.</p>
<p>ومع إدخال الأجناس العامة المخصّصة، عاد مصطلح <mark>النوع المسمّى</mark> منذ Go 1.18، وهو ما يساعد على شرح <a href="/article/fundamentals/value-conversions-assignments-and-comparisons">العديد من قواعد التحويل والإسناد</a> في Go بوضوح.</p>
<p>الآن، قد يكون النوع المسمّى</p>
<ul>
<li>نوعاً مُعلناً مسبقاً؛</li>
<li>نوعاً معرَّفاً (غير عام مخصّص)؛</li>
<li>نوعاً مجسَّداً (لنوع عام)؛</li>
<li>نوع وسيط نوع (يُستخدم في الأجناس العامة المخصّصة).</li>
</ul>
<p>لاحظ أن الاسم المستعار لنوع غير مسمّى ليس نوعاً مسمّى.</p>
<h2 id="قد-تلغي-إشارات-goexit-حالات-panic-التي-حدثت-بالفعل-القابلة-للاستعادة">قد تُلغي إشارات Goexit حالات panic التي حدثت بالفعل (القابلة للاستعادة)</h2>
<p>هل ينبغي أن ينهار البرنامج التالي بسبب الـ panic أم أن ينتهي طبيعياً؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;runtime&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">close</span>(c)
		<span class="hljs-keyword">defer</span> runtime.Goexit()
		<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;bye&quot;</span>)
	}()
	&lt;-c
}
</code></pre>
<p>قبل Go 1.19، لم يكن هناك جواب واضح. يعتقد بعض الـ gophers أنه ينبغي أن ينهار، لأن حالة panic <code>&quot;bye&quot;</code> لا تُستعاد أبداً. لكن في تطبيق وقت تشغيل Go القياسي الرسمي، تُلغي إشارة Goexit حالات panic التي حدثت بالفعل (القابلة للاستعادة) في الـ goroutine الحالية. لذا، مع المصرِّف القياسي الرسمي، سينتهي البرنامج أعلاه طبيعياً. <a href="https://github.com/golang/go/issues/35378">قُرِّر في Go 1.19 أن هذا السلوك صحيح</a>.</p>
<p>في رأيي الشخصي، لا ينبغي لإشارات Goexit أن تُلغي حالات panic، لذا ينبغي أن ينهار البرنامج أعلاه بدلاً من ذلك. لكنني أحترم القرار النهائي لفريق Go الأساسي.</p>
<p>يجعل القرار النهائي استدعاءات <code>runtime.Goexit</code> تعمل عمل استدعاءات <code>recover</code> فائقة. على سبيل المثال، تتصرف دالتا الـ goroutine التاليتان بالطريقة نفسها.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">goroutine1</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> runtime.Goexit()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">goroutine2</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>()
	}()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
}
</code></pre>
<p>تشرح وثائق Go الرسمية آلية panic/recover ببساطة شديدة بحيث تبقى عدة تفاصيل أخرى غير مغطّاة، ولهذا يتضمن كتاب Go 101 <a href="/article/fundamentals/panic-and-recover-more">مقالاً خاصاً لشرح آلية panic/recover بالتفصيل</a>.</p>
<h2 id="المزيد-من-التغييرات-الصغيرة-في-المصرف-ووقت-التشغيل">المزيد من التغييرات الصغيرة في المصرِّف ووقت التشغيل</h2>
<p>هناك أيضاً بعض التحسينات الصغيرة غير الموثّقة في المصرِّف ووقت التشغيل والتي أُجريت في نسخ سلسلة أدوات Go الأخيرة. وقد ذُكر بعض هذه التحسينات الصغيرة في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.</p>
<ol>
<li>GoTV (<a href="/article/apps-and-libs/gotv">https://go101.org/apps-and-libs/gotv.html</a>) أداة تُستخدم لتنصيب نسخ متجاورة من سلسلة أدوات Go واستخدامها معاً بانسجام. ↩︎</li>
</ol>
`,e={slug:s,group:n,title:a,headings:p,html:o};export{e as default,n as group,p as headings,o as html,s as slug,a as title};
