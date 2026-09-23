const s="operators",n="fundamentals",a="المعاملات الشائعة",l=[{depth:2,id:"حول-بعض-الأوصاف-الواردة-في-شروح-المعاملات",text:"حول بعض الأوصاف الواردة في شروح المعاملات"},{depth:2,id:"التعابير-الثابتة",text:"التعابير الثابتة"},{depth:2,id:"المعاملات-الحسابية",text:"المعاملات الحسابية"},{depth:3,id:"حول-الطفح",text:"حول الطفح"},{depth:3,id:"حول-نتائج-عمليات-المعاملات-الحسابية",text:"حول نتائج عمليات المعاملات الحسابية"},{depth:3,id:"حول-عمليات-قسمة-الأعداد-الصحيحة-وباقي-القسمة",text:"حول عمليات قسمة الأعداد الصحيحة وباقي القسمة"},{depth:3,id:"استخدام-op-مع-المعاملات-الحسابية-الثنائية",text:"استخدام op= مع المعاملات الحسابية الثنائية"},{depth:3,id:"معاملا-الزيادة-والنقصان",text:"معاملا الزيادة ++ والنقصان --"},{depth:2,id:"معامل-دمج-النصوص",text:"معامل دمج النصوص"},{depth:2,id:"المعاملات-المنطقية-boolean",text:"المعاملات المنطقية (Boolean)"},{depth:2,id:"معاملات-المقارنة",text:"معاملات المقارنة"},{depth:2,id:"أسبقية-المعاملات",text:"أسبقية المعاملات"},{depth:2,id:"المزيد-حول-التعابير-الثابتة",text:"المزيد حول التعابير الثابتة"},{depth:2,id:"المزيد-من-المعاملات",text:"المزيد من المعاملات"}],p=`<p>عمليات المعاملات هي العمليات التي تستخدم جميع أنواع المعاملات. ستقدّم هذه المقالة المعاملات الشائعة في Go. وستُقدَّم معاملات أخرى في مقالات أخرى لاحقًا.</p>
<h2 id="حول-بعض-الأوصاف-الواردة-في-شروح-المعاملات">حول بعض الأوصاف الواردة في شروح المعاملات</h2>
<p>ستقدّم هذه المقالة المعاملات الحسابية ومعاملات البتات ومعاملات المقارنة والمعاملات المنطقية ومعامل دمج النصوص فقط. هذه المعاملات إما معاملات ثنائية وإما معاملات أحادية. تأخذ عملية المعامل الثنائي معامَلين به، بينما تأخذ عملية المعامل الأحادي معامَلًا به واحدًا فقط.</p>
<p>كل عملية من عمليات المعاملات المقدَّمة في هذه المقالة تُرجع نتيجة واحدة.</p>
<p>لا تسعى هذه المقالة إلى دقة بعض الأوصاف. فمثلًا، عندما يُقال إن معاملًا ثنائيًا يشترط أن يكون نوعا معامَلَيه به متماثلين، فالمقصود هو:</p>
<ul>
<li>إذا كانت قيمتا المعامَلَين به مُنمَّطتين، فيجب أن يكون نوعاهما النوع نفسه، أو أن يكون أحد المعامَلَين به قابلًا للتحويل الضمني إلى نوع الآخر.</li>
<li>إذا كانت إحدى القيمتين فقط مُنمَّطة، فيجب أن تكون القيمة الأخرى (غير المُنمَّطة) قابلة للتمثيل كقيمة من نوع المعامَل به المُنمَّط، أو أن تكون قيم النوع الافتراضي للمعامَل به الآخر (غير المُنمَّط) قابلة للتحويل الضمني إلى نوع المعامَل به المُنمَّط.</li>
<li>إذا كانت قيمتا المعامَلَين به غير مُنمَّطتين، فيجب أن تكونا قيمتين منطقيتين، أو قيمتين نصيتين، أو قيمتين عدديتين أساسيتين.</li>
</ul>
<p>وبالمثل، عندما يُقال إن معاملًا ما، ثنائيًا كان أو أحاديًا، يشترط أن يكون نوع أحد معامَلاته به من نوع معيّن، فالمقصود هو:</p>
<ul>
<li>إذا كان المعامَل به مُنمَّطًا، فيجب أن يكون نوعه ذلك النوع المعيّن، أو قابلًا للتحويل الضمني إليه.</li>
<li>إذا كان المعامَل به غير مُنمَّط، فيجب أن تكون القيمة غير المُنمَّطة قابلة للتمثيل كقيمة من ذلك النوع المعيّن، أو أن تكون قيم النوع الافتراضي للمعامَل به قابلة للتحويل الضمني إلى ذلك النوع المعيّن.</li>
</ul>
<h2 id="التعابير-الثابتة">التعابير الثابتة</h2>
<p>قبل تقديم جميع أنواع المعاملات، ينبغي أن نعرف ما هي التعابير الثابتة وحقيقةً في تقييم التعابير الثابتة. ستُشرح التعابير في مقالة لاحقة <a href="/article/fundamentals/expressions-and-statements">التعابير والجمل</a>. في الوقت الحالي، يكفي أن نعرف أن معظم العمليات المذكورة في هذه المقالة هي تعابير.</p>
<p>إذا كانت جميع المعامَلات بها الداخلة في تعبير ثوابت، فإن هذا التعبير يُسمى تعبيرًا ثابتًا. تُقيَّم جميع التعابير الثابتة في وقت التصريف. ونتيجة تقييم التعبير الثابت تبقى ثابتًا.</p>
<p>ولا يُسمى التعبير تعبيرًا غير ثابت إلا إذا كان أحد المعامَلات به فيه ليس ثابتًا.</p>
<h2 id="المعاملات-الحسابية">المعاملات الحسابية</h2>
<p>تدعم Go خمسة معاملات حسابية ثنائية أساسية:</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروط المفروضة على المعامَلَين به</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>+</code></td>
<td>الجمع</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع العددي الأساسي نفسه.</td>
</tr>
<tr>
<td><code>-</code></td>
<td>الطرح</td>
<td></td>
</tr>
<tr>
<td><code>*</code></td>
<td>الضرب</td>
<td></td>
</tr>
<tr>
<td><code>/</code></td>
<td>القسمة</td>
<td></td>
</tr>
<tr>
<td><code>%</code></td>
<td>باقي القسمة</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع الصحيح الأساسي نفسه.</td>
</tr>
</tbody>
</table>
<p>كثيرًا ما تُسمى هذه المعاملات الخمسة أيضًا معاملات المجموع والفرق والجداء وخارج القسمة وباقي القسمة على الترتيب. لن تشرح Go 101 كيفية عمل عمليات هذه المعاملات بالتفصيل.</p>
<p>تدعم Go ستة معاملات حسابية ثنائية على البتات:</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروط المفروضة على المعامَلَين به وشرح الآلية</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&amp;</code></td>
<td>«و» على البتات</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع الصحيح نفسه.    شرح الآلية (القيمة التي يحمل الرمز السفلي <code>2</code> صيغتها الحرفية الثنائية):     <code>11002 &amp; 10102</code> نتيجتها <code>10002</code>     \`11002</td>
</tr>
<tr>
<td>\`</td>
<td>\`</td>
<td>«أو» على البتات</td>
</tr>
<tr>
<td><code>^</code></td>
<td>«أو الحصرية» على البتات</td>
<td></td>
</tr>
<tr>
<td><code>&amp;^</code></td>
<td>المسح على البتات</td>
<td></td>
</tr>
<tr>
<td><code>&lt;&lt;</code></td>
<td>الإزاحة اليسرى على البتات</td>
<td>يجب أن يكون المعامَل به الأيسر عددًا صحيحًا، ويجب أن يكون المعامَل به الأيمن أيضًا عددًا صحيحًا (وإذا كان ثابتًا فيجب أن يكون غير سالب)، ولا يُشترط تطابق نوعيهما. (لاحظ أنه قبل Go 1.13، كان يجب أن يكون المعامَل به الأيمن عددًا صحيحًا غير مُوقَّع أو ثابتًا صحيحًا <a href="/article/fundamentals/constants-and-variables#untyped-value">غير مُنمَّط</a> قابلًا للتمثيل كقيمة <code>uint</code>.)     المعامَل به الأيمن السالب (الذي يجب أن يكون غير ثابت) سيؤدي إلى panic في وقت التشغيل.    شرح الآلية:     <code>11002 &lt;&lt; 3</code> نتيجتها <code>11000002</code>     <code>11002 &gt;&gt; 3</code> نتيجتها <code>12</code>      ملاحظة: في عملية الإزاحة اليمنى على البتات، تُملأ جميع البتات المُفرَغة على اليسار ببتة الإشارة (أعلى بتة) للمعامَل به الأيسر. مثلًا، إذا كان المعامَل به الأيسر قيمة <code>int8</code> تساوي <code>-128</code>، أو <code>100000002</code> في الصيغة الحرفية الثنائية، فإن <code>100000002 &gt;&gt; 2</code> نتيجتها <code>111000002</code>، أي <code>-32</code>.</td>
</tr>
<tr>
<td><code>&gt;&gt;</code></td>
<td>الإزاحة اليمنى على البتات</td>
<td></td>
</tr>
</tbody>
</table>
<p>تدعم Go أيضًا ثلاثة معاملات حسابية أحادية:</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروح</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>+</code></td>
<td>الموجب</td>
<td><code>+n</code> مكافئة لـ <code>0 + n</code>.</td>
</tr>
<tr>
<td><code>-</code></td>
<td>السالب</td>
<td><code>-n</code> مكافئة لـ <code>0 - n</code>.</td>
</tr>
<tr>
<td><code>^</code></td>
<td>المتمّم على البتات</td>
<td></td>
</tr>
<tr>
<td>(النفي على البتات)</td>
<td><code>^n</code> مكافئة لـ <code>m ^ n</code>، حيث <code>m</code> قيمة جميع بتاتها 1. مثلًا، إذا كان نوع <code>n</code> هو <code>int8</code>، فإن <code>m</code> هي <code>-1</code>، وإذا كان نوع <code>n</code> هو <code>uint8</code>، فإن <code>m</code> هي <code>0xFF</code>.</td>
<td></td>
</tr>
</tbody>
</table>
<p>لاحظ ما يلي:</p>
<ul>
<li>في كثير من اللغات الأخرى، يُرمز إلى معامل المتمّم على البتات بـ <code>~</code>.</li>
<li>وكما في كثير من اللغات الأخرى، يمكن استخدام معامل الجمع الثنائي <code>+</code> أيضًا معاملًا لدمج النصوص، وسيُقدَّم ذلك أدناه.</li>
<li>وكما في لغتي C وC++، يمكن استخدام معامل الضرب الثنائي <code>*</code> أيضًا معاملًا لإلغاء الإشارة إلى المؤشر، ويمكن استخدام معامل «و» على البتات <code>&amp;</code> أيضًا معاملًا لأخذ العنوان. يُرجى قراءة <a href="/article/fundamentals/pointer">المؤشرات في Go</a> للتفاصيل لاحقًا.</li>
<li>وخلافًا للغة Java، تدعم Go أنواع الأعداد الصحيحة غير المُوقَّعة، لذا لا يوجد في Go معامل الإزاحة غير المُوقَّعة <code>&gt;&gt;&gt;</code>.</li>
<li>لا يوجد في Go معامل للرفع إلى قوة، استخدم بدلًا منه الدالة <code>Pow</code> في الحزمة القياسية <code>math</code>. ستُقدَّم حزمة الشيفرة واستيراد الحزم في المقالة التالية <a href="/article/fundamentals/packages-and-imports">الحزم والاستيرادات</a>.</li>
<li>معامل المسح على البتات <code>&amp;^</code> معامل فريد في Go. <code>m &amp;^ n</code> مكافئة لـ <code>m &amp; (^n)</code>.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> (
		a, b <span class="hljs-type">float32</span> = <span class="hljs-number">12.0</span>, <span class="hljs-number">3.14</span>
		c, d <span class="hljs-type">int16</span>   = <span class="hljs-number">15</span>, <span class="hljs-number">-6</span>
		e	<span class="hljs-type">uint8</span>   = <span class="hljs-number">7</span>
	)

	<span class="hljs-comment">// هذه الجمل تُصرَّف بنجاح.</span>
	_ = <span class="hljs-number">12</span> + <span class="hljs-string">&#x27;A&#x27;</span> <span class="hljs-comment">// معامَلان به عدديان غير مُنمَّطين</span>
	_ = <span class="hljs-number">12</span> - a   <span class="hljs-comment">// معامَل به غير مُنمَّط ومعامَل به مُنمَّط</span>
	_ = a * b    <span class="hljs-comment">// معامَلان به مُنمَّطان</span>
	_ = c % d
	_, _ = c + <span class="hljs-type">int16</span>(e), <span class="hljs-type">uint8</span>(c) + e
	_, _, _, _ = a / b, c / d, <span class="hljs-number">-100</span> / <span class="hljs-number">-9</span>, <span class="hljs-number">1.23</span> / <span class="hljs-number">1.2</span>
	_, _, _, _ = c | d, c &amp; d, c ^ d, c &amp;^ d
	_, _, _, _ = d &lt;&lt; e, <span class="hljs-number">123</span> &gt;&gt; e, e &gt;&gt; <span class="hljs-number">3</span>, <span class="hljs-number">0xF</span> &lt;&lt; <span class="hljs-number">0</span>
	_, _, _, _ = -b, +c, ^e, ^<span class="hljs-number">-1</span>

	<span class="hljs-comment">// الجمل التالية يفشل تصريفها.</span>
	_ = a % b   <span class="hljs-comment">// خطأ: a و b ليسا عددين صحيحين</span>
	_ = a | b   <span class="hljs-comment">// خطأ: a و b ليسا عددين صحيحين</span>
	_ = c + e   <span class="hljs-comment">// خطأ: عدم تطابق الأنواع</span>
	_ = b &gt;&gt; <span class="hljs-number">5</span>  <span class="hljs-comment">// خطأ: b ليس عددًا صحيحًا</span>
	_ = c &gt;&gt; <span class="hljs-number">-5</span> <span class="hljs-comment">// خطأ: القيمة -5 غير قابلة للتمثيل كقيمة uint</span>

	_ = e &lt;&lt; <span class="hljs-type">uint</span>(c) <span class="hljs-comment">// تُصرَّف بنجاح</span>
	_ = e &lt;&lt; c       <span class="hljs-comment">// لا تُصرَّف بنجاح إلا منذ Go 1.13</span>
	_ = e &lt;&lt; -c      <span class="hljs-comment">// لا تُصرَّف بنجاح إلا منذ Go 1.13،</span>
	                 <span class="hljs-comment">// وستؤدي إلى panic في وقت التشغيل.</span>
	_ = e &lt;&lt; <span class="hljs-number">-1</span>      <span class="hljs-comment">// خطأ: المعامَل به الأيمن سالب</span>
}
</code></pre>
<h3 id="حول-الطفح">حول الطفح</h3>
<p>لا يُسمح بالطفح (overflow) في قيم الثوابت المُنمَّطة، لكنه مسموح في القيم غير الثابتة وقيم الثوابت غير المُنمَّطة، سواء أكانت القيم نتائج وسيطة أم نهائية. تُقتطع القيم غير الثابتة عند الطفح (أو تُلَفّ حول نفسها)، أما الطفح في قيمة ثابتة غير مُنمَّطة (بالنسبة إلى الأنواع الافتراضية) فلا يُقتطع (ولا يُلَفّ حول نفسه).</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// النتائج قيم غير ثابتة.</span>
<span class="hljs-keyword">var</span> a, b <span class="hljs-type">uint8</span> = <span class="hljs-number">255</span>, <span class="hljs-number">1</span>
<span class="hljs-comment">// تُصرَّف بنجاح، وتُقتطع البتات العليا الطافحة.</span>
<span class="hljs-keyword">var</span> c = a + b  <span class="hljs-comment">// c == 0</span>
<span class="hljs-comment">// تُصرَّف بنجاح، وتُقتطع البتات العليا الطافحة.</span>
<span class="hljs-keyword">var</span> d = a &lt;&lt; b <span class="hljs-comment">// d == 254</span>

<span class="hljs-comment">// النتائج ثوابت غير مُنمَّطة.</span>
<span class="hljs-keyword">const</span> X = <span class="hljs-number">0x1FFFFFFFF</span> * <span class="hljs-number">0x1FFFFFFFF</span> <span class="hljs-comment">// يطفح نوع int</span>
<span class="hljs-keyword">const</span> R = <span class="hljs-string">&#x27;a&#x27;</span> + <span class="hljs-number">0x7FFFFFFF</span>          <span class="hljs-comment">// يطفح نوع rune</span>
<span class="hljs-comment">// السطران أعلاه يُصرَّفان بنجاح، مع أن</span>
<span class="hljs-comment">// القيمتين غير المُنمَّطتين X و R تطفحان</span>
<span class="hljs-comment">// نوعيهما الافتراضيين على الترتيب.</span>

<span class="hljs-comment">// نتائج العمليات أو نتائج التحويلات</span>
<span class="hljs-comment">// قيم مُنمَّطة. جميع هذه الأسطر يفشل تصريفها.</span>
<span class="hljs-keyword">var</span> e = X <span class="hljs-comment">// خطأ: الثابت غير المُنمَّط X يطفح نوع int</span>
<span class="hljs-keyword">var</span> h = R <span class="hljs-comment">// خطأ: الثابت 2147483744 يطفح نوع rune</span>
<span class="hljs-keyword">const</span> Y = <span class="hljs-number">128</span> - <span class="hljs-type">int8</span>(<span class="hljs-number">1</span>)  <span class="hljs-comment">// خطأ: القيمة 128 تطفح نوع int8</span>
<span class="hljs-keyword">const</span> Z = <span class="hljs-type">uint8</span>(<span class="hljs-number">255</span>) + <span class="hljs-number">1</span> <span class="hljs-comment">// خطأ: القيمة 256 تطفح نوع uint8</span>
</code></pre>
<h3 id="حول-نتائج-عمليات-المعاملات-الحسابية">حول نتائج عمليات المعاملات الحسابية</h3>
<p>باستثناء عمليات الإزاحة على البتات، فإن نتيجة عملية معامل حسابي ثنائي</p>
<ul>
<li>قيمة مُنمَّطة من النوع نفسه لكل من المعامَلَين به إذا كانت قيمتا المعامَلَين به مُنمَّطتين ومن النوع نفسه.</li>
<li>قيمة مُنمَّطة من النوع نفسه للمعامَل به المُنمَّط إذا كانت إحدى القيمتين فقط مُنمَّطة. وفي الحساب، ستُستنتج القيمة الأخرى (غير المُنمَّطة) كقيمة من نوع المعامَل به المُنمَّط. وبعبارة أخرى، سيُحوَّل المعامَل به غير المُنمَّط ضمنيًا إلى نوع المعامَل به المُنمَّط.</li>
<li>قيمة غير مُنمَّطة إذا كانت قيمتا المعامَلَين به غير مُنمَّطتين. والنوع الافتراضي لقيمة النتيجة هو أحد النوعين الافتراضيين، وهو النوع الذي يظهر لاحقًا في هذه القائمة: <code>int</code>، <code>rune</code>، <code>float64</code>، <code>complex128</code>. مثلًا، إذا كان النوع الافتراضي لأحد المعامَلَين به غير المُنمَّطين هو <code>int</code>، وكان الآخر <code>rune</code>، فإن النوع الافتراضي لقيمة النتيجة غير المُنمَّطة هو <code>rune</code>.</li>
</ul>
<p>قواعد نتيجة عملية معامل الإزاحة على البتات معقّدة قليلًا. أولًا، قيمة النتيجة دائمًا قيمة صحيحة. أما ما إذا كانت مُنمَّطة أم غير مُنمَّطة فيعتمد على حالات محدّدة.</p>
<ul>
<li>إذا كان المعامَل به الأيسر قيمة مُنمَّطة (قيمة صحيحة)، فإن نوع النتيجة هو نوع المعامَل به الأيسر نفسه.</li>
<li>إذا كان المعامَل به الأيسر قيمة غير مُنمَّطة وكان المعامَل به الأيمن ثابتًا، فستُعامَل القيمة اليسرى دائمًا كقيمة صحيحة، وإذا لم يكن نوعها الافتراضي نوعًا صحيحًا، فيجب أن تكون قابلة للتمثيل كعدد صحيح غير مُنمَّط ويُنظر إلى نوعها الافتراضي على أنه <code>int</code>. في هذه الحالات، تكون النتيجة أيضًا قيمة غير مُنمَّطة، والنوع الافتراضي للنتيجة هو النوع الافتراضي نفسه للمعامَل به الأيسر.</li>
<li>إذا كان المعامَل به الأيسر قيمة غير مُنمَّطة وكان المعامَل به الأيمن عددًا صحيحًا غير ثابت، فسيُحوَّل المعامَل به الأيسر أولًا إلى النوع الذي كان سيفترضه لو استُبدلت عملية الإزاحة على البتات بالمعامَل به الأيسر وحده. والنتيجة قيمة مُنمَّطة نوعها هو النوع المفترض.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// ثلاث قيم غير مُنمَّطة. أنواعها</span>
	<span class="hljs-comment">// الافتراضية هي: int و rune(int32) و complex64.</span>
	<span class="hljs-keyword">const</span> X, Y, Z = <span class="hljs-number">2</span>, <span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-number">3i</span>

	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span> = X, Y <span class="hljs-comment">// قيمتان مُنمَّطتان.</span>

	<span class="hljs-comment">// نوع d هو النوع الافتراضي لـ Y: rune.</span>
	d := X + Y
	<span class="hljs-comment">// نوع e هو نوع a: int.</span>
	e := Y - a
	<span class="hljs-comment">// نوع f هو نوعا a و b: int.</span>
	f := a * b
	<span class="hljs-comment">// نوع g هو النوع الافتراضي لـ Z: complex64.</span>
	g := Z * Y

	<span class="hljs-comment">// المخرجات: 2 65 (+0.000000e+000+3.000000e+000i)</span>
	<span class="hljs-built_in">println</span>(X, Y, Z)
	<span class="hljs-comment">// المخرجات: 67 63 130 (+0.000000e+000+1.950000e+002i)</span>
	<span class="hljs-built_in">println</span>(d, e, f, g)
}
</code></pre>
<p>مثال آخر (عمليات الإزاحة على البتات):</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> N = <span class="hljs-number">2</span>
<span class="hljs-comment">// A قيمة غير مُنمَّطة (نوعها الافتراضي int).</span>
<span class="hljs-keyword">const</span> A = <span class="hljs-number">3.0</span> &lt;&lt; N <span class="hljs-comment">// A == 12</span>
<span class="hljs-comment">// B قيمة مُنمَّطة (نوعها int8).</span>
<span class="hljs-keyword">const</span> B = <span class="hljs-type">int8</span>(<span class="hljs-number">3.0</span>) &lt;&lt; N <span class="hljs-comment">// B == 12</span>

<span class="hljs-keyword">var</span> m = <span class="hljs-type">uint</span>(<span class="hljs-number">32</span>)
<span class="hljs-comment">// الأسطر الثلاثة التالية متكافئة. وفي</span>
<span class="hljs-comment">// السطرين الأخيرين منها، يُستنتج نوعا</span>
<span class="hljs-comment">// القيمتين &quot;1&quot; كلاهما كـ int64،</span>
<span class="hljs-comment">// وليس int.</span>
<span class="hljs-keyword">var</span> x <span class="hljs-type">int64</span> = <span class="hljs-number">1</span> &lt;&lt; m
<span class="hljs-keyword">var</span> y = <span class="hljs-type">int64</span>(<span class="hljs-number">1</span> &lt;&lt; m)
<span class="hljs-keyword">var</span> z = <span class="hljs-type">int64</span>(<span class="hljs-number">1</span>) &lt;&lt; m

<span class="hljs-comment">// السطر التالي يفشل تصريفه.</span>
<span class="hljs-comment">/*
var _ = 1.23 &lt;&lt; m // خطأ: إزاحة من النوع float64
*/</span>
</code></pre>
<p>القاعدة الأخيرة لعملية معامل الإزاحة على البتات وُضعت لتجنّب الحالات التي تُرجع فيها بعض عمليات الإزاحة على البتات نتائج مختلفة على معماريات مختلفة دون اكتشاف هذه الاختلافات في الوقت المناسب. مثلًا، إذا استُنتج نوع المعامَل به <code>1</code> كـ <code>int</code> بدلًا من <code>int64</code>، فستُرجع عملية البتات في السطر 13 (أو السطر 12) نتائج مختلفة بين معماريات 32 بت (0) ومعماريات 64 بت (2<sup>32</sup>)، مما قد يولّد أخطاء يصعب اكتشافها في الوقت المناسب.</p>
<p>تُظهر مقتطفة الشيفرة التالية نتيجة طريفة تترتب على القاعدة الأخيرة لعملية معامل الإزاحة على البتات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> n = <span class="hljs-type">uint</span>(<span class="hljs-number">2</span>)
<span class="hljs-keyword">var</span> m = <span class="hljs-type">uint</span>(<span class="hljs-number">2</span>)

<span class="hljs-comment">// السطران التاليان يُصرَّفان بنجاح.</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-type">float64</span> = <span class="hljs-number">1</span> &lt;&lt; n
<span class="hljs-keyword">var</span> _ = <span class="hljs-type">float64</span>(<span class="hljs-number">1</span> &lt;&lt; n)

<span class="hljs-comment">// السطران التاليان يفشل تصريفهما.</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-type">float64</span> = <span class="hljs-number">1</span> &lt;&lt; m
<span class="hljs-keyword">var</span> _ = <span class="hljs-type">float64</span>(<span class="hljs-number">1</span> &lt;&lt; m)
</code></pre>
<p>سبب فشل تصريف السطرين الأخيرين هو أن كليهما مكافئ للسطرين التاليين:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = <span class="hljs-type">float64</span>(<span class="hljs-number">1</span>) &lt;&lt; m
<span class="hljs-keyword">var</span> _ = <span class="hljs-number">1.0</span> &lt;&lt; m <span class="hljs-comment">// خطأ: إزاحة من النوع float64</span>
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> n = <span class="hljs-type">uint</span>(<span class="hljs-number">8</span>)
<span class="hljs-keyword">var</span> m = <span class="hljs-type">uint</span>(<span class="hljs-number">8</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(a, b) <span class="hljs-comment">// 2 0</span>
}

<span class="hljs-keyword">var</span> a <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; n / <span class="hljs-number">128</span>
<span class="hljs-keyword">var</span> b <span class="hljs-type">byte</span> = <span class="hljs-number">1</span> &lt;&lt; m / <span class="hljs-number">128</span>
</code></pre>
<p>يطبع البرنامج أعلاه <code>2 0</code>، لأن السطرين الأخيرين مكافئان لـ</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> a = <span class="hljs-type">byte</span>(<span class="hljs-type">int</span>(<span class="hljs-number">1</span>) &lt;&lt; n / <span class="hljs-number">128</span>)
<span class="hljs-keyword">var</span> b = <span class="hljs-type">byte</span>(<span class="hljs-number">1</span>) &lt;&lt; m / <span class="hljs-number">128</span>
</code></pre>
<h3 id="حول-عمليات-قسمة-الأعداد-الصحيحة-وباقي-القسمة">حول عمليات قسمة الأعداد الصحيحة وباقي القسمة</h3>
<p>افترض أن <code>x</code> و<code>y</code> معامَلان به من النوع الصحيح نفسه؛ فإن خارج القسمة الصحيح <code>q</code> (<code>= x / y</code>) وباقي القسمة <code>r</code> (<code>= x % y</code>) يحققان <code>x == q*y + r</code>، حيث <code>|r| &lt; |y|</code>. وإذا لم تكن <code>r</code> صفرًا، فإن إشارتها هي إشارة <code>x</code> (المقسوم). ونتيجة <code>x / y</code> تُقتطع باتجاه الصفر.</p>
<p>إذا كان المقسوم عليه <code>y</code> ثابتًا، فيجب ألا يكون صفرًا. وإذا كان المقسوم عليه صفرًا في وقت التشغيل وكان عددًا صحيحًا، فسيحدث panic في وقت التشغيل. تشبه حالات panic الاستثناءات في بعض اللغات الأخرى. ويمكننا معرفة المزيد عن حالات panic في <a href="/article/fundamentals/control-flows-more">هذه المقالة</a>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-built_in">println</span>( <span class="hljs-number">5</span>/<span class="hljs-number">3</span>,   <span class="hljs-number">5</span>%<span class="hljs-number">3</span>)  <span class="hljs-comment">// 1 2</span>
<span class="hljs-built_in">println</span>( <span class="hljs-number">5</span>/<span class="hljs-number">-3</span>,  <span class="hljs-number">5</span>%<span class="hljs-number">-3</span>) <span class="hljs-comment">// -1 2</span>
<span class="hljs-built_in">println</span>(<span class="hljs-number">-5</span>/<span class="hljs-number">3</span>,  <span class="hljs-number">-5</span>%<span class="hljs-number">3</span>)  <span class="hljs-comment">// -1 -2</span>
<span class="hljs-built_in">println</span>(<span class="hljs-number">-5</span>/<span class="hljs-number">-3</span>, <span class="hljs-number">-5</span>%<span class="hljs-number">-3</span>) <span class="hljs-comment">// 1 -2</span>

<span class="hljs-built_in">println</span>(<span class="hljs-number">5.0</span> / <span class="hljs-number">3.0</span>)     <span class="hljs-comment">// 1.666667</span>
<span class="hljs-built_in">println</span>((<span class="hljs-number">1</span><span class="hljs-number">-1i</span>)/(<span class="hljs-number">1</span>+<span class="hljs-number">1i</span>)) <span class="hljs-comment">// -1i</span>

<span class="hljs-keyword">var</span> a, b = <span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>
<span class="hljs-built_in">println</span>(a/b, b/b) <span class="hljs-comment">// +Inf NaN</span>

_ = <span class="hljs-type">int</span>(a)/<span class="hljs-type">int</span>(b) <span class="hljs-comment">// تُصرَّف بنجاح لكنها تؤدي إلى panic في وقت التشغيل.</span>

<span class="hljs-comment">// السطران التاليان يفشل تصريفهما.</span>
<span class="hljs-built_in">println</span>(<span class="hljs-number">1.0</span>/<span class="hljs-number">0.0</span>) <span class="hljs-comment">// خطأ: القسمة على صفر</span>
<span class="hljs-built_in">println</span>(<span class="hljs-number">0.0</span>/<span class="hljs-number">0.0</span>) <span class="hljs-comment">// خطأ: القسمة على صفر</span>
</code></pre>
<h3 id="استخدام-op-مع-المعاملات-الحسابية-الثنائية">استخدام <code>op=</code> مع المعاملات الحسابية الثنائية</h3>
<p>بالنسبة إلى معامل حسابي ثنائي <code>op</code>، يمكن اختصار <code>x = x op y</code> إلى <code>x op= y</code>. وفي الصيغة المختصرة، ستُقيَّم <code>x</code> مرة واحدة فقط.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int8</span> = <span class="hljs-number">3</span>, <span class="hljs-number">5</span>
a += b
<span class="hljs-built_in">println</span>(a) <span class="hljs-comment">// 8</span>
a *= a
<span class="hljs-built_in">println</span>(a) <span class="hljs-comment">// 64</span>
a /= b
<span class="hljs-built_in">println</span>(a) <span class="hljs-comment">// 12</span>
a %= b
<span class="hljs-built_in">println</span>(a) <span class="hljs-comment">// 2</span>
b &lt;&lt;= <span class="hljs-type">uint</span>(a)
<span class="hljs-built_in">println</span>(b) <span class="hljs-comment">// 20</span>
</code></pre>
<h3 id="معاملا-الزيادة-والنقصان">معاملا الزيادة <code>++</code> والنقصان <code>--</code></h3>
<p>وكما في كثير من اللغات الشائعة الأخرى، تدعم Go أيضًا معاملي الزيادة <code>++</code> والنقصان <code>--</code>. غير أن العمليات التي تستخدم هذين المعاملين لا تُرجع أي نتائج، لذا لا يمكن استخدام مثل هذه العمليات <a href="/article/fundamentals/expressions-and-statements">كتعابير</a>. ويجب أن يكون المعامَل به الوحيد الداخل في مثل هذه العملية قيمة عددية، ويجب ألا تكون هذه القيمة العددية ثابتًا، ويجب أن يتبع المعامل <code>++</code> أو <code>--</code> المعامَل به.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a, b, c := <span class="hljs-number">12</span>, <span class="hljs-number">1.2</span>, <span class="hljs-number">1</span>+<span class="hljs-number">2i</span>
	a++ <span class="hljs-comment">// صحيحة. &lt;=&gt; a += 1 &lt;=&gt; a = a + 1</span>
	b-- <span class="hljs-comment">// صحيحة. &lt;=&gt; b -= 1 &lt;=&gt; b = b - 1</span>
	c++ <span class="hljs-comment">// صحيحة</span>

	<span class="hljs-comment">// الأسطر التالية يفشل تصريفها.</span>
	<span class="hljs-comment">/*
	_ = a++
	_ = b--
	_ = c++
	++a
	--b
	++c
	*/</span>
}
</code></pre>
<h2 id="معامل-دمج-النصوص">معامل دمج النصوص</h2>
<p>كما ذُكر أعلاه، يمكن استخدام معامل الجمع أيضًا لدمج النصوص.</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروط المفروضة على المعامَلَين به</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>+</code></td>
<td>دمج النصوص</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع النصي نفسه.</td>
</tr>
</tbody>
</table>
<p>تنطبق صيغة <code>op=</code> أيضًا على معامل دمج النصوص.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;Go&quot;</span> + <span class="hljs-string">&quot;lang&quot;</span>) <span class="hljs-comment">// Golang</span>
<span class="hljs-keyword">var</span> a = <span class="hljs-string">&quot;Go&quot;</span>
a += <span class="hljs-string">&quot;lang&quot;</span>
<span class="hljs-built_in">println</span>(a) <span class="hljs-comment">// Golang</span>
</code></pre>
<p>إذا كان أحد معامَلَي به عملية دمج النصوص نصًا مُنمَّطًا، فإن نوع النص الناتج هو نوع النص المُنمَّط نفسه. وإذا كان كلا المعامَلَين به نصين غير مُنمَّطين (ثابتين)، فإن النتيجة أيضًا قيمة نصية غير مُنمَّطة.</p>
<h2 id="المعاملات-المنطقية-boolean">المعاملات المنطقية (Boolean)</h2>
<p>تدعم Go معاملين منطقيين ثنائيين ومعاملًا منطقيًا أحاديًا واحدًا:</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروط المفروضة على المعامَلَين به</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&amp;&amp;</code></td>
<td>«و» المنطقية (ثنائية)</td>
<td></td>
</tr>
<tr>
<td>وتُعرف أيضًا بـ«و» الشرطية</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع المنطقي نفسه.</td>
<td></td>
</tr>
<tr>
<td>\`</td>
<td></td>
<td>\`</td>
</tr>
<tr>
<td>وتُعرف أيضًا بـ«أو» الشرطية</td>
<td></td>
<td></td>
</tr>
<tr>
<td><code>!</code></td>
<td>«ليس» المنطقية (أحادية)</td>
<td>يجب أن يكون نوع المعامَل به الوحيد نوعًا منطقيًا.</td>
</tr>
</tbody>
</table>
<p>يمكننا استخدام المعامل <code>!=</code> المقدَّم في القسم الفرعي التالي معاملًا لـ«أو الحصرية» المنطقية.</p>
<p>شرح الآلية:</p>
<pre><code class="language-go">
<span class="hljs-comment">// x    y       x &amp;&amp; y   x || y   !x      !y</span>
<span class="hljs-literal">true</span>    <span class="hljs-literal">true</span>    <span class="hljs-literal">true</span>     <span class="hljs-literal">true</span>     <span class="hljs-literal">false</span>   <span class="hljs-literal">false</span>
<span class="hljs-literal">true</span>    <span class="hljs-literal">false</span>   <span class="hljs-literal">false</span>    <span class="hljs-literal">true</span>     <span class="hljs-literal">false</span>   <span class="hljs-literal">true</span>
<span class="hljs-literal">false</span>   <span class="hljs-literal">true</span>    <span class="hljs-literal">false</span>    <span class="hljs-literal">true</span>     <span class="hljs-literal">true</span>    <span class="hljs-literal">false</span>
<span class="hljs-literal">false</span>   <span class="hljs-literal">false</span>   <span class="hljs-literal">false</span>    <span class="hljs-literal">false</span>    <span class="hljs-literal">true</span>    <span class="hljs-literal">true</span>
</code></pre>
<p>إذا كانت إحدى القيمتين منطقية مُنمَّطة، فإن نوع النتيجة المنطقية هو نوع القيمة المنطقية المُنمَّطة نفسه. وإذا كانت قيمتا المعامَلَين به منطقيتين غير مُنمَّطتين، فإن النتيجة أيضًا قيمة منطقية غير مُنمَّطة.</p>
<h2 id="معاملات-المقارنة">معاملات المقارنة</h2>
<p>تدعم Go ستة معاملات مقارنة ثنائية:</p>
<table>
<thead>
<tr>
<th>المعامل</th>
<th>الاسم</th>
<th>الشروط المفروضة على المعامَلَين به</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>==</code></td>
<td>يساوي</td>
<td>عمومًا، يجب أن يكون نوعا معامَلَيه به متطابقين. للقواعد التفصيلية، يُرجى قراءة <a href="/article/fundamentals/value-conversions-assignments-and-comparisons#comparison-rules">قواعد المقارنة في Go</a>.</td>
</tr>
<tr>
<td><code>!=</code></td>
<td>لا يساوي</td>
<td></td>
</tr>
<tr>
<td><code>&lt;</code></td>
<td>أصغر من</td>
<td>يجب أن تكون قيمتا المعامَلَين به من النوع الصحيح نفسه أو النوع العشري نفسه أو النوع النصي نفسه.</td>
</tr>
<tr>
<td><code>&lt;=</code></td>
<td>أصغر من أو يساوي</td>
<td></td>
</tr>
<tr>
<td><code>&gt;</code></td>
<td>أكبر من</td>
<td></td>
</tr>
<tr>
<td><code>&gt;=</code></td>
<td>أكبر من أو يساوي</td>
<td></td>
</tr>
</tbody>
</table>
<p>نوع نتيجة أي عملية مقارنة هو دائمًا قيمة منطقية غير مُنمَّطة. وإذا كان معامَلا به عملية مقارنة ثابتين، فإن النتيجة أيضًا قيمة ثابتة (منطقية).</p>
<p>لاحقًا، إذا قلنا إن قيمتين قابلتان للمقارنة، فإننا نعني أنه يمكن مقارنتهما بالمعاملين <code>==</code> و<code>!=</code>. وسنعرف لاحقًا أنواع القيم غير القابلة للمقارنة. جميع قيم الأنواع الأساسية قابلة للمقارنة.</p>
<p>يُرجى ملاحظة أنه لا يمكن تمثيل جميع الأعداد الحقيقية تمثيلًا دقيقًا في الذاكرة، لذا قد لا تكون مقارنة قيمتين عشريتين (أو مركّبتين) موثوقة. ينبغي أن نتحقق مما إذا كانت القيمة المطلقة للفرق بين قيمتين عشريتين أصغر من عتبة صغيرة لنحكم على تساوي القيمتين العشريتين.</p>
<h2 id="أسبقية-المعاملات">أسبقية المعاملات</h2>
<p>فيما يلي أسبقية المعاملات في Go. المعاملات الأعلى لها أسبقية أعلى. والمعاملات في السطر نفسه لها الأسبقية نفسها. وكما في كثير من اللغات الأخرى، يمكن استخدام <code>()</code> لرفع الأسبقية.</p>
<pre><code class="language-go">
*   /   %   &lt;&lt;  &gt;&gt;  &amp;   &amp;^
+   -   |   ^
==  !=  &lt;   &lt;=  &gt;   &gt;=
&amp;&amp;
||
</code></pre>
<p>أحد الفروق الواضحة عن بعض اللغات الشائعة الأخرى هو أن أسبقية <code>&lt;&lt;</code> و<code>&gt;&gt;</code> في Go أعلى من أسبقية <code>+</code> و<code>-</code>.</p>
<h2 id="المزيد-حول-التعابير-الثابتة">المزيد حول التعابير الثابتة</h2>
<p>سيُهيَّأ المتغير المُعرَّف التالي على القيمة <code>2.2</code> بدلًا من <code>2.7</code>. والسبب هو أن أسبقية عملية القسمة أعلى من أسبقية عملية الجمع، وفي عملية القسمة يُنظر إلى كل من <code>3</code> و<code>2</code> على أنهما عددان صحيحان. ونتيجة تقييم <code>3/2</code> هي <code>1</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x = <span class="hljs-number">1.2</span> + <span class="hljs-number">3</span>/<span class="hljs-number">2</span>
</code></pre>
<p>الثابتان المُسمَّيان المُعرَّفان في البرنامج التالي غير متساويين. في التعريف الأول، يُنظر إلى كل من <code>3</code> و<code>2</code> على أنهما عددان صحيحان. أما في التعريف الثاني، فيُنظر إليهما على أنهما عددان عشريان.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> x = <span class="hljs-number">3</span>/<span class="hljs-number">2</span>*<span class="hljs-number">0.1</span>
<span class="hljs-keyword">const</span> y = <span class="hljs-number">0.1</span>*<span class="hljs-number">3</span>/<span class="hljs-number">2</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(x) <span class="hljs-comment">// +1.000000e-001</span>
	<span class="hljs-built_in">println</span>(y) <span class="hljs-comment">// +1.500000e-001</span>
}
</code></pre>
<h2 id="المزيد-من-المعاملات">المزيد من المعاملات</h2>
<p>كما في C/C++، يوجد معاملان متعلقان بالمؤشرات هما <code>*</code> و<code>&amp;</code>. نعم، إنهما رمزا المعاملين نفسيهما المستخدمين في الضرب و«و» على البتات. يُستخدم <code>&amp;</code> لأخذ عنوان قيمة قابلة لعنونة، ويُستخدم <code>*</code> لإلغاء الإشارة إلى قيمة مؤشر. وخلافًا لـ C/C++، لا تدعم قيم أنواع المؤشرات العمليات الحسابية في Go. لمزيد من التفاصيل، يُرجى قراءة <a href="/article/fundamentals/pointer">المؤشرات في Go</a> لاحقًا.</p>
<p>توجد في Go بعض المعاملات الأخرى. وستُقدَّم وتُشرح في مقالات أخرى من Go 101.</p>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
