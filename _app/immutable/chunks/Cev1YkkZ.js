const s="keywords-and-identifiers",n="fundamentals",e="الكلمات المفتاحية والمعرّفات في Go",a=[{depth:2,id:"الكلمات-المفتاحية",text:"الكلمات المفتاحية"},{depth:2,id:"المعرفات",text:"المعرّفات"}],o=`<p>ستقدّم هذه المقالة الكلمات المفتاحية والمعرّفات في Go.</p>
<h2 id="الكلمات-المفتاحية">الكلمات المفتاحية</h2>
<p>الكلمات المفتاحية هي كلمات خاصة تساعد المصرِّفات على فهم شيفرة المستخدم وتحليلها.</p>
<p>حتى الآن (Go 1.25)، لا تمتلك Go سوى 25 كلمة مفتاحية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">break</span>     <span class="hljs-keyword">default</span>      <span class="hljs-function"><span class="hljs-keyword">func</span>    <span class="hljs-title">interface</span>  <span class="hljs-title">select</span></span>
<span class="hljs-keyword">case</span>      <span class="hljs-keyword">defer</span>        <span class="hljs-keyword">go</span>      <span class="hljs-keyword">map</span>        <span class="hljs-keyword">struct</span>
<span class="hljs-keyword">chan</span>      <span class="hljs-keyword">else</span>         <span class="hljs-keyword">goto</span>    <span class="hljs-keyword">package</span>    <span class="hljs-keyword">switch</span>
<span class="hljs-keyword">const</span>     <span class="hljs-keyword">fallthrough</span>  <span class="hljs-keyword">if</span>      <span class="hljs-keyword">range</span>      <span class="hljs-keyword">type</span>
<span class="hljs-keyword">continue</span>  <span class="hljs-keyword">for</span>          <span class="hljs-keyword">import</span>  <span class="hljs-keyword">return</span>     <span class="hljs-keyword">var</span>
</code></pre>
<p>يمكن تصنيفها إلى أربع مجموعات:</p>
<ul>
<li>تُستخدم <code>const</code> و<code>func</code> و<code>import</code> و<code>package</code> و<code>type</code> و<code>var</code> لتعريف جميع أنواع عناصر الشيفرة في برامج Go.</li>
<li>تُستخدم <code>chan</code> و<code>interface</code> و<code>map</code> و<code>struct</code> كأجزاء في بعض تسميات الأنواع المركّبة.</li>
<li>تُستخدم <code>break</code> و<code>case</code> و<code>continue</code> و<code>default</code> و<code>else</code> و<code>fallthrough</code> و<code>for</code> و<code>goto</code> و<code>if</code> و<code>range</code> و<code>return</code> و<code>select</code> و<code>switch</code> للتحكم في تدفق الشيفرة.</li>
<li><code>defer</code> و<code>go</code> هما أيضًا من الكلمات المفتاحية للتحكم في التدفق، لكن بطريقتين خاصتين أخريين. فهما يعدّلان استدعاءات الدوال، وهو ما سنتحدث عنه في <a href="/article/fundamentals/control-flows-more">هذه المقالة</a>.</li>
</ul>
<p>ستُشرح هذه الكلمات المفتاحية بالتفصيل في مقالات أخرى.</p>
<h2 id="المعرفات">المعرّفات</h2>
<p>المعرّف هو رمز يجب أن يتكوّن من حروف Unicode وأرقام Unicode و<code>_</code> (الشرطة السفلية)، وأن يبدأ بحرف Unicode أو <code>_</code>. هنا،</p>
<ul>
<li>حروف Unicode تعني المحارف المعرّفة في فئات الحروف Lu وLl وLt وLm وLo.</li>
<li>أرقام Unicode تعني المحارف المعرّفة في فئة الأرقام Nd من معيار Unicode.</li>
</ul>
<p>لا يمكن استخدام الكلمات المفتاحية كمعرّفات.</p>
<p>المعرّف <code>_</code> معرّف خاص، ويُسمّى المعرّف الفارغ.</p>
<p>سنتعلّم لاحقًا أن جميع أسماء الأنواع والمتغيرات والثوابت والتسميات وأسماء الحزم وأسماء استيراد الحزم يجب أن تكون معرّفات.</p>
<p>يُسمّى المعرّف الذي يبدأ بـ<a href="https://www.fileformat.info/info/unicode/category/Lu/list.htm">حرف Unicode كبير</a> معرّفًا مُصدَّرًا (exported identifier). ويمكن تفسير كلمة «مُصدَّر» بأنها عام (public) في العديد من اللغات الأخرى. أما المعرّفات التي لا تبدأ بحرف Unicode كبير فتُسمّى معرّفات غير مُصدَّرة (non-exported identifiers). ويمكن تفسير كلمة «غير مُصدَّر» بأنها خاص (private) في العديد من اللغات الأخرى. حاليًا (Go 1.25)، تُعتبر المحارف الشرقية حروفًا غير مُصدَّرة. وأحيانًا، تُسمّى المعرّفات غير المُصدَّرة أيضًا المعرّفات غير المُصدَّرة (unexported identifiers).</p>
<p>فيما يلي بعض المعرّفات المُصدَّرة الصحيحة:</p>
<pre><code class="language-go">
Player_9
DoSomething
VERSION
Ĝo
Π
</code></pre>
<p>فيما يلي بعض المعرّفات غير المُصدَّرة الصحيحة:</p>
<pre><code class="language-go">
_
_status
memStat
book
π
一个类型
변수
エラー
</code></pre>
<p>وهذه بعض الرموز التي لا يجوز استخدامها كمعرّفات:</p>
<pre><code class="language-go">
<span class="hljs-comment">// يبدأ برقم Unicode.</span>
<span class="hljs-number">123</span>
<span class="hljs-number">3</span>apples

<span class="hljs-comment">// يحتوي على محارف Unicode لا</span>
<span class="hljs-comment">// تحقق المتطلبات.</span>
a.b
*ptr
$name
a@b.c

<span class="hljs-comment">// هذه كلمات مفتاحية.</span>
<span class="hljs-keyword">type</span>
<span class="hljs-keyword">range</span>
</code></pre>
`,c={slug:s,group:n,title:e,headings:a,html:o};export{c as default,n as group,a as headings,o as html,s as slug,e as title};
