const s="generic",n="fundamentals",a="الأجناس العامة",p=[{depth:2,id:"أمثلة-على-تركيب-الأنواع",text:"أمثلة على تركيب الأنواع"},{depth:2,id:"دوال-الأجناس-العامة-المدمجة",text:"دوال الأجناس العامة المدمجة"},{depth:2,id:"الأجناس-العامة-المخصصة",text:"الأجناس العامة المخصّصة"}],l=`<p>قبل Go 1.18، كان Go يدعم الأجناس العامة المدمجة فقط. منذ Go 1.18، أصبح Go يدعم الأجناس العامة المخصّصة أيضاً. لا يقدّم هذا المقال سوى الأجناس العامة المدمجة.</p>
<p>تُدعَم أنواع الأجناس العامة المدمجة في Go عبر أنواع مركّبة (composite types) من مواطني الدرجة الأولى. يمكننا استخدام الأنواع المركّبة لإنشاء عدد لا نهائي من الأنواع المخصّصة باستخدام الأنواع المركّبة. سيعرض هذا المقال بعض أمثلة تركيب الأنواع ويشرح كيفية قراءة هذه الأنواع المركّبة.</p>
<h2 id="أمثلة-على-تركيب-الأنواع">أمثلة على تركيب الأنواع</h2>
<p>صُمّمت عمليات تركيب الأنواع في Go لتكون بديهية جداً وسهلة التفسير. من الصعب أن تضيع في فهم الأنواع المركّبة في Go، حتى في حالة بعضها شديد التعقيد. سيسرد ما يلي عدة أمثلة على تركيب الأنواع، من الأبسط إلى الأكثر تعقيداً.</p>
<p>لنلقِ نظرة على قيمة حرفية لنوع مركّب بسيط.</p>
<pre><code class="language-go">
[<span class="hljs-number">3</span>][<span class="hljs-number">4</span>]<span class="hljs-type">int</span>
</code></pre>
<p>عند تفسير نوع مركّب، ينبغي أن ننظر إليه من اليسار إلى اليمين. تشير <code>[3]</code> في اليسار في القيمة الحرفية للنوع أعلاه إلى أن هذا النوع هو نوع مصفوفة. الجزء الأيمن بأكمله التالي، وهو <code>[4]int</code>، هو نوع مصفوفة آخر، وهو نوع عناصر نوع المصفوفة الأول. ونوع عناصر نوع العناصر (نوع مصفوفة) لنوع المصفوفة الأول هو النوع المدمج <code>int</code>. يمكن النظر إلى نوع المصفوفة الأول على أنه نوع مصفوفة ثنائية الأبعاد.</p>
<p>مثال على استخدام نوع المصفوفة ثنائية الأبعاد هذا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	matrix := [<span class="hljs-number">3</span>][<span class="hljs-number">4</span>]<span class="hljs-type">int</span>{
		{<span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">1</span>},
		{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">1</span>},
		{<span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>},
	}

	matrix[<span class="hljs-number">1</span>][<span class="hljs-number">1</span>] = <span class="hljs-number">3</span>
	a := matrix[<span class="hljs-number">1</span>] <span class="hljs-comment">// نوع a هو [4]int</span>
	fmt.Println(a) <span class="hljs-comment">// [0 3 0 1]</span>
}
</code></pre>
<p>وبالمثل،</p>
<ul>
<li><code>[][]string</code> نوع شريحة نوع عناصره نوع شريحة آخر <code>[]string</code>.</li>
<li><code>**bool</code> نوع مؤشر نوعه الأساسي نوع مؤشر آخر <code>*bool</code>.</li>
<li><code>chan chan int</code> نوع قناة نوع عناصره نوع قناة آخر <code>chan int</code>.</li>
<li><code>map[int]map[int]string</code> نوع خريطة نوع عناصره نوع خريطة آخر <code>map[int]string</code>. ونوعا مفاتيح نوعي الخريطة كلاهما <code>int</code>.</li>
<li><code>func(int32) func(int32)</code> نوع دالة نوع نتيجة الإرجاع الوحيدة فيه هو نوع دالة آخر <code>func(int32)</code>. ولنوعي الدالتين كلٌّ منهما وسيط إدخال واحد فقط من النوع <code>int32</code>.</li>
</ul>
<p>لنلقِ نظرة على نوع آخر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">chan</span> *[<span class="hljs-number">16</span>]<span class="hljs-type">byte</span>
</code></pre>
<p>تشير الكلمة المفتاحية <code>chan</code> في أقصى اليسار إلى أن هذا النوع هو نوع قناة. والجزء الأيمن بأكمله <code>*[16]byte</code>، وهو نوع مؤشر، يدل على نوع عناصر نوع القناة هذا. والنوع الأساسي لنوع المؤشر هو <code>[16]byte</code>، وهو نوع مصفوفة. ونوع عناصر نوع المصفوفة هو <code>byte</code>.</p>
<p>مثال على استخدام نوع القناة هذا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
	<span class="hljs-string">&quot;crypto/rand&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> *[<span class="hljs-number">16</span>]<span class="hljs-type">byte</span>)

	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-comment">// استخدم مصفوفتين لتجنّب تسابق البيانات.</span>
		<span class="hljs-keyword">var</span> dataA, dataB = <span class="hljs-built_in">new</span>([<span class="hljs-number">16</span>]<span class="hljs-type">byte</span>), <span class="hljs-built_in">new</span>([<span class="hljs-number">16</span>]<span class="hljs-type">byte</span>)
		<span class="hljs-keyword">for</span> {
			_, err := rand.Read(dataA[:])
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-built_in">close</span>(c)
			} <span class="hljs-keyword">else</span> {
				c &lt;- dataA
				dataA, dataB = dataB, dataA
			}
		}
	}()

	<span class="hljs-keyword">for</span> data := <span class="hljs-keyword">range</span> c {
		fmt.Println((*data)[:])
		time.Sleep(time.Second / <span class="hljs-number">2</span>)
	}
}
</code></pre>
<p>وبالمثل، النوع <code>map[string][]func(int) int</code> هو نوع خريطة. ونوع مفاتيح نوع الخريطة هذا هو <code>string</code>. والجزء الأيمن المتبقي <code>[]func(int) int</code> يدل على نوع عناصر نوع الخريطة. وتشير <code>[]</code> إلى أن نوع العناصر هو نوع شريحة، نوع عناصره هو نوع دالة <code>func(int) int</code>.</p>
<p>مثال على استخدام نوع الخريطة الذي شرحناه للتو.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	addone := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {<span class="hljs-keyword">return</span> x + <span class="hljs-number">1</span>}
	square := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {<span class="hljs-keyword">return</span> x * x}
	double := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {<span class="hljs-keyword">return</span> x + x}

	transforms := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>][]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
		<span class="hljs-string">&quot;inc,inc,inc&quot;</span>: {addone, addone, addone},
		<span class="hljs-string">&quot;sqr,inc,dbl&quot;</span>: {square, addone, double},
		<span class="hljs-string">&quot;dbl,sqr,sqr&quot;</span>: {double, double, square},
	}

	<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>} {
		fmt.Println(<span class="hljs-string">&quot;&gt;&gt;&gt;&quot;</span>, n)
		<span class="hljs-keyword">for</span> name, transfers := <span class="hljs-keyword">range</span> transforms {
			result := n
			<span class="hljs-keyword">for</span> _, xfer := <span class="hljs-keyword">range</span> transfers {
				result = xfer(result)
			}
			fmt.Printf(<span class="hljs-string">&quot; %v: %v \\n&quot;</span>, name, result)
		}
	}
}
</code></pre>
<p>فيما يلي نوع يبدو معقداً إلى حد ما.</p>
<pre><code class="language-go">
[]<span class="hljs-keyword">map</span>[<span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">int</span>
	b <span class="hljs-keyword">struct</span> {
		x <span class="hljs-type">string</span>
		y <span class="hljs-type">bool</span>
	}
}]<span class="hljs-keyword">interface</span> {
	Build([]<span class="hljs-type">byte</span>, <span class="hljs-keyword">struct</span> {x <span class="hljs-type">string</span>; y <span class="hljs-type">bool</span>}) <span class="hljs-type">error</span>
	Update(dt <span class="hljs-type">float64</span>)
	Destroy()
}
</code></pre>
<p>لنقرأه من اليسار إلى اليمين. تشير <code>[]</code> الابتدائية في أقصى اليسار إلى أن هذا النوع هو نوع شريحة. وتُظهر الكلمة المفتاحية <code>map</code> التالية أن نوع عناصر نوع الشريحة هو نوع خريطة. ونوع البنية الذي تدل عليه القيمة الحرفية للبنية المحصورة بين <code>[]</code> التي تلي الكلمة المفتاحية <code>map</code> هو نوع مفاتيح نوع الخريطة. ونوع عناصر نوع الخريطة هو نوع واجهة يحدد ثلاث طرق. أما نوع المفاتيح، وهو نوع بنية، فله حقلان: الحقل <code>a</code> من النوع <code>int</code>، والحقل الآخر <code>b</code> من نوع بنية آخر <code>struct {x string; y bool}</code>.</p>
<p>يرجى ملاحظة أن نوع البنية الثاني يُستخدم أيضاً كنوع وسيط لإحدى الطرق التي يحددها نوع الواجهة المذكور للتو.</p>
<p>لتحقيق قابلية قراءة أفضل، غالباً ما نفكك مثل هذا النوع إلى عدة تعريفات أنواع. والاسم المستعار للنوع <code>T</code> المعرّف في الشيفرة التالية والنوع المشروح أعلاه للتو يدلان على النوع نفسه.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> B = <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">string</span>
	y <span class="hljs-type">bool</span>
}

<span class="hljs-keyword">type</span> K = <span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">int</span>
	b B
}

<span class="hljs-keyword">type</span> E = <span class="hljs-keyword">interface</span> {
	Build([]<span class="hljs-type">byte</span>, B) <span class="hljs-type">error</span>
	Update(dt <span class="hljs-type">float64</span>)
	Destroy()
}

<span class="hljs-keyword">type</span> T = []<span class="hljs-keyword">map</span>[K]E
</code></pre>
<h2 id="دوال-الأجناس-العامة-المدمجة">دوال الأجناس العامة المدمجة</h2>
<p>إلى جانب الأجناس العامة المدمجة للأنواع المركّبة، هناك عدة دوال مدمجة تدعم الأجناس العامة أيضاً. فمثلاً، يمكن استخدام الدالة المدمجة <code>len</code> للحصول على طول قيم المصفوفات والشرائح والخرائط والنصوص والقنوات. وبشكل عام، تُعتبر الدوال الموجودة في الحزمة القياسية <code>unsafe</code> دوال مدمجة أيضاً. وقد قُدّمت دوال الأجناس العامة المدمجة في مقالات سابقة،</p>
<h2 id="الأجناس-العامة-المخصصة">الأجناس العامة المخصّصة</h2>
<p>منذ الإصدار 1.18، أصبح Go يدعم الأجناس العامة المخصّصة بالفعل. يرجى قراءة كتاب <a href="/category/generics">Go Generics 101</a> لمعرفة كيفية استخدام الأجناس العامة المخصّصة.</p>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
