const s="2022-11-18-constant-string-elements-are-not-constants",n="blog",a="من المؤسف أن عناصر البايت في نصوص Go الثابتة ليست ثوابت. ومن حسن الحظ ذلك",p=[{depth:2,id:"بالمناسبة-النصوص-الفرعية-أيضا-ليست-ثوابت-أبدا",text:"بالمناسبة، النصوص الفرعية أيضاً ليست ثوابت أبداً"}],l=`<p>هل يُصرَّف برنامج Go التالي دون مشاكل؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;Go&quot;</span>

<span class="hljs-keyword">const</span> G = S[<span class="hljs-number">0</span>]

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>قد يظن كثير من مبرمجي Go أنه ينبغي أن يُصرَّف دون مشاكل. لكنه يفشل في التصريف. لأن قيم عناصر النص غير ثابتة دائماً في Go، حتى لو كان النص ثابتاً.</p>
<p>من المؤسف أن Go 1.0 لم ينص على أن عناصر النصوص الثابتة هي أيضاً ثوابت.</p>
<p>وبسبب التوافق العكسي، يصعب تدارك هذا الأمر المؤسف. على سبيل المثال، يُصرَّف البرنامج التالي حالياً دون مشاكل. وهو يطبع <code>185</code> (-71 + 256).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;Go&quot;</span> <span class="hljs-comment">// S[0] == 71</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(-S[<span class="hljs-number">0</span>])
}
</code></pre>
<p>لكن إذا أصبحت عناصر النصوص الثابتة ثوابت، فلن يُصرَّف البرنامج، لأن نوع <code>-S[0]</code> هو <code>byte</code> (أي <code>uint8</code>)، بينما <code>-71</code> يتجاوز نطاق <code>byte</code>.</p>
<p>إنه أمر مؤسف، وهو أيضاً من حسن الحظ.</p>
<p>إذا كانت عناصر النصوص الثابتة ثوابت، فستنشأ التباسات في التحليل في عصر الأجناس العامة المخصصة في Go. منذ Go 1.18، سيُعالَج السطر التالي كتعريف نوع عام، حيث <code>S</code> وسيط نوع و<code>[4]*int</code> قيده.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> T [S [<span class="hljs-number">4</span>]*<span class="hljs-type">int</span>] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>ومع ذلك، إذا كانت عناصر النصوص الثابتة ثوابت، فقد يُعالَج <code>S [4]</code> كقيمة <code>byte</code> ثابتة إذا كان <code>S</code> نصاً ثابتاً. وفي مرحلة التحليل، لا يعرف المصرِّف ما الذي يشير إليه المعرّف <code>int</code>. أنوع أم ثابت صحيح؟ إذا كان يشير إلى ثابت صحيح، وكان <code>S [4]</code> قد يُعالَج كقيمة <code>byte</code> ثابتة، فإن السطر أعلاه تعريف صالح لنوع مصفوفة عادي.</p>
<p>لحسن الحظ، يعرف مصرِّف Go الآن أن <code>S [4]</code> لن يكون ثابتاً أبداً، لذا يحاول دائماً اعتبار السطر أعلاه ليس تعريف نوع مصفوفة عادي. فلا تحدث أي التباسات هنا. ولو كانت عناصر النصوص الثابتة ثوابت، لما كانت صيغة تعريف وسيط النوع المبسطة ممكنة.</p>
<p>هناك <a href="https://github.com/golang/go/issues/6386">مقترح</a> للسماح لـ Go بدعم المصفوفات الثابتة (وقيم مركّبة ثابتة أخرى). لكن تصميم الأجناس العامة المخصصة في Go كاد يحكم على ذلك المقترح بالإعدام. لأنه، وبالمثل، ستؤدي الشيفرة التالية إلى التباسات في التحليل إذا كان يمكن تعريف قيم المصفوفات كثوابت.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> A = [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>}
<span class="hljs-keyword">type</span> BoolArray [A [<span class="hljs-number">1</span>] * <span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
</code></pre>
<h2 id="بالمناسبة-النصوص-الفرعية-أيضا-ليست-ثوابت-أبدا">بالمناسبة، النصوص الفرعية أيضاً ليست ثوابت أبداً</h2>
<p>لا يُصرَّف سطر الشيفرة التالي في Go:</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> _ = <span class="hljs-string">&quot;Google&quot;</span>[:<span class="hljs-number">2</span>]
</code></pre>
<p>في المقابل، يُصرَّف السطر التالي:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = <span class="hljs-string">&quot;Google&quot;</span>[:<span class="hljs-number">2</span>]
</code></pre>
<p>بحكم هذه الحقيقة، سيطبع البرنامج التالي <code>128 0</code> (السبب مشروح <a href="/article/quizzes/operator-3">هنا</a>).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;Go&quot;</span>

<span class="hljs-keyword">var</span> a <span class="hljs-type">byte</span> = <span class="hljs-number">64</span> &lt;&lt; <span class="hljs-built_in">len</span>(S) / <span class="hljs-number">2</span>
<span class="hljs-keyword">var</span> b <span class="hljs-type">byte</span> = <span class="hljs-number">64</span> &lt;&lt; <span class="hljs-built_in">len</span>(S[:]) / <span class="hljs-number">2</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(a, b) <span class="hljs-comment">// 128 0</span>
}
</code></pre>
<p>لذا فإن <a href="https://github.com/golang/go/issues/28591#issuecomment-697357430">جعل النصوص الفرعية للنصوص الثابتة ثوابت سيكسر أيضاً التوافق العكسي</a>.</p>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
