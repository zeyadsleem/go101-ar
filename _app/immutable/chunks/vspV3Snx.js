const s="pointer-indirect-conversion",n="details-and-tips",a="يمكن تحويل قيم نوعين مسمّيين مختلفين من المؤشرات إلى نوع أحدهما الآخر بشكل غير مباشر إذا كان النوعان الأساسيان للنوعين يتشاركان النوع الكامن نفسه",p=[],t=`<p>عموماً، لا يجوز تحويل قيم نوعين من المؤشرات إلى نوع أحدهما الآخر إذا كان النوعان الكامنان لنوعي المؤشر مختلفين. مثلاً، التحويلات الأربعة في الشيفرة التالية كلها غير قانونية.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> IntPtr *<span class="hljs-type">int</span>     <span class="hljs-comment">// النوع الكامن هو *int</span>
<span class="hljs-keyword">type</span> MyIntPtr *MyInt <span class="hljs-comment">// النوع الكامن هو *MyInt</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x IntPtr
	<span class="hljs-keyword">var</span> y MyIntPtr
	x = IntPtr(y)       <span class="hljs-comment">// خطأ</span>
	y = MyIntPtr(x)     <span class="hljs-comment">// خطأ</span>
	<span class="hljs-keyword">var</span> _ = (*<span class="hljs-type">int</span>)(y)   <span class="hljs-comment">// خطأ</span>
	<span class="hljs-keyword">var</span> _ = (*MyInt)(x) <span class="hljs-comment">// خطأ</span>
}
</code></pre>
<p>رغم أن التحويلات الأربعة أعلاه لا يمكن إنجازها مباشرةً، فإنه يمكن إنجازها بشكل غير مباشر. وهذا بفضل كون التحويلات التالية قانونية.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x *<span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> y *MyInt
	x = (*<span class="hljs-type">int</span>)(y)   <span class="hljs-comment">// حسن</span>
	y = (*MyInt)(x) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>السبب في أن التحويلين أعلاه قانونيان هو أنه يمكن تحويل قيم نوعين غير مسمّيين من المؤشرات إلى نوع أحدهما الآخر إذا كان النوعان الأساسيان للنوعين يتشاركان النوع الكامن نفسه. في المثال أعلاه، النوعان الأساسيان لنوعَي <code>x</code> و<code>y</code> هما <code>int</code> و<code>MyInt</code>، وهما يتشاركان النوع الكامن نفسه <code>int</code>، لذا يمكن تحويل <code>x</code> و<code>y</code> إلى نوع أحدهما الآخر.</p>
<p>واستفادةً من الحقيقة المذكورة للتو، يمكن أيضاً تحويل قيم <code>IntPtr</code> و<code>MyIntPtr</code> إلى نوع أحدهما الآخر، مع أن هذه التحويلات يجب أن تكون غير مباشرة، كما هو موضح في الشيفرة التالية.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> IntPtr *<span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> MyIntPtr *MyInt

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x IntPtr
	<span class="hljs-keyword">var</span> y MyIntPtr
	x = IntPtr((*<span class="hljs-type">int</span>)((*MyInt)(y)))     <span class="hljs-comment">// حسن</span>
	y = MyIntPtr(((*MyInt))((*<span class="hljs-type">int</span>)(x))) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">var</span> _ = (*<span class="hljs-type">int</span>)((*MyInt)(y))         <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">var</span> _ = (*MyInt)((*<span class="hljs-type">int</span>)(x))         <span class="hljs-comment">// حسن</span>
}
</code></pre>
`,l={slug:s,group:n,title:a,headings:p,html:t};export{l as default,n as group,p as headings,t as html,s as slug,a as title};
