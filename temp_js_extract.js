
        // 鏂囩珷鏁版嵁搴?- 鎵╁睍鍒?0+绡?
        const articles = [
            {
                id: 1,
                title: 'JavaScript 瀵硅薄瀹屽叏鎸囧崡',
                category: 'javascript',
                difficulty: '猸愨瓙',
                date: '2026-04-28',
                tags: ['JavaScript', '瀵硅薄', 'ES6'],
                summary: '娣卞叆瀛︿範 JavaScript 瀵硅薄鐨勫垱寤恒€佸睘鎬х鐞嗐€佹柟娉曞畾涔夈€佸師鍨嬮摼绛夋牳蹇冩蹇点€傚寘鍚疄鎴樻渚嬪拰鏈€浣冲疄璺点€?,
                views: 1200,
                likes: 234,
                comments: 45,
                content: `
                    <h2>JavaScript 瀵硅薄瀹屽叏鎸囧崡</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-28 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>浠€涔堟槸瀵硅薄锛?/h3>
                    <p>JavaScript 瀵硅薄鏄竴涓潪甯稿己澶х殑鐗规€э紝鍏佽鎴戜滑鍒涘缓澶嶆潅鐨勬暟鎹粨鏋勩€傚璞℃槸鐢卞睘鎬у拰鏂规硶缁勬垚鐨勯泦鍚堬紝鍙互鐢ㄦ潵琛ㄧず鐜板疄涓栫晫涓殑浠讳綍浜嬬墿銆?/p>
                    
                    <h3>瀵硅薄鐨勫垱寤烘柟寮?/h3>
                    <p><strong>1. 瀵硅薄瀛楅潰閲?/strong></p>
                    <pre><code>const person = {
  name: '寮犱笁',
  age: 25,
  sayHello: function() {
    console.log('浣犲ソ锛屾垜鏄?' + this.name);
  }
};</code></pre>
                    
                    <p><strong>2. 鏋勯€犲嚱鏁?/strong></p>
                    <pre><code>function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person = new Person('寮犱笁', 25);</code></pre>
                    
                    <p><strong>3. Object.create() 鏂规硶</strong></p>
                    <pre><code>const proto = {
  sayHello: function() { console.log('浣犲ソ'); }
};
const person = Object.create(proto);</code></pre>
                    
                    <h3>瀵硅薄灞炴€х殑鎿嶄綔</h3>
                    <p>瀵硅薄鐨勫睘鎬у彲浠ラ€氳繃鐐瑰彿鎴栨嫭鍙风殑鏂瑰紡璁块棶鍜屼慨鏀癸細</p>
                    <pre><code>person.name = '鏉庡洓';  // 鐐瑰彿璁块棶
person['age'] = 30;     // 鎷彿璁块棶
delete person.age;      // 鍒犻櫎灞炴€?/code></pre>
                    
                    <h3>鍘熷瀷閾?/h3>
                    <p>JavaScript 涓殑缁ф壙鏄€氳繃鍘熷瀷閾惧疄鐜扮殑銆傛瘡涓璞￠兘鏈変竴涓殣钘忕殑[[Prototype]]灞炴€э紝鎸囧悜鍏跺師鍨嬪璞°€?/p>
                    
                    <h3>鏈€浣冲疄璺?/h3>
                    <ul>
                        <li>浣跨敤瀵硅薄瀛楅潰閲忓垱寤虹畝鍗曞璞?/li>
                        <li>浣跨敤绫伙紙ES6锛夋潵鍒涘缓澶嶆潅瀵硅薄</li>
                        <li>閬垮厤姹℃煋鍏ㄥ眬浣滅敤鍩?/li>
                        <li>鍚堢悊浣跨敤缁ф壙鍜岀粍鍚?/li>
                    </ul>
                    
                    <p><strong>闃呰鏈枃鍚庯紝鎮ㄥ皢娣卞叆鐞嗚В JavaScript 瀵硅薄鐨勫伐浣滃師鐞嗭紝鑳藉鍐欏嚭鏇村姞涓撲笟鍜岄珮鏁堢殑浠ｇ爜銆?/strong></p>
                `
            },
            {
                id: 2,
                title: 'HTML5 鏂扮壒鎬ф繁鎺?,
                category: 'html',
                difficulty: '猸?,
                date: '2026-04-27',
                tags: ['HTML5', '璇箟鍖?, 'HTML/CSS'],
                summary: '璇﹁В HTML5 鐨勮涔夊寲鏍囩銆佽〃鍗曞寮恒€佸濯掍綋鏀寔绛夋柊鐗规€с€傚府鍔╀綘蹇€熷崌绾х綉椤电粨鏋勮璁¤兘鍔涖€?,
                views: 2500,
                likes: 512,
                comments: 78,
                content: `
                    <h2>HTML5 鏂扮壒鎬ф繁鎺?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-27 | <strong>闅惧害锛?/strong>猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>HTML5 姒傝堪</h3>
                    <p>HTML5 鏄渶鏂扮殑 HTML 鏍囧噯锛屽畠甯︽潵浜嗚澶氭柊鐗规€э紝浣跨綉椤靛紑鍙戝彉寰楁洿鍔犲己澶у拰鐏垫椿銆?/p>
                    
                    <h3>璇箟鍖栨爣绛?/h3>
                    <p>HTML5 寮曞叆浜嗚澶氳涔夊寲鏍囩锛屼娇浠ｇ爜鏇村叿鍙鎬у拰鍙闂€э細</p>
                    <ul>
                        <li>&lt;header&gt; - 椤甸潰鎴栧尯鍩熺殑澶撮儴</li>
                        <li>&lt;nav&gt; - 瀵艰埅鑿滃崟</li>
                        <li>&lt;article&gt; - 鐙珛鐨勫唴瀹?/li>
                        <li>&lt;section&gt; - 椤甸潰鐨勪竴涓尯鍩?/li>
                        <li>&lt;aside&gt; - 渚ц竟鏍忓唴瀹?/li>
                        <li>&lt;footer&gt; - 椤甸潰鎴栧尯鍩熺殑搴曢儴</li>
                    </ul>
                    
                    <h3>澶氬獟浣撴敮鎸?/h3>
                    <p>HTML5 鍘熺敓鏀寔闊抽鍜岃棰戯紝鏃犻渶浣跨敤 Flash 鎻掍欢銆?/p>
                    <pre><code>&lt;video width="320" height="240" controls&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
&lt;/video&gt;</code></pre>
                    
                    <h3>琛ㄥ崟澧炲己</h3>
                    <p>HTML5 鎻愪緵浜嗗绉嶆柊鐨勮〃鍗曡緭鍏ョ被鍨嬨€?/p>
                    
                    <p><strong>HTML5 鐨勮繖浜涙柊鐗规€уぇ澶ф彁鍗囦簡缃戦〉寮€鍙戠殑鑳藉姏銆?/strong></p>
                `
            },
            {
                id: 3,
                title: '鏁扮粍鎺掑簭绠楁硶瀵规瘮',
                category: 'javascript',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-26',
                tags: ['绠楁硶', '鎺掑簭', '鎬ц兘浼樺寲'],
                summary: '鍐掓场鎺掑簭銆佸揩閫熸帓搴忋€佸綊骞舵帓搴忕瓑澶氱绠楁硶鐨勫疄鐜颁笌鎬ц兘瀵规瘮銆?,
                views: 3100,
                likes: 678,
                comments: 125,
                content: `
                    <h2>鏁扮粍鎺掑簭绠楁硶瀵规瘮</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-26 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>鎺掑簭绠楁硶姒傝堪</h3>
                    <p>鎺掑簭鏄绠楁満绉戝涓渶鍩虹鐨勭畻娉曚箣涓€銆?/p>
                    
                    <h3>1. 鍐掓场鎺掑簭</h3>
                    <p><strong>鏃堕棿澶嶆潅搴︼細</strong>O(n虏)</p>
                    
                    <h3>2. 蹇€熸帓搴?/h3>
                    <p><strong>鏃堕棿澶嶆潅搴︼細</strong>O(n log n)</p>
                    
                    <h3>3. 褰掑苟鎺掑簭</h3>
                    <p><strong>鏃堕棿澶嶆潅搴︼細</strong>O(n log n)</p>
                    
                    <p><strong>鎬荤粨锛?/strong>鍦ㄥ疄闄呭簲鐢ㄤ腑锛屽揩閫熸帓搴忛€氬父鏄渶浼橀€夋嫨銆?/p>
                `
            },
            {
                id: 4,
                title: 'CSS Grid 甯冨眬瀹炴垬',
                category: 'html',
                difficulty: '猸愨瓙',
                date: '2026-04-25',
                tags: ['CSS', 'Grid', 'HTML/CSS'],
                summary: '鎺屾彙 CSS Grid 鐨勫己澶ц兘鍔涳紝浠庡熀纭€姒傚康鍒板鏉傚竷灞€锛屾墦閫犲搷搴斿紡缃戦〉璁捐鐨勫埄鍣ㄣ€?,
                views: 4200,
                likes: 789,
                comments: 156,
                content: `
                    <h2>CSS Grid 甯冨眬瀹炴垬</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-25 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Grid 甯冨眬姒傝堪</h3>
                    <p>CSS Grid 鏄竴涓己澶х殑浜岀淮甯冨眬绯荤粺銆?/p>
                    
                    <p><strong>Grid 鏄幇浠ｇ綉椤佃璁＄殑蹇呭鎶€鑳姐€?/strong></p>
                `
            },
            {
                id: 5,
                title: '寮傛缂栫▼ Promise 璇﹁В',
                category: 'javascript',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-24',
                tags: ['寮傛缂栫▼', 'Promise', 'JavaScript'],
                summary: '浠庡洖璋冨湴鐙卞埌 Promise 鍐嶅埌 async/await锛屽叏闈㈢悊瑙?JavaScript 寮傛缂栫▼鐨勬紨杩涗笌鏈€浣冲疄璺点€?,
                views: 5600,
                likes: 1200,
                comments: 234,
                content: `
                    <h2>寮傛缂栫▼ Promise 璇﹁В</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-24 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>寮傛缂栫▼鐨勬紨杩?/h3>
                    <p>JavaScript 寮傛缂栫▼浠庢渶鍒濈殑鍥炶皟鍑芥暟锛岀粡鍘嗕簡 Promise 鐨勫嚭鐜帮紝鏈€缁堟紨杩涘埌鐜板湪鐨?async/await 璇硶銆?/p>
                    
                    <p><strong>鎺屾彙寮傛缂栫▼鏄垚涓洪珮绾?JavaScript 寮€鍙戣€呯殑鍏抽敭銆?/strong></p>
                `
            },
            {
                id: 6,
                title: 'React Hooks 瀹炴垬鎸囧崡',
                category: 'framework',
                difficulty: '猸愨瓙',
                date: '2026-04-23',
                tags: ['React', 'Hooks', '妗嗘灦'],
                summary: '娣卞叆鎺㈣ useState銆乽seEffect銆乽seContext 绛夊父鐢?Hook锛屼互鍙婂浣曡嚜瀹氫箟 Hook 鎻愰珮浠ｇ爜澶嶇敤鎬с€?,
                views: 6800,
                likes: 1500,
                comments: 298,
                content: `
                    <h2>React Hooks 瀹炴垬鎸囧崡</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-23 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Hooks 浠嬬粛</h3>
                    <p>React Hooks 鏄?React 16.8 寮曞叆鐨勬柊鐗规€э紝璁╀綘涓嶇敤缂栧啓绫荤粍浠跺氨鑳戒娇鐢ㄧ姸鎬佸拰鍏朵粬 React 鐗规€с€?/p>
                    
                    <p><strong>Hooks 浣?React 缁勪欢鏇村姞绠€娲佸拰鍙鐢ㄣ€?/strong></p>
                `
            },
            {
                id: 7,
                title: 'Vue 3 缁勪欢寮€鍙戞渶浣冲疄璺?,
                category: 'framework',
                difficulty: '猸愨瓙',
                date: '2026-04-22',
                tags: ['Vue', '妗嗘灦', 'Vue 3'],
                summary: '鎺㈣ Vue 3 鐨勭粍鍚堝紡 API銆佸搷搴斿紡绯荤粺銆佺粍浠堕€氫俊绛夋牳蹇冩蹇碉紝鎵撻€犻珮鎬ц兘鐨勭幇浠?Web 搴旂敤銆?,
                views: 3400,
                likes: 678,
                comments: 112,
                content: `
                    <h2>Vue 3 缁勪欢寮€鍙戞渶浣冲疄璺?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-22 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Vue 3 鐨勬敼杩?/h3>
                    <p>Vue 3 甯︽潵浜嗘€ц兘鍜屽紑鍙戜綋楠岀殑鏄捐憲鎻愬崌锛岀粍鍚堝紡 API 璁╀唬鐮佺粍缁囨洿鍔犵伒娲汇€?/p>
                    
                    <p><strong>Vue 3 鏄瀯寤虹敤鎴风晫闈㈢殑浼樼妗嗘灦閫夋嫨銆?/strong></p>
                `
            },
            {
                id: 8,
                title: 'Node.js 鍚庣寮€鍙戞寚鍗?,
                category: 'framework',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-21',
                tags: ['Node.js', 'Express', '鍚庣'],
                summary: '瀛︿範浣跨敤 Node.js 鍜?Express 妗嗘灦鏋勫缓楂樻晥鐨勫悗绔湇鍔★紝鍖呮嫭璺敱銆佷腑闂翠欢銆佹暟鎹簱杩炴帴绛夋牳蹇冪煡璇嗐€?,
                views: 4800,
                likes: 892,
                comments: 156,
                content: `
                    <h2>Node.js 鍚庣寮€鍙戞寚鍗?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-21 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Node.js 姒傝堪</h3>
                    <p>Node.js 鏄竴涓熀浜?Chrome V8 寮曟搸鐨?JavaScript 杩愯鏃剁幆澧冿紝浣?JavaScript 鑳藉鐢ㄤ簬鍚庣寮€鍙戙€?/p>
                    
                    <p><strong>Node.js 寮€鍚簡 JavaScript 鍏ㄦ爤寮€鍙戠殑鏂版椂浠ｃ€?/strong></p>
                `
            },
            {
                id: 9,
                title: '鐜颁唬 Web 璁捐瓒嬪娍涓庡疄璺?,
                category: 'web',
                difficulty: '猸愨瓙',
                date: '2026-04-20',
                tags: ['Web璁捐', 'UI璁捐', '鐢ㄦ埛浣撻獙'],
                summary: '鎺㈣ 2026 骞存渶鏂扮殑 Web 璁捐瓒嬪娍锛屽寘鎷瀬绠€涓讳箟銆佹繁鑹叉ā寮忋€佸井浜や簰绛夎璁＄悊蹇电殑搴旂敤銆?,
                views: 2900,
                likes: 534,
                comments: 89,
                content: `
                    <h2>鐜颁唬 Web 璁捐瓒嬪娍涓庡疄璺?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-20 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Web 璁捐鐨勬紨鍙?/h3>
                    <p>Web 璁捐涓嶆柇婕斿彉锛屼粠鏈€鍒濈殑闈欐€侀〉闈㈠埌濡備粖鐨勫姩鎬佷氦浜掍綋楠屻€?/p>
                    
                    <p><strong>濂界殑璁捐鏄敤鎴蜂綋楠屽拰瑙嗚缇庢劅鐨勫畬缇庣粨鍚堛€?/strong></p>
                `
            },
            {
                id: 10,
                title: '鍝嶅簲寮忚璁″畬鍏ㄦ寚鍗?,
                category: 'web',
                difficulty: '猸愨瓙',
                date: '2026-04-19',
                tags: ['Web璁捐', '鍝嶅簲寮忚璁?, 'CSS'],
                summary: '瀛︿範濡備綍璁捐鍜屽紑鍙戣兘澶熷湪鍚勭璁惧涓婂畬缇庢樉绀虹殑鍝嶅簲寮忕綉绔欙紝鎻愬崌鐢ㄦ埛浣撻獙銆?,
                views: 3600,
                likes: 712,
                comments: 134,
                content: `
                    <h2>鍝嶅簲寮忚璁″畬鍏ㄦ寚鍗?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-19 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>鍝嶅簲寮忚璁＄殑閲嶈鎬?/h3>
                    <p>鍦ㄧЩ鍔ㄤ簰鑱旂綉鏃朵唬锛屽搷搴斿紡璁捐宸茬粡鎴愪负蹇呬笉鍙皯鐨勮姹傘€?/p>
                    
                    <p><strong>鍝嶅簲寮忚璁¤缃戠珯鍦ㄤ换浣曡澶囦笂閮芥湁鏈€浣宠〃鐜般€?/strong></p>
                `
            },
            {
                id: 11,
                title: '缃戦〉鎬ц兘浼樺寲缁堟瀬鎸囧崡',
                category: 'web',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-18',
                tags: ['鎬ц兘浼樺寲', '鍓嶇浼樺寲', '鎬ц兘'],
                summary: '娣卞叆鎺㈣缃戦〉鎬ц兘浼樺寲鐨勫悇涓柟闈紝鍖呮嫭鍔犺浇閫熷害銆佹覆鏌撴€ц兘銆佸唴瀛樼鐞嗙瓑锛屾彁鍗囩敤鎴蜂綋楠屻€?,
                views: 5200,
                likes: 1089,
                comments: 198,
                content: `
                    <h2>缃戦〉鎬ц兘浼樺寲缁堟瀬鎸囧崡</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-18 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>鎬ц兘浼樺寲鐨勫繀瑕佹€?/h3>
                    <p>鐢ㄦ埛鏈熸湜缃戠珯蹇€熷姞杞斤紝鑰屾悳绱㈠紩鎿庝篃鏇撮潚鐫愬揩閫熺殑缃戠珯銆傛€ц兘浼樺寲鏄幇浠ｇ綉寮€鍙戠殑鍏抽敭銆?/p>
                    
                    <p><strong>浼樺寲缃戦〉鎬ц兘鍙互鏄捐憲鎻愬崌鐢ㄦ埛婊℃剰搴﹀拰杞寲鐜囥€?/strong></p>
                `
            },
            {
                id: 12,
                title: 'TypeScript 鍏ラ棬涓庤繘闃?,
                category: 'javascript',
                difficulty: '猸愨瓙',
                date: '2026-04-17',
                tags: ['TypeScript', 'JavaScript', '绫诲瀷绯荤粺'],
                summary: '浠?JavaScript 鍒?TypeScript 鐨勮繃娓℃寚鍗楋紝鎺屾彙绫诲瀷绯荤粺銆佹帴鍙ｃ€佹硾鍨嬬瓑鏍稿績姒傚康銆?,
                views: 4100,
                likes: 823,
                comments: 167,
                content: `
                    <h2>TypeScript 鍏ラ棬涓庤繘闃?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-17 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>涓轰粈涔堥€夋嫨 TypeScript锛?/h3>
                    <p>TypeScript 鏄?JavaScript 鐨勮秴闆嗭紝瀹冩坊鍔犱簡绫诲瀷绯荤粺鍜屽叾浠栭珮绾х壒鎬э紝甯姪寮€鍙戣€呮瀯寤烘洿鍙潬鐨勪唬鐮併€?/p>
                    
                    <h3>鍩烘湰绫诲瀷</h3>
                    <pre><code>let name: string = '寮犱笁';
let age: number = 25;
let isStudent: boolean = true;</code></pre>
                    
                    <p><strong>TypeScript 璁╀唬鐮佹洿瀹夊叏銆佹洿鏄撶淮鎶ゃ€?/strong></p>
                `
            },
            {
                id: 13,
                title: 'CSS Flexbox 甯冨眬瀹屽叏鎺屾彙',
                category: 'html',
                difficulty: '猸愨瓙',
                date: '2026-04-16',
                tags: ['CSS', 'Flexbox', '甯冨眬'],
                summary: '娣卞叆瀛︿範 CSS Flexbox 甯冨眬妯″瀷锛屾帉鎻′竴缁村竷灞€鐨勭粓鏋佽В鍐虫柟妗堛€?,
                views: 3800,
                likes: 756,
                comments: 143,
                content: `
                    <h2>CSS Flexbox 甯冨眬瀹屽叏鎺屾彙</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-16 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Flexbox 鏍稿績姒傚康</h3>
                    <p>Flexbox 鏄?CSS3 寮曞叆鐨勫竷灞€妯″潡锛屼笓闂ㄧ敤浜庡鐞嗕竴缁村竷灞€銆?/p>
                    
                    <pre><code>.container {
  display: flex;
  justify-content: center;
  align-items: center;
}</code></pre>
                    
                    <p><strong>Flexbox 鏄幇浠ｇ綉椤靛竷灞€鐨勯閫夋柟妗堛€?/strong></p>
                `
            },
            {
                id: 14,
                title: 'JavaScript 闂寘璇﹁В',
                category: 'javascript',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-15',
                tags: ['JavaScript', '闂寘', '楂樼骇'],
                summary: '娣卞叆鐞嗚В JavaScript 闂寘鐨勫伐浣滃師鐞嗭紝浠ュ強濡備綍鍦ㄥ疄闄呭紑鍙戜腑宸у杩愮敤銆?,
                views: 4500,
                likes: 934,
                comments: 189,
                content: `
                    <h2>JavaScript 闂寘璇﹁В</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-15 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>浠€涔堟槸闂寘锛?/h3>
                    <p>闂寘鏄寚鑳藉璁块棶鍙︿竴涓嚱鏁颁綔鐢ㄥ煙涓彉閲忕殑鍑芥暟銆傚嵆浣垮閮ㄥ嚱鏁板凡缁忔墽琛岋紝鍐呴儴鍑芥暟浠嶇劧鍙互璁块棶杩欎簺鍙橀噺銆?/p>
                    
                    <pre><code>function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}</code></pre>
                    
                    <p><strong>闂寘鏄?JavaScript 鏈€寮哄ぇ浣嗕篃鏈€瀹规槗琚瑙ｇ殑鐗规€т箣涓€銆?/strong></p>
                `
            },
            {
                id: 15,
                title: 'React Router 6 瀹屽叏鎸囧崡',
                category: 'framework',
                difficulty: '猸愨瓙',
                date: '2026-04-14',
                tags: ['React', 'Router', '璺敱'],
                summary: '瀛︿範 React Router 6 鐨勬渶鏂扮壒鎬э紝鍖呮嫭宓屽璺敱銆佸姩鎬佽矾鐢便€佺紪绋嬪紡瀵艰埅绛夈€?,
                views: 3900,
                likes: 812,
                comments: 165,
                content: `
                    <h2>React Router 6 瀹屽叏鎸囧崡</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-14 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>React Router 6 鏂扮壒鎬?/h3>
                    <p>React Router 6 甯︽潵浜嗚澶氶噸澶ф洿鏂帮紝鍖呮嫭鍩轰簬鍑芥暟鐨勮矾鐢遍厤缃€佹敼杩涚殑鍔ㄧ敾鏀寔绛夈€?/p>
                    
                    <pre><code>&lt;Routes&gt;
  &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
  &lt;Route path="/about" element={&lt;About /&gt;} /&gt;
&lt;/Routes&gt;</code></pre>
                    
                    <p><strong>鎺屾彙 React Router 6 鏄瀯寤哄崟椤靛簲鐢ㄧ殑鍩虹銆?/strong></p>
                `
            },
            {
                id: 16,
                title: 'CSS 鍔ㄧ敾涓庤繃娓℃晥鏋?,
                category: 'html',
                difficulty: '猸愨瓙',
                date: '2026-04-13',
                tags: ['CSS', '鍔ㄧ敾', '杩囨浮'],
                summary: '鎺屾彙 CSS 鍔ㄧ敾鍜岃繃娓℃晥鏋滐紝鍒涘缓娴佺晠銆佸惛寮曚汉鐨勭綉椤典氦浜掍綋楠屻€?,
                views: 3200,
                likes: 645,
                comments: 128,
                content: `
                    <h2>CSS 鍔ㄧ敾涓庤繃娓℃晥鏋?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-13 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>CSS 杩囨浮</h3>
                    <p>浣跨敤 transition 灞炴€у彲浠ヨ交鏉惧垱寤哄钩婊戠殑鐘舵€佸彉鍖栨晥鏋溿€?/p>
                    
                    <pre><code>.button {
  transition: all 0.3s ease;
}</code></pre>
                    
                    <h3>CSS 鍔ㄧ敾</h3>
                    <p>浣跨敤 @keyframes 瀹氫箟鏇村鏉傜殑鍔ㄧ敾搴忓垪銆?/p>
                    
                    <p><strong>鍔ㄧ敾鏁堟灉鑳芥樉钁楁彁鍗囩敤鎴蜂綋楠屻€?/strong></p>
                `
            },
            {
                id: 17,
                title: 'JavaScript 寮傛杩唬鍣ㄤ笌鐢熸垚鍣?,
                category: 'javascript',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-12',
                tags: ['JavaScript', '鐢熸垚鍣?, '杩唬鍣?],
                summary: '娣卞叆瀛︿範 ES6+ 涓殑鐢熸垚鍣ㄥ拰寮傛杩唬鍣紝鎺屾彙寮傛缂栫▼鐨勬柊鑼冨紡銆?,
                views: 2800,
                likes: 567,
                comments: 98,
                content: `
                    <h2>JavaScript 寮傛杩唬鍣ㄤ笌鐢熸垚鍣?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-12 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>鐢熸垚鍣ㄥ嚱鏁?/h3>
                    <p>鐢熸垚鍣ㄦ槸涓€绉嶅彲鏆傚仠鍜屾仮澶嶆墽琛岀殑鍑芥暟銆?/p>
                    
                    <pre><code>function* gen() {
  yield 1;
  yield 2;
  yield 3;
}</code></pre>
                    
                    <p><strong>鐢熸垚鍣ㄤ负寮傛缂栫▼鎻愪緵浜嗗己澶х殑鎺у埗娴併€?/strong></p>
                `
            },
            {
                id: 18,
                title: 'Vuex 4 鐘舵€佺鐞嗗畬鍏ㄦ寚鍗?,
                category: 'framework',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-11',
                tags: ['Vue', 'Vuex', '鐘舵€佺鐞?],
                summary: '瀛︿範 Vue 4 鐨勭姸鎬佺鐞嗘ā寮忥紝鍖呮嫭 state銆乬etters銆乵utations銆乤ctions 鐨勪娇鐢ㄣ€?,
                views: 3600,
                likes: 723,
                comments: 145,
                content: `
                    <h2>Vuex 4 鐘舵€佺鐞嗗畬鍏ㄦ寚鍗?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-11 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>Vuex 鏍稿績姒傚康</h3>
                    <p>Vuex 鏄?Vue.js 鐨勫畼鏂圭姸鎬佺鐞嗗簱锛岄噰鐢ㄩ泦涓紡瀛樺偍绠＄悊搴旂敤鐘舵€併€?/p>
                    
                    <pre><code>const store = createStore({
  state: () => ({ count: 0 }),
  mutations: {
    increment(state) { state.count++ }
  }
});</code></pre>
                    
                    <p><strong>Vuex 璁╁ぇ鍨?Vue 搴旂敤鐨勭姸鎬佺鐞嗗彉寰楃畝鍗曘€?/strong></p>
                `
            },
            {
                id: 19,
                title: 'Web 瀹夊叏瀹炴垬锛歑SS 涓?CSRF 闃叉姢',
                category: 'web',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-10',
                tags: ['Web瀹夊叏', 'XSS', 'CSRF'],
                summary: '娣卞叆浜嗚В Web 甯歌瀹夊叏婕忔礊锛屽涔犲浣曢槻鎶?XSS銆丆SRF 绛夋敾鍑汇€?,
                views: 4100,
                likes: 867,
                comments: 178,
                content: `
                    <h2>Web 瀹夊叏瀹炴垬锛歑SS 涓?CSRF 闃叉姢</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-10 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>XSS 鏀诲嚮涓庨槻鎶?/h3>
                    <p>璺ㄧ珯鑴氭湰鏀诲嚮锛圶SS锛夋槸鏈€甯歌鐨?Web 瀹夊叏婕忔礊涔嬩竴銆傞槻鎶ゆ帾鏂藉寘鎷緭鍏ラ獙璇併€佽緭鍑虹紪鐮佺瓑銆?/p>
                    
                    <h3>CSRF 鏀诲嚮涓庨槻鎶?/h3>
                    <p>璺ㄧ珯璇锋眰浼€狅紙CSRF锛夊埄鐢ㄧ敤鎴峰凡鐧诲綍鐨勮韩浠藉彂璧锋伓鎰忚姹傘€備娇鐢?CSRF Token 鏄湁鏁堢殑闃叉姢鏂规硶銆?/p>
                    
                    <p><strong>瀹夊叏鏄?Web 寮€鍙戜腑涓嶅彲蹇借鐨勯噸瑕佺幆鑺傘€?/strong></p>
                `
            },
            {
                id: 20,
                title: 'GraphQL 涓?RESTful API 瀵规瘮',
                category: 'framework',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-09',
                tags: ['GraphQL', 'API', '鍚庣'],
                summary: '瀵规瘮 GraphQL 鍜?RESTful API 鐨勪紭缂虹偣锛屽府鍔╀綘閫夋嫨鍚堥€傜殑 API 璁捐椋庢牸銆?,
                views: 3300,
                likes: 689,
                comments: 132,
                content: `
                    <h2>GraphQL 涓?RESTful API 瀵规瘮</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-09 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>RESTful API 浼樺娍</h3>
                    <p>RESTful 鏄洰鍓嶆渶娴佽鐨?API 璁捐椋庢牸锛岀畝娲併€佹槗鐞嗚В銆佺紦瀛樺弸濂姐€?/p>
                    
                    <h3>GraphQL 浼樺娍</h3>
                    <p>GraphQL 鍏佽瀹㈡埛绔簿纭寚瀹氶渶瑕佺殑鏁版嵁锛屽噺灏戠綉缁滆姹傛鏁般€?/p>
                    
                    <p><strong>閫夋嫨鍚堥€傜殑 API 椋庢牸鍙栧喅浜庡叿浣撻渶姹傘€?/strong></p>
                `
            },
            {
                id: 21,
                title: 'PWA 娓愯繘寮?Web 搴旂敤寮€鍙?,
                category: 'web',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-08',
                tags: ['PWA', 'Service Worker', '绂荤嚎'],
                summary: '瀛︿範濡備綍鏋勫缓鍙畨瑁呫€佸彲绂荤嚎浣跨敤鐨勬笎杩涘紡 Web 搴旂敤銆?,
                views: 2900,
                likes: 598,
                comments: 112,
                content: `
                    <h2>PWA 娓愯繘寮?Web 搴旂敤寮€鍙?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-08 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>PWA 鏍稿績鐗规€?/h3>
                    <p>娓愯繘寮?Web 搴旂敤锛圥WA锛夌粨鍚堜簡 Web 鍜屽師鐢熷簲鐢ㄧ殑浼樺娍锛屾彁渚涚绾夸娇鐢ㄣ€佹帹閫侀€氱煡绛夊姛鑳姐€?/p>
                    
                    <pre><code>// Service Worker 娉ㄥ唽
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}</code></pre>
                    
                    <p><strong>PWA 鏄?Web 搴旂敤鐨勬湭鏉ュ彂灞曟柟鍚戙€?/strong></p>
                `
            },
            {
                id: 22,
                title: 'JavaScript 妯″潡鍖栧紑鍙戣瑙?,
                category: 'javascript',
                difficulty: '猸愨瓙',
                date: '2026-04-07',
                tags: ['JavaScript', '妯″潡鍖?, 'ES6'],
                summary: '浠?CommonJS 鍒?ES Modules锛屽叏闈㈡帉鎻?JavaScript 妯″潡鍖栧紑鍙戠殑鍚勭鏂瑰紡銆?,
                views: 3700,
                likes: 745,
                comments: 148,
                content: `
                    <h2>JavaScript 妯″潡鍖栧紑鍙戣瑙?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-07 | <strong>闅惧害锛?/strong>猸愨瓙 | <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>妯″潡鍖栧彂灞曞巻绋?/h3>
                    <p>浠庢渶鍒濈殑鍏ㄥ眬鍑芥暟锛屽埌 CommonJS銆丄MD銆丆MD锛屽啀鍒?ES Modules锛孞avaScript 妯″潡鍖栦笉鏂紨杩涖€?/p>
                    
                    <pre><code>// ES Modules
import { name } from './module.js';
export default function() {}</code></pre>
                    
                    <p><strong>妯″潡鍖栨槸鏋勫缓澶у瀷 JavaScript 搴旂敤鐨勫熀纭€銆?/strong></p>
                `
            },
            {
                id: 23,
                title: 'CSS 鍙橀噺涓庤嚜瀹氫箟灞炴€?,
                category: 'html',
                difficulty: '猸?,
                date: '2026-04-06',
                tags: ['CSS', '鍙橀噺', '涓婚'],
                summary: '浣跨敤 CSS 鍙橀噺瀹炵幇涓婚鍒囨崲銆佸姩鎬佹牱寮忥紝鎵撻€犲彲缁存姢鐨?CSS 浠ｇ爜銆?,
                views: 2600,
                likes: 523,
                comments: 87,
                content: `
                    <h2>CSS 鍙橀噺涓庤嚜瀹氫箟灞炴€?/h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-06 | <strong>闅惧害锛?/strong>猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>CSS 鍙橀噺鍩虹</h3>
                    <p>CSS 鑷畾涔夊睘鎬э紙鍙橀噺锛夊厑璁告垜浠湪 CSS 涓畾涔夊彲澶嶇敤鐨勫€笺€?/p>
                    
                    <pre><code>:root {
  --primary-color: #667eea;
}
.button {
  background: var(--primary-color);
}</code></pre>
                    
                    <p><strong>CSS 鍙橀噺璁╂牱寮忎唬鐮佹洿鍔犵伒娲诲拰鍙淮鎶ゃ€?/strong></p>
                `
            },
            {
                id: 24,
                title: 'Next.js 13 App Router 瀹屽叏鎸囧崡',
                category: 'framework',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-05',
                tags: ['Next.js', 'React', '鍏ㄦ爤'],
                summary: '娣卞叆瀛︿範 Next.js 13 鐨?App Router锛屾帉鎻℃湇鍔＄娓叉煋銆侀潤鎬佺敓鎴愮瓑楂樼骇鐗规€с€?,
                views: 4400,
                likes: 912,
                comments: 186,
                content: `
                    <h2>Next.js 13 App Router 瀹屽叏鎸囧崡</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-05 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>App Router 鏂扮壒鎬?/h3>
                    <p>Next.js 13 寮曞叆浜嗗叏鏂扮殑 App Router锛屽甫鏉ュ熀浜庢枃浠剁郴缁熺殑璺敱銆佸竷灞€宓屽绛夌壒鎬с€?/p>
                    
                    <pre><code>// app/page.tsx
export default function Home() {
  return &lt;h1&gt;Welcome to Next.js 13!&lt;/h1&gt;
}</code></pre>
                    
                    <p><strong>Next.js 13 鏄瀯寤虹幇浠?React 搴旂敤鐨勬渶浣抽€夋嫨銆?/strong></p>
                `
            },
            {
                id: 25,
                title: 'JavaScript 浜嬩欢寰幆鏈哄埗璇﹁В',
                category: 'javascript',
                difficulty: '猸愨瓙猸?,
                date: '2026-04-04',
                tags: ['JavaScript', '浜嬩欢寰幆', '寮傛'],
                summary: '娣卞叆鐞嗚В JavaScript 鐨勪簨浠跺惊鐜€佸畯浠诲姟涓庡井浠诲姟锛屽交搴曟帉鎻″紓姝ョ紪绋嬪師鐞嗐€?,
                views: 5100,
                likes: 1056,
                comments: 213,
                content: `
                    <h2>JavaScript 浜嬩欢寰幆鏈哄埗璇﹁В</h2>
                    <p><strong>鍙戝竷鏃ユ湡锛?/strong>2026-04-04 | <strong>闅惧害锛?/strong>猸愨瓙猸?| <strong>浣滆€咃細</strong>Code Master</p>
                    <hr>
                    <h3>浜嬩欢寰幆鍘熺悊</h3>
                    <p>JavaScript 鏄崟绾跨▼璇█锛岄€氳繃浜嬩欢寰幆鏈哄埗瀹炵幇寮傛鎿嶄綔銆?/p>
                    
                    <h3>瀹忎换鍔′笌寰换鍔?/h3>
                    <p>瀹忎换鍔″寘鎷?setTimeout銆乻etInterval 绛夛紝寰换鍔″寘鎷?Promise.then銆丮utationObserver 绛夈€?/p>
                    
                    <pre><code>console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// 杈撳嚭: 1, 4, 3, 2</code></pre>
                    
                    <p><strong>鐞嗚В浜嬩欢寰幆鏄帉鎻?JavaScript 寮傛缂栫▼鐨勫叧閿€?/strong></p>
                `
            }
        ];

        let currentView = 'list';
        let currentArticleId = null;
        let currentFilter = 'all';

        // 鐢ㄦ埛鏁版嵁瀛樺偍锛堜娇鐢?localStorage锛?
        const userData = {
            likedArticles: JSON.parse(localStorage.getItem('likedArticles') || '[]'),
            favoriteArticles: JSON.parse(localStorage.getItem('favoriteArticles') || '[]'),
            readArticles: JSON.parse(localStorage.getItem('readArticles') || '[]'),
            sharedArticles: JSON.parse(localStorage.getItem('sharedArticles') || '[]'),
            searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
            comments: JSON.parse(localStorage.getItem('comments') || '[]')
        };

        // 淇濆瓨鐢ㄦ埛鏁版嵁鍒?localStorage
        function saveUserData() {
            localStorage.setItem('likedArticles', JSON.stringify(userData.likedArticles));
            localStorage.setItem('favoriteArticles', JSON.stringify(userData.favoriteArticles));
            localStorage.setItem('readArticles', JSON.stringify(userData.readArticles));
            localStorage.setItem('sharedArticles', JSON.stringify(userData.sharedArticles));
            localStorage.setItem('searchHistory', JSON.stringify(userData.searchHistory));
            localStorage.setItem('comments', JSON.stringify(userData.comments));
        }

        // 鍒濆鍖?
        document.addEventListener('DOMContentLoaded', function() {
            renderArticleList();
            setupEventListeners();
        });

        // 璁剧疆浜嬩欢鐩戝惉
        function setupEventListeners() {
            // 鎼滅储妗嗕簨浠?
            document.getElementById('searchInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });

            // 鎼滅储鎸夐挳鐐瑰嚮
            document.querySelector('.search-container button').addEventListener('click', performSearch);

            // 鏂囩珷鍗＄墖鐐瑰嚮浜嬩欢
            document.addEventListener('click', function(e) {
                const readMoreBtn = e.target.closest('.read-more');
                if (readMoreBtn) {
                    e.preventDefault();
                    const articleId = parseInt(readMoreBtn.getAttribute('data-article-id'));
                    viewArticle(articleId);
                }

                const tagElement = e.target.closest('.tag');
                if (tagElement) {
                    const tagName = tagElement.textContent.replace('#', '');
                    searchByTag(tagName);
                }

                const tagCloudLink = e.target.closest('.tag-cloud a');
                if (tagCloudLink) {
                    e.preventDefault();
                    const tagName = tagCloudLink.textContent;
                    searchByTag(tagName);
                }

                const sidebarLink = e.target.closest('.sidebar-box a[href^="article"]');
                if (sidebarLink && sidebarLink.getAttribute('data-article-id')) {
                    e.preventDefault();
                    const articleId = parseInt(sidebarLink.getAttribute('data-article-id'));
                    viewArticle(articleId);
                }
            });

            // 缁熻淇℃伅鐐瑰嚮
            document.addEventListener('click', function(e) {
                const stat = e.target.closest('.stat');
                if (stat) {
                    if (stat.textContent.includes('鉂わ笍')) {
                        alert('鎰熻阿鎮ㄧ殑鐐硅禐锛佲潳锔?);
                    } else if (stat.textContent.includes('馃憗锔?)) {
                        alert('宸茶褰曟偍鐨勯槄璇伙紒馃憖');
                    } else if (stat.textContent.includes('馃挰')) {
                        alert('鎰熻阿鎮ㄧ殑璇勮锛侌煉?);
                    }
                }
            });
        }

        // 娓叉煋鏂囩珷鍒楄〃
        function renderArticleList() {
            const contentArea = document.querySelector('.content-area');
            let filteredArticles = articles;

            // 鎸夊垎绫昏繃婊?
            if (currentFilter !== 'all') {
                filteredArticles = articles.filter(a => a.category === currentFilter);
            }

            // 鎸夋悳绱㈣瘝杩囨护
            const searchKeyword = document.getElementById('searchInput').value.toLowerCase();
            if (searchKeyword) {
                filteredArticles = filteredArticles.filter(a => 
                    a.title.toLowerCase().includes(searchKeyword) ||
                    a.summary.toLowerCase().includes(searchKeyword) ||
                    a.tags.some(tag => tag.toLowerCase().includes(searchKeyword))
                );
            }

            contentArea.innerHTML = filteredArticles.map(article => `
                <div class="article-card">
                    <div class="article-header">
                        <h2>${article.title}</h2>
                        <span class="article-meta">${article.date} | 闅惧害: ${article.difficulty}</span>
                    </div>
                    <div class="article-body">
                        <p>${article.summary}</p>
                        <div class="article-tags">
                            ${article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                        </div>
                        <div class="article-actions">
                            <a href="#" class="read-more" data-article-id="${article.id}">闃呰鍏ㄦ枃 鈫?/a>
                            <div class="article-stats">
                                <span class="stat">馃憗锔?${article.views.toLocaleString()}</span>
                                <span class="stat">鉂わ笍 ${article.likes.toLocaleString()}</span>
                                <span class="stat">馃挰 ${article.comments}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            if (filteredArticles.length === 0) {
                contentArea.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;"><h3>鏈壘鍒板尮閰嶇殑鏂囩珷</h3><p>璇峰皾璇曞叾浠栨悳绱㈣瘝鎴栧垎绫?/p></div>';
            }
        }

        // 鎼滅储鍔熻兘
        function performSearch() {
            currentFilter = 'all';
            updateFilterButtons('all');
            renderArticleList();
        }

        // 鎸夋爣绛炬悳绱?
        function searchByTag(tagName) {
            document.getElementById('searchInput').value = tagName;
            currentFilter = 'all';
            updateFilterButtons('all');
            renderArticleList();
        }

        // 鍒嗙被杩囨护
        function filterCategory(category) {
            currentFilter = category;
            updateFilterButtons(category);
            document.getElementById('searchInput').value = '';
            renderArticleList();
        }

        // 鏇存柊杩囨护鎸夐挳鐘舵€?
        function updateFilterButtons(activeCategory) {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.textContent.includes(getCategoryDisplay(activeCategory))) {
                    btn.classList.add('active');
                }
            });
        }

        // 鑾峰彇鍒嗙被鏄剧ず鍚嶇О
        function getCategoryDisplay(category) {
            const map = {
                'all': '鍏ㄩ儴',
                'javascript': 'JavaScript',
                'html': 'HTML/CSS',
                'framework': '妗嗘灦',
                'web': 'Web璁捐'
            };
            return map[category] || category;
        }

        // 鏌ョ湅鏂囩珷璇︽儏
        function viewArticle(articleId) {
            const article = articles.find(a => a.id === articleId);
            if (!article) return;

            // 璁板綍闃呰鍘嗗彶
            if (!userData.readArticles.includes(articleId)) {
                userData.readArticles.push(articleId);
                saveUserData();
            }

            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖鍒楄〃</button>
                        
                        <div class="article-content" style="line-height: 1.8; color: #333;">
                            ${article.content}
                        </div>
                        
                        <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #eee;">
                            <div style="display: flex; gap: 30px; margin-bottom: 30px;">
                                <span style="color: #666;">馃憗锔?闃呰: ${article.views.toLocaleString()}</span>
                                <span style="color: #666;">鉂わ笍 鐐硅禐: ${article.likes.toLocaleString()}</span>
                                <span style="color: #666;">馃挰 璇勮: ${article.comments}</span>
                            </div>
                            
                            <div style="display: flex; gap: 10px; margin-top: 20px;">
                                <button onclick="likeArticle(${article.id})" style="background: #fff0f5; color: #e91e63; border: 2px solid #e91e63; padding: 10px 20px; border-radius: 20px; cursor: pointer; font-weight: 600;">鉂わ笍 鐐硅禐姝ゆ枃</button>
                                <button onclick="shareArticle('${article.title}')" style="background: #e3f2fd; color: #2196f3; border: 2px solid #2196f3; padding: 10px 20px; border-radius: 20px; cursor: pointer; font-weight: 600;">馃摙 鍒嗕韩鏂囩珷</button>
                                <button onclick="addToFavorite(${article.id})" style="background: #fff3e0; color: #ff9800; border: 2px solid #ff9800; padding: 10px 20px; border-radius: 20px; cursor: pointer; font-weight: 600;">猸?鏀惰棌</button>
                            </div>
                        </div>
                        
                        <div style="margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
                            <h4 style="color: #667eea; margin-bottom: 15px;">鐩稿叧鏂囩珷</h4>
                            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
                                ${getRelatedArticles(article.id).map(related => `
                                    <div style="background: white; padding: 15px; border-radius: 8px; cursor: pointer; transition: 0.3s;" onclick="viewArticle(${related.id})" onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 5px 15px rgba(0,0,0,0.1)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                        <h5 style="color: #667eea; margin-bottom: 10px;">${related.title}</h5>
                                        <p style="font-size: 0.9em; color: #666; margin-bottom: 10px;">${related.summary.substring(0, 60)}...</p>
                                        <span style="color: #999; font-size: 0.85em;">${related.date}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 鑾峰彇鐩稿叧鏂囩珷
        function getRelatedArticles(articleId, limit = 3) {
            const article = articles.find(a => a.id === articleId);
            return articles
                .filter(a => a.id !== articleId && a.category === article.category)
                .slice(0, limit);
        }

        // 杩斿洖鍒楄〃
        function backToList() {
            location.reload();
        }

        // 鐐硅禐鏂囩珷 - 瀹為檯淇濆瓨鍒版湰鍦板瓨鍌?
        function likeArticle(articleId) {
            const article = articles.find(a => a.id === articleId);
            if (!userData.likedArticles.includes(articleId)) {
                userData.likedArticles.push(articleId);
                saveUserData();
                showToast('鉂わ笍 鐐硅禐鎴愬姛锛佸凡娣诲姞鍒版偍鐨勭偣璧炲垪琛?);
            } else {
                userData.likedArticles = userData.likedArticles.filter(id => id !== articleId);
                saveUserData();
                showToast('馃挃 宸插彇娑堢偣璧?);
            }
        }

        // 鍒嗕韩鏂囩珷 - 瀹為檯澶嶅埗鍒板壀璐存澘骞惰褰?
        function shareArticle(title) {
            const article = articles.find(a => a.title === title);
            const articleId = article ? article.id : 0;
            const articleUrl = window.location.href.split('?')[0] + '?article=' + encodeURIComponent(title);
            
            // 璁板綍鍒嗕韩
            if (articleId && !userData.sharedArticles.includes(articleId)) {
                userData.sharedArticles.push(articleId);
                saveUserData();
            }
            
            navigator.clipboard.writeText(articleUrl).then(() => {
                showToast('馃摙 閾炬帴宸插鍒跺埌鍓创鏉匡紒\n鍙互绮樿创鍒板井淇°€佸井鍗氱瓑骞冲彴鍒嗕韩');
            }).catch(() => {
                showToast('馃摙 鏂囩珷閾炬帴锛歕n' + articleUrl + '\n\n璇锋墜鍔ㄥ鍒跺垎浜?);
            });
        }

        // 鏀惰棌鏂囩珷 - 瀹為檯淇濆瓨鍒版湰鍦板瓨鍌?
        function addToFavorite(articleId) {
            const article = articles.find(a => a.id === articleId);
            if (!userData.favoriteArticles.includes(articleId)) {
                userData.favoriteArticles.push(articleId);
                saveUserData();
                showToast('猸?鏀惰棌鎴愬姛锛佸凡娣诲姞鍒?鎴戠殑鏀惰棌"');
            } else {
                userData.favoriteArticles = userData.favoriteArticles.filter(id => id !== articleId);
                saveUserData();
                showToast('馃棏锔?宸插彇娑堟敹钘?);
            }
        }

        // 鏄剧ず鎻愮ず娑堟伅
        function showToast(message) {
            // 绉婚櫎宸插瓨鍦ㄧ殑 toast
            const existingToast = document.querySelector('.toast');
            if (existingToast) existingToast.remove();

            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.style.cssText = `
                position: fixed;
                top: 100px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 15px 30px;
                border-radius: 30px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                z-index: 10000;
                font-size: 1em;
                max-width: 80%;
                text-align: center;
                animation: slideDown 0.3s ease-out;
                white-space: pre-line;
            `;
            toast.textContent = message;
            document.body.appendChild(toast);

            setTimeout(() => {
                toast.style.animation = 'slideUp 0.3s ease-in';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        // 棣栭〉 - 瀹屾暣鍔熻兘
        function showHome() {
            currentFilter = 'all';
            document.getElementById('searchInput').value = '';
            updateFilterButtons('all');
            
            const mainContainer = document.querySelector('.main-container');
            mainContainer.style.display = 'grid';
            mainContainer.style.gridTemplateColumns = '1fr 280px';
            mainContainer.innerHTML = `
                <div class="articles-section">
                    <div class="category-filters">
                        <button class="filter-btn active" onclick="filterCategory('all')">鍏ㄩ儴</button>
                        <button class="filter-btn" onclick="filterCategory('javascript')">JavaScript</button>
                        <button class="filter-btn" onclick="filterCategory('html')">HTML/CSS</button>
                        <button class="filter-btn" onclick="filterCategory('framework')">妗嗘灦</button>
                        <button class="filter-btn" onclick="filterCategory('web')">Web璁捐</button>
                    </div>
                    <div class="content-area" id="articleList"></div>
                </div>
                ${document.querySelector('.sidebar').outerHTML}
            `;
            
            renderArticleList();
            setupEventListeners();
            showToast('馃彔 宸茶繑鍥為椤?- 鏄剧ず鍏ㄩ儴鏂囩珷');
        }

        // 鏂囩珷鍒楄〃 - 瀹屾暣鍔熻兘
        function showArticles() {
            currentFilter = 'all';
            document.getElementById('searchInput').value = '';
            updateFilterButtons('all');
            
            const mainContainer = document.querySelector('.main-container');
            mainContainer.style.display = 'grid';
            mainContainer.style.gridTemplateColumns = '1fr 280px';
            mainContainer.innerHTML = `
                <div class="articles-section">
                    <div class="category-filters">
                        <button class="filter-btn active" onclick="filterCategory('all')">鍏ㄩ儴</button>
                        <button class="filter-btn" onclick="filterCategory('javascript')">JavaScript</button>
                        <button class="filter-btn" onclick="filterCategory('html')">HTML/CSS</button>
                        <button class="filter-btn" onclick="filterCategory('framework')">妗嗘灦</button>
                        <button class="filter-btn" onclick="filterCategory('web')">Web璁捐</button>
                    </div>
                    <div class="content-area" id="articleList"></div>
                </div>
                ${document.querySelector('.sidebar').outerHTML}
            `;
            
            renderArticleList();
            setupEventListeners();
            showToast('馃摑 鏄剧ず鍏ㄩ儴鏂囩珷');
        }

        // 鏁欑▼鏁版嵁
        const tutorials = [
            {
                id: 1,
                title: 'JavaScript 鍩虹鍏ラ棬',
                category: 'javascript',
                level: '鍏ラ棬',
                duration: '2灏忔椂',
                chapters: 8,
                students: 15680,
                rating: 4.8,
                description: '浠庨浂寮€濮嬪涔?JavaScript锛屾帉鎻″熀鏈娉曘€佹暟鎹被鍨嬨€佽繍绠楃銆佹帶鍒剁粨鏋勭瓑鏍稿績姒傚康銆?,
                outline: [
                    '绗竴绔狅細JavaScript 绠€浠嬩笌鐜鎼缓',
                    '绗簩绔狅細鍙橀噺涓庢暟鎹被鍨?,
                    '绗笁绔狅細杩愮畻绗︿笌琛ㄨ揪寮?,
                    '绗洓绔狅細鏉′欢璇彞涓庡垎鏀粨鏋?,
                    '绗簲绔狅細寰幆缁撴瀯涓庤凯浠?,
                    '绗叚绔狅細鍑芥暟瀹氫箟涓庤皟鐢?,
                    '绗竷绔狅細鏁扮粍鎿嶄綔涓庡簲鐢?,
                    '绗叓绔狅細瀵硅薄涓庨潰鍚戝璞＄紪绋嬪熀纭€'
                ],
                content: `
                    <h2>JavaScript 鍩虹鍏ラ棬</h2>
                    <p><strong>璇剧▼鏃堕暱锛?/strong>2灏忔椂 | <strong>闅惧害锛?/strong>鍏ラ棬 | <strong>绔犺妭锛?/strong>8绔?/p>
                    <hr>
                    <h3>璇剧▼姒傝堪</h3>
                    <p>鏈绋嬩笓涓?JavaScript 鍒濆鑰呰璁★紝閫氳繃澶ч噺鐨勫疄渚嬪拰缁冧範锛屽府鍔╀綘蹇€熸帉鎻?JavaScript 鐨勫熀纭€鐭ヨ瘑銆?/p>
                    
                    <h3>绗竴绔狅細JavaScript 绠€浠嬩笌鐜鎼缓</h3>
                    <p>JavaScript 鏄竴绉嶈繍琛屽湪娴忚鍣ㄤ腑鐨勮剼鏈瑷€锛屾渶鍒濈敱 Netscape 鍏徃浜?1995 骞村紑鍙戙€傚浠婏紝JavaScript 宸茬粡鎴愪负 Web 寮€鍙戠殑鏍稿績璇█锛屼笉浠呭彲浠ョ敤浜庡墠绔紑鍙戯紝杩樺彲浠ョ敤浜庡悗绔紑鍙戯紙Node.js锛夈€佺Щ鍔ㄥ簲鐢ㄥ紑鍙戯紙React Native锛夈€佹闈㈠簲鐢ㄥ紑鍙戯紙Electron锛夌瓑銆?/p>
                    
                    <h4>1.1 JavaScript 鐨勫彂灞曞巻绋?/h4>
                    <ul>
                        <li><strong>1995骞达細</strong>Brendan Eich 鍦?Netscape 鍒涢€犱簡 JavaScript锛屾渶鍒濆懡鍚嶄负 Mocha锛屽悗鏀瑰悕涓?LiveScript</li>
                        <li><strong>1997骞达細</strong>ECMA 鍥介檯缁勭粐鍙戝竷 ECMAScript 鏍囧噯锛圗S1锛夛紝寮€濮嬫爣鍑嗗寲 JavaScript</li>
                        <li><strong>2005骞达細</strong>AJAX 鎶€鏈叴璧凤紝Google Maps 绛夊簲鐢ㄥ睍绀?JavaScript 鐨勫己澶ц兘鍔?/li>
                        <li><strong>2008骞达細</strong>V8 寮曟搸鍙戝竷锛孞avaScript 鎬ц兘澶у箙鎻愬崌</li>
                        <li><strong>2009骞达細</strong>Node.js 鍑虹幇锛孞avaScript 寮€濮嬬敤浜庡悗绔紑鍙?/li>
                        <li><strong>2015骞达細</strong>ES6锛圗CMAScript 2015锛夊彂甯冿紝甯︽潵澶ч噺鏂扮壒鎬э紝鍖呮嫭绫汇€佹ā鍧椼€佺澶村嚱鏁般€丳romise 绛?/li>
                        <li><strong>鑷充粖锛?/strong>JavaScript 鎴愪负鏈€娴佽鐨勭紪绋嬭瑷€涔嬩竴锛屽箍娉涘簲鐢ㄤ簬 Web銆佺Щ鍔ㄧ銆佹父鎴忋€佹暟鎹彲瑙嗗寲绛夐鍩?/li>
                    </ul>
                    
                    <h4>1.2 寮€鍙戠幆澧冩惌寤?/h4>
                    <p>寮€濮?JavaScript 寮€鍙戦潪甯哥畝鍗曪紝浣犲彧闇€瑕侊細</p>
                    <ol>
                        <li>涓€涓幇浠ｆ祻瑙堝櫒锛圕hrome銆丗irefox銆丒dge銆丼afari 绛夛級</li>
                        <li>涓€涓枃鏈紪杈戝櫒锛圴S Code銆丼ublime Text銆乂im銆乄ebStorm 绛夛級</li>
                        <li>锛堝彲閫夛級Node.js 杩愯鐜锛岀敤浜庢湇鍔＄ JavaScript 寮€鍙?/li>
                    </ol>
                    
                    <h4>1.3 鍦?HTML 涓祵鍏?JavaScript</h4>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="zh-CN"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;JavaScript 鍏ラ棬&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;鎴戠殑绗竴涓?JavaScript 绋嬪簭&lt;/h1&gt;
    &lt;p id="demo"&gt;杩欓噷灏嗚 JavaScript 淇敼&lt;/p&gt;
    
    &lt;script&gt;
        // 鍦ㄦ祻瑙堝櫒鎺у埗鍙颁腑杈撳叆
        console.log('Hello, World!');
        
        // 鎴栬€呮搷浣?DOM
        document.getElementById('demo').innerHTML = 'Hello, JavaScript!';
    &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    
                    <h4>1.4 澶栭儴 JavaScript 鏂囦欢</h4>
                    <pre><code>// 淇濆瓨涓?script.js
function sayHello() {
    alert('Hello, World!');
}

// 鍦?HTML 涓紩鐢?
&lt;script src="script.js"&gt;&lt;/script&gt;</code></pre>
                    
                    <h3>绗簩绔狅細鍙橀噺涓庢暟鎹被鍨?/h3>
                    <p>JavaScript 涓殑鍙橀噺鐢ㄤ簬瀛樺偍鏁版嵁鍊笺€侲S6 寮曞叆浜?let 鍜?const 鍏抽敭瀛楋紝鎻愪緵浜嗘洿濂界殑鍙橀噺绠＄悊鏂瑰紡銆?/p>
                    
                    <h4>2.1 鍙橀噺澹版槑</h4>
                    <pre><code>// 浣跨敤 let 澹版槑鍙噸鏂拌祴鍊肩殑鍙橀噺
let name = '寮犱笁';
name = '鏉庡洓'; // 鍙互閲嶆柊璧嬪€?

// 浣跨敤 const 澹版槑甯搁噺
const PI = 3.14159;
// PI = 3; // 閿欒锛氫笉鑳介噸鏂拌祴鍊?

// 閬垮厤浣跨敤 var锛圗S6 涔嬪墠鐨勬柟寮忥級
var oldStyle = '鏃ф柟寮?;

// 鍙橀噺鍛藉悕瑙勫垯
let _private = '浠ヤ笅鍒掔嚎寮€澶?;
let $element = '缇庡厓绗﹀彿寮€澶?;
let camelCase = '椹煎嘲鍛藉悕';
let snake_case = '铔囧舰鍛藉悕锛堜笉鎺ㄨ崘锛?;</code></pre>
                    
                    <h4>2.2 鍩烘湰鏁版嵁绫诲瀷</h4>
                    <table border="1" cellpadding="5">
                        <tr><th>绫诲瀷</th><th>绀轰緥</th><th>鎻忚堪</th></tr>
                        <tr><td>String</td><td>'Hello', "World", \`妯℃澘瀛楃涓瞈`</td><td>瀛楃涓?/td></tr>
                        <tr><td>Number</td><td>42, 3.14, -10, Infinity, NaN</td><td>鏁板瓧锛堟暣鏁板拰娴偣鏁帮級</td></tr>
                        <tr><td>Boolean</td><td>true, false</td><td>甯冨皵鍊?/td></tr>
                        <tr><td>Undefined</td><td>undefined</td><td>鏈畾涔?/td></tr>
                        <tr><td>Null</td><td>null</td><td>绌哄€?/td></tr>
                        <tr><td>Object</td><td>{name: 'Tom'}, [], function(){}</td><td>瀵硅薄锛堝寘鍚暟缁勫拰鍑芥暟锛?/td></tr>
                        <tr><td>Symbol</td><td>Symbol('id'), Symbol.for('key')</td><td>绗﹀彿锛圗S6锛屽敮涓€鍊硷級</td></tr>
                        <tr><td>BigInt</td><td>9007199254740991n</td><td>澶ф暣鏁帮紙ES2020锛?/td></tr>
                    </table>
                    
                    <h4>2.3 绫诲瀷妫€娴?/h4>
                    <pre><code>// typeof 鎿嶄綔绗?
typeof 'Hello'     // 'string'
typeof 42          // 'number'
typeof 3.14        // 'number'
typeof true        // 'boolean'
typeof undefined   // 'undefined'
typeof null        // 'object' 锛堝巻鍙查仐鐣欓棶棰橈級
typeof {}          // 'object'
typeof []          // 'object'
typeof function(){} // 'function'

// instanceof 鎿嶄綔绗?
[] instanceof Array        // true
{} instanceof Object       // true
new Date() instanceof Date  // true</code></pre>
                    
                    <h4>2.4 绫诲瀷杞崲</h4>
                    <pre><code>// 杞崲涓哄瓧绗︿覆
String(123)        // '123'
(123).toString()  // '123'
123 + ''           // '123'

// 杞崲涓烘暟瀛?
Number('123')      // 123
parseInt('123')    // 123
parseFloat('123.45') // 123.45
+'123'             // 123

// 杞崲涓哄竷灏斿€?
Boolean(1)         // true
Boolean(0)         // false
Boolean('')        // false
Boolean('hello')   // true
!!value            // 鍙屽彇鍙嶈浆鎹负甯冨皵鍊?/code></pre>
                    
                    <h3>绗笁绔狅細杩愮畻绗︿笌琛ㄨ揪寮?/h3>
                    <p>杩愮畻绗︾敤浜庡鏁版嵁杩涜鎿嶄綔锛岃〃杈惧紡鏄敱杩愮畻绗﹀拰鎿嶄綔鏁扮粍鎴愮殑璁＄畻寮忋€?/p>
                    
                    <h4>3.1 绠楁湳杩愮畻绗?/h4>
                    <pre><code>let a = 10, b = 3;
console.log(a + b);   // 13 鍔犳硶
console.log(a - b);   // 7  鍑忔硶
console.log(a * b);   // 30 涔樻硶
console.log(a / b);   // 3.333... 闄ゆ硶
console.log(a % b);   // 1  鍙栦綑锛堟ā杩愮畻锛?
console.log(a ** b);  // 1000 骞傝繍绠楋紙ES7锛?
console.log(a++);     // 10 鍏堣繑鍥炲悗鍔?
console.log(++a);     // 12 鍏堝姞鍚庤繑鍥?/code></pre>
                    
                    <h4>3.2 姣旇緝杩愮畻绗?/h4>
                    <pre><code>console.log(5 == '5');    // true  锛堝鏉剧浉绛夛紝绫诲瀷杞崲锛?
console.log(5 === '5'); // false 锛堜弗鏍肩浉绛夛紝涓嶇被鍨嬭浆鎹級
console.log(5 != '5');  // false
console.log(5 !== '5'); // true
console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 <= 9);  // false

// 鐗规畩姣旇緝
NaN === NaN        // false锛圢aN 涓嶇瓑浜庝换浣曞€硷級
Object.is(NaN, NaN) // true锛堜娇鐢?Object.is 姝ｇ‘姣旇緝锛?
0 === -0           // true
Object.is(0, -0)   // false</code></pre>
                    
                    <h4>3.3 閫昏緫杩愮畻绗?/h4>
                    <pre><code>// 涓庯紙AND锛?
true && true       // true
true && false      // false
false && false     // false

// 鎴栵紙OR锛?
true || true       // true
true || false      // true
false || false     // false

// 闈烇紙NOT锛?
!true              // false
!false             // true
!!true             // true锛堝弻閲嶅惁瀹氳浆甯冨皵锛?

// 鐭矾姹傚€?
let name = null;
let result = name || '榛樿鍊?;  // '榛樿鍊?
let a = 1, b = 2;
a > 0 && console.log('a 鏄鏁?); // 杈撳嚭 'a 鏄鏁?</code></pre>
                    
                    <h4>3.4 浣嶈繍绠楃</h4>
                    <pre><code>// 鎸変綅涓?
5 & 1              // 1 (0101 & 0001 = 0001)

// 鎸変綅鎴?
5 | 1              // 5 (0101 | 0001 = 0101)

// 鎸変綅寮傛垨
5 ^ 1              // 4 (0101 ^ 0001 = 0100)

// 宸︾Щ
5 << 1             // 10 (0101 << 1 = 1010)

// 鍙崇Щ
5 >> 1             // 2 (0101 >> 1 = 0010)

// 鏃犵鍙峰彸绉?
-5 >>> 1           // 寰堝ぇ鐨勬鏁?/code></pre>
                    
                    <h3>绗洓绔狅細鏉′欢璇彞涓庡垎鏀粨鏋?/h3>
                    <p>鏉′欢璇彞鐢ㄤ簬鏍规嵁涓嶅悓鏉′欢鎵ц涓嶅悓鐨勪唬鐮佸潡銆?/p>
                    
                    <h4>4.1 if...else 璇彞</h4>
                    <pre><code>let score = 85;

if (score >= 90) {
    console.log('浼樼');
} else if (score >= 80) {
    console.log('鑹ソ');
} else if (score >= 70) {
    console.log('涓瓑');
} else if (score >= 60) {
    console.log('鍙婃牸');
} else {
    console.log('涓嶅強鏍?);
}

// 涓夊厓杩愮畻绗?
let age = 20;
let status = age >= 18 ? '鎴愬勾浜? : '鏈垚骞翠汉';
console.log(status); // '鎴愬勾浜?</code></pre>
                    
                    <h4>4.2 switch 璇彞</h4>
                    <pre><code>let day = new Date().getDay();
let dayName;

switch (day) {
    case 0:
        dayName = '鏄熸湡鏃?;
        break;
    case 1:
        dayName = '鏄熸湡涓€';
        break;
    case 2:
        dayName = '鏄熸湡浜?;
        break;
    case 3:
        dayName = '鏄熸湡涓?;
        break;
    case 4:
        dayName = '鏄熸湡鍥?;
        break;
    case 5:
        dayName = '鏄熸湡浜?;
        break;
    case 6:
        dayName = '鏄熸湡鍏?;
        break;
    default:
        dayName = '鏈煡';
}

// switch 绌块€忥紙澶氫釜 case 鎵ц鐩稿悓浠ｇ爜锛?
let fruit = 'apple';
switch (fruit) {
    case 'apple':
    case 'pear':
    case 'banana':
        console.log('杩欐槸姘存灉');
        break;
    case 'carrot':
        console.log('杩欐槸钄彍');
        break;
    default:
        console.log('鏈煡');
}</code></pre>
                    
                    <h3>绗簲绔狅細寰幆缁撴瀯涓庤凯浠?/h3>
                    <p>寰幆鐢ㄤ簬閲嶅鎵ц涓€娈典唬鐮侊紝鐩村埌婊¤冻閫€鍑烘潯浠躲€?/p>
                    
                    <h4>5.1 for 寰幆</h4>
                    <pre><code>// 浼犵粺 for 寰幆
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// 澧炲己 for 寰幆
let arr = [1, 2, 3];
for (let item of arr) {
    console.log(item);
}

// for...in 寰幆锛堥亶鍘嗗璞″睘鎬э級
let obj = {a: 1, b: 2, c: 3};
for (let key in obj) {
    console.log(key + ': ' + obj[key]);
}

// for...of 寰幆锛堥亶鍘嗗彲杩唬瀵硅薄锛?
let str = 'hello';
for (let char of str) {
    console.log(char);
}</code></pre>
                    
                    <h4>5.2 while 寰幆</h4>
                    <pre><code>// while 寰幆
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// do...while 寰幆锛堣嚦灏戞墽琛屼竴娆★級
let i = 0;
do {
    console.log(i);
    i++;
} while (i < 5);

// 璺冲嚭寰幆
for (let i = 0; i < 10; i++) {
    if (i === 5) break;    // 璺冲嚭鏁翠釜寰幆
    if (i === 3) continue; // 璺宠繃鏈寰幆
    console.log(i);
}</code></pre>
                    
                    <h4>5.3 鏁扮粍杩唬鏂规硶</h4>
                    <pre><code>let arr = [1, 2, 3, 4, 5];

// forEach - 閬嶅巻姣忎釜鍏冪礌
arr.forEach((item, index) => {
    console.log(index + ': ' + item);
});

// map - 鏄犲皠鏂版暟缁?
let doubled = arr.map(item => item * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter - 杩囨护鏁扮粍
let evens = arr.filter(item => item % 2 === 0);
console.log(evens); // [2, 4]

// reduce - 褰掔害鏁扮粍
let sum = arr.reduce((acc, item) => acc + item, 0);
console.log(sum); // 15

// find - 鏌ユ壘绗竴涓尮閰嶅厓绱?
let found = arr.find(item => item > 3);
console.log(found); // 4

// some - 鏄惁鏈夊尮閰?
let hasEven = arr.some(item => item % 2 === 0);
console.log(hasEven); // true

// every - 鏄惁鍏ㄩ儴鍖归厤
let allPositive = arr.every(item => item > 0);
console.log(allPositive); // true</code></pre>
                    
                    <h3>绗叚绔狅細鍑芥暟瀹氫箟涓庤皟鐢?/h3>
                    <p>鍑芥暟鏄?JavaScript 涓殑鍩烘湰浠ｇ爜鍧楋紝鐢ㄤ簬灏佽鍙噸鐢ㄧ殑浠ｇ爜銆?/p>
                    
                    <h4>6.1 鍑芥暟澹版槑</h4>
                    <pre><code>// 鍑芥暟澹版槑
function greet(name) {
    return 'Hello, ' + name + '!';
}

// 鍑芥暟琛ㄨ揪寮?
const greet = function(name) {
    return 'Hello, ' + name + '!';
};

// 绠ご鍑芥暟锛圗S6锛?
const greet = (name) => 'Hello, ' + name + '!';
const greet = name => 'Hello, ' + name + '!';

// 绔嬪嵆鎵ц鍑芥暟锛圛IFE锛?
(function() {
    console.log('绔嬪嵆鎵ц');
})();

(() => console.log('绠ご鍑芥暟鐗?IIFE'))();</code></pre>
                    
                    <h4>6.2 鍑芥暟鍙傛暟</h4>
                    <pre><code>// 榛樿鍙傛暟
function greet(name = 'World') {
    return 'Hello, ' + name + '!';
}

// 鍓╀綑鍙傛暟
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// 灞曞紑杩愮畻绗?
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// 瑙ｆ瀯鍙傛暟
function printUser({name, age, city = '鏈煡'}) {
    console.log(\`濮撳悕: \${name}, 骞撮緞: \${age}, 鍩庡競: \${city}\`);
}
printUser({name: '寮犱笁', age: 25});</code></pre>
                    
                    <h4>6.3 鍥炶皟鍑芥暟</h4>
                    <pre><code>// 鍥炶皟鍑芥暟绀轰緥
function fetchData(callback) {
    // 妯℃嫙寮傛鎿嶄綔
    setTimeout(() => {
        const data = { name: '寮犱笁', age: 25 };
        callback(data);
    }, 1000);
}

fetchData(function(result) {
    console.log('鑾峰彇鍒版暟鎹?', result);
});

// 寮傛鍥炶皟
function asyncOperation(value, success, failure) {
    if (value > 0) {
        success('鎿嶄綔鎴愬姛: ' + value);
    } else {
        failure('鎿嶄綔澶辫触');
    }
}

asyncOperation(5, 
    msg => console.log(msg),
    err => console.error(err)
);</code></pre>
                    
                    <h3>绗竷绔狅細鏁扮粍鎿嶄綔涓庡簲鐢?/h3>
                    <p>鏁扮粍鏄?JavaScript 涓渶甯哥敤鐨勬暟鎹粨鏋勪箣涓€锛岀敤浜庡瓨鍌ㄦ湁搴忕殑鏁版嵁闆嗗悎銆?/p>
                    
                    <h4>7.1 鏁扮粍鍒涘缓涓庤闂?/h4>
                    <pre><code>// 鍒涘缓鏁扮粍
let fruits = ['鑻规灉', '棣欒晧', '姗欏瓙'];
let numbers = new Array(1, 2, 3);
let empty = new Array(5); // 鍒涘缓闀垮害涓?鐨勭┖鏁扮粍

// 璁块棶鍏冪礌
console.log(fruits[0]); // '鑻规灉'
console.log(fruits[fruits.length - 1]); // '姗欏瓙'

// 鏁扮粍闀垮害
console.log(fruits.length); // 3

// 淇敼鍏冪礌
fruits[0] = '钁¤悇';
console.log(fruits); // ['钁¤悇', '棣欒晧', '姗欏瓙']</code></pre>
                    
                    <h4>7.2 鏁扮粍鏂规硶</h4>
                    <pre><code>let arr = [1, 2, 3];

// 娣诲姞鍏冪礌
arr.push(4);        // 鏈熬娣诲姞 鈫?[1, 2, 3, 4]
arr.unshift(0);     // 寮€澶存坊鍔?鈫?[0, 1, 2, 3, 4]

// 鍒犻櫎鍏冪礌
arr.pop();          // 鏈熬鍒犻櫎 鈫?[0, 1, 2, 3]
arr.shift();        // 寮€澶村垹闄?鈫?[1, 2, 3]

// 鎻掑叆/鍒犻櫎/鏇挎崲
arr.splice(1, 0, 1.5); // 鍦ㄧ储寮?鎻掑叆 鈫?[1, 1.5, 2, 3]
arr.splice(1, 1);      // 鍒犻櫎绱㈠紩1鐨勫厓绱?鈫?[1, 2, 3]

// 鏌ユ壘
arr.indexOf(2);      // 1
arr.includes(2);     // true
arr.find(x => x > 1); // 2

// 鎺掑簭涓庡弽杞?
let nums = [3, 1, 2];
nums.sort((a, b) => a - b); // [1, 2, 3]
nums.reverse();            // [3, 2, 1]

// 鍚堝苟
let a = [1, 2];
let b = [3, 4];
let c = a.concat(b); // [1, 2, 3, 4]

// 鍒囩墖
let sliced = arr.slice(1, 3); // [2, 3]

// 杞崲涓哄瓧绗︿覆
arr.join('-');       // '1-2-3'</code></pre>
                    
                    <h3>绗叓绔狅細瀵硅薄涓庨潰鍚戝璞＄紪绋嬪熀纭€</h3>
                    <p>瀵硅薄鏄?JavaScript 鐨勬牳蹇冩蹇碉紝鐢ㄤ簬琛ㄧず澶嶆潅鐨勬暟鎹粨鏋勩€?/p>
                    
                    <h4>8.1 鍒涘缓瀵硅薄</h4>
                    <pre><code>// 瀵硅薄瀛楅潰閲?
let person = {
    name: '寮犱笁',
    age: 25,
    greet: function() {
        return '浣犲ソ锛屾垜鏄? + this.name;
    }
};

// 璁块棶灞炴€?
console.log(person.name);
console.log(person['age']);

// 娣诲姞/淇敼灞炴€?
person.city = '鍖椾含';
person['email'] = 'zhangsan@example.com';

// 鍒犻櫎灞炴€?
delete person.age;

// 妫€鏌ュ睘鎬?
console.log('name' in person);       // true
console.log(person.hasOwnProperty('name')); // true</code></pre>
                    
                    <h4>8.2 绫伙紙ES6锛?/h4>
                    <pre><code>class Person {
    // 鏋勯€犲嚱鏁?
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    // 鏂规硶
    greet() {
        return '浣犲ソ锛屾垜鏄? + this.name;
    }
    
    // 闈欐€佹柟娉?
    static create(name, age) {
        return new Person(name, age);
    }
    
    // Getter
    get info() {
        return \`\${this.name} - \${this.age}宀乗`;
    }
}

let person = new Person('寮犱笁', 25);
console.log(person.greet());
console.log(person.info);

// 缁ф壙
class Student extends Person {
    constructor(name, age, school) {
        super(name, age); // 璋冪敤鐖剁被鏋勯€犲嚱鏁?
        this.school = school;
    }
    
    greet() {
        return super.greet() + '锛屾垜鏉ヨ嚜' + this.school;
    }
}</code></pre>
                    
                    <h4>8.3 瀵硅薄瑙ｆ瀯</h4>
                    <pre><code>// 瀵硅薄瑙ｆ瀯
let person = { name: '寮犱笁', age: 25, city: '鍖椾含' };
let { name, age } = person;
console.log(name, age); // 寮犱笁 25

// 閲嶅懡鍚?
let { name: userName, age: userAge } = person;
console.log(userName, userAge); // 寮犱笁 25

// 榛樿鍊?
let { name, country = '涓浗' } = person;
console.log(country); // 涓浗

// 鍓╀綑灞炴€?
let { name, ...rest } = person;
console.log(rest); // { age: 25, city: '鍖椾含' }</code></pre>
                    
                    <h3>璇剧▼鎬荤粨</h3>
                    <p>鏈绋嬫兜鐩栦簡 JavaScript 鐨勫熀纭€鐭ヨ瘑锛屽寘鎷彉閲忋€佹暟鎹被鍨嬨€佽繍绠楃銆佹潯浠惰鍙ャ€佸惊鐜€佸嚱鏁般€佹暟缁勫拰瀵硅薄绛夋牳蹇冩蹇点€傚畬鎴愭湰璇剧▼鍚庯紝浣犲皢鑳藉锛?/p>
                    <ul>
                        <li>鐞嗚В JavaScript 鐨勫熀鏈娉?/li>
                        <li>浣跨敤鍙橀噺鍜屾暟鎹被鍨?/li>
                        <li>缂栧啓鏉′欢璇彞鍜屽惊鐜?/li>
                        <li>鍒涘缓鍜岃皟鐢ㄥ嚱鏁?/li>
                        <li>鎿嶄綔鏁扮粍鍜屽璞?/li>
                        <li>浣跨敤 ES6+ 鏂扮壒鎬?/li>
                    </ul>
                    <p><strong>涓嬩竴姝ワ細</strong>瀛︿範 JavaScript 杩涢樁鍐呭锛屽寘鎷紓姝ョ紪绋嬨€丏OM 鎿嶄綔銆佹鍒欒〃杈惧紡銆佹ā鍧楀寲寮€鍙戠瓑銆?/p>
                `
            },
            {
                id: 2,
                title: 'HTML5 涓?CSS3 瀹炴垬',
                category: 'html',
                level: '鍏ラ棬',
                duration: '3灏忔椂',
                chapters: 10,
                students: 12350,
                rating: 4.9,
                description: '绯荤粺瀛︿範 HTML5 璇箟鍖栨爣绛俱€丆SS3 鍔ㄧ敾銆佸搷搴斿紡甯冨眬绛夋牳蹇冩妧鏈€?,
                outline: [
                    '绗竴绔狅細HTML5 鍩虹涓庤涔夊寲',
                    '绗簩绔狅細琛ㄥ崟涓庡濯掍綋',
                    '绗笁绔狅細CSS3 閫夋嫨鍣ㄤ笌浼樺厛绾?,
                    '绗洓绔狅細鐩掓ā鍨嬩笌甯冨眬',
                    '绗簲绔狅細Flexbox 寮规€у竷灞€',
                    '绗叚绔狅細Grid 缃戞牸甯冨眬',
                    '绗竷绔狅細CSS3 鍔ㄧ敾涓庤繃娓?,
                    '绗叓绔狅細鍝嶅簲寮忚璁?,
                    '绗節绔狅細CSS 棰勫鐞嗗櫒',
                    '绗崄绔狅細缁煎悎瀹炴垬椤圭洰'
                ],
                content: `
                    <h2>HTML5 涓?CSS3 瀹炴垬</h2>
                    <p><strong>璇剧▼鏃堕暱锛?/strong>3灏忔椂 | <strong>闅惧害锛?/strong>鍏ラ棬 | <strong>绔犺妭锛?/strong>10绔?/p>
                    <hr>
                    <h3>璇剧▼姒傝堪</h3>
                    <p>鏈绋嬪皢甯︿綘绯荤粺瀛︿範 HTML5 鍜?CSS3 鐨勬牳蹇冩妧鏈紝閫氳繃澶ч噺瀹炴垬妗堜緥锛屽府鍔╀綘蹇€熸帉鎻＄綉椤电粨鏋勮璁″拰鏍峰紡缇庡寲鎶€鑳姐€?/p>
                    
                    <h3>绗竴绔狅細HTML5 鍩虹涓庤涔夊寲</h3>
                    <p>HTML5 寮曞叆浜嗗ぇ閲忚涔夊寲鏍囩锛屼娇缃戦〉缁撴瀯鏇村姞娓呮櫚銆佹槗浜庣悊瑙ｅ拰缁存姢銆?/p>
                    
                    <h4>1.1 璇箟鍖栨爣绛炬杩?/h4>
                    <ul>
                        <li><strong>&lt;header&gt;</strong> - 瀹氫箟椤甸潰鎴栧尯鍩熺殑澶撮儴</li>
                        <li><strong>&lt;nav&gt;</strong> - 瀹氫箟瀵艰埅閾炬帴鐨勫尯鍩?/li>
                        <li><strong>&lt;main&gt;</strong> - 瀹氫箟鏂囨。鐨勪富瑕佸唴瀹?/li>
                        <li><strong>&lt;article&gt;</strong> - 瀹氫箟鐙珛鐨勮嚜鍖呭惈鍐呭</li>
                        <li><strong>&lt;section&gt;</strong> - 瀹氫箟鏂囨。涓殑鑺?/li>
                        <li><strong>&lt;aside&gt;</strong> - 瀹氫箟涓庝富鍐呭鐩稿叧浣嗗彲鐙珛鐨勪晶杈规爮</li>
                        <li><strong>&lt;footer&gt;</strong> - 瀹氫箟椤甸潰鎴栧尯鍩熺殑搴曢儴</li>
                        <li><strong>&lt;figure&gt;</strong> - 瀹氫箟鐙珛鐨勬祦鍐呭锛堝鍥惧舰銆佸浘琛級</li>
                        <li><strong>&lt;figcaption&gt;</strong> - 瀹氫箟 &lt;figure&gt; 鍏冪礌鐨勬爣棰?/li>
                        <li><strong>&lt;time&gt;</strong> - 瀹氫箟鏃ユ湡鎴栨椂闂?/li>
                    </ul>
                    
                    <h4>1.2 璇箟鍖栧竷灞€绀轰緥</h4>
                    <pre><code>&lt;body&gt;
    &lt;header&gt;
        &lt;h1&gt;缃戠珯鏍囬&lt;/h1&gt;
        &lt;nav&gt;
            &lt;a href="/"&gt;棣栭〉&lt;/a&gt;
            &lt;a href="/about"&gt;鍏充簬&lt;/a&gt;
        &lt;/nav&gt;
    &lt;/header&gt;
    
    &lt;main&gt;
        &lt;article&gt;
            &lt;h2&gt;鏂囩珷鏍囬&lt;/h2&gt;
            &lt;p&gt;鏂囩珷鍐呭...&lt;/p&gt;
        &lt;/article&gt;
        
        &lt;aside&gt;
            &lt;h3&gt;渚ц竟鏍?lt;/h3&gt;
            &lt;p&gt;渚ц竟鏍忓唴瀹?..&lt;/p&gt;
        &lt;/aside&gt;
    &lt;/main&gt;
    
    &lt;footer&gt;
        &lt;p&gt;&copy; 2024 鎴戠殑缃戠珯&lt;/p&gt;
    &lt;/footer&gt;
&lt;/body&gt;</code></pre>
                    
                    <h4>1.3 璇箟鍖栫殑濂藉</h4>
                    <ol>
                        <li><strong>鍙闂€э細</strong>灞忓箷闃呰鍣ㄥ彲浠ユ洿濂藉湴鐞嗚В椤甸潰缁撴瀯</li>
                        <li><strong>SEO锛?/strong>鎼滅储寮曟搸鑳芥洿鍑嗙‘鍦版姄鍙栧拰绱㈠紩鍐呭</li>
                        <li><strong>鍙淮鎶ゆ€э細</strong>浠ｇ爜鏇村叿鍙鎬э紝渚夸簬鍥㈤槦鍗忎綔</li>
                        <li><strong>璁惧鍏煎鎬э細</strong>鏇村ソ鍦版敮鎸佺Щ鍔ㄨ澶囧拰鍏朵粬缁堢</li>
                    </ol>
                    
                    <h3>绗簩绔狅細琛ㄥ崟涓庡濯掍綋</h3>
                    <p>HTML5 澶у箙澧炲己浜嗚〃鍗曞姛鑳藉拰澶氬獟浣撴敮鎸併€?/p>
                    
                    <h4>2.1 鏂板琛ㄥ崟杈撳叆绫诲瀷</h4>
                    <pre><code>&lt;form&gt;
    &lt;!-- 閭 --&gt;
    &lt;input type="email" name="email" placeholder="璇疯緭鍏ラ偖绠?&gt;
    
    &lt;!-- URL --&gt;
    &lt;input type="url" name="website" placeholder="璇疯緭鍏ョ綉鍧€"&gt;
    
    &lt;!-- 鐢佃瘽 --&gt;
    &lt;input type="tel" name="phone" placeholder="璇疯緭鍏ョ數璇?&gt;
    
    &lt;!-- 鏁板瓧 --&gt;
    &lt;input type="number" name="age" min="1" max="150"&gt;
    
    &lt;!-- 鑼冨洿 --&gt;
    &lt;input type="range" name="volume" min="0" max="100"&gt;
    
    &lt;!-- 鎼滅储 --&gt;
    &lt;input type="search" name="keyword" placeholder="鎼滅储..."&gt;
    
    &lt;!-- 棰滆壊 --&gt;
    &lt;input type="color" name="color"&gt;
    
    &lt;!-- 鏃ユ湡鏃堕棿 --&gt;
    &lt;input type="date" name="birthday"&gt;
    &lt;input type="time" name="time"&gt;
    &lt;input type="datetime-local" name="appointment"&gt;
    
    &lt;!-- 鍛ㄥ拰鏈?--&gt;
    &lt;input type="week" name="week"&gt;
    &lt;input type="month" name="month"&gt;
&lt;/form&gt;</code></pre>
                    
                    <h4>2.2 琛ㄥ崟灞炴€?/h4>
                    <ul>
                        <li><strong>placeholder锛?/strong>杈撳叆鎻愮ず鏂囧瓧</li>
                        <li><strong>required锛?/strong>蹇呭～瀛楁</li>
                        <li><strong>pattern锛?/strong>姝ｅ垯琛ㄨ揪寮忛獙璇?/li>
                        <li><strong>autocomplete锛?/strong>鑷姩瀹屾垚</li>
                        <li><strong>autofocus锛?/strong>鑷姩鑱氱劍</li>
                        <li><strong>list锛?/strong>缁戝畾鏁版嵁鍒楄〃</li>
                        <li><strong>multiple锛?/strong>鍏佽澶氶€?/li>
                    </ul>
                    
                    <h4>2.3 澶氬獟浣撳厓绱?/h4>
                    <pre><code>&lt;!-- 瑙嗛 --&gt;
&lt;video width="640" height="480" controls&gt;
    &lt;source src="movie.mp4" type="video/mp4"&gt;
    &lt;source src="movie.ogg" type="video/ogg"&gt;
    鎮ㄧ殑娴忚鍣ㄤ笉鏀寔 video 鍏冪礌銆?
&lt;/video&gt;

&lt;!-- 闊抽 --&gt;
&lt;audio controls&gt;
    &lt;source src="song.mp3" type="audio/mpeg"&gt;
    &lt;source src="song.ogg" type="audio/ogg"&gt;
    鎮ㄧ殑娴忚鍣ㄤ笉鏀寔 audio 鍏冪礌銆?
&lt;/audio&gt;

&lt;!-- 宓屽叆鍐呭 --&gt;
&lt;embed src="flash.swf" width="400" height="300" type="application/x-shockwave-flash"&gt;

&lt;!-- 鍙粯鍒剁敾甯?--&gt;
&lt;canvas id="myCanvas" width="200" height="100"&gt;
    鎮ㄧ殑娴忚鍣ㄤ笉鏀寔 canvas銆?
&lt;/canvas&gt;</code></pre>
                    
                    <h3>绗笁绔狅細CSS3 閫夋嫨鍣ㄤ笌浼樺厛绾?/h3>
                    <p>CSS3 寮曞叆浜嗘洿澶氬己澶х殑閫夋嫨鍣紝甯姪寮€鍙戣€呮洿绮剧‘鍦伴€夋嫨鍏冪礌銆?/p>
                    
                    <h4>3.1 灞炴€ч€夋嫨鍣?/h4>
                    <pre><code>/* 绮剧‘鍖归厤 */
[type="text"] { }

/* 寮€澶村尮閰?*/
[href^="https://"] { }

/* 缁撳熬鍖归厤 */
[href$=".pdf"] { }

/* 鍖呭惈鍖归厤 */
[class*="btn"] { }

/* 绌烘牸鍒嗛殧鐨勫崟璇嶅尮閰?*/
[class~="primary"] { }

/* 杩炲瓧绗﹀墠缂€鍖归厤 */
[lang|="zh"] { }

/* 涓嶅尯鍒嗗ぇ灏忓啓鐨勫睘鎬ч€夋嫨鍣?*/
[data-name="TEST" i] { }</code></pre>
                    
                    <h4>3.2 浼被閫夋嫨鍣?/h4>
                    <pre><code>/* 缁撴瀯鎬т吉绫?*/
:first-child { }       /* 绗竴涓瓙鍏冪礌 */
:last-child { }        /* 鏈€鍚庝竴涓瓙鍏冪礌 */
:nth-child(2n) { }     /* 鍋舵暟瀛愬厓绱?*/
:nth-child(odd) { }    /* 濂囨暟瀛愬厓绱?*/
:nth-child(3) { }      /* 绗笁涓瓙鍏冪礌 */
:nth-of-type(2) { }    /* 鍚岀被鍨嬬浜屼釜 */
:only-child { }        /* 鍞竴鐨勫瓙鍏冪礌 */
:empty { }             /* 绌哄厓绱?*/

/* 鐘舵€佷吉绫?*/
:focus { }             /* 鑾峰緱鐒︾偣 */
:hover { }             /* 榧犳爣鎮仠 */
:active { }            /* 婵€娲荤姸鎬?*/
:visited { }           /* 宸茶闂摼鎺?*/
:checked { }           /* 閫変腑鐨勫閫夋/鍗曢€夋 */
:disabled { }         /* 绂佺敤鐘舵€?*/
:enabled { }          /* 鍚敤鐘舵€?*/
:valid { }             /* 鏈夋晥杈撳叆 */
:invalid { }           /* 鏃犳晥杈撳叆 */
:in-range { }         /* 鑼冨洿鍐?*/
:out-of-range { }     /* 鑼冨洿澶?*/

/* 鍏朵粬浼被 */
:not(selector) { }    /* 鍚﹀畾閫夋嫨鍣?*/
:is(selector) { }      /* 鏄€夋嫨鍣紙浠绘剰鍖归厤锛?*/
:where(selector) { }  /* 鍖归厤閫夋嫨鍣紙鏃犵壒寮傛€э級 */
:has(selector) { }    /* 鍖呭惈瀛愬厓绱?*/</code></pre>
                    
                    <h4>3.3 浼厓绱犻€夋嫨鍣?/h4>
                    <pre><code>/* ::before - 鍦ㄥ厓绱犲墠鎻掑叆鍐呭 */
.element::before {
    content: "鈫?";
    color: blue;
}

/* ::after - 鍦ㄥ厓绱犲悗鎻掑叆鍐呭 */
.element::after {
    content: " 鈫?;
    color: red;
}

/* ::first-line - 绗竴琛?*/
p::first-line {
    font-weight: bold;
    color: red;
}

/* ::first-letter - 绗竴涓瓧姣?*/
p::first-letter {
    font-size: 2em;
    float: left;
}

/* ::selection - 閫変腑鐨勬枃鏈?*/
::selection {
    background: yellow;
    color: black;
}

/* ::placeholder - 鍗犱綅绗︽枃鏈?*/
input::placeholder {
    color: gray;
    font-style: italic;
}</code></pre>
                    
                    <h4>3.4 CSS 浼樺厛绾?/h4>
                    <table border="1" cellpadding="5">
                        <tr><th>閫夋嫨鍣?/th><th>浼樺厛绾?/th><th>绀轰緥</th></tr>
                        <tr><td>鍐呰仈鏍峰紡</td><td>1000</td><td>style="..."</td></tr>
                        <tr><td>ID 閫夋嫨鍣?/td><td>100</td><td>#header</td></tr>
                        <tr><td>绫?灞炴€?浼被</td><td>10</td><td>.nav, [type], :hover</td></tr>
                        <tr><td>鍏冪礌/浼厓绱?/td><td>1</td><td>div, ::before</td></tr>
                        <tr><td>閫氶厤绗?/td><td>0</td><td>*</td></tr>
                    </table>
                    
                    <pre><code>/* 浼樺厛绾ц绠楃ず渚?*/
#nav .list li a.link  /* ID(1) + 绫?2) + 鍏冪礌(2) = 1*100 + 2*10 + 2*1 = 122 */
.nav .list .item      /* 绫?3) = 3*10 = 30 */
#content h2           /* ID(1) + 鍏冪礌(1) = 100 + 1 = 101 */

/* !important 鏈€楂樹紭鍏堢骇 */
.element {
    color: red !important; /* 浼樺厛绾ф渶楂?*/</code></pre>
                    
                    <h3>绗洓绔狅細鐩掓ā鍨嬩笌甯冨眬</h3>
                    <p>鐞嗚В鐩掓ā鍨嬫槸 CSS 甯冨眬鐨勫熀纭€銆?/p>
                    
                    <h4>4.1 鐩掓ā鍨嬫蹇?/h4>
                    <pre><code>/* 鏍囧噯鐩掓ā鍨嬶細width = content */
box-sizing: content-box;

/* 杈规鐩掓ā鍨嬶細width = content + padding + border */
box-sizing: border-box;

/* 鍏ㄥ眬浣跨敤杈规鐩掓ā鍨?*/
* {
    box-sizing: border-box;
}</code></pre>
                    
                    <h4>4.2 澶栬竟璺濆悎骞?/h4>
                    <pre><code>/* 鍨傜洿澶栬竟璺濆悎骞?*/
.box1 {
    margin-bottom: 20px;
}
.box2 {
    margin-top: 30px;
}
/* 瀹為檯闂磋窛 = max(20px, 30px) = 30px */

/* 宓屽澶栬竟璺濆悎骞?*/
.parent {
    margin-top: 20px;
}
.child {
    margin-top: 10px;
}
/* 瀹為檯闂磋窛 = 20px锛堝悎骞跺埌鐖跺厓绱狅級 */

/* 闃叉鍚堝苟 */
.parent {
    overflow: hidden; /* 鎴栦娇鐢?padding/border */
}</code></pre>
                    
                    <h4>4.3 display 灞炴€?/h4>
                    <pre><code>/* 鍧楃骇鍏冪礌 */
display: block;

/* 琛屽唴鍏冪礌 */
display: inline;

/* 琛屽唴鍧楀厓绱?*/
display: inline-block;

/* 寮规€у鍣?*/
display: flex;

/* 缃戞牸瀹瑰櫒 */
display: grid;

/* 闅愯棌鍏冪礌 */
display: none;

/* 闅愯棌浣嗕繚鐣欑┖闂?*/
visibility: hidden;
opacity: 0;</code></pre>
                    
                    <h3>绗簲绔狅細Flexbox 寮规€у竷灞€</h3>
                    <p>Flexbox 鏄幇浠?CSS 甯冨眬鐨勫己澶у伐鍏枫€?/p>
                    
                    <h4>5.1 瀹瑰櫒灞炴€?/h4>
                    <pre><code>.container {
    /* 涓昏酱鏂瑰悜 */
    flex-direction: row | row-reverse | column | column-reverse;
    
    /* 鎹㈣鏂瑰紡 */
    flex-wrap: nowrap | wrap | wrap-reverse;
    
    /* 涓昏酱瀵归綈 */
    justify-content: flex-start | flex-end | center | 
                    space-between | space-around | space-evenly;
    
    /* 浜ゅ弶杞村榻?*/
    align-items: stretch | flex-start | flex-end | center | baseline;
    
    /* 澶氳瀵归綈锛坒lex-wrap: wrap 鏃讹級 */
    align-content: flex-start | flex-end | center | 
                  space-between | space-around | stretch;
}</code></pre>
                    
                    <h4>5.2 椤圭洰灞炴€?/h4>
                    <pre><code>.item {
    /* 浼稿睍姣斾緥 */
    flex-grow: 1;    /* 榛樿 0锛屼笉浼稿睍 */
    
    /* 鏀剁缉姣斾緥 */
    flex-shrink: 1;  /* 榛樿 1锛屽彲鏀剁缉 */
    
    /* 鍩虹灏哄 */
    flex-basis: 200px | auto | 0;
    
    /* 绠€鍐?*/
    flex: 1 0 200px; /* grow shrink basis */
    
    /* 鍗曠嫭瀵归綈 */
    align-self: auto | flex-start | flex-end | center | 
                baseline | stretch;
    
    /* 鎺掑垪椤哄簭 */
    order: 0; /* 榛樿 0锛屾暟鍊艰秺灏忚秺闈犲墠 */
}</code></pre>
                    
                    <h4>5.3 Flexbox 甯冨眬绀轰緥</h4>
                    <pre><code>/* 姘村钩灞呬腑 */
.flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

/* 绛夐珮鍒?*/
.equal-columns {
    display: flex;
}

/* 鍥哄畾瀹藉害 + 鑷€傚簲 */
.layout {
    display: flex;
}
.sidebar {
    width: 200px;
    flex-shrink: 0;
}
.content {
    flex: 1;
}

/* 鍝嶅簲寮忓鑸?*/
.nav {
    display: flex;
    flex-wrap: wrap;
}
.nav-item {
    flex: 1 1 auto;
    text-align: center;
}</code></pre>
                    
                    <h3>绗叚绔狅細Grid 缃戞牸甯冨眬</h3>
                    <p>CSS Grid 鏄簩缁村竷灞€鐨勫己澶у伐鍏枫€?/p>
                    
                    <h4>6.1 瀹瑰櫒灞炴€?/h4>
                    <pre><code>.grid-container {
    /* 瀹氫箟鍒?*/
    grid-template-columns: 100px 100px 100px;
    grid-template-columns: repeat(3, 1fr);
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    
    /* 瀹氫箟琛?*/
    grid-template-rows: 100px 200px;
    grid-template-rows: repeat(3, 1fr);
    
    /* 琛岄棿璺?*/
    grid-row-gap: 20px;
    /* 鍒楅棿璺?*/
    grid-column-gap: 20px;
    /* 绠€鍐?*/
    gap: 20px;
    
    /* 鍛藉悕鍖哄煙 */
    grid-template-areas: 
        "header header header"
        "sidebar main main"
        "footer footer footer";
}</code></pre>
                    
                    <h4>6.2 椤圭洰灞炴€?/h4>
                    <pre><code>.grid-item {
    /* 鎸囧畾鍒椾綅缃?*/
    grid-column: 1 / 3;     /* 浠庣1鍒楀埌绗?鍒楋紙涓嶅寘鍚級 */
    grid-column: 1 / span 2; /* 璺ㄨ秺2鍒?*/
    
    /* 鎸囧畾琛屼綅缃?*/
    grid-row: 1 / 3;
    grid-row: 1 / span 2;
    
    /* 鎸囧畾鍖哄煙 */
    grid-area: header;
    
    /* 鍗曠嫭瀵归綈 */
    justify-self: start | end | center | stretch;
    align-self: start | end | center | stretch;
}</code></pre>
                    
                    <h4>6.3 Grid 甯冨眬绀轰緥</h4>
                    <pre><code>/* 鍝嶅簲寮忕綉鏍?*/
.responsive-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
}

/* 缁忓吀甯冨眬 */
.page-layout {
    display: grid;
    grid-template-areas: 
        "header header"
        "sidebar content"
        "footer footer";
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer { grid-area: footer; }</code></pre>
                    
                    <h3>绗竷绔狅細CSS3 鍔ㄧ敾涓庤繃娓?/h3>
                    <p>CSS3 鎻愪緵浜嗗己澶х殑鍔ㄧ敾鍜岃繃娓″姛鑳姐€?/p>
                    
                    <h4>7.1 杩囨浮鏁堟灉</h4>
                    <pre><code>.transition {
    /* 瑕佽繃娓＄殑灞炴€?*/
    transition-property: all;
    transition-property: transform, opacity;
    
    /* 杩囨浮鏃堕暱 */
    transition-duration: 0.3s;
    transition-duration: 0.3s, 0.5s;
    
    /* 杩囨浮-timing-function */
    transition-timing-function: 
        linear | ease | ease-in | ease-out | ease-in-out
        cubic-bezier(0.68, -0.55, 0.265, 1.55); /* 璐濆灏旀洸绾?*/
    
    /* 杩囨浮寤惰繜 */
    transition-delay: 0.5s;
    
    /* 绠€鍐?*/
    transition: all 0.3s ease 0.5s;
}

/* 浣跨敤绀轰緥 */
.button {
    background: blue;
    transition: background 0.3s, transform 0.2s;
}
.button:hover {
    background: darkblue;
    transform: scale(1.05);
}</code></pre>
                    
                    <h4>7.2 鍏抽敭甯у姩鐢?/h4>
                    <pre><code>/* 瀹氫箟鍔ㄧ敾 */
@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-100px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* 澶嶆潅鍔ㄧ敾 */
@keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-30px);
    }
    60% {
        transform: translateY(-15px);
    }
}

/* 浣跨敤鍔ㄧ敾 */
.animated {
    /* 鍔ㄧ敾鍚嶇О */
    animation-name: slideIn;
    
    /* 鏃堕暱 */
    animation-duration: 1s;
    
    /* timing-function */
    animation-timing-function: ease;
    
    /* 寤惰繜 */
    animation-delay: 0.5s;
    
    /* 鎾斁娆℃暟 */
    animation-iteration-count: infinite | 3;
    
    /* 鎾斁鏂瑰悜 */
    animation-direction: normal | reverse | alternate | alternate-reverse;
    
    /* 濉厖妯″紡 */
    animation-fill-mode: none | forwards | backwards | both;
    
    /* 鎾斁鐘舵€?*/
    animation-play-state: running | paused;
    
    /* 绠€鍐?*/
    animation: slideIn 1s ease 0.5s 3 alternate forwards;
}</code></pre>
                    
                    <h4>7.3 鍙樻崲 transform</h4>
                    <pre><code>.transform {
    /* 骞崇Щ */
    transform: translate(20px, 30px);
    transform: translateX(20px);
    transform: translateY(30px);
    
    /* 鏃嬭浆 */
    transform: rotate(45deg);
    transform: rotateX(45deg);
    transform: rotateY(45deg);
    transform: rotateZ(45deg);
    
    /* 缂╂斁 */
    transform: scale(1.5);
    transform: scale(1.5, 2);
    transform: scaleX(1.5);
    transform: scaleY(2);
    
    /* 鍊炬枩 */
    transform: skew(20deg);
    transform: skewX(20deg);
    transform: skewY(20deg);
    
    /* 3D 閫忚 */
    transform: perspective(500px) rotateX(45deg);
    
    /* 缁勫悎鍙樻崲 */
    transform: translate(20px, 20px) rotate(45deg) scale(1.5);
    
    /* 鍙樻崲鍘熺偣 */
    transform-origin: center | top left | 50% 50% | 20px 30px;
}</code></pre>
                    
                    <h3>绗叓绔狅細鍝嶅簲寮忚璁?/h3>
                    <p>鍝嶅簲寮忚璁′娇缃戠珯鑳藉閫傚簲涓嶅悓灏哄鐨勫睆骞曘€?/p>
                    
                    <h4>8.1 濯掍綋鏌ヨ</h4>
                    <pre><code>/* 鏈€灏忓搴?- 绉诲姩浼樺厛 */
@media (min-width: 576px) { }
@media (min-width: 768px) { }
@media (min-width: 992px) { }
@media (min-width: 1200px) { }

/* 鏈€澶у搴?*/
@media (max-width: 575.98px) { }
@media (max-width: 767.98px) { }
@media (max-width: 991.98px) { }
@media (max-width: 1199.98px) { }

/* 璁惧绫诲瀷 */
@media print { }
@media screen { }
@media speech { }

/* 鐗规€ф娴?*/
@media (orientation: portrait) { }  /* 绔栧睆 */
@media (orientation: landscape) { } /* 妯睆 */
@media (aspect-ratio: 16/9) { }     /* 瀹介珮姣?*/
@media (hover: hover) { }            /* 鏀寔鎮仠 */
@media (prefers-color-scheme: dark) { } /* 鏆楄壊妯″紡 */
@media (prefers-reduced-motion: reduce) { } /* 鍑忓皯鍔ㄧ敾 */</code></pre>
                    
                    <h4>8.2 鍝嶅簲寮忓竷灞€妯″紡</h4>
                    <pre><code>/* 绉诲姩浼樺厛 - 鍗曞垪甯冨眬 */
.container {
    width: 100%;
    padding: 0 15px;
}

/* 骞虫澘 - 涓ゅ垪 */
@media (min-width: 768px) {
    .container {
        max-width: 720px;
    }
    .row {
        display: flex;
    }
    .col-6 {
        flex: 0 0 50%;
        max-width: 50%;
    }
}

/* 妗岄潰 - 澶氬垪 */
@media (min-width: 992px) {
    .container {
        max-width: 960px;
    }
    .col-3 {
        flex: 0 0 25%;
        max-width: 25%;
    }
}</code></pre>
                    
                    <h3>绗節绔狅細CSS 棰勫鐞嗗櫒</h3>
                    <p>CSS 棰勫鐞嗗櫒鎵╁睍浜?CSS 鐨勫姛鑳姐€?/p>
                    
                    <h4>9.1 Sass/SCSS 鍙橀噺</h4>
                    <pre><code>// 鍙橀噺
$primary-color: #667eea;
$font-size-base: 16px;

// 宓屽
.nav {
    ul {
        list-style: none;
        li {
            display: inline-block;
            a {
                color: $primary-color;
                &:hover {
                    text-decoration: underline;
                }
            }
        }
    }
}

// 娣峰叆
@mixin flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}
.box {
    @include flex-center;
}

// 缁ф壙
%btn {
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
}
.btn-primary {
    @extend %btn;
    background: blue;
}</code></pre>
                    
                    <h3>绗崄绔狅細缁煎悎瀹炴垬椤圭洰</h3>
                    <p>缁煎悎杩愮敤鎵€瀛︾煡璇嗗垱寤轰竴涓搷搴斿紡涓汉浣滃搧闆嗙綉绔欍€?/p>
                    
                    <h4>10.1 椤圭洰缁撴瀯</h4>
                    <pre><code>&lt;!-- 椤甸潰缁撴瀯 --&gt;
&lt;header class="header"&gt;
    &lt;nav class="nav"&gt;
        &lt;div class="logo"&gt;MyPortfolio&lt;/div&gt;
        &lt;ul class="nav-links"&gt;
            &lt;li&gt;&lt;a href="#home"&gt;棣栭〉&lt;/a&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a href="#about"&gt;鍏充簬&lt;/a&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a href="#works"&gt;浣滃搧&lt;/a&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a href="#contact"&gt;鑱旂郴&lt;/a&gt;&lt;/li&gt;
        &lt;/ul&gt;
    &lt;/nav&gt;
&lt;/header&gt;

&lt;main&gt;
    &lt;section id="home" class="hero"&gt;
        &lt;h1&gt;浣犲ソ锛屾垜鏄璁″笀&lt;/h1&gt;
        &lt;p&gt;鍒涢€犵編涓界殑缃戦〉浣撻獙&lt;/p&gt;
    &lt;/section&gt;
    
    &lt;section id="works" class="portfolio"&gt;
        &lt;div class="grid"&gt;
            &lt;div class="card"&gt;椤圭洰1&lt;/div&gt;
            &lt;div class="card"&gt;椤圭洰2&lt;/div&gt;
            &lt;div class="card"&gt;椤圭洰3&lt;/div&gt;
        &lt;/div&gt;
    &lt;/section&gt;
&lt;/main&gt;

&lt;footer class="footer"&gt;
    &lt;p&gt;&copy; 2024 My Portfolio&lt;/p&gt;
&lt;/footer&gt;</code></pre>
                    
                    <h3>璇剧▼鎬荤粨</h3>
                    <p>鏈绋嬫兜鐩栦簡 HTML5 鍜?CSS3 鐨勬牳蹇冩妧鏈紝鍖呮嫭璇箟鍖栨爣绛俱€佽〃鍗曞寮恒€佸濯掍綋鏀寔銆丆SS 閫夋嫨鍣ㄣ€丗lexbox 鍜?Grid 甯冨眬銆佸姩鐢讳笌杩囨浮銆佸搷搴斿紡璁捐绛夈€傚畬鎴愭湰璇剧▼鍚庯紝浣犲皢鑳藉锛?/p>
                    <ul>
                        <li>浣跨敤 HTML5 璇箟鍖栨爣绛炬瀯寤虹綉椤电粨鏋?/li>
                        <li>鍒涘缓鍜岄獙璇?HTML5 琛ㄥ崟</li>
                        <li>浣跨敤 CSS3 閫夋嫨鍣ㄧ簿纭€夋嫨鍏冪礌</li>
                        <li>浣跨敤 Flexbox 鍜?Grid 鍒涘缓澶嶆潅甯冨眬</li>
                        <li>鍒涘缓 CSS 鍔ㄧ敾鍜岃繃娓℃晥鏋?/li>
                        <li>瀹炵幇鍝嶅簲寮忕綉椤佃璁?/li>
                    </ul>
                    <p><strong>涓嬩竴姝ワ細</strong>瀛︿範 JavaScript 浜や簰寮€鍙戯紝灏嗛潤鎬侀〉闈㈣浆鎹负鍔ㄦ€佸簲鐢ㄣ€?/p>
                `
            },
            {
                id: 3,
                title: 'React 妗嗘灦鍏ラ棬',
                category: 'framework',
                level: '杩涢樁',
                duration: '4灏忔椂',
                chapters: 12,
                students: 25600,
                rating: 4.7,
                description: '瀛︿範 React 鏍稿績姒傚康銆佺粍浠跺寲寮€鍙戙€佺姸鎬佺鐞嗐€丠ooks 绛夊叧閿妧鏈€?,
                outline: [
                    '绗竴绔狅細React 绠€浠嬩笌鐜',
                    '绗簩绔狅細JSX 璇硶',
                    '绗笁绔狅細缁勪欢涓?Props',
                    '绗洓绔狅細State 涓庣敓鍛藉懆鏈?,
                    '绗簲绔狅細浜嬩欢澶勭悊',
                    '绗叚绔狅細鏉′欢娓叉煋',
                    '绗竷绔狅細鍒楄〃涓?Keys',
                    '绗叓绔狅細琛ㄥ崟澶勭悊',
                    '绗節绔狅細Hooks 鍩虹',
                    '绗崄绔狅細鑷畾涔?Hooks',
                    '绗崄涓€绔狅細Context API',
                    '绗崄浜岀珷锛氶」鐩疄鎴?
                ],
                content: `
                    <h2>React 妗嗘灦鍏ラ棬</h2>
                    <p><strong>璇剧▼鏃堕暱锛?/strong>4灏忔椂 | <strong>闅惧害锛?/strong>杩涢樁 | <strong>绔犺妭锛?/strong>12绔?/p>
                    <hr>
                    <h3>璇剧▼姒傝堪</h3>
                    <p>React 鏄?Facebook 寮€鍙戠殑鐢ㄤ簬鏋勫缓鐢ㄦ埛鐣岄潰鐨?JavaScript 搴擄紝宸叉垚涓哄墠绔紑鍙戠殑涓绘祦妗嗘灦涔嬩竴銆傛湰璇剧▼灏嗗甫浣犵郴缁熷涔?React 鐨勬牳蹇冩蹇靛拰寮€鍙戞柟娉曘€?/p>
                    
                    <h3>绗竴绔狅細React 绠€浠嬩笌鐜</h3>
                    <p>React 閲囩敤缁勪欢鍖栧紑鍙戞ā寮忥紝閫氳繃铏氭嫙 DOM 瀹炵幇楂樻晥鐨勯〉闈㈡洿鏂般€?/p>
                    
                    <h4>1.1 React 鐗圭偣</h4>
                    <ul>
                        <li><strong>缁勪欢鍖栵細</strong>鏋勫缓鍙鐢ㄧ殑 UI 缁勪欢</li>
                        <li><strong>铏氭嫙 DOM锛?/strong>楂樻€ц兘鐨?DOM 鎿嶄綔</li>
                        <li><strong>鍗曞悜鏁版嵁娴侊細</strong>鍙娴嬬殑鐘舵€佺鐞?/li>
                        <li><strong>澹版槑寮忥細</strong>鎻忚堪 UI 鐘舵€佽€岄潪杩囩▼</li>
                        <li><strong>Hooks锛?/strong>鍑芥暟缁勪欢鐨勭姸鎬佺鐞?/li>
                    </ul>
                    
                    <h4>1.2 寮€鍙戠幆澧冩惌寤?/h4>
                    <pre><code>// 浣跨敤 Create React App
npx create-react-app my-app
cd my-app
npm start

// 浣跨敤 Vite锛堟洿蹇€燂級
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

// 椤圭洰缁撴瀯
my-app/
鈹溾攢鈹€ public/
鈹?  鈹斺攢鈹€ index.html
鈹溾攢鈹€ src/
鈹?  鈹溾攢鈹€ App.js
鈹?  鈹溾攢鈹€ App.css
鈹?  鈹溾攢鈹€ index.js
鈹?  鈹斺攢鈹€ index.css
鈹溾攢鈹€ package.json
鈹斺攢鈹€ README.md</code></pre>
                    
                    <h3>绗簩绔狅細JSX 璇硶</h3>
                    <p>JSX 鏄?JavaScript 鐨勮娉曟墿灞曪紝鍏佽鍦?JavaScript 涓紪鍐欑被浼?HTML 鐨勬爣璁般€?/p>
                    
                    <h4>2.1 JSX 鍩虹</h4>
                    <pre><code>// 鍩烘湰 JSX
const element = &lt;h1&gt;Hello, World!&lt;/h1&gt;;

// 鍦?JSX 涓祵鍏ヨ〃杈惧紡
const name = '寮犱笁';
const element = &lt;h1&gt;浣犲ソ, {name}!&lt;/h1&gt;;

// 琛ㄨ揪寮忚绠?
const a = 10;
const b = 20;
const element = &lt;p&gt;{a} + {b} = {a + b}&lt;/p&gt;;

// 璋冪敤鍑芥暟
function formatName(user) {
    return user.firstName + ' ' + user.lastName;
}
const user = { firstName: '寮?, lastName: '涓? };
const element = &lt;h1&gt;{formatName(user)}&lt;/h1&gt;;</code></pre>
                    
                    <h4>2.2 JSX 灞炴€?/h4>
                    <pre><code>// 浣跨敤寮曞彿鐨勫瓧绗︿覆灞炴€?
const element = &lt;div tabIndex="0"&gt;&lt;/div&gt;;

// 浣跨敤澶ф嫭鍙风殑琛ㄨ揪寮忓睘鎬?
const element = &lt;img src={user.avatarUrl} /&gt;;

// 灞曞紑杩愮畻绗︼紙浼犻€掓墍鏈夊睘鎬э級
const props = { className: 'greeting', children: 'Hello' };
const element = &lt;div {...props} /&gt;;

// 甯冨皵灞炴€?
const element = &lt;input disabled /&gt;;  // 绛夊悓浜?disabled={true}</code></pre>
                    
                    <h4>2.3 JSX 鏍峰紡</h4>
                    <pre><code>// 鍐呰仈鏍峰紡
const style = {
    color: 'red',
    fontSize: '20px'
};
const element = &lt;p style={style}&gt;绾㈣壊鏂囧瓧&lt;/p&gt;;

// CSS 绫诲悕
const element = &lt;p className="highlight"&gt;楂樹寒鏂囧瓧&lt;/p&gt;;

/* App.css */
.highlight {
    background-color: yellow;
    padding: 10px;
}</code></pre>
                    
                    <h3>绗笁绔狅細缁勪欢涓?Props</h3>
                    <p>缁勪欢鏄?React 鐨勬牳蹇冩蹇碉紝鐢ㄤ簬灏佽鍙鐢ㄧ殑 UI 浠ｇ爜銆?/p>
                    
                    <h4>3.1 鍑芥暟缁勪欢</h4>
                    <pre><code>// 绠€鍗曞嚱鏁扮粍浠?
function Welcome(props) {
    return &lt;h1&gt;浣犲ソ, {props.name}!&lt;/h1&gt;;
}

// 浣跨敤绠ご鍑芥暟
const Welcome = (props) => {
    return &lt;h1&gt;浣犲ソ, {props.name}!&lt;/h1&gt;;
};

// 浣跨敤缁勪欢
const element = &lt;Welcome name="寮犱笁" /&gt;;</code></pre>
                    
                    <h4>3.2 绫荤粍浠?/h4>
                    <pre><code>import React, { Component } from 'react';

class Welcome extends Component {
    render() {
        return &lt;h1&gt;浣犲ソ, {this.props.name}!&lt;/h1&gt;;
    }
}

// 浣跨敤缁勪欢
const element = &lt;Welcome name="寮犱笁" /&gt;;</code></pre>
                    
                    <h4>3.3 Props 鍙鎬?/h4>
                    <pre><code>// Props 鏄彧璇荤殑锛屼笉瑕佸皾璇曚慨鏀?
function Welcome(props) {
    // 閿欒锛歱rops.name = '鏉庡洓'; // 浼氭姤閿欙紒
    
    // 姝ｇ‘锛氬垱寤烘柊鍊?
    const displayName = props.name.toUpperCase();
    return &lt;h1&gt;浣犲ソ, {displayName}!&lt;/h1&gt;;
}</code></pre>
                    
                    <h3>绗洓绔狅細State 涓庣敓鍛藉懆鏈?/h3>
                    <p>State 鏄粍浠跺唴閮ㄧ殑鐘舵€佺鐞嗭紝鐢ㄤ簬瀛樺偍浼氬彉鍖栫殑鏁版嵁銆?/p>
                    
                    <h4>4.1 浣跨敤 State</h4>
                    <pre><code>import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        &lt;div&gt;
            &lt;p&gt;璁℃暟: {count}&lt;/p&gt;
            &lt;button onClick={() => setCount(count + 1)}&gt;
                澧炲姞
            &lt;/button&gt;
        &lt;/div&gt;
    );
}</code></pre>
                    
                    <h4>4.2 绫荤粍浠剁殑 State</h4>
                    <pre><code>class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        };
    }
    
    handleClick = () => {
        this.setState({ count: this.state.count + 1 });
    }
    
    render() {
        return (
            &lt;div&gt;
                &lt;p&gt;璁℃暟: {this.state.count}&lt;/p&gt;
                &lt;button onClick={this.handleClick}&gt;
                    澧炲姞
                &lt;/button&gt;
            &lt;/div&gt;
        );
    }
}</code></pre>
                    
                    <h4>4.3 鐢熷懡鍛ㄦ湡鏂规硶</h4>
                    <pre><code>class MyComponent extends React.Component {
    // 缁勪欢鎸傝浇鍓?
    constructor(props) {
        super(props);
        console.log('constructor');
    }
    
    // 缁勪欢鎸傝浇鍚?
    componentDidMount() {
        console.log('componentDidMount');
        // 閫傚悎锛氳幏鍙栨暟鎹€佽缃畾鏃跺櫒绛?
    }
    
    // 缁勪欢鏇存柊鍓?
    componentDidUpdate(prevProps, prevState) {
        console.log('componentDidUpdate');
        // 閫傚悎锛氭暟鎹幏鍙栥€丏OM 鎿嶄綔
    }
    
    // 缁勪欢鍗歌浇鍓?
    componentWillUnmount() {
        console.log('componentWillUnmount');
        // 閫傚悎锛氭竻鐞嗗畾鏃跺櫒銆佸彇娑堢綉缁滆姹?
    }
    
    render() {
        return &lt;div&gt;缁勪欢鍐呭&lt;/div&gt;;
    }
}</code></pre>
                    
                    <h3>绗簲绔狅細浜嬩欢澶勭悊</h3>
                    <p>React 浜嬩欢澶勭悊涓庡師鐢?DOM 浜嬩欢绫讳技锛屼絾鏈変竴浜涜娉曞樊寮傘€?/p>
                    
                    <h4>5.1 浜嬩欢澶勭悊鍩虹</h4>
                    <pre><code>function ActionLink() {
    function handleClick(e) {
        e.preventDefault();
        console.log('閾炬帴琚偣鍑?);
    }
    
    return (
        &lt;a href="#" onClick={handleClick}&gt;
            鐐瑰嚮鎴?
        &lt;/a&gt;
    );
}</code></pre>
                    
                    <h4>5.2 缁戝畾浜嬩欢澶勭悊鍑芥暟</h4>
                    <pre><code>class Toggle extends React.Component {
    constructor(props) {
        super(props);
        this.state = { isOn: true };
        
        // 缁戝畾 this
        this.handleClick = this.handleClick.bind(this);
    }
    
    handleClick() {
        this.setState(state => ({
            isOn: !state.isOn
        }));
    }
    
    render() {
        return (
            &lt;button onClick={this.handleClick}&gt;
                {this.state.isOn ? 'ON' : 'OFF'}
            &lt;/button&gt;
        );
    }
}</code></pre>
                    
                    <h4>5.3 浼犻€掑弬鏁扮粰浜嬩欢澶勭悊鍑芥暟</h4>
                    <pre><code>function List() {
    const items = ['鑻规灉', '棣欒晧', '姗欏瓙'];
    
    return (
        &lt;ul&gt;
            {items.map((item, index) => (
                &lt;li key={index}&gt;
                    &lt;button onClick={(e) => deleteItem(index, e)}&gt;
                        鍒犻櫎
                    &lt;/button&gt;
                    {item}
                &lt;/li&gt;
            ))}
        &lt;/ul&gt;
    );
}

function deleteItem(index, e) {
    console.log('鍒犻櫎绱㈠紩:', index);
}</code></pre>
                    
                    <h3>绗叚绔狅細鏉′欢娓叉煋</h3>
                    <p>React 涓殑鏉′欢娓叉煋涓?JavaScript 鏉′欢璇彞绫讳技銆?/p>
                    
                    <h4>6.1 鏉′欢杩愮畻绗?/h4>
                    <pre><code>function LoginButton(props) {
    return (
        &lt;button onClick={props.onClick}&gt;
            鐧诲綍
        &lt;/button&gt;
    );
}

function LogoutButton(props) {
    return (
        &lt;button onClick={props.onClick}&gt;
            鐧诲嚭
        &lt;/button&gt;
    );
}

function Greeting(props) {
    const isLoggedIn = props.isLoggedIn;
    
    if (isLoggedIn) {
        return &lt;LoginButton onClick={props.handleLogout} /&gt;;
    }
    return &lt;LogoutButton onClick={props.handleLogin} /&gt;;
}</code></pre>
                    
                    <h4>6.2 涓夊厓杩愮畻绗?/h4>
                    <pre><code>function Welcome(props) {
    return &lt;h1&gt;娆㈣繋 {props.isLoggedIn ? props.name : '娓稿'}!&lt;/h1&gt;;
}

// 绛夊悓浜?
function Welcome(props) {
    return (
        &lt;h1&gt;
            娆㈣繋 {props.isLoggedIn ? &lt;span&gt;{props.name}&lt;/span&gt; : '娓稿'}!
        &lt;/h1&gt;
    );
}</code></pre>
                    
                    <h4>6.3 閫昏緫杩愮畻绗?/h4>
                    <pre><code>function Mailbox(props) {
    const unreadMessages = props.unreadMessages;
    
    return (
        &lt;div&gt;
            &lt;h1&gt;浣犲ソ&lt;/h1&gt;
            {unreadMessages.length > 0 &amp;&amp;
                &lt;h2&gt;
                    鎮ㄦ湁 {unreadMessages.length} 鏉℃湭璇绘秷鎭?
                &lt;/h2&gt;
            }
        &lt;/div&gt;
    );
}</code></pre>
                    
                    <h3>绗竷绔狅細鍒楄〃涓?Keys</h3>
                    <p>鍒楄〃娓叉煋鏄?React 涓父瑙佺殑鎿嶄綔銆?/p>
                    
                    <h4>7.1 娓叉煋鍒楄〃</h4>
                    <pre><code>function NumberList(props) {
    const numbers = props.numbers;
    
    const listItems = numbers.map((number) => (
        &lt;li key={number.toString()}&gt;
            {number}
        &lt;/li&gt;
    ));
    
    return (
        &lt;ul&gt;{listItems}&lt;/ul&gt;
    );
}

// 浣跨敤
const numbers = [1, 2, 3, 4, 5];
&lt;NumberList numbers={numbers} /&gt;;</code></pre>
                    
                    <h4>7.2 Keys 鐨勯噸瑕佹€?/h4>
                    <pre><code>// Keys 甯姪 React 璇嗗埆鍝簺鍏冪礌鏀瑰彉浜?
// 濂界殑 key 浣跨敤
function Blog(props) {
    return (
        &lt;div&gt;
            {props.posts.map((post) =>
                &lt;section key={post.id}&gt;
                    &lt;h3&gt;{post.title}&lt;/h3&gt;
                    &lt;p&gt;{post.content}&lt;/p&gt;
                &lt;/section&gt;
            )}
        &lt;/div&gt;
    );
}

// 閬垮厤浣跨敤鏁扮粍绱㈠紩浣滀负 key
// 閿欒锛氬綋鍒楄〃閲嶆柊鎺掑簭鏃朵細鏈夐棶棰?
items.map((item, index) => 
    &lt;li key={index}&gt;{item.name}&lt;/li&gt;
);

// 姝ｇ‘锛氫娇鐢ㄧǔ瀹氱殑鍞竴 ID
items.map((item) => 
    &lt;li key={item.id}&gt;{item.name}&lt;/li&gt;
);</code></pre>
                    
                    <h3>绗叓绔狅細琛ㄥ崟澶勭悊</h3>
                    <p>琛ㄥ崟鍦?React 涓殑澶勭悊闇€瑕佺壒娈婂鐞嗐€?/p>
                    
                    <h4>8.1 鍙楁帶缁勪欢</h4>
                    <pre><code>class NameForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = { value: '' };
    }
    
    handleChange = (event) => {
        this.setState({ value: event.target.value });
    }
    
    handleSubmit = (event) => {
        event.preventDefault();
        alert('鎻愪氦鐨勫悕瀛? ' + this.state.value);
    }
    
    render() {
        return (
            &lt;form onSubmit={this.handleSubmit}&gt;
                &lt;label&gt;
                    鍚嶅瓧:
                    &lt;input 
                        type="text" 
                        value={this.state.value} 
                        onChange={this.handleChange} 
                    /&gt;
                &lt;/label&gt;
                &lt;button type="submit"&gt;鎻愪氦&lt;/button&gt;
            &lt;/form&gt;
        );
    }
}</code></pre>
                    
                    <h4>8.2 鏂囨湰鍩?/h4>
                    <pre><code>class EssayForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            value: '璇锋挵鍐欎竴绡囧叧浜庢偍鍠滄鐨勫姩鐗╃殑鐭枃...'
        };
    }
    
    handleChange = (event) => {
        this.setState({ value: event.target.value });
    }
    
    handleSubmit = (event) => {
        alert('鎻愪氦鐨勭煭鏂? ' + this.state.value);
        event.preventDefault();
    }
    
    render() {
        return (
            &lt;form onSubmit={this.handleSubmit}&gt;
                &lt;label&gt;
                    鐭枃:
                    &lt;textarea 
                        value={this.state.value} 
                        onChange={this.handleChange} 
                    /&gt;
                &lt;/label&gt;
                &lt;button type="submit"&gt;鎻愪氦&lt;/button&gt;
            &lt;/form&gt;
        );
    }
}</code></pre>
                    
                    <h3>绗節绔狅細Hooks 鍩虹</h3>
                    <p>Hooks 鏄?React 16.8 寮曞叆鐨勬柊鐗规€э紝鍏佽鍦ㄥ嚱鏁扮粍浠朵腑浣跨敤 state銆?/p>
                    
                    <h4>9.1 useState</h4>
                    <pre><code>import React, { useState } from 'react';

function Example() {
    // 澹版槑澶氫釜 state 鍙橀噺
    const [age, setAge] = useState(25);
    const [name, setName] = useState('寮犱笁');
    const [isActive, setIsActive] = useState(false);
    
    return (
        &lt;div&gt;
            &lt;p&gt;鍚嶅瓧: {name}&lt;/p&gt;
            &lt;p&gt;骞撮緞: {age}&lt;/p&gt;
            &lt;p&gt;鐘舵€? {isActive ? '娲昏穬' : '涓嶆椿璺?}&lt;/p&gt;
            
            &lt;button onClick={() => setName('鏉庡洓')}&gt;鏀瑰悕&lt;/button&gt;
            &lt;button onClick={() => setAge(age + 1)}&gt;鍔犻緞&lt;/button&gt;
            &lt;button onClick={() => setIsActive(!isActive)}&gt;鍒囨崲鐘舵€?lt;/button&gt;
        &lt;/div&gt;
    );
}</code></pre>
                    
                    <h4>9.2 useEffect</h4>
                    <pre><code>import React, { useState, useEffect } from 'react';

function DataFetcher() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        // 缁勪欢鎸傝浇鍚庢墽琛?
        fetch('/api/data')
            .then(response => response.json())
            .then(json => {
                setData(json);
                setLoading(false);
            });
        
        // 娓呯悊鍑芥暟锛堢粍浠跺嵏杞芥椂鎵ц锛?
        return () => {
            console.log('娓呯悊璧勬簮');
        };
    }, []); // 绌轰緷璧栨暟缁?= 鍙湪鎸傝浇鏃舵墽琛?
    
    if (loading) return &lt;div&gt;鍔犺浇涓?..&lt;/div&gt;;
    return &lt;div&gt;鏁版嵁: {data}&lt;/div&gt;;
}</code></pre>
                    
                    <h4>9.3 useContext</h4>
                    <pre><code>// 鍒涘缓 Context
const ThemeContext = React.createContext('light');

function App() {
    return (
        &lt;ThemeContext.Provider value="dark"&gt;
            &lt;Toolbar /&gt;
        &lt;/ThemeContext.Provider&gt;
    );
}

function Toolbar() {
    return (
        &lt;div&gt;
            &lt;ThemedButton /&gt;
        &lt;/div&gt;
    );
}

function ThemedButton() {
    const theme = useContext(ThemeContext);
    return &lt;button className={theme}&gt;涓婚鎸夐挳&lt;/button&gt;;
}</code></pre>
                    
                    <h3>绗崄绔狅細鑷畾涔?Hooks</h3>
                    <p>鑷畾涔?Hook 鍏佽澶嶇敤缁勪欢閫昏緫銆?/p>
                    
                    <h4>10.1 鍒涘缓鑷畾涔?Hook</h4>
                    <pre><code>// useWindowSize.js
import { useState, useEffect } from 'react';

function useWindowSize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    
    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };
        
        window.addEventListener('resize', handleResize);
        
        // 娓呯悊
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    
    return size;
}

// 浣跨敤鑷畾涔?Hook
function MyComponent() {
    const { width, height } = useWindowSize();
    
    return (
        &lt;div&gt;
            绐楀彛澶у皬: {width} x {height}
        &lt;/div&gt;
    );
}</code></pre>
                    
                    <h4>10.2 鏇村鑷畾涔?Hook 绀轰緥</h4>
                    <pre><code>// useLocalStorage.js
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            return initialValue;
        }
    });
    
    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function 
                ? value(storedValue) 
                : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.log(error);
        }
    };
    
    return [storedValue, setValue];
}

// 浣跨敤
function App() {
    const [theme, setTheme] = useLocalStorage('theme', 'light');
    return &lt;button onClick={() => setTheme('dark')}&gt;鍒囨崲涓婚&lt;/button&gt;;
}</code></pre>
                    
                    <h3>绗崄涓€绔狅細Context API</h3>
                    <p>Context API 鍏佽鍦ㄧ粍浠舵爲涓紶閫掓暟鎹紝閬垮厤 props 灞傚眰浼犻€掋€?/p>
                    
                    <h4>11.1 鍒涘缓鍜屼娇鐢?Context</h4>
                    <pre><code>// ThemeContext.js
import React from 'react';

export const themes = {
    light: {
        foreground: '#000000',
        background: '#ffffff'
    },
    dark: {
        foreground: '#ffffff',
        background: '#000000'
    }
};

export const ThemeContext = React.createContext(themes.light);

function App() {
    return (
        &lt;ThemeContext.Provider value={themes.dark}&gt;
            &lt;Toolbar /&gt;
        &lt;/ThemeContext.Provider&gt;
    );
}

function Toolbar() {
    return (
        &lt;div&gt;
            &lt;ThemedButton /&gt;
        &lt;/div&gt;
    );
}

function ThemedButton() {
    const theme = React.useContext(ThemeContext);
    
    return (
        &lt;button style={{
            background: theme.background,
            color: theme.foreground,
            padding: '10px 20px'
        }}&gt;
            鎴戞槸涓婚鎸夐挳
        &lt;/button&gt;
    );
}</code></pre>
                    
                    <h3>绗崄浜岀珷锛氶」鐩疄鎴?/h3>
                    <p>缁煎悎杩愮敤鎵€瀛︾煡璇嗗垱寤轰竴涓緟鍔炰簨椤瑰簲鐢ㄣ€?/p>
                    
                    <h4>12.1 椤圭洰缁撴瀯</h4>
                    <pre><code>// App.js
import React, { useState } from 'react';
import './App.css';

function App() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    
    const addTodo = () => {
        if (!inputValue.trim()) return;
        
        setTodos([
            ...todos,
            {
                id: Date.now(),
                text: inputValue,
                completed: false
            }
        ]);
        setInputValue('');
    };
    
    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };
    
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };
    
    return (
        &lt;div className="app"&gt;
            &lt;h1&gt;寰呭姙浜嬮」&lt;/h1&gt;
            
            &lt;div className="input-group"&gt;
                &lt;input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' &amp;&amp; addTodo()}
                    placeholder="娣诲姞鏂颁簨椤?.."
                /&gt;
                &lt;button onClick={addTodo}&gt;娣诲姞&lt;/button&gt;
            &lt;/div&gt;
            
            &lt;ul className="todo-list"&gt;
                {todos.map(todo => (
                    &lt;li key={todo.id} className={todo.completed ? 'completed' : ''}&gt;
                        &lt;input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        /&gt;
                        &lt;span&gt;{todo.text}&lt;/span&gt;
                        &lt;button onClick={() => deleteTodo(todo.id)}&gt;鍒犻櫎&lt;/button&gt;
                    &lt;/li&gt;
                ))}
            &lt;/ul&gt;
        &lt;/div&gt;
    );
}

export default App;</code></pre>
                    
                    <h3>璇剧▼鎬荤粨</h3>
                    <p>鏈绋嬫兜鐩栦簡 React 鐨勬牳蹇冩蹇碉紝鍖呮嫭缁勪欢銆丳rops銆丼tate銆佷簨浠跺鐞嗐€佹潯浠舵覆鏌撱€佸垪琛ㄦ覆鏌撱€佽〃鍗曞鐞嗐€丠ooks 鍜?Context API 绛夈€傚畬鎴愭湰璇剧▼鍚庯紝浣犲皢鑳藉锛?/p>
                    <ul>
                        <li>鍒涘缓鍜屼娇鐢?React 缁勪欢</li>
                        <li>浣跨敤 Props 鍜?State 绠＄悊鏁版嵁</li>
                        <li>澶勭悊鐢ㄦ埛浜嬩欢</li>
                        <li>浣跨敤 Hooks 绠＄悊鐘舵€佸拰鍓綔鐢?/li>
                        <li>浣跨敤 Context API 鍦ㄧ粍浠舵爲涓紶閫掓暟鎹?/li>
                        <li>鏋勫缓瀹屾暣鐨?React 搴旂敤</li>
                    </ul>
                    <p><strong>涓嬩竴姝ワ細</strong>瀛︿範 React 杩涢樁鍐呭锛屽寘鎷?Redux 鐘舵€佺鐞嗐€丷eact Router 璺敱銆佹€ц兘浼樺寲绛夈€?/p>
                `
            },
            {
                id: 4,
                title: 'Node.js 鍚庣寮€鍙?,
                category: 'framework',
                level: '杩涢樁',
                duration: '5灏忔椂',
                chapters: 15,
                students: 18900,
                rating: 4.6,
                description: '瀛︿範 Node.js 鍚庣寮€鍙戯紝鍖呮嫭 Express銆並oa銆佹暟鎹簱鎿嶄綔銆丷ESTful API 璁捐绛夈€?,
                outline: [
                    '绗竴绔狅細Node.js 绠€浠?,
                    '绗簩绔狅細妯″潡涓庡寘绠＄悊',
                    '绗笁绔狅細鏂囦欢绯荤粺鎿嶄綔',
                    '绗洓绔狅細缃戠粶缂栫▼',
                    '绗簲绔狅細Express 妗嗘灦',
                    '绗叚绔狅細涓棿浠?,
                    '绗竷绔狅細璺敱涓庡弬鏁?,
                    '绗叓绔狅細妯℃澘寮曟搸',
                    '绗節绔狅細鏁版嵁搴撴搷浣?,
                    '绗崄绔狅細RESTful API',
                    '绗崄涓€绔狅細璁よ瘉涓庢巿鏉?,
                    '绗崄浜岀珷锛歐ebSocket',
                    '绗崄涓夌珷锛氭祴璇?,
                    '绗崄鍥涚珷锛氶儴缃?,
                    '绗崄浜旂珷锛氶」鐩疄鎴?
                ],
                content: `
                    <h2>Node.js 鍚庣寮€鍙?/h2>
                    <p><strong>璇剧▼鏃堕暱锛?/strong>5灏忔椂 | <strong>闅惧害锛?/strong>杩涢樁 | <strong>绔犺妭锛?/strong>15绔?/p>
                    <hr>
                    <h3>璇剧▼姒傝堪</h3>
                    <p>Node.js 鏄熀浜?Chrome V8 寮曟搸鐨?JavaScript 杩愯鏃讹紝璁?JavaScript 鍙互鍦ㄦ湇鍔″櫒绔繍琛屻€傛湰璇剧▼灏嗗甫浣犵郴缁熷涔?Node.js 鍚庣寮€鍙戞妧鏈€?/p>
                    
                    <h3>绗竴绔狅細Node.js 绠€浠?/h3>
                    <p>Node.js 鐢?Ryan Dahl 浜?2009 骞村垱寤猴紝閲囩敤浜嬩欢椹卞姩銆侀潪闃诲 I/O 妯″瀷锛岄潪甯搁€傚悎瀹炴椂搴旂敤銆?/p>
                    
                    <h4>1.1 Node.js 鐗圭偣</h4>
                    <ul>
                        <li><strong>浜嬩欢椹卞姩锛?/strong>鍩轰簬浜嬩欢寰幆鐨勫紓姝ョ紪绋?/li>
                        <li><strong>闈為樆濉?I/O锛?/strong>楂樻€ц兘鐨?I/O 鎿嶄綔</li>
                        <li><strong>鍗曠嚎绋嬶細</strong>绠€鍖栧苟鍙戞ā鍨?/li>
                        <li><strong>璺ㄥ钩鍙帮細</strong>鏀寔 Windows銆丩inux銆乵acOS</li>
                        <li><strong>npm 鍖呯鐞嗭細</strong>涓板瘜鐨勭敓鎬佺郴缁?/li>
                    </ul>
                    
                    <h4>1.2 瀹夎涓庣幆澧?/h4>
                    <pre><code># 浣跨敤 nvm 瀹夎 Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# 楠岃瘉瀹夎
node --version
npm --version

# 鍒涘缓绗竴涓?Node.js 绋嬪簭
# hello.js
console.log('Hello, Node.js!');

# 杩愯
node hello.js</code></pre>
                    
                    <h3>绗簩绔狅細妯″潡涓庡寘绠＄悊</h3>
                    <p>Node.js 浣跨敤妯″潡绯荤粺鏉ョ粍缁囦唬鐮併€?/p>
                    
                    <h4>2.1 妯″潡绯荤粺</h4>
                    <pre><code>// myModule.js - 瀵煎嚭妯″潡
module.exports = {
    name: '鎴戠殑妯″潡',
    version: '1.0.0',
    sayHello: function() {
        return 'Hello!';
    },
    add: function(a, b) {
        return a + b;
    }
};

// 鎴栬€呬娇鐢?ES6 瀵煎嚭
export const name = '鎴戠殑妯″潡';
export const version = '1.0.0';
export function sayHello() {
    return 'Hello!';
}

// main.js - 寮曞叆妯″潡
const myModule = require('./myModule');
console.log(myModule.name);
console.log(myModule.sayHello());

// 鎴栬€呬娇鐢?ES6 瀵煎叆
import { name, sayHello } from './myModule.js';</code></pre>
                    
                    <h4>2.2 npm 鍖呯鐞?/h4>
                    <pre><code># 鍒濆鍖栭」鐩?
npm init -y

# 瀹夎鍖?
npm install express
npm install lodash --save
npm install nodemon --save-dev

# 鍏ㄥ眬瀹夎
npm install -g pm2

# 鏌ョ湅宸插畨瑁呯殑鍖?
npm list

# 鏇存柊鍖?
npm update express

# 鍗歌浇鍖?
npm uninstall express

# package.json 绀轰緥
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "鎴戠殑 Node.js 搴旂敤",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.0",
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "nodemon": "^2.0.0"
  }
}</code></pre>
                    
                    <h3>绗笁绔狅細鏂囦欢绯荤粺鎿嶄綔</h3>
                    <p>Node.js 鎻愪緵浜嗗己澶х殑鏂囦欢绯荤粺鎿嶄綔鑳藉姏銆?/p>
                    
                    <h4>3.1 璇诲彇鏂囦欢</h4>
                    <pre><code>const fs = require('fs');

// 鍚屾璇诲彇
const data = fs.readFileSync('test.txt', 'utf8');
console.log(data);

// 寮傛璇诲彇
fs.readFile('test.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// Promise 鏂瑰紡锛圢ode.js 10+锛?
const fsPromises = require('fs').promises;

async function readFile() {
    try {
        const data = await fsPromises.readFile('test.txt', 'utf8');
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}
readFile();</code></pre>
                    
                    <h4>3.2 鍐欏叆鏂囦欢</h4>
                    <pre><code>const fs = require('fs');

// 鍚屾鍐欏叆
fs.writeFileSync('output.txt', 'Hello, World!');

// 寮傛鍐欏叆
fs.writeFile('output.txt', 'Hello, World!', (err) => {
    if (err) throw err;
    console.log('鏂囦欢宸蹭繚瀛?);
});

// 杩藉姞鍐呭
fs.appendFile('log.txt', '鏂版棩蹇楀唴瀹筡\n', (err) => {
    if (err) throw err;
    console.log('宸茶拷鍔?);
});

// 娴佸紡鍐欏叆
const writeStream = fs.createWriteStream('output.txt');
writeStream.write('绗竴琛孿\n');
writeStream.write('绗簩琛孿\n');
writeStream.end();</code></pre>
                    
                    <h4>3.3 鐩綍鎿嶄綔</h4>
                    <pre><code>const fs = require('fs');

// 鍒涘缓鐩綍
fs.mkdir('newDir', (err) => {
    if (err) throw err;
    console.log('鐩綍宸插垱寤?);
});

// 璇诲彇鐩綍
fs.readdir('.', (err, files) => {
    if (err) throw err;
    console.log(files);
});

// 鍒犻櫎鐩綍
fs.rmdir('oldDir', (err) => {
    if (err) throw err;
    console.log('鐩綍宸插垹闄?);
});

// 妫€鏌ユ枃浠?鐩綍鏄惁瀛樺湪
fs.existsSync('file.txt'); // true 鎴?false</code></pre>
                    
                    <h3>绗洓绔狅細缃戠粶缂栫▼</h3>
                    <p>Node.js 鍙互杞绘澗鍒涘缓缃戠粶鏈嶅姟鍣ㄣ€?/p>
                    
                    <h4>4.1 鍒涘缓 HTTP 鏈嶅姟鍣?/h4>
                    <pre><code>const http = require('http');

const server = http.createServer((req, res) => {
    // 璁剧疆鍝嶅簲澶?
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    // 澶勭悊涓嶅悓璺緞
    if (req.url === '/') {
        res.end('&lt;h1&gt;棣栭〉&lt;/h1&gt;');
    } else if (req.url === '/about') {
        res.end('&lt;h1&gt;鍏充簬椤甸潰&lt;/h1&gt;');
    } else {
        res.end('&lt;h1&gt;404 - 椤甸潰涓嶅瓨鍦?lt;/h1&gt;');
    }
});

server.listen(3000, () => {
    console.log('鏈嶅姟鍣ㄨ繍琛屽湪 http://localhost:3000');
});</code></pre>
                    
                    <h4>4.2 HTTP 瀹㈡埛绔?/h4>
                    <pre><code>const https = require('https');
const http = require('http');

// GET 璇锋眰
http.get('http://localhost:3000/api', (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log(JSON.parse(data));
    });
});

// POST 璇锋眰
const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/users',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log(JSON.parse(data));
    });
});

req.write(JSON.stringify({ name: '寮犱笁', age: 25 }));
req.end();</code></pre>
                    
                    <h3>绗簲绔狅細Express 妗嗘灦</h3>
                    <p>Express 鏄渶娴佽鐨?Node.js Web 妗嗘灦銆?/p>
                    
                    <h4>5.1 蹇€熷紑濮?/h4>
                    <pre><code>const express = require('express');
const app = express();
const port = 3000;

// 鏍硅矾鐢?
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// 鍚姩鏈嶅姟鍣?
app.listen(port, () => {
    console.log(\`鏈嶅姟鍣ㄨ繍琛屽湪 http://localhost:\${port}\`);
});</code></pre>
                    
                    <h4>5.2 璺敱瀹氫箟</h4>
                    <pre><code>// GET 璇锋眰
app.get('/users', (req, res) => {
    res.json([
        { id: 1, name: '寮犱笁' },
        { id: 2, name: '鏉庡洓' }
    ]);
});

// POST 璇锋眰
app.post('/users', (req, res) => {
    const newUser = {
        id: Date.now(),
        ...req.body
    };
    res.status(201).json(newUser);
});

// PUT 璇锋眰
app.put('/users/:id', (req, res) => {
    const { id } = req.params;
    const updatedUser = { id: parseInt(id), ...req.body };
    res.json(updatedUser);
});

// DELETE 璇锋眰
app.delete('/users/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: \`鐢ㄦ埛 \${id} 宸插垹闄` });
});

// 璺敱鍙傛暟
app.get('/users/:id/posts/:postId', (req, res) => {
    res.json({
        userId: req.params.id,
        postId: req.params.postId
    });
});

// 鏌ヨ鍙傛暟
app.get('/search', (req, res) => {
    res.json({
        query: req.query.q,
        page: req.query.page || 1
    });
});</code></pre>
                    
                    <h3>绗叚绔狅細涓棿浠?/h3>
                    <p>涓棿浠舵槸 Express 妗嗘灦鐨勬牳蹇冩蹇点€?/p>
                    
                    <h4>6.1 涓棿浠舵蹇?/h4>
                    <pre><code>// 涓棿浠跺嚱鏁?
function logger(req, res, next) {
    console.log(\`\${req.method} \${req.url} \${new Date().toISOString()}\`);
    next(); // 璋冪敤涓嬩竴涓腑闂翠欢
}

// 搴旂敤涓棿浠?
app.use(logger);

// 璺敱绾т腑闂翠欢
const authenticate = (req, res, next) => {
    if (req.headers.authorization) {
        next();
    } else {
        res.status(401).json({ error: '鏈巿鏉? });
    }
};

app.get('/protected', authenticate, (req, res) => {
    res.json({ message: '鍙椾繚鎶ょ殑璧勬簮' });
});</code></pre>
                    
                    <h4>6.2 甯哥敤涓棿浠?/h4>
                    <pre><code>const express = require('express');
const app = express();

// 瑙ｆ瀽 JSON 璇锋眰浣?
app.use(express.json());

// 瑙ｆ瀽 URL 缂栫爜鐨勮姹備綋
app.use(express.urlencoded({ extended: true }));

// 闈欐€佹枃浠?
app.use(express.static('public'));

// CORS 涓棿浠?
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

// 閿欒澶勭悊涓棿浠?
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: '鏈嶅姟鍣ㄩ敊璇? });
});</code></pre>
                    
                    <h3>绗竷绔狅細璺敱涓庡弬鏁?/h4>
                    <p>Express 鎻愪緵浜嗙伒娲荤殑璺敱绯荤粺銆?/p>
                    
                    <h4>7.1 璺敱妯″潡鍖?/h4>
                    <pre><code>// users.js - 鐢ㄦ埛璺敱妯″潡
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: '鑾峰彇鎵€鏈夌敤鎴? });
});

router.get('/:id', (req, res) => {
    res.json({ id: req.params.id, message: '鑾峰彇鍗曚釜鐢ㄦ埛' });
});

router.post('/', (req, res) => {
    res.json({ message: '鍒涘缓鐢ㄦ埛', data: req.body });
});

module.exports = router;

// index.js - 涓诲簲鐢?
const usersRouter = require('./routes/users');
app.use('/api/users', usersRouter);</code></pre>
                    
                    <h4>7.2 璺敱姝ｅ垯鍖归厤</h4>
                    <pre><code>// 鍖归厤 /abc 鎴?/abcd
app.get('/ab?cd', (req, res) => {
    res.send('鍖归厤 ab?cd');
});

// 鍖归厤 /abcd, /ababcd, /abababcd
app.get('/ab+cd', (req, res) => {
    res.send('鍖归厤 ab+cd');
});

// 鍖归厤 /abcd, /abxycd, /ab123cd
app.get('/ab*cd', (req, res) => {
    res.send('鍖归厤 ab*cd');
});

// 姝ｅ垯鍖归厤
app.get(/.*fly$/, (req, res) => {
    res.send('鍖归厤浠?fly 缁撳熬鐨勮矾寰?);
});</code></pre>
                    
                    <h3>绗叓绔狅細妯℃澘寮曟搸</h3>
                    <p>妯℃澘寮曟搸鐢ㄤ簬鐢熸垚鍔ㄦ€?HTML銆?/p>
                    
                    <h4>8.1 EJS 妯℃澘寮曟搸</h4>
                    <pre><code>// 瀹夎
npm install ejs

// 閰嶇疆
app.set('view engine', 'ejs');
app.set('views', './views');

// views/index.ejs
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;&lt;%= title %&gt;&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;&lt;%= title %&gt;&lt;/h1&gt;
    &lt;ul&gt;
    &lt;% users.forEach(user =&gt; { %&gt;
        &lt;li&gt;&lt;%= user.name %&gt;&lt;/li&gt;
    &lt;% }); %&gt;
    &lt;/ul&gt;
&lt;/body&gt;
&lt;/html&gt;

// 娓叉煋妯℃澘
app.get('/', (req, res) => {
    res.render('index', {
        title: '鐢ㄦ埛鍒楄〃',
        users: [
            { name: '寮犱笁' },
            { name: '鏉庡洓' }
        ]
    });
});</code></pre>
                    
                    <h3>绗節绔狅細鏁版嵁搴撴搷浣?/h3>
                    <p>Node.js 鏀寔澶氱鏁版嵁搴撱€?/p>
                    
                    <h4>9.1 MongoDB 鎿嶄綔</h4>
                    <pre><code>const mongoose = require('mongoose');

// 杩炴帴鏁版嵁搴?
mongoose.connect('mongodb://localhost:27017/myapp')
    .then(() => console.log('宸茶繛鎺ュ埌 MongoDB'))
    .catch(err => console.error('杩炴帴閿欒:', err));

// 瀹氫箟妯″瀷
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    age: Number,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// 鎻掑叆鏁版嵁
async function createUser() {
    const user = new User({ name: '寮犱笁', email: 'zhangsan@example.com', age: 25 });
    await user.save();
    console.log('鐢ㄦ埛宸插垱寤?);
}

// 鏌ヨ鏁版嵁
async function findUsers() {
    const users = await User.find();
    const user = await User.findOne({ name: '寮犱笁' });
    const userById = await User.findById('...');
}

// 鏇存柊鏁版嵁
async function updateUser(id) {
    await User.findByIdAndUpdate(id, { name: '鏉庡洓' });
}

// 鍒犻櫎鏁版嵁
async function deleteUser(id) {
    await User.findByIdAndDelete(id);
}</code></pre>
                    
                    <h4>9.2 MySQL 鎿嶄綔</h4>
                    <pre><code>const mysql = require('mysql');

// 鍒涘缓杩炴帴
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'myapp'
});

connection.connect();

// 鏌ヨ
connection.query('SELECT * FROM users', (err, results) => {
    if (err) throw err;
    console.log(results);
});

// 鎻掑叆
const user = { name: '寮犱笁', email: 'zhangsan@example.com' };
connection.query('INSERT INTO users SET ?', user, (err, result) => {
    if (err) throw err;
    console.log('鎻掑叆鐨?ID:', result.insertId);
});

// 鏇存柊
connection.query(
    'UPDATE users SET age = ? WHERE name = ?',
    [30, '寮犱笁'],
    (err, result) => {
        if (err) throw err;
        console.log('褰卞搷鐨勮鏁?', result.affectedRows);
    }
);

// 鍒犻櫎
connection.query('DELETE FROM users WHERE id = ?', [1], (err, result) => {
    if (err) throw err;
    console.log('鍒犻櫎鐨勮鏁?', result.affectedRows);
});

connection.end();</code></pre>
                    
                    <h3>绗崄绔狅細RESTful API</h3>
                    <p>RESTful API 鏄幇浠?Web 鏈嶅姟鐨勪富娴佹灦鏋勯鏍笺€?/p>
                    
                    <h4>10.1 RESTful 鍘熷垯</h4>
                    <pre><code>// RESTful API 璁捐绀轰緥

// 鑾峰彇鎵€鏈夌敤鎴?
GET /api/users

// 鑾峰彇鍗曚釜鐢ㄦ埛
GET /api/users/:id

// 鍒涘缓鐢ㄦ埛
POST /api/users

// 鏇存柊鐢ㄦ埛锛堝畬鏁达級
PUT /api/users/:id

// 鏇存柊鐢ㄦ埛锛堥儴鍒嗭級
PATCH /api/users/:id

// 鍒犻櫎鐢ㄦ埛
DELETE /api/users/:id

// 鑾峰彇鐢ㄦ埛鐨勬枃绔?
GET /api/users/:id/posts

// 鑾峰彇鐢ㄦ埛鐨勬敹钘?
GET /api/users/:id/favorites</code></pre>
                    
                    <h4>10.2 瀹屾暣 API 绀轰緥</h4>
                    <pre><code>const express = require('express');
const app = express();
app.use(express.json());

// 妯℃嫙鏁版嵁
let users = [
    { id: 1, name: '寮犱笁', email: 'zhangsan@example.com' },
    { id: 2, name: '鏉庡洓', email: 'lisi@example.com' }
];

// 鑾峰彇鎵€鏈夌敤鎴?
app.get('/api/users', (req, res) => {
    res.json(users);
});

// 鑾峰彇鍗曚釜鐢ㄦ埛
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).json({ error: '鐢ㄦ埛涓嶅瓨鍦? });
    }
    res.json(user);
});

// 鍒涘缓鐢ㄦ埛
app.post('/api/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        ...req.body
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// 鏇存柊鐢ㄦ埛
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).json({ error: '鐢ㄦ埛涓嶅瓨鍦? });
    }
    Object.assign(user, req.body);
    res.json(user);
});

// 鍒犻櫎鐢ㄦ埛
app.delete('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: '鐢ㄦ埛涓嶅瓨鍦? });
    }
    users.splice(index, 1);
    res.status(204).send();
});</code></pre>
                    
                    <h3>绗崄涓€绔狅細璁よ瘉涓庢巿鏉?/h3>
                    <p>璁よ瘉鍜屾巿鏉冩槸 Web 搴旂敤瀹夊叏鐨勯噸瑕佺粍鎴愰儴鍒嗐€?/p>
                    
                    <h4>11.1 JWT 璁よ瘉</h4>
                    <pre><code>const jwt = require('jsonwebtoken');
const secret = 'my-secret-key';

// 鐢熸垚 Token
function generateToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email },
        secret,
        { expiresIn: '24h' }
    );
}

// 楠岃瘉 Token
function verifyToken(token) {
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return null;
    }
}

// 璁よ瘉涓棿浠?
function authenticate(req, res, next) {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
        return res.status(401).json({ error: '鏈彁渚?Token' });
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
        return res.status(401).json({ error: '鏃犳晥鐨?Token' });
    }
    
    req.user = decoded;
    next();
}

// 浣跨敤
app.get('/api/profile', authenticate, (req, res) => {
    res.json({ user: req.user });
});</code></pre>
                    
                    <h3>绗崄浜岀珷锛歐ebSocket</h3>
                    <p>WebSocket 鎻愪緵浜嗗弻鍚戝疄鏃堕€氫俊鑳藉姏銆?/p>
                    
                    <h4>12.1 Socket.io 浣跨敤</h4>
                    <pre><code>// 鏈嶅姟绔?
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    console.log('鏂板鎴风杩炴帴:', socket.id);
    
    // 鎺ユ敹瀹㈡埛绔秷鎭?
    socket.on('chat message', (msg) => {
        console.log('鏀跺埌娑堟伅:', msg);
        // 骞挎挱缁欐墍鏈夊鎴风
        io.emit('chat message', msg);
    });
    
    // 绉佸彂娑堟伅
    socket.on('private message', (data) => {
        io.to(data.to).emit('private message', {
            from: socket.id,
            message: data.message
        });
    });
    
    // 鏂紑杩炴帴
    socket.on('disconnect', () => {
        console.log('瀹㈡埛绔柇寮€杩炴帴');
    });
});

server.listen(3000, () => {
    console.log('WebSocket 鏈嶅姟鍣ㄨ繍琛屽湪绔彛 3000');
});

// 瀹㈡埛绔?
// &lt;script src="/socket.io/socket.io.js"&gt;&lt;/script&gt;
// &lt;script&gt;
//   const socket = io();
//   socket.emit('chat message', 'Hello');
//   socket.on('chat message', (msg) => {
//     console.log('鏀跺埌:', msg);
//   });
// &lt;/script&gt;</code></pre>
                    
                    <h3>绗崄涓夌珷锛氭祴璇?/h3>
                    <p>娴嬭瘯鏄繚璇佷唬鐮佽川閲忕殑閲嶈鎵嬫銆?/p>
                    
                    <h4>13.1 Jest 娴嬭瘯</h4>
                    <pre><code>// 瀹夎
npm install --save-dev jest

// package.json
// "scripts": { "test": "jest" }

// math.js
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

module.exports = { add, subtract };

// math.test.js
const { add, subtract } = require('./math');

test('add adds two numbers', () => {
    expect(add(1, 2)).toBe(3);
});

test('subtract subtracts two numbers', () => {
    expect(subtract(5, 3)).toBe(2);
});

describe('math operations', () => {
    test('add handles negative numbers', () => {
        expect(add(-1, -1)).toBe(-2);
    });
    
    test('add handles zero', () => {
        expect(add(5, 0)).toBe(5);
    });
});</code></pre>
                    
                    <h3>绗崄鍥涚珷锛氶儴缃?/h3>
                    <p>灏?Node.js 搴旂敤閮ㄧ讲鍒扮敓浜х幆澧冦€?/p>
                    
                    <h4>14.1 PM2 杩涚▼绠＄悊</h4>
                    <pre><code># 鍏ㄥ眬瀹夎 PM2
npm install -g pm2

# 鍚姩搴旂敤
pm2 start app.js

# 鍚姩骞跺懡鍚?
pm2 start app.js --name my-app

# 鏌ョ湅鐘舵€?
pm2 list
pm2 status

# 鏌ョ湅鏃ュ織
pm2 logs

# 閲嶅惎
pm2 restart my-app

# 鍋滄
pm2 stop my-app

# 鍒犻櫎
pm2 delete my-app

# 闆嗙兢妯″紡
pm2 start app.js -i max

# 璐熻浇鍧囪　
pm2 start app.js -i 4</code></pre>
                    
                    <h3>绗崄浜旂珷锛氶」鐩疄鎴?/h3>
                    <p>缁煎悎杩愮敤鎵€瀛︾煡璇嗗垱寤轰竴涓畬鏁寸殑 RESTful API 椤圭洰銆?/p>
                    
                    <h4>15.1 椤圭洰缁撴瀯</h4>
                    <pre><code>my-api/
鈹溾攢鈹€ src/
鈹?  鈹溾攢鈹€ config/
鈹?  鈹?  鈹斺攢鈹€ db.js
鈹?  鈹溾攢鈹€ controllers/
鈹?  鈹?  鈹斺攢鈹€ userController.js
鈹?  鈹溾攢鈹€ models/
鈹?  鈹?  鈹斺攢鈹€ userModel.js
鈹?  鈹溾攢鈹€ routes/
鈹?  鈹?  鈹斺攢鈹€ userRoutes.js
鈹?  鈹溾攢鈹€ middleware/
鈹?  鈹?  鈹斺攢鈹€ auth.js
鈹?  鈹溾攢鈹€ utils/
鈹?  鈹?  鈹斺攢鈹€ helpers.js
鈹?  鈹斺攢鈹€ app.js
鈹溾攢鈹€ package.json
鈹斺攢鈹€ README.md</code></pre>
                    
                    <h4>15.2 瀹屾暣搴旂敤绀轰緥</h4>
                    <pre><code>// src/app.js
const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

// 涓棿浠?
app.use(express.json());

// 璺敱
app.use('/api/users', userRoutes);

// 閿欒澶勭悊
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: '鏈嶅姟鍣ㄩ敊璇? });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(\`鏈嶅姟鍣ㄨ繍琛屽湪绔彛 \${PORT}\`);
});

module.exports = app;</code></pre>
                    
                    <h3>璇剧▼鎬荤粨</h3>
                    <p>鏈绋嬫兜鐩栦簡 Node.js 鍚庣寮€鍙戠殑鏍稿績鎶€鏈紝鍖呮嫭妯″潡绯荤粺銆佹枃浠剁郴缁熴€佺綉缁滅紪绋嬨€丒xpress 妗嗘灦銆佷腑闂翠欢銆佽矾鐢便€佹ā鏉垮紩鎿庛€佹暟鎹簱鎿嶄綔銆丷ESTful API銆佽璇佹巿鏉冦€乄ebSocket銆佹祴璇曞拰閮ㄧ讲绛夈€傚畬鎴愭湰璇剧▼鍚庯紝浣犲皢鑳藉锛?/p>
                    <ul>
                        <li>浣跨敤 Node.js 鏋勫缓鍚庣鏈嶅姟</li>
                        <li>浣跨敤 Express 鍒涘缓 Web 搴旂敤</li>
                        <li>鎿嶄綔鏂囦欢鍜屾暟鎹簱</li>
                        <li>璁捐 RESTful API</li>
                        <li>瀹炵幇鐢ㄦ埛璁よ瘉</li>
                        <li>閮ㄧ讲 Node.js 搴旂敤</li>
                    </ul>
                    <p><strong>涓嬩竴姝ワ細</strong>瀛︿範 TypeScript銆佸井鏈嶅姟鏋舵瀯銆佷簯鍘熺敓寮€鍙戠瓑杩涢樁鍐呭銆?/p>
                `
            },
            {
                id: 5,
                title: 'Vue3 妗嗘灦瀹炴垬',
                category: 'framework',
                level: '杩涢樁',
                duration: '4灏忔椂',
                chapters: 12,
                students: 21300,
                rating: 4.8,
                description: '瀛︿範 Vue3 鏍稿績姒傚康銆丆omposition API銆佸搷搴斿紡绯荤粺銆佺粍浠跺寲寮€鍙戠瓑銆?,
                outline: [
                    '绗竴绔狅細Vue3 绠€浠?,
                    '绗簩绔狅細鍝嶅簲寮忕郴缁?,
                    '绗笁绔狅細妯℃澘璇硶',
                    '绗洓绔狅細璁＄畻灞炴€т笌鐩戝惉鍣?,
                    '绗簲绔狅細鏉′欢涓庡垪琛ㄦ覆鏌?,
                    '绗叚绔狅細浜嬩欢澶勭悊',
                    '绗竷绔狅細琛ㄥ崟缁戝畾',
                    '绗叓绔狅細缁勪欢鍩虹',
                    '绗節绔狅細Composition API',
                    '绗崄绔狅細缁勪欢閫氫俊',
                    '绗崄涓€绔狅細璺敱涓庣姸鎬佺鐞?,
                    '绗崄浜岀珷锛氶」鐩疄鎴?
                ],
                content: `
                    <h2>Vue3 妗嗘灦瀹炴垬</h2>
                    <p><strong>璇剧▼鏃堕暱锛?/strong>4灏忔椂 | <strong>闅惧害锛?/strong>杩涢樁 | <strong>绔犺妭锛?/strong>12绔?/p>
                    <hr>
                    <h3>璇剧▼姒傝堪</h3>
                    <p>Vue3 鏄?Vue.js 妗嗘灦鐨勬渶鏂扮増鏈紝甯︽潵浜嗘洿濂界殑鎬ц兘銆乀ypeScript 鏀寔鍜?Composition API銆傛湰璇剧▼灏嗗甫浣犵郴缁熷涔?Vue3 鐨勬牳蹇冩蹇靛拰寮€鍙戞柟娉曘€?/p>
                    
                    <h3>绗竴绔狅細Vue3 绠€浠?/h3>
                    <p>Vue3 鐢卞挨闆ㄦ邯浜?2020 骞村彂甯冿紝鐩告瘮 Vue2 鏈変簡閲嶅ぇ鏀硅繘銆?/p>
                    
                    <h4>1.1 Vue3 鏂扮壒鎬?/h4>
                    <ul>
                        <li><strong>Composition API锛?/strong>鏇寸伒娲荤殑閫昏緫澶嶇敤</li>
                        <li><strong>鎬ц兘鎻愬崌锛?/strong>閲嶅啓鍝嶅簲寮忕郴缁燂紝閫熷害鎻愬崌</li>
                        <li><strong>TypeScript 鏀寔锛?/strong>鏇村ソ鐨勭被鍨嬫帹鏂?/li>
                        <li><strong>Teleport锛?/strong>浼犻€侀棬缁勪欢</li>
                        <li><strong>Fragments锛?/strong>澶氭牴鑺傜偣缁勪欢</li>
                        <li><strong>Suspense锛?/strong>寮傛缁勪欢</li>
                    </ul>
                    
                    <h4>1.2 鐜鎼缓</h4>
                    <pre><code># 浣跨敤 Vite 鍒涘缓椤圭洰
npm create vue@latest my-vue-app
cd my-vue-app
npm install
npm run dev

# 椤圭洰缁撴瀯
my-vue-app/
鈹溾攢鈹€ public/
鈹溾攢鈹€ src/
鈹?  鈹溾攢鈹€ assets/
鈹?  鈹溾攢鈹€ components/
鈹?  鈹溾攢鈹€ App.vue
鈹?  鈹斺攢鈹€ main.js
鈹溾攢鈹€ index.html
鈹溾攢鈹€ package.json
鈹斺攢鈹€ vite.config.js</code></pre>
                    
                    <h3>绗簩绔狅細鍝嶅簲寮忕郴缁?/h3>
                    <p>Vue3 浣跨敤 Proxy 閲嶅啓浜嗗搷搴斿紡绯荤粺銆?/p>
                    
                    <h4>2.1 reactive 涓?ref</h4>
                    <pre><code>import { reactive, ref } from 'vue';

// reactive - 瀵硅薄鍝嶅簲寮?
const state = reactive({
    count: 0,
    name: '寮犱笁',
    user: {
        age: 25
    }
});

// 淇敼鍊?
state.count++;
state.name = '鏉庡洓';

// ref - 鍩虹绫诲瀷鍝嶅簲寮?
const count = ref(0);
const name = ref('寮犱笁');

// 淇敼鍊?
count.value++;
name.value = '鏉庡洓';

// 鍦ㄦā鏉夸腑鑷姩瑙ｅ寘
// &lt;div&gt;{{ count }}&lt;/div&gt;</code></pre>
                    
                    <h4>2.2 toRefs 涓?toRef</h4>
                    <pre><code>import { reactive, toRefs, toRef } from 'vue';

const state = reactive({
    name: '寮犱笁',
    age: 25
});

// toRefs - 灏嗗搷搴斿紡瀵硅薄杞负 refs 瀵硅薄
const { name, age } = toRefs(state);

// toRef - 灏嗗璞＄殑鏌愪釜灞炴€ц浆涓?ref
const nameRef = toRef(state, 'name');

// 淇敼
nameRef.value = '鏉庡洓';
console.log(state.name); // '鏉庡洓'</code></pre>
                    
                    <h3>绗笁绔狅細妯℃澘璇硶</h3>
                    <p>Vue3 浣跨敤鍩轰簬 HTML 鐨勬ā鏉胯娉曘€?/p>
                    
                    <h4>3.1 鎻掑€?/h4>
                    <pre><code>&lt;!-- 鏂囨湰鎻掑€?--&gt;
&lt;p&gt;娑堟伅: {{ message }}&lt;/p&gt;

&lt;!-- HTML 鎻掑€?--&gt;
&lt;p v-html="htmlContent"&gt;&lt;/p&gt;

&lt;!-- 灞炴€х粦瀹?--&gt;
&lt;div :id="dynamicId"&gt;&lt;/div&gt;

&lt;!-- 鎸囦护 --&gt;
&lt;div v-if="show"&gt;鏄剧ず&lt;/div&gt;</code></pre>
                    
                    <h4>3.2 鎸囦护</h4>
                    <pre><code>&lt;!-- v-bind 缁戝畾灞炴€?--&gt;
&lt;img v-bind:src="imageSrc"&gt;
&lt;img :src="imageSrc"&gt;

&lt;!-- v-on 缁戝畾浜嬩欢 --&gt;
&lt;button v-on:click="handleClick"&gt;鐐瑰嚮&lt;/button&gt;
&lt;button @click="handleClick"&gt;鐐瑰嚮&lt;/button&gt;

&lt;!-- v-if 鏉′欢娓叉煋 --&gt;
&lt;div v-if="show"&gt;鏄剧ず&lt;/div&gt;
&lt;div v-else&gt;闅愯棌&lt;/div&gt;

&lt;!-- v-for 鍒楄〃娓叉煋 --&gt;
&lt;li v-for="item in items" :key="item.id"&gt;{{ item.name }}&lt;/li&gt;

&lt;!-- v-model 琛ㄥ崟缁戝畾 --&gt;
&lt;input v-model="message"&gt;

&lt;!-- v-show 鏄剧ず闅愯棌 --&gt;
&lt;div v-show="show"&gt;鏄剧ず&lt;/div&gt;</code></pre>
                    
                    <h3>绗洓绔狅細璁＄畻灞炴€т笌鐩戝惉鍣?/h3>
                    <p>璁＄畻灞炴€у拰鐩戝惉鍣ㄦ槸 Vue 涓殑閲嶈姒傚康銆?/p>
                    
                    <h4>4.1 璁＄畻灞炴€?/h4>
                    <pre><code>&lt;script setup&gt;
import { ref, computed } from 'vue';

const firstName = ref('寮?);
const lastName = ref('涓?);

// 璁＄畻灞炴€?
const fullName = computed(() => {
    return firstName.value + lastName.value;
});

// 甯?setter 鐨勮绠楀睘鎬?
const fullNameWritable = computed({
    get() {
        return firstName.value + lastName.value;
    },
    set(newValue) {
        firstName.value = newValue[0];
        lastName.value = newValue.slice(1);
    }
});
&lt;/script&gt;

&lt;template&gt;
    &lt;p&gt;鍏ㄥ悕: {{ fullName }}&lt;/p&gt;
&lt;/template&gt;</code></pre>
                    
                    <h4>4.2 鐩戝惉鍣?/h4>
                    <pre><code>&lt;script setup&gt;
import { ref, watch } from 'vue';

const count = ref(0);
const name = ref('寮犱笁');

// 鐩戝惉鍗曚釜 ref
watch(count, (newVal, oldVal) => {
    console.log(\`count 浠?\${oldVal} 鍙樹负 \${newVal}\`);
});

// 鐩戝惉澶氫釜 ref
watch([count, name], ([newCount, newName], [oldCount, oldName]) => {
    console.log('鍙樺寲浜?);
});

// 鐩戝惉瀵硅薄灞炴€?
const state = ref({ a: 1, b: 2 });
watch(() => state.value.a, (newVal) => {
    console.log('a 鍙樺寲浜?', newVal);
});

// 娣卞害鐩戝惉
watch(state, (newVal) => {
    console.log('state 鍙樺寲浜?', newVal);
}, { deep: true });

// 绔嬪嵆鎵ц
watch(() => state.value.a, (newVal) => {
    console.log('a 鍙樺寲浜?', newVal);
}, { immediate: true });
&lt;/script&gt;</code></pre>
                    
                    <h3>绗簲绔狅細鏉′欢涓庡垪琛ㄦ覆鏌?/h3>
                    <p>鏉′欢娓叉煋鍜屽垪琛ㄦ覆鏌撴槸 Vue 涓父鐢ㄧ殑鍔熻兘銆?/p>
                    
                    <h4>5.1 鏉′欢娓叉煋</h4>
                    <pre><code>&lt;template&gt;
    &lt;!-- v-if / v-else-if / v-else --&gt;
    &lt;div v-if="type === 'A'"&gt;A&lt;/div&gt;
    &lt;div v-else-if="type === 'B'"&gt;B&lt;/div&gt;
    &lt;div v-else&gt;鍏朵粬&lt;/div&gt;
    
    &lt;!-- v-show --&gt;
    &lt;div v-show="show"&gt;鏄剧ず&lt;/div&gt;
    
    &lt;!-- v-if 涓?v-show 鐨勫尯鍒?--&gt;
    &lt;!-- v-if: 鏉′欢涓?false 鏃朵笉娓叉煋鍏冪礌 --&gt;
    &lt;!-- v-show: 鏉′欢涓?false 鏃惰缃?display: none --&gt;
&lt;/template&gt;</code></pre>
                    
                    <h4>5.2 鍒楄〃娓叉煋</h4>
                    <pre><code>&lt;script setup&gt;
import { ref } from 'vue';

const items = ref([
    { id: 1, name: '鑻规灉', price: 5 },
    { id: 2, name: '棣欒晧', price: 3 },
    { id: 3, name: '姗欏瓙', price: 4 }
]);

const objectItems = ref({
    a: { name: '鑻规灉' },
    b: { name: '棣欒晧' },
    c: { name: '姗欏瓙' }
});
&lt;/script&gt;

&lt;template&gt;
    &lt;!-- 鏁扮粍娓叉煋 --&gt;
    &lt;ul&gt;
        &lt;li v-for="item in items" :key="item.id"&gt;
            {{ item.name }} - {{ item.price }}鍏?
        &lt;/li&gt;
    &lt;/ul&gt;
    
    &lt;!-- 甯︾储寮?--&gt;
    &lt;ul&gt;
        &lt;li v-for="(item, index) in items" :key="index"&gt;
            {{ index + 1 }}. {{ item.name }}
        &lt;/li&gt;
    &lt;/ul&gt;
    
    &lt;!-- 瀵硅薄娓叉煋 --&gt;
    &lt;ul&gt;
        &lt;li v-for="(value, key, index) in objectItems" :key="key"&gt;
            {{ key }}: {{ value.name }}
        &lt;/li&gt;
    &lt;/ul&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗叚绔狅細浜嬩欢澶勭悊</h3>
                    <p>Vue 涓殑浜嬩欢澶勭悊涓庡師鐢?DOM 浜嬩欢绫讳技銆?/p>
                    
                    <h4>6.1 浜嬩欢缁戝畾</h4>
                    <pre><code>&lt;script setup&gt;
import { ref } from 'vue';

const count = ref(0);

function handleClick() {
    count.value++;
}

function handleClickWithParam(param) {
    console.log('鍙傛暟:', param);
}

function handleEvent(e) {
    console.log('浜嬩欢:', e);
    console.log('鐩爣:', e.target);
}
&lt;/script&gt;

&lt;template&gt;
    &lt;button @click="handleClick"&gt;鐐瑰嚮 {{ count }}&lt;/button&gt;
    
    &lt;button @click="handleClickWithParam('hello')"&gt;甯﹀弬鏁?lt;/button&gt;
    
    &lt;button @click="handleEvent"&gt;浜嬩欢瀵硅薄&lt;/button&gt;
    
    &lt;!-- 淇グ绗?--&gt;
    &lt;button @click.stop="handleClick"&gt;闃绘鍐掓场&lt;/button&gt;
    &lt;button @click.prevent="handleClick"&gt;闃绘榛樿&lt;/button&gt;
    &lt;button @click.stop.prevent="handleClick"&gt;闃绘鍐掓场鍜岄粯璁?lt;/button&gt;
    &lt;button @click.once="handleClick"&gt;鍙墽琛屼竴娆?lt;/button&gt;
    
    &lt;!-- 鎸夐敭淇グ绗?--&gt;
    &lt;input @keyup.enter="handleEnter"&gt;
    &lt;input @keyup.tab="handleTab"&gt;
    &lt;input @keyup.delete="handleDelete"&gt;
    &lt;input @keyup.esc="handleEsc"&gt;
    
    &lt;!-- 绯荤粺淇グ绗?--&gt;
    &lt;button @click.ctrl="handleCtrlClick"&gt;Ctrl+鐐瑰嚮&lt;/button&gt;
    &lt;button @click.shift="handleShiftClick"&gt;Shift+鐐瑰嚮&lt;/button&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗竷绔狅細琛ㄥ崟缁戝畾</h3>
                    <p>v-model 鏄?Vue 涓敤浜庤〃鍗曞弻鍚戠粦瀹氱殑鎸囦护銆?/p>
                    
                    <h4>7.1 鍩烘湰鐢ㄦ硶</h4>
                    <pre><code>&lt;script setup&gt;
import { ref } from 'vue';

const message = ref('');
const checked = ref(false);
const selected = ref('');
const multiSelected = ref([]);

const options = [
    { text: '鑻规灉', value: 'apple' },
    { text: '棣欒晧', value: 'banana' },
    { text: '姗欏瓙', value: 'orange' }
];
&lt;/script&gt;

&lt;template&gt;
    &lt;!-- 鏂囨湰杈撳叆 --&gt;
    &lt;input v-model="message" placeholder="杈撳叆娑堟伅"&gt;
    &lt;p&gt;杈撳叆: {{ message }}&lt;/p&gt;
    
    &lt;!-- 澶嶉€夋 --&gt;
    &lt;input type="checkbox" v-model="checked"&gt;
    &lt;p&gt;閫変腑: {{ checked }}&lt;/p&gt;
    
    &lt;!-- 鍗曢€夋寜閽?--&gt;
    &lt;input type="radio" value="A" v-model="selected"&gt;A
    &lt;input type="radio" value="B" v-model="selected"&gt;B
    &lt;p&gt;閫夋嫨: {{ selected }}&lt;/p&gt;
    
    &lt;!-- 涓嬫媺閫夋嫨 --&gt;
    &lt;select v-model="selected"&gt;
        &lt;option v-for="opt in options" :key="opt.value" :value="opt.value"&gt;
            {{ opt.text }}
        &lt;/option&gt;
    &lt;/select&gt;
    
    &lt;!-- 澶氶€?--&gt;
    &lt;select v-model="multiSelected" multiple&gt;
        &lt;option v-for="opt in options" :key="opt.value" :value="opt.value"&gt;
            {{ opt.text }}
        &lt;/option&gt;
    &lt;/select&gt;
    
    &lt;!-- 鏂囨湰鍩?--&gt;
    &lt;textarea v-model="message"&gt;&lt;/textarea&gt;
&lt;/template&gt;</code></pre>
                    
                    <h4>7.2 淇グ绗?/h4>
                    <pre><code>&lt;script setup&gt;
import { ref } from 'vue';

const message = ref('');
const number = ref(0);
const trimMessage = ref('');
&lt;/script&gt;

&lt;template&gt;
    &lt;!-- .lazy - 澶卞幓鐒︾偣鏃舵洿鏂?--&gt;
    &lt;input v-model.lazy="message"&gt;
    
    &lt;!-- .number - 鑷姩杞负鏁板瓧 --&gt;
    &lt;input v-model.number="number" type="number"&gt;
    
    &lt;!-- .trim - 鍘婚櫎棣栧熬绌烘牸 --&gt;
    &lt;input v-model.trim="trimMessage"&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗叓绔狅細缁勪欢鍩虹</h3>
                    <p>缁勪欢鏄?Vue 鐨勬牳蹇冩蹇碉紝鐢ㄤ簬灏佽鍙鐢ㄧ殑 UI 浠ｇ爜銆?/p>
                    
                    <h4>8.1 缁勪欢娉ㄥ唽涓庝娇鐢?/h4>
                    <pre><code>// MyButton.vue
&lt;template&gt;
    &lt;button class="my-button" :class="type"&gt;
        &lt;slot&gt;&lt;/slot&gt;
    &lt;/button&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps({
    type: {
        type: String,
        default: 'primary'
    }
});
&lt;/script&gt;

&lt;style scoped&gt;
.my-button {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}
.primary { background: #409eff; color: white; }
.success { background: #67c23a; color: white; }
&lt;/style&gt;

// 浣跨敤缁勪欢
&lt;template&gt;
    &lt;MyButton type="primary"&gt;涓昏鎸夐挳&lt;/MyButton&gt;
    &lt;MyButton type="success"&gt;鎴愬姛鎸夐挳&lt;/MyButton&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗節绔狅細Composition API</h3>
                    <p>Composition API 鏄?Vue3 寮曞叆鐨勬柊鐗规€э紝鎻愪緵鏇寸伒娲荤殑閫昏緫缁勭粐鏂瑰紡銆?/p>
                    
                    <h4>9.1 setup 鍑芥暟</h4>
                    <pre><code>&lt;script&gt;
import { ref, onMounted, onUnmounted } from 'vue';

export default {
    setup() {
        const count = ref(0);
        
        function increment() {
            count.value++;
        }
        
        // 鐢熷懡鍛ㄦ湡閽╁瓙
        onMounted(() => {
            console.log('缁勪欢鎸傝浇');
        });
        
        onUnmounted(() => {
            console.log('缁勪欢鍗歌浇');
        });
        
        return {
            count,
            increment
        };
    }
}
&lt;/script&gt;

&lt;template&gt;
    &lt;button @click="increment"&gt;{{ count }}&lt;/button&gt;
&lt;/template&gt;</code></pre>
                    
                    <h4>9.2 閫昏緫澶嶇敤 - Composables</h4>
                    <pre><code>// useMouse.js
import { ref, onMounted, onUnmounted } from 'vue';

export function useMouse() {
    const x = ref(0);
    const y = ref(0);
    
    function update(event) {
        x.value = event.pageX;
        y.value = event.pageY;
    }
    
    onMounted(() => {
        window.addEventListener('mousemove', update);
    });
    
    onUnmounted(() => {
        window.removeEventListener('mousemove', update);
    });
    
    return { x, y };
}

// 浣跨敤
import { useMouse } from './useMouse';

const { x, y } = useMouse();
console.log(x.value, y.value);</code></pre>
                    
                    <h3>绗崄绔狅細缁勪欢閫氫俊</h3>
                    <p>Vue 缁勪欢涔嬮棿鍙互閫氳繃澶氱鏂瑰紡杩涜閫氫俊銆?/p>
                    
                    <h4>10.1 Props 涓?Emit</h4>
                    <pre><code>// Child.vue
&lt;script setup&gt;
const props = defineProps({
    title: String,
    count: Number
});

const emit = defineEmits(['update', 'delete']);

function handleClick() {
    emit('update', props.count + 1);
}

function handleDelete() {
    emit('delete', 'child');
}
&lt;/script&gt;

&lt;template&gt;
    &lt;div&gt;
        &lt;h3&gt;{{ title }}&lt;/h3&gt;
        &lt;p&gt;璁℃暟: {{ count }}&lt;/p&gt;
        &lt;button @click="handleClick"&gt;鏇存柊&lt;/button&gt;
        &lt;button @click="handleDelete"&gt;鍒犻櫎&lt;/button&gt;
    &lt;/div&gt;
&lt;/template&gt;

// Parent.vue
&lt;script setup&gt;
import { ref } from 'vue';
import Child from './Child.vue';

const count = ref(0);

function onUpdate(newCount) {
    count.value = newCount;
}

function onDelete(source) {
    console.log('浠?, source, '鍒犻櫎');
}
&lt;/script&gt;

&lt;template&gt;
    &lt;Child 
        title="瀛愮粍浠? 
        :count="count" 
        @update="onUpdate"
        @delete="onDelete"
    /&gt;
&lt;/template&gt;</code></pre>
                    
                    <h4>10.2 Provide 涓?Inject</h4>
                    <pre><code>// Parent.vue
&lt;script setup&gt;
import { provide, ref } from 'vue';

const theme = ref('dark');

provide('theme', theme);
provide('appName', '鎴戠殑搴旂敤');
&lt;/script&gt;

// Child.vue
&lt;script setup&gt;
import { inject } from 'vue';

const theme = inject('theme');
const appName = inject('appName');
&lt;/script&gt;

&lt;template&gt;
    &lt;div :class="theme"&gt;
        &lt;p&gt;搴旂敤: {{ appName }}&lt;/p&gt;
    &lt;/div&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗崄涓€绔狅細璺敱涓庣姸鎬佺鐞?/h3>
                    <p>Vue Router 鍜?Pinia 鏄?Vue 鐢熸€佷腑鐨勯噸瑕佸伐鍏枫€?/p>
                    
                    <h4>11.1 Vue Router</h4>
                    <pre><code>// router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';

const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/user/:id', component: User }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;

// 浣跨敤
&lt;script setup&gt;
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

function goHome() {
    router.push('/');
}

function goWithParams() {
    router.push({ path: '/user/123' });
}

console.log(route.params.id);
&lt;/script&gt;</code></pre>
                    
                    <h4>11.2 Pinia 鐘舵€佺鐞?/h4>
                    <pre><code>// stores/counter.js
import { defineStore } from 'pinia';

export const useCounterStore = defineStore('counter', {
    state: () => ({
        count: 0
    }),
    getters: {
        doubleCount: (state) => state.count * 2
    },
    actions: {
        increment() {
            this.count++;
        },
        decrement() {
            this.count--;
        }
    }
});

// 浣跨敤
&lt;script setup&gt;
import { useCounterStore } from '../stores/counter';

const store = useCounterStore();

function increment() {
    store.increment();
}
&lt;/script&gt;

&lt;template&gt;
    &lt;p&gt;璁℃暟: {{ store.count }}&lt;/p&gt;
    &lt;p&gt;鍙屽€? {{ store.doubleCount }}&lt;/p&gt;
    &lt;button @click="increment"&gt;澧炲姞&lt;/button&gt;
&lt;/template&gt;</code></pre>
                    
                    <h3>绗崄浜岀珷锛氶」鐩疄鎴?/h3>
                    <p>缁煎悎杩愮敤鎵€瀛︾煡璇嗗垱寤轰竴涓緟鍔炰簨椤瑰簲鐢ㄣ€?/p>
                    
                    <h4>12.1 椤圭洰缁撴瀯</h4>
                    <pre><code>// App.vue
&lt;script setup&gt;
import { ref, computed } from 'vue';

const newTodo = ref('');
const todos = ref([
    { id: 1, text: '瀛︿範 Vue3', done: false },
    { id: 2, text: '瀹屾垚椤圭洰', done: true }
]);

const filteredTodos = computed(() => {
    return todos.value.filter(t => !t.done);
});

function addTodo() {
    if (!newTodo.value.trim()) return;
    
    todos.value.push({
        id: Date.now(),
        text: newTodo.value,
        done: false
    });
    newTodo.value = '';
}

function toggleTodo(todo) {
    todo.done = !todo.done;
}

function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id);
}
&lt;/script&gt;

&lt;template&gt;
    &lt;div class="app"&gt;
        &lt;h1&gt;寰呭姙浜嬮」&lt;/h1&gt;
        
        &lt;div class="input-group"&gt;
            &lt;input 
                v-model="newTodo" 
                @keyup.enter="addTodo"
                placeholder="娣诲姞鏂颁簨椤?.."
            &gt;
            &lt;button @click="addTodo"&gt;娣诲姞&lt;/button&gt;
        &lt;/div&gt;
        
        &lt;ul class="todo-list"&gt;
            &lt;li v-for="todo in todos" :key="todo.id" :class="{ done: todo.done }"&gt;
                &lt;input 
                    type="checkbox" 
                    :checked="todo.done"
                    @change="toggleTodo(todo)"
                &gt;
                &lt;span&gt;{{ todo.text }}&lt;/span&gt;
                &lt;button @click="deleteTodo(todo.id)"&gt;鍒犻櫎&lt;/button&gt;
            &lt;/li&gt;
        &lt;/ul&gt;
        
        &lt;p class="stats"&gt;鍓╀綑 {{ filteredTodos.length }} 椤?lt;/p&gt;
    &lt;/div&gt;
&lt;/template&gt;

&lt;style scoped&gt;
.app { max-width: 500px; margin: 0 auto; padding: 20px; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 10px; }
.todo-list { list-style: none; padding: 0; }
.todo-list li { display: flex; align-items: center; gap: 10px; padding: 10px; border-bottom: 1px solid #eee; }
.todo-list li.done span { text-decoration: line-through; color: #999; }
.stats { color: #666; margin-top: 20px; }
&lt;/style&gt;</code></pre>
                    
                    <h3>璇剧▼鎬荤粨</h3>
                    <p>鏈绋嬫兜鐩栦簡 Vue3 鐨勬牳蹇冩蹇碉紝鍖呮嫭鍝嶅簲寮忕郴缁熴€佹ā鏉胯娉曘€佽绠楀睘鎬с€佺洃鍚櫒銆佹潯浠舵覆鏌撱€佸垪琛ㄦ覆鏌撱€佷簨浠跺鐞嗐€佽〃鍗曠粦瀹氥€佺粍浠跺熀纭€銆丆omposition API銆佺粍浠堕€氫俊銆佽矾鐢卞拰鐘舵€佺鐞嗐€傚畬鎴愭湰璇剧▼鍚庯紝浣犲皢鑳藉锛?/p>
                    <ul>
                        <li>浣跨敤 Vue3 鍒涘缓鍝嶅簲寮忓簲鐢?/li>
                        <li>浣跨敤 Composition API 缁勭粐閫昏緫</li>
                        <li>鍒涘缓鍜屼娇鐢?Vue 缁勪欢</li>
                        <li>瀹炵幇缁勪欢闂撮€氫俊</li>
                        <li>浣跨敤 Vue Router 绠＄悊璺敱</li>
                        <li>浣跨敤 Pinia 绠＄悊鐘舵€?/li>
                        <li>鏋勫缓瀹屾暣鐨?Vue3 搴旂敤</li>
                    </ul>
                    <p><strong>涓嬩竴姝ワ細</strong>瀛︿範 Vue 鐢熸€佷腑鐨勬洿澶氬伐鍏凤紝濡?Vuex銆丯uxt.js銆乂ue Test Utils 绛夈€?/p>
                `
            }
        ];

        // 鏁欑▼椤甸潰
        function showTutorials() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <h2 style="color: #667eea; font-size: 2em; margin-bottom: 20px;">馃帗 缂栫▼鏁欑▼</h2>
                        <p style="color: #666; margin-bottom: 30px;">浠庨浂寮€濮嬪涔?Web 寮€鍙戯紝杩欓噷鏈夌郴缁熷寲鐨勫涔犺矾寰勩€?/p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;">
                            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="filterCategory('javascript'); showToast('宸茬瓫閫?JavaScript 鏁欑▼')">
                                <h3 style="font-size: 1.5em; margin-bottom: 10px;">鈽?JavaScript 鍏ラ棬</h3>
                                <p style="opacity: 0.9;">浠庡熀纭€璇硶鍒伴珮绾у簲鐢紝寰簭娓愯繘瀛︿範 JS</p>
                                <div style="margin-top: 15px; font-size: 0.9em;">馃摎 6 绡囨枃绔?| 鈴憋笍 绾?10 灏忔椂</div>
                            </div>
                            
                            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="filterCategory('html'); showToast('宸茬瓫閫?HTML/CSS 鏁欑▼')">
                                <h3 style="font-size: 1.5em; margin-bottom: 10px;">馃寪 HTML & CSS</h3>
                                <p style="opacity: 0.9;">缃戦〉缁撴瀯涓庢牱寮忚璁★紝浠庢柊鎵嬪埌杩涢樁</p>
                                <div style="margin-top: 15px; font-size: 0.9em;">馃摎 4 绡囨枃绔?| 鈴憋笍 绾?8 灏忔椂</div>
                            </div>
                            
                            <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="filterCategory('framework'); showToast('宸茬瓫閫?妗嗘灦 鏁欑▼')">
                                <h3 style="font-size: 1.5em; margin-bottom: 10px;">鈿涳笍 鍓嶇妗嗘灦</h3>
                                <p style="opacity: 0.9;">React銆乂ue銆丯ode.js 绛変富娴佹鏋跺涔?/p>
                                <div style="margin-top: 15px; font-size: 0.9em;">馃摎 5 绡囨枃绔?| 鈴憋笍 绾?15 灏忔椂</div>
                            </div>
                            
                            <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="filterCategory('web'); showToast('宸茬瓫閫?Web璁捐 鏁欑▼')">
                                <h3 style="font-size: 1.5em; margin-bottom: 10px;">馃帹 Web 璁捐</h3>
                                <p style="opacity: 0.9;">UI/UX 璁捐鐞嗗康锛屽搷搴斿紡璁捐瀹炴垬</p>
                                <div style="margin-top: 15px; font-size: 0.9em;">馃摎 3 绡囨枃绔?| 鈴憋笍 绾?6 灏忔椂</div>
                            </div>
                        </div>
                        
                        <div style="margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 12px;">
                            <h3 style="color: #667eea; margin-bottom: 15px;">馃搱 瀛︿範杩涘害</h3>
                            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; text-align: center;">
                                <div style="background: white; padding: 15px; border-radius: 8px;">
                                    <div style="font-size: 2em; color: #667eea;">${userData.readArticles.length}</div>
                                    <div style="color: #666;">宸查槄璇?/div>
                                </div>
                                <div style="background: white; padding: 15px; border-radius: 8px;">
                                    <div style="font-size: 2em; color: #e91e63;">${userData.likedArticles.length}</div>
                                    <div style="color: #666;">宸茬偣璧?/div>
                                </div>
                                <div style="background: white; padding: 15px; border-radius: 8px;">
                                    <div style="font-size: 2em; color: #ff9800;">${userData.favoriteArticles.length}</div>
                                    <div style="color: #666;">宸叉敹钘?/div>
                                </div>
                                <div style="background: white; padding: 15px; border-radius: 8px;">
                                    <div style="font-size: 2em; color: #2196f3;">${userData.sharedArticles.length}</div>
                                    <div style="color: #666;">宸插垎浜?/div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 椤圭洰椤甸潰
        function showProjects() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <h2 style="color: #667eea; font-size: 2em; margin-bottom: 20px;">馃帹 椤圭洰浣滃搧</h2>
                        <p style="color: #666; margin-bottom: 30px;">灞曠ず浣跨敤鎵€瀛︽妧鏈紑鍙戠殑瀹炴垬椤圭洰銆?/p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px;">
                            <div style="border: 2px solid #667eea; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(102,126,234,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃摫 涓汉鍗氬绯荤粺</h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">浣跨敤 HTML銆丆SS銆丣avaScript 寮€鍙戠殑鍝嶅簲寮忓崥瀹㈢郴缁燂紝鍖呭惈鏂囩珷绠＄悊銆佽瘎璁虹郴缁熺瓑鍔熻兘銆?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">HTML</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">CSS</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">JavaScript</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/blog', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub 鍗氬椤圭洰...')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                            
                            <div style="border: 2px solid #f093fb; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(240,147,251,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃洅 鐢靛晢璐墿骞冲彴</h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">瀹屾暣鐨勭數鍟嗙綉绔欏師鍨嬶紝鍖呭惈鍟嗗搧灞曠ず銆佽喘鐗╄溅銆佽鍗曠鐞嗙瓑鍔熻兘鐣岄潰銆?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Vue</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Node.js</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">MongoDB</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/ecommerce', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub 鐢靛晢椤圭洰...')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                            
                            <div style="border: 2px solid #4facfe; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(79,172,254,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃搳 鏁版嵁鍙鍖栦华琛ㄦ澘</h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">瀹炴椂鏁版嵁灞曠ず浠〃鏉匡紝鏀寔鍥捐〃鍔ㄦ€佹覆鏌撱€佹暟鎹瓫閫夌瓑鍔熻兘銆?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">React</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">D3.js</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Chart.js</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/dashboard', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub 鏁版嵁鍙鍖栭」鐩?..')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                            
                            <div style="border: 2px solid #43e97b; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(67,233,123,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃挰 瀹炴椂鑱婂ぉ搴旂敤</h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">鍩轰簬 WebSocket 鐨勫疄鏃惰亰澶╁簲鐢紝鏀寔缇よ亰銆佺淇°€佽〃鎯呯瓑鍔熻兘銆?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Node.js</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Socket.io</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Redis</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/chat-application', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub 鑱婂ぉ椤圭洰...')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                            
                            <div style="border: 2px solid #fa709a; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(250,112,154,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: white; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃幃 灏忔父鎴忓悎闆?/h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">浣跨敤 Canvas 鍜?JavaScript 缂栧啓鐨勭綉椤靛皬娓告垙锛屽寘鎷椽鍚冭泧銆佷縿缃楁柉鏂瑰潡绛夈€?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Canvas</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">Game</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">JavaScript</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/browser-game', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub 娓告垙椤圭洰...')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                            
                            <div style="border: 2px solid #a8edea; border-radius: 12px; overflow: hidden; transition: 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 10px 30px rgba(168,237,234,0.3)'" onmouseout="this.style.transform='none'; this.style.boxShadow='none'">
                                <div style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); color: #333; padding: 20px;">
                                    <h3 style="font-size: 1.3em;">馃 AI 鑱婂ぉ鏈哄櫒浜?/h3>
                                </div>
                                <div style="padding: 20px;">
                                    <p style="color: #666; margin-bottom: 15px;">闆嗘垚 ChatGPT API 鐨勬櫤鑳借亰澶╂満鍣ㄤ汉锛屾敮鎸佷笂涓嬫枃瀵硅瘽鍜岃鑹叉壆婕斻€?/p>
                                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">React</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">OpenAI</span>
                                        <span style="background: #f0f0f0; color: #667eea; padding: 5px 10px; border-radius: 15px; font-size: 0.85em;">API</span>
                                    </div>
                                    <button onclick="window.open('https://github.com/topics/chatbot', '_blank'); showToast('馃敆 姝ｅ湪鎵撳紑 GitHub AI 椤圭洰...')" style="margin-top: 15px; background: #333; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; width: 100%;">鏌ョ湅椤圭洰 鈫?/button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 璧勬簮椤甸潰
        function showResources() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <h2 style="color: #667eea; font-size: 2em; margin-bottom: 20px;">馃摎 瀛︿範璧勬簮</h2>
                        <p style="color: #666; margin-bottom: 30px;">绮鹃€変紭璐ㄥ涔犺祫婧愶紝甯姪浣犲揩閫熸彁鍗囨妧鑳姐€?/p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;">
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://developer.mozilla.org', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 MDN Web Docs...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">馃摉 MDN Web Docs</h3>
                                <p style="color: #666; font-size: 0.9em;">Mozilla 寮€鍙戠殑 Web 鎶€鏈枃妗ｏ紝鏄墠绔紑鍙戣€呯殑蹇呭鍙傝€冦€?/p>
                            </div>
                            
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://javascript.info', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 JavaScript.info...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">鈽?JavaScript.info</h3>
                                <p style="color: #666; font-size: 0.9em;">鏈€鍏ㄩ潰鐨勭幇浠?JavaScript 鏁欑▼锛屼粠鍩虹鍒伴珮绾с€?/p>
                            </div>
                            
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://css-tricks.com', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 CSS-Tricks...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">馃帹 CSS-Tricks</h3>
                                <p style="color: #666; font-size: 0.9em;">CSS 鎶€宸у拰瑙ｅ喅鏂规鐨勫疂搴擄紝閫傚悎鍓嶇寮€鍙戣€呫€?/p>
                            </div>
                            
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://github.com', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 GitHub...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">馃悪 GitHub</h3>
                                <p style="color: #666; font-size: 0.9em;">鍏ㄧ悆鏈€澶х殑浠ｇ爜鎵樼骞冲彴锛屽彂鐜板紑婧愰」鐩€?/p>
                            </div>
                            
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://stackoverflow.com', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 Stack Overflow...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">鉂?Stack Overflow</h3>
                                <p style="color: #666; font-size: 0.9em;">绋嬪簭鍛橀棶绛旂ぞ鍖猴紝瑙ｅ喅缂栫▼闂銆?/p>
                            </div>
                            
                            <div style="background: #f5f5f5; padding: 25px; border-radius: 12px; cursor: pointer; transition: 0.3s;" onclick="window.open('https://leetcode.com', '_blank'); showToast('馃寪 姝ｅ湪鎵撳紑 LeetCode...')" onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
                                <h3 style="color: #667eea; margin-bottom: 10px;">馃捇 LeetCode</h3>
                                <p style="color: #666; font-size: 0.9em;">绠楁硶鍒烽骞冲彴锛屾彁鍗囩紪绋嬭兘鍔涖€?/p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 绀惧尯椤甸潰
        function showCommunity() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <h2 style="color: #667eea; font-size: 2em; margin-bottom: 20px;">馃懃 寮€鍙戣€呯ぞ鍖?/h2>
                        <p style="color: #666; margin-bottom: 30px;">涓庡叾浠栧紑鍙戣€呬氦娴侊紝鍒嗕韩瀛︿範蹇冨緱銆?/p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px;">
                            <div style="border: 2px solid #667eea; border-radius: 12px; padding: 25px; text-align: center;">
                                <div style="font-size: 3em; margin-bottom: 15px;">馃挰</div>
                                <h3 style="color: #667eea; margin-bottom: 10px;">鎶€鏈氦娴佺兢</h3>
                                <p style="color: #666; margin-bottom: 15px;">鍔犲叆寰俊缇わ紝涓庡悓琛屼氦娴佸涔?/p>
                                <button onclick="showToast('馃摫 寰俊缇や簩缁寸爜锛歕\n璇锋坊鍔?codemaster2026')" style="background: #07c160; color: white; border: none; padding: 10px 25px; border-radius: 20px; cursor: pointer;">鍔犲叆缇よ亰</button>
                            </div>
                            
                            <div style="border: 2px solid #f093fb; border-radius: 12px; padding: 25px; text-align: center;">
                                <div style="font-size: 3em; margin-bottom: 15px;">馃摫</div>
                                <h3 style="color: #667eea; margin-bottom: 10px;">寰俊鍏紬鍙?/h3>
                                <p style="color: #666; margin-bottom: 15px;">鍏虫敞鍏紬鍙凤紝鑾峰彇鏈€鏂版枃绔犳帹閫?/p>
                                <button onclick="showToast('馃摫 鍏紬鍙凤細鐮佷笂鐢熻姳\\nID: code_bloom')" style="background: #07c160; color: white; border: none; padding: 10px 25px; border-radius: 20px; cursor: pointer;">鍏虫敞</button>
                            </div>
                            
                            <div style="border: 2px solid #4facfe; border-radius: 12px; padding: 25px; text-align: center;">
                                <div style="font-size: 3em; margin-bottom: 15px;">馃惁</div>
                                <h3 style="color: #667eea; margin-bottom: 10px;">鍏虫敞鎴戜滑</h3>
                                <p style="color: #666; margin-bottom: 15px;">鍦?X (Twitter) 涓婂叧娉ㄦ渶鏂板姩鎬?/p>
                                <button onclick="window.open('https://x.com/codemaster', '_blank'); showToast('馃惁 姝ｅ湪鎵撳紑 X 涓婚〉...')" style="background: #000; color: white; border: none; padding: 10px 25px; border-radius: 20px; cursor: pointer;">鍏虫敞</button>
                            </div>
                            
                            <div style="border: 2px solid #43e97b; border-radius: 12px; padding: 25px; text-align: center;">
                                <div style="font-size: 3em; margin-bottom: 15px;">馃摟</div>
                                <h3 style="color: #667eea; margin-bottom: 10px;">璁㈤槄 Newsletter</h3>
                                <p style="color: #666; margin-bottom: 15px;">璁㈤槄閭欢锛岃幏鍙栨瘡鍛ㄦ妧鏈簿閫?/p>
                                <button onclick="showToast('馃摟 璁㈤槄鎴愬姛锛乗\n姣忓懆鏃ュ彂閫佹妧鏈簿閫夊埌鎮ㄧ殑閭')" style="background: #667eea; color: white; border: none; padding: 10px 25px; border-radius: 20px; cursor: pointer;">璁㈤槄</button>
                            </div>
                        </div>
                        
                        <div style="margin-top: 40px; padding: 25px; background: #f5f5f5; border-radius: 12px;">
                            <h3 style="color: #667eea; margin-bottom: 20px;">馃搳 绀惧尯缁熻</h3>
                            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center;">
                                <div>
                                    <div style="font-size: 2.5em; color: #667eea; font-weight: bold;">10K+</div>
                                    <div style="color: #666;">娉ㄥ唽鐢ㄦ埛</div>
                                </div>
                                <div>
                                    <div style="font-size: 2.5em; color: #667eea; font-weight: bold;">500+</div>
                                    <div style="color: #666;">姣忔棩娲昏穬</div>
                                </div>
                                <div>
                                    <div style="font-size: 2.5em; color: #667eea; font-weight: bold;">50+</div>
                                    <div style="color: #666;">鎶€鏈枃绔?/div>
                                </div>
                                <div>
                                    <div style="font-size: 2.5em; color: #667eea; font-weight: bold;">100+</div>
                                    <div style="color: #666;">姣忔棩璇勮</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 鎴戠殑椤甸潰 - 涓汉涓績
        function showMyPage() {
            const mainContainer = document.querySelector('.main-container');
            
            // 鑾峰彇鐢ㄦ埛鏀惰棌鍜岀偣璧炵殑鏂囩珷璇︽儏
            const likedArticlesList = userData.likedArticles.map(id => articles.find(a => a.id === id)).filter(Boolean);
            const favoriteArticlesList = userData.favoriteArticles.map(id => articles.find(a => a.id === id)).filter(Boolean);
            const readArticlesList = userData.readArticles.map(id => articles.find(a => a.id === id)).filter(Boolean);
            const sharedArticlesList = userData.sharedArticles.map(id => articles.find(a => a.id === id)).filter(Boolean);
            
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <div style="text-align: center; margin-bottom: 40px;">
                            <div style="width: 100px; height: 100px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 3em;">馃懆鈥嶐煉?/div>
                            <h2 style="color: #667eea; font-size: 2em; margin-bottom: 10px;">Code Master</h2>
                            <p style="color: #666;">Web 寮€鍙戠埍濂借€?| 鍘熷垱浣滆€?/p>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 40px;">
                            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 12px; text-align: center; cursor: pointer;" onclick="scrollToSection('liked')">
                                <div style="font-size: 2.5em; font-weight: bold;">${userData.likedArticles.length}</div>
                                <div style="opacity: 0.9;">鉂わ笍 鐐硅禐鏂囩珷</div>
                            </div>
                            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 25px; border-radius: 12px; text-align: center; cursor: pointer;" onclick="scrollToSection('favorites')">
                                <div style="font-size: 2.5em; font-weight: bold;">${userData.favoriteArticles.length}</div>
                                <div style="opacity: 0.9;">猸?鏀惰棌澶?/div>
                            </div>
                            <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 25px; border-radius: 12px; text-align: center; cursor: pointer;" onclick="scrollToSection('read')">
                                <div style="font-size: 2.5em; font-weight: bold;">${userData.readArticles.length}</div>
                                <div style="opacity: 0.9;">馃摉 闃呰鍘嗗彶</div>
                            </div>
                            <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; padding: 25px; border-radius: 12px; text-align: center; cursor: pointer;" onclick="scrollToSection('shared')">
                                <div style="font-size: 2.5em; font-weight: bold;">${userData.sharedArticles.length}</div>
                                <div style="opacity: 0.9;">馃摙 鎴戠殑鍒嗕韩</div>
                            </div>
                        </div>
                        
                        <div id="liked" style="margin-bottom: 40px;">
                            <h3 style="color: #667eea; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #667eea;">鉂わ笍 鐐硅禐鐨勬枃绔?/h3>
                            ${likedArticlesList.length > 0 ? likedArticlesList.map(article => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f5f5f5; border-radius: 8px; margin-bottom: 10px; cursor: pointer;" onclick="viewArticle(${article.id})">
                                    <div>
                                        <div style="font-weight: 600; color: #333;">${article.title}</div>
                                        <div style="font-size: 0.85em; color: #666;">${article.date} | ${article.category}</div>
                                    </div>
                                    <button onclick="event.stopPropagation(); likeArticle(${article.id}); setTimeout(() => showMyPage(), 100);" style="background: #e91e63; color: white; border: none; padding: 8px 15px; border-radius: 15px; cursor: pointer;">鍙栨秷</button>
                                </div>
                            `).join('') : '<p style="color: #999; text-align: center; padding: 20px;">鏆傛棤鐐硅禐鏂囩珷</p>'}
                        </div>
                        
                        <div id="favorites" style="margin-bottom: 40px;">
                            <h3 style="color: #ff9800; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #ff9800;">猸?鏀惰棌澶?/h3>
                            ${favoriteArticlesList.length > 0 ? favoriteArticlesList.map(article => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f5f5f5; border-radius: 8px; margin-bottom: 10px; cursor: pointer;" onclick="viewArticle(${article.id})">
                                    <div>
                                        <div style="font-weight: 600; color: #333;">${article.title}</div>
                                        <div style="font-size: 0.85em; color: #666;">${article.date} | ${article.category}</div>
                                    </div>
                                    <button onclick="event.stopPropagation(); addToFavorite(${article.id}); setTimeout(() => showMyPage(), 100);" style="background: #ff9800; color: white; border: none; padding: 8px 15px; border-radius: 15px; cursor: pointer;">鍙栨秷</button>
                                </div>
                            `).join('') : '<p style="color: #999; text-align: center; padding: 20px;">鏆傛棤鏀惰棌鏂囩珷</p>'}
                        </div>
                        
                        <div id="read" style="margin-bottom: 40px;">
                            <h3 style="color: #2196f3; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #2196f3;">馃摉 闃呰鍘嗗彶</h3>
                            ${readArticlesList.length > 0 ? readArticlesList.map(article => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f5f5f5; border-radius: 8px; margin-bottom: 10px; cursor: pointer;" onclick="viewArticle(${article.id})">
                                    <div>
                                        <div style="font-weight: 600; color: #333;">${article.title}</div>
                                        <div style="font-size: 0.85em; color: #666;">${article.date} | ${article.category}</div>
                                    </div>
                                    <span style="color: #2196f3;">鍐嶆闃呰 鈫?/span>
                                </div>
                            `).join('') : '<p style="color: #999; text-align: center; padding: 20px;">鏆傛棤闃呰鍘嗗彶</p>'}
                        </div>
                        
                        <div id="shared">
                            <h3 style="color: #4caf50; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #4caf50;">馃摙 鎴戠殑鍒嗕韩</h3>
                            ${sharedArticlesList.length > 0 ? sharedArticlesList.map(article => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f5f5f5; border-radius: 8px; margin-bottom: 10px; cursor: pointer;" onclick="viewArticle(${article.id})">
                                    <div>
                                        <div style="font-weight: 600; color: #333;">${article.title}</div>
                                        <div style="font-size: 0.85em; color: #666;">${article.date} | ${article.category}</div>
                                    </div>
                                    <button onclick="event.stopPropagation(); shareArticle('${article.title}')" style="background: #4caf50; color: white; border: none; padding: 8px 15px; border-radius: 15px; cursor: pointer;">鍐嶆鍒嗕韩</button>
                                </div>
                            `).join('') : '<p style="color: #999; text-align: center; padding: 20px;">鏆傛棤鍒嗕韩璁板綍</p>'}
                        </div>
                        
                        <div style="margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 12px; text-align: center;">
                            <h4 style="color: #667eea; margin-bottom: 15px;">鈿欙笍 璐﹀彿璁剧疆</h4>
                            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                                <button onclick="showToast('馃摑 涓汉璧勬枡缂栬緫鍔熻兘寮€鍙戜腑...')" style="background: white; color: #667eea; border: 2px solid #667eea; padding: 10px 20px; border-radius: 20px; cursor: pointer;">缂栬緫璧勬枡</button>
                                <button onclick="clearUserData()" style="background: white; color: #f5576c; border: 2px solid #f5576c; padding: 10px 20px; border-radius: 20px; cursor: pointer;">娓呴櫎鏁版嵁</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // 婊氬姩鍒版寚瀹氶儴鍒?
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
        }

        // 娓呴櫎鐢ㄦ埛鏁版嵁
        function clearUserData() {
            if (confirm('纭畾瑕佹竻闄ゆ墍鏈夋暟鎹悧锛熸鎿嶄綔涓嶅彲鎭㈠锛?)) {
                localStorage.clear();
                userData.likedArticles = [];
                userData.favoriteArticles = [];
                userData.readArticles = [];
                userData.sharedArticles = [];
                userData.searchHistory = [];
                userData.comments = [];
                showToast('馃棏锔?鎵€鏈夋暟鎹凡娓呴櫎');
                showMyPage();
            }
        }

        // 鍏充簬椤甸潰
        function showAbout() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <h2 style="color: #667eea; font-size: 2em; margin-bottom: 20px;">鈩癸笍 鍏充簬鎴戜滑</h2>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
                            <div>
                                <h3 style="color: #667eea; margin-bottom: 15px;">馃幆 缃戠珯绠€浠?/h3>
                                <p style="color: #666; line-height: 1.8;">
                                    鐮佷笂鐢熻姳鏄竴涓笓娉ㄤ簬 Web 寮€鍙戞妧鏈垎浜殑绀惧尯骞冲彴銆傛垜浠嚧鍔涗簬涓哄紑鍙戣€呮彁渚涢珮璐ㄩ噺鐨勬妧鏈枃绔犮€佹暀绋嬪拰瀹炴垬椤圭洰锛屽府鍔╁ぇ瀹舵彁鍗囨妧鑳斤紝鍏卞悓鎴愰暱銆?
                                </p>
                                
                                <h3 style="color: #667eea; margin: 25px 0 15px;">馃搳 缁熻鏁版嵁</h3>
                                <ul style="color: #666; line-height: 2;">
                                    <li>馃摎 鏂囩珷鏁伴噺锛?strong>11 绡?/strong></li>
                                    <li>馃彿锔?鎶€鏈爣绛撅細<strong>8 涓?/strong></li>
                                    <li>馃懃 娉ㄥ唽鐢ㄦ埛锛?strong>10,000+</strong></li>
                                    <li>馃搱 鎬婚槄璇婚噺锛?strong>40,000+</strong></li>
                                </ul>
                            </div>
                            
                            <div>
                                <h3 style="color: #667eea; margin-bottom: 15px;">馃摟 鑱旂郴鎴戜滑</h3>
                                <div style="background: #f5f5f5; padding: 20px; border-radius: 12px;">
                                    <p style="color: #666; margin-bottom: 15px;"><strong>馃摟 閭锛?/strong>info@codebloom.com</p>
                                    <p style="color: #666; margin-bottom: 15px;"><strong>馃悪 GitHub锛?/strong>github.com/codemaster</p>
                                    <p style="color: #666; margin-bottom: 15px;"><strong>馃惁 X (Twitter)锛?/strong>@codemaster</p>
                                    <p style="color: #666;"><strong>馃摫 寰俊锛?/strong>codemaster2026</p>
                                </div>
                                
                                <h3 style="color: #667eea; margin: 25px 0 15px;">馃挕 鍚堜綔鎰忓悜</h3>
                                <p style="color: #666;">娆㈣繋鍚勭被鎶€鏈ぞ鍖恒€佸煿璁満鏋勩€佹嫑鑱樺钩鍙颁笌鎴戜滑鍚堜綔锛屽叡鍚屾帹鍔ㄦ妧鏈紶鎾拰浜烘墠鍩瑰吇銆?/p>
                            </div>
                        </div>
                        
                        <div style="margin-top: 40px; padding: 25px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px; text-align: center;">
                            <h3 style="margin-bottom: 10px;">馃殌 娆㈣繋鍔犲叆鎴戜滑</h3>
                            <p style="opacity: 0.9;">涓€璧锋帰绱㈡妧鏈殑涔愯叮锛屽垎浜涔犵殑鍠滄偊</p>
                        </div>
                    </div>
                </div>
            `;
        }
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <div class="article-content">
                            <h2>闅愮鏀跨瓥</h2>
                            <p>鏈€鍚庢洿鏂版棩鏈燂細2026骞?鏈?1鏃?/p>
                            <hr>
                            <h3>1. 淇℃伅鏀堕泦</h3>
                            <p>鎴戜滑鍙敹闆嗗繀瑕佺殑鐢ㄦ埛淇℃伅锛岀敤浜庢敼杩涚綉绔欐湇鍔″拰鐢ㄦ埛浣撻獙銆?/p>
                            
                            <h3>2. 淇℃伅浣跨敤</h3>
                            <p>鎮ㄧ殑涓汉淇℃伅浠呯敤浜庯細</p>
                            <ul>
                                <li>鎻愪緵鍜屾敼杩涙垜浠殑鏈嶅姟</li>
                                <li>鍙戦€佺浉鍏崇殑閫氱煡鍜屾洿鏂?/li>
                                <li>鍝嶅簲鎮ㄧ殑鏌ヨ鍜岃姹?/li>
                                <li>鍒嗘瀽缃戠珯鐨勪娇鐢ㄦ儏鍐?/li>
                            </ul>
                            
                            <h3>3. 鏁版嵁瀹夊叏</h3>
                            <p>鎴戜滑閲囧彇閫傚綋鐨勫畨鍏ㄦ帾鏂芥潵淇濇姢鎮ㄧ殑涓汉淇℃伅锛岄槻姝㈡湭缁忔巿鏉冪殑璁块棶銆佹洿鏀广€佹姭闇叉垨閿€姣併€?/p>
                            
                            <h3>4. 绗笁鏂归摼鎺?/h3>
                            <p>鏈綉绔欏寘鍚寚鍚戠涓夋柟缃戠珯鐨勯摼鎺ャ€傛垜浠杩欎簺缃戠珯鐨勯殣绉佹斂绛栦笉璐熻矗銆?/p>
                            
                            <h3>5. 鑱旂郴鎴戜滑</h3>
                            <p>濡傛偍瀵规湰闅愮鏀跨瓥鏈変换浣曠枒闂紝璇烽€氳繃 info@codebloom.com 涓庢垜浠仈绯汇€?/p>
                        </div>
                    </div>
                </div>
            `;

        // 鏄剧ず鏈嶅姟鏉℃
        function showTerms() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <div class="article-content">
                            <h2>鏈嶅姟鏉℃</h2>
                            <p>鏈€鍚庢洿鏂版棩鏈?2026骞?鏈?1鏃?/p>
                            <hr>
                            <h3>1. 鎺ュ彈鏉℃</h3>
                            <p>閫氳繃璁块棶鍜屼娇鐢ㄦ湰缃戠珯锛屾偍鍚屾剰鍙楄繖浜涙湇鍔℃潯娆剧殑绾︽潫銆?/p>
                            
                            <h3>2. 浣跨敤璁稿彲</h3>
                            <p>鏈綉绔欎笂鐨勫唴瀹瑰彈鍒扮増鏉冧繚鎶ゃ€傛偍鍙互锛?/p>
                            <ul>
                                <li>鏌ョ湅鍜屾墦鍗板唴瀹逛緵涓汉浣跨敤</li>
                                <li>涓庝粬浜哄垎浜摼鎺?/li>
                                <li>鍦ㄩ€傚綋鐨勫綊灞炰笅寮曠敤鍐呭</li>
                            </ul>
                            
                            <h3>3. 绂佹琛屼负</h3>
                            <p>鎮ㄤ笉寰楋細</p>
                            <ul>
                                <li>鏈粡璁稿彲澶嶅埗鎴栦慨鏀瑰唴瀹?/li>
                                <li>鐢ㄤ簬鍟嗕笟鐩殑</li>
                                <li>鍙戦€佸瀮鍦鹃偖浠舵垨鎭舵剰杞欢</li>
                                <li>灏濊瘯鐮村潖缃戠珯瀹夊叏</li>
                            </ul>
                            
                            <h3>4. 鍏嶈矗澹版槑</h3>
                            <p>鏈綉绔欐彁渚涚殑鍐呭鎸?鍘熸牱"鎻愪緵銆傛垜浠笉淇濊瘉鍐呭鐨勫噯纭€ф垨瀹屾暣鎬с€?/p>
                            
                            <h3>5. 璐ｄ换闄愬埗</h3>
                            <p>鎴戜滑瀵逛娇鐢ㄦ湰缃戠珯鎴栧唴瀹瑰彲鑳介€犳垚鐨勪换浣曟崯瀹充笉鎵挎媴璐ｄ换銆?/p>
                            
                            <h3>6. 淇敼鏉℃</h3>
                            <p>鎴戜滑淇濈暀闅忔椂淇敼杩欎簺鏉℃鐨勬潈鍒┿€傜户缁娇鐢ㄦ湰缃戠珯琛ㄧず鎺ュ彈淇敼鍚庣殑鏉℃銆?/p>
                        </div>
                    </div>
                </div>
            `;
        }

        // 鏄剧ず缃戠珯鍦板浘
        function showSitemap() {
            const mainContainer = document.querySelector('.main-container');
            mainContainer.innerHTML = `
                <div style="grid-column: 1/-1;">
                    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        <button onclick="backToList()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-bottom: 20px; font-weight: 600;">鈫?杩斿洖棣栭〉</button>
                        
                        <div class="article-content">
                            <h2>缃戠珯鍦板浘</h2>
                            <p>鏈綉绔欑殑鎵€鏈変富瑕侀儴鍒嗗拰閾炬帴锛?/p>
                            <hr>
                            
                            <h3>馃摎 涓昏鍒嗙被</h3>
                            <ul>
                                <li><strong>JavaScript</strong> - JavaScript 璇█瀛︿範鍜屽紑鍙?/li>
                                <li><strong>HTML/CSS</strong> - 缃戦〉缁撴瀯鍜屾牱寮忚璁?/li>
                                <li><strong>妗嗘灦</strong> - React銆乂ue銆丯ode.js 绛夋鏋?/li>
                                <li><strong>Web璁捐</strong> - 鐜颁唬缃戦〉璁捐鍜岀敤鎴蜂綋楠?/li>
                            </ul>
                            
                            <h3>馃彿锔?鐑棬鏍囩</h3>
                            <ul>
                                <li><strong>JavaScript</strong> - JavaScript 鏍稿績璇█</li>
                                <li><strong>React</strong> - React 妗嗘灦鍜岀敓鎬?/li>
                                <li><strong>Vue</strong> - Vue 妗嗘灦鍜岀浉鍏虫妧鏈?/li>
                                <li><strong>Node.js</strong> - Node.js 鍚庣寮€鍙?/li>
                                <li><strong>HTML/CSS</strong> - 鍓嶇鍩虹鎶€鏈?/li>
                                <li><strong>绠楁硶</strong> - 绠楁硶鍜屾暟鎹粨鏋?/li>
                                <li><strong>鎬ц兘浼樺寲</strong> - 缃戦〉鎬ц兘浼樺寲</li>
                                <li><strong>Web璁捐</strong> - 缃戦〉璁捐鍜?UI/UX</li>
                            </ul>
                            
                            <h3>馃搫 鐗规畩椤甸潰</h3>
                            <ul>
                                <li><a href="#" onclick="showPrivacy(); return false;">闅愮鏀跨瓥</a></li>
                                <li><a href="#" onclick="showTerms(); return false;">鏈嶅姟鏉℃</a></li>
                                <li><a href="mailto:contact@example.com">鑱旂郴鎴戜滑</a></li>
                            </ul>
                            
                            <h3>馃敆 澶栭儴璧勬簮</h3>
                            <ul>
                                <li><a href="https://developer.mozilla.org" target="_blank">MDN Web Docs</a></li>
                                <li><a href="https://javascript.info" target="_blank">JavaScript.info</a></li>
                                <li><a href="https://github.com" target="_blank">GitHub</a></li>
                                <li><a href="https://stackoverflow.com" target="_blank">Stack Overflow</a></li>
                            </ul>
                            
                            <h3>馃搳 缁熻淇℃伅</h3>
                            <ul>
                                <li><strong>鏂囩珷鎬绘暟锛?/strong>11绡?/li>
                                <li><strong>鍒嗙被鏁帮細</strong>4涓?/li>
                                <li><strong>鏍囩鏁帮細</strong>8涓?/li>
                                <li><strong>鎬婚槄璇婚噺锛?/strong>40,000+</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }
    
