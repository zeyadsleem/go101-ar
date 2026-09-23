const s="expressions-and-statements",n="fundamentals",a="التعبيرات والجملات والجملات البسيطة",l=[{depth:2,id:"بعض-حالات-التعبيرات",text:"بعض حالات التعبيرات"},{depth:2,id:"بعض-حالات-الجملات-البسيطة",text:"بعض حالات الجملات البسيطة"},{depth:2,id:"بعض-حالات-الجملات-غير-البسيطة",text:"بعض حالات الجملات غير البسيطة"},{depth:2,id:"أمثلة-على-التعبيرات-والجملات",text:"أمثلة على التعبيرات والجملات"}],p=`<p>ستقدّم هذه المقالة التعبيرات والجملات في Go.</p>
<p>ببساطة، يمثّل التعبير قيمة وتمثّل الجملة عملية. لكن في الواقع، قد تتكوّن بعض التعبيرات الخاصة من عدة قيم وتمثّلها، وقد تتكوّن بعض الجمل من عدة عمليات/جمل فرعية. وتبعًا للسياق، يمكن أيضًا النظر إلى بعض الجمل على أنها تعبيرات.</p>
<p>الجملات البسيطة هي بعض الجملات الخاصة. في Go، يجب أن تكون بعض أجزاء جميع أنواع مسارات التحكم جملات بسيطة، ويجب أن تكون بعض الأجزاء تعبيرات. وسيُقدَّم مسار التحكم في مقال Go 101 التالي.</p>
<p>لن تقدّم هذه المقالة تعريفات دقيقة للتعبيرات والجمل. فمن الصعب تحقيق ذلك. سترد هذه المقالة فقط بعض حالات التعبيرات والجمل. لن تُغطّى جميع أنواع التعبيرات والجمل في هذه المقالة، لكن ستُدرج جميع أنواع الجملات البسيطة.</p>
<h2 id="بعض-حالات-التعبيرات">بعض حالات التعبيرات</h2>
<p>معظم التعبيرات في Go هي تعبيرات أحادية القيمة. يمثّل كل منها قيمة واحدة. أما التعبيرات الأخرى فتمثّل قيمًا متعددة وتُسمّى تعبيرات متعددة القيم.</p>
<p>في نطاق هذا المستند، عندما يُذكر تعبير فالمقصود أنه تعبير أحادي القيمة، ما لم يُنص على خلاف ذلك.</p>
<p>القيم الحرفية والمتغيرات والثوابت المسمّاة كلها تعبيرات أحادية القيمة، وتُسمّى أيضًا تعبيرات أولية.</p>
<p>العمليات (بدون أجزاء الإسناد) التي تستخدم المعاملات المقدَّمة في مقال <a href="/article/fundamentals/operators">المعاملات الشائعة</a> كلها تعبيرات أحادية القيمة.</p>
<p>إذا أرجعت دالة نتيجة واحدة على الأقل، فإن استدعاءاتها (بدون أجزاء الإسناد) تكون تعبيرات. وبوجه خاص، إذا أرجعت دالة أكثر من نتيجة واحدة، فإن استدعاءاتها تُعدّ من التعبيرات متعددة القيم. أما استدعاءات الدوال التي لا تُرجع نتائج فليست تعبيرات.</p>
<p>يمكن النظر إلى الطرق على أنها دوال خاصة. لذا تنطبق حالات الدوال المذكورة أعلاه أيضًا على الطرق. وستُشرح الطرق بالتفصيل في مقال <a href="/article/fundamentals/method">الطرق في Go</a> لاحقًا.</p>
<p>في الواقع، سنتعلّم لاحقًا أن الدوال المخصّصة، بما فيها الطرق، كلها قيم دوال، لذا فهي أيضًا تعبيرات (أحادية القيمة). وسنتعلّم المزيد عن <a href="/article/fundamentals/function">أنواع الدوال وقيمها</a> لاحقًا.</p>
<p>عمليات الاستقبال من القناة (بدون أجزاء الإسناد) هي أيضًا تعبيرات. وستُشرح عمليات القنوات في مقال <a href="/article/fundamentals/channel">القنوات في Go</a> لاحقًا.</p>
<p>قد يكون لبعض التعبيرات في Go، بما فيها عمليات الاستقبال من القناة، نتائج اختيارية. ويمكن أن تظهر هذه التعبيرات كتعبيرات أحادية القيمة ومتعددة القيم معًا، وذلك حسب السياقات المختلفة. ويمكننا تعلّم هذه التعبيرات في مقالات Go 101 أخرى لاحقًا.</p>
<h2 id="بعض-حالات-الجملات-البسيطة">بعض حالات الجملات البسيطة</h2>
<p>هناك ستة أنواع من الجملات البسيطة.</p>
<ol>
<li>صيغ تعريف المتغيرات القصيرة</li>
<li>إسنادات القيم المحضة (غير الممزوجة بتعريفات المتغيرات)، بما فيها عمليات <code>x op= y</code>.</li>
<li>استدعاءات الدوال/الطرق وعمليات الاستقبال من القناة. وكما ذُكر في القسم السابق، يمكن استخدام هذه الجملات البسيطة أيضًا كتعبيرات.</li>
<li>عمليات الإرسال إلى القناة.</li>
<li>لا شيء (وتُعرف أيضًا بالجملات الفارغة). سنتعلّم بعض استخدامات الجملات الفارغة في المقال التالي.</li>
<li><code>x++</code> و<code>x--</code>.</li>
</ol>
<p>مرة أخرى، ستُقدَّم عمليات الاستقبال والإرسال في القنوات في مقال <a href="/article/fundamentals/channel">القنوات في Go</a>.</p>
<p>لاحظ أن <code>x++</code> و<code>x--</code> لا يمكن استخدامهما كتعبيرات. كما أن Go لا تدعم صيغتي الصياغة <code>++x</code> و<code>--x</code>.</p>
<h2 id="بعض-حالات-الجملات-غير-البسيطة">بعض حالات الجملات غير البسيطة</h2>
<p>قائمة غير كاملة بالجملات غير البسيطة:</p>
<ul>
<li>صيغ تعريف المتغيرات القياسية. نعم، تعريفات المتغيرات القصيرة جملات بسيطة، لكن التعريفات القياسية ليست كذلك.</li>
<li>تعريفات الثوابت المسمّاة.</li>
<li>تعريفات الأنواع المخصّصة.</li>
<li>تعريفات استيراد الحزم.</li>
<li>كتل الشيفرة الصريحة. تبدأ كتلة الشيفرة الصريحة بـ <code>{</code> وتنتهي بـ <code>}</code>. وقد تحتوي كتلة الشيفرة على العديد من الجملات الفرعية.</li>
<li>تعريفات الدوال. قد يحتوي تعريف الدالة على العديد من الجملات الفرعية.</li>
<li>مسارات التحكم وقفزات تنفيذ الشيفرة. يرجى قراءة <a href="/article/fundamentals/control-flows">المقال التالي</a> للتفاصيل.</li>
<li>أسطر <code>return</code> في تعريفات الدوال.</li>
<li>استدعاءات الدوال المؤجَّلة وإنشاء goroutine. سيُقدَّم الاثنان في <a href="/article/fundamentals/control-flows-more">المقال الذي يليه</a>.</li>
</ul>
<h2 id="أمثلة-على-التعبيرات-والجملات">أمثلة على التعبيرات والجملات</h2>
<pre><code class="language-go">
<span class="hljs-comment">// بعض الجملات غير البسيطة.</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>
<span class="hljs-keyword">var</span> a = <span class="hljs-number">123</span>
<span class="hljs-keyword">const</span> B = <span class="hljs-string">&quot;Go&quot;</span>
<span class="hljs-keyword">type</span> Choice <span class="hljs-type">bool</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">for</span> a &lt; <span class="hljs-number">10</span> {
		<span class="hljs-keyword">break</span>
	}

	<span class="hljs-comment">// هذه كتلة شيفرة صريحة.</span>
	{
		<span class="hljs-comment">// ...</span>
	}
	<span class="hljs-keyword">return</span> <span class="hljs-number">567</span>
}

<span class="hljs-comment">// بعض الجملات البسيطة:</span>
c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>) <span class="hljs-comment">// ستُشرح القنوات لاحقًا</span>
a = <span class="hljs-number">789</span>
a += <span class="hljs-number">5</span>
a = f() <span class="hljs-comment">// هنا تُستخدم f() كتعبير</span>
a++
a--
c &lt;- <span class="hljs-literal">true</span> <span class="hljs-comment">// عملية إرسال إلى قناة</span>
z := &lt;-c  <span class="hljs-comment">// عملية استقبال من قناة تُستخدم</span>
          <span class="hljs-comment">// كقيمة مصدر في جملة إسناد.</span>

<span class="hljs-comment">// بعض التعبيرات:</span>
<span class="hljs-number">123</span>
<span class="hljs-literal">true</span>
B
B + <span class="hljs-string">&quot; language&quot;</span>
a - <span class="hljs-number">789</span>
a &gt; <span class="hljs-number">0</span> <span class="hljs-comment">// قيمة منطقية غير محدّدة النوع</span>
f     <span class="hljs-comment">// قيمة دالة من النوع &quot;func ()&quot;</span>

<span class="hljs-comment">// يمكن استخدام ما يلي كليهما</span>
<span class="hljs-comment">// كجملات بسيطة وتعبيرات.</span>
f()
&lt;-c <span class="hljs-comment">// عملية استقبال من قناة</span>
</code></pre>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
