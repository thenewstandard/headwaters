const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./wght-italic-BCeseRck.css","./wght-C3bIZtv_.css","./wght-DvwkHp0B.css","./standard-italic-koBZU0fI.css","./standard-DbyzDXlX.css","./standard-italic-C2XfQjIy.css","./standard-CEMJmmB2.css","./standard-italic-CZFBLrsB.css","./standard-CW45tbLC.css","./young-serif-DG7WJgow.css","./wght-italic-Ba7NsTgx.css","./wght-CwX_4Y6A.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var u=structuredClone({name:`Headwaters`,line:`A fishing game that teaches you to read a river.`,colour:{spruce:`#0f1a17`,pool:`#1b2f2b`,slate:`#5f7672`,mist:`#dfe6df`,foam:`#f7f5ec`,sunlit:`#e9b44c`,spot:`#c93f25`,halo:`#9fc4d2`,moss:`#5f7434`},type:{display:{family:`Alegreya Variable`,weight:580,style:`italic`,tracking:-.012},text:{family:`National Park Variable`,weight:480,style:`normal`,tracking:0},size:16},shape:{button:14,sheet:26,chip:22},light:{keys:[{at:0,name:`First light`,sunHeight:31,sun:`#ffcf9c`,sunPower:2.6,sky:`#8fa9c4`,skyPower:.95,fog:`#cfd3cf`,fogPower:.9,mist:.45,horizon:`#e8d9c4`,zenith:`#7f9db8`,shadows:`#28404c`,lights:`#fff0d8`,exposure:1},{at:.18,name:`Morning`,sunHeight:38,sun:`#ffe0b0`,sunPower:3.4,sky:`#93b4d2`,skyPower:.9,fog:`#c5d3d3`,fogPower:.8,mist:.35,horizon:`#dfe6e4`,zenith:`#6f9cc2`,shadows:`#20383f`,lights:`#fff6e4`,exposure:1},{at:.45,name:`Midday`,sunHeight:50,sun:`#fff1d8`,sunPower:3.5,sky:`#8fb6da`,skyPower:.95,fog:`#bfd2d8`,fogPower:.6,mist:.1,horizon:`#d6e4ea`,zenith:`#5f94c4`,shadows:`#1d333a`,lights:`#fffaf0`,exposure:.95},{at:.8,name:`Gold`,sunHeight:32,sun:`#ffcb94`,sunPower:3,sky:`#9db0d2`,skyPower:1.05,fog:`#d8c8b4`,fogPower:.85,mist:.25,horizon:`#f3d9b4`,zenith:`#7d93b4`,shadows:`#26344a`,lights:`#fff0d8`,exposure:1.02},{at:1,name:`Dusk`,sunHeight:30,sun:`#f0a894`,sunPower:1,sky:`#7f93bd`,skyPower:1.45,fog:`#7f8bab`,fogPower:1.1,mist:.4,horizon:`#b9a0a8`,zenith:`#4d6394`,shadows:`#24345a`,lights:`#e8dcea`,exposure:1.1}],sky:{overcast:{sun:.42,ambient:1.35,soft:.7,fog:1.2,mist:1.15,exposure:1.05,water:`#1d4a42`,murk:1,leaf:`#a8b45c`},bright:{sun:1.08,ambient:1,soft:0,fog:.8,mist:.6,exposure:.98,water:`#14504e`,murk:.95,leaf:`#a9bb52`},runoff:{sun:.8,ambient:1.1,soft:.25,fog:1.1,mist:1.1,exposure:1,water:`#3d5a45`,murk:1.7,leaf:`#9db84e`},low:{sun:1,ambient:.95,soft:.05,fog:.8,mist:.8,exposure:1,water:`#1a5550`,murk:.7,leaf:`#e0a93a`}}},water:{absorb:[.86,.34,.35],sheen:1},grade:{contrast:1.16,saturation:1.02,vignette:.32,grain:.022,glow:.1},angler:{waders:`#5d5a45`,shirt:`#c4ad82`,vest:`#6d6b45`,boots:`#3a3026`,hat:`#a8926a`,band:`#43291c`,net:`#8a5526`,line:`#ffd977`,rod:`#5a2f16`,mesh:`#2f3a30`}}),F=(e,t=1)=>t>=1?u.colour[e]:((e,t)=>`${e}${Math.round(t*255).toString(16).padStart(2,`0`)}`)(u.colour[e],t),Sa=(e,t,n=u.type[e].weight)=>`${u.type[e].style===`italic`?`italic `:``}${n} ${t}px "${u.type[e].family}", ${e===`display`?`Georgia, serif`:`system-ui, sans-serif`}`,gl=`modulepreload`,i={},a={},o=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},s=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,s=document.querySelector(`meta[property=csp-nonce]`),c=s?.nonce||s?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let s=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),l=s.pathname.endsWith(`.css`);return o(i,s.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=l?e.styles:e.all,n=l?a[s.href]:void 0;if(!n&&t.has(s.href))return;let r=document.createElement(`link`);if(r.rel=l?`stylesheet`:gl,l||(r.as=`script`),r.crossOrigin=``,r.href=s.href,c&&r.setAttribute(`nonce`,c),n&&delete a[s.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),l)return new Promise((e,t)=>{let n=i=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),i.type===`error`?(a[s.href]=r,t(Error(`Unable to preload CSS for ${s}`))):e(i)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function s(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&s(e.reason);return e().catch(s)})},c={"Alegreya Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([1]),import.meta.url),note:`Pen-drawn and lively. A field notebook.`},"National Park Variable":{load:()=>s(()=>Promise.resolve({}),__vite__mapDeps([2]),import.meta.url),note:`From the routed wooden signs in US national parks.`},"Newsreader Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([3]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([4]),import.meta.url),note:`Crisp and bookish.`},"Source Serif 4 Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([5]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([6]),import.meta.url),note:`Plain, steady, very legible.`},"Literata Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([7]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([8]),import.meta.url),note:`Sturdy, made for long reading.`},"Young Serif":{load:()=>s(()=>Promise.resolve({}),__vite__mapDeps([9]),import.meta.url),note:`Heavy and old-fashioned. A tackle-shop sign.`},"Ibarra Real Nova Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([10]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([11]),import.meta.url),note:`Fine and antique.`}};async function l(){let e=u.type;await Promise.all([`display`,`text`].map(async t=>{let n=e[t];await c[n.family]?.load(n.style===`italic`),await document.fonts.load(`${n.style} ${n.weight} 20px "${n.family}"`,`Headwaters 0123`)})),await document.fonts.load(`700 15px "${e.text.family}"`,`Tap now 012`)}var e=(e,t,n,r,i,a,o)=>({id:e,name:t,level:n,sizes:r,sink:i,copies:a,story:o}),d={adams:e(`adams`,`Parachute Adams`,`surface`,[14,18],0,`Adult mayfly, sitting on the water`,`The original Adams was tied in Michigan in 1922. This version wraps the hackle flat around a white post, so it rides low and you can see it.`),caddis:e(`caddis`,`Elk Hair Caddis`,`surface`,[14,18],0,`Adult caddis, tent-winged and fluttering`,`Al Troth's fly from the 1950s. Elk hair is hollow, so it floats through rough water that sinks other dry flies.`),pheasant:e(`pheasant`,`Pheasant Tail`,`under`,[14,18],.8,`Mayfly nymph, drifting below`,`Frank Sawyer, an English river keeper, tied it with copper wire in place of thread, so it sinks fast and glints.`),emerger:e(`emerger`,`CDC Emerger`,`film`,[16,20],0,`Mayfly stuck halfway out of its skin`,`CDC is the oily feather from around a duck's preen gland. It holds the fly in the surface film, neither floating nor sunk.`),beetle:e(`beetle`,`Foam Beetle`,`surface`,[12,16],0,`A land beetle that fell in`,`Not a water insect at all. In summer, trout near grassy banks wait for clumsy ones.`),zebra:e(`zebra`,`Zebra Midge`,`under`,[18,22],.7,`Midge pupa, tiny and rising`,`Thread, wire and a bead. Midges hatch all year, so this works when nothing else seems to be happening.`),wulff:e(`wulff`,`Royal Wulff`,`surface`,[12,16],0,`Nothing at all, beautifully`,`Red silk, peacock and white wings. No insect looks like this, and hungry fish in quick water do not have time to care.`),hopper:e(`hopper`,`Foam Hopper`,`surface`,[8,12],0,`A grasshopper blown off the bank`,`Foam body, rubber legs. Land it with a smack near the grass. This is the one time a splash helps.`),stimulator:e(`stimulator`,`Stimulator`,`surface`,[8,12],0,`Adult stonefly, big and clumsy`,`Orange body, hackle from end to end, a wing of elk hair. It floats like a cork through water that drowns other flies.`),hare:e(`hare`,`Hare's Ear`,`under`,[12,16],.95,`Any scruffy brown nymph`,`Fur from a hare's mask, picked out until it looks like a mess. Under water the mess looks alive.`),trico:e(`trico`,`Trico Spinner`,`film`,[20,24],0,`Tiny dead mayfly, wings flat`,`Tricos mate over the water in the morning and fall by the thousand. A trout will sip one every few seconds and ignore anything bigger.`),bugger:e(`bugger`,`Woolly Bugger`,`swing`,[8],1.1,`A leech, a minnow, something fleeing`,`Marabou tail and a wrapped hackle. The only fly in the box that should not drift free. Let the line pull it across the current.`),worm:e(`worm`,`San Juan Worm`,`under`,[12],.9,`A worm washed out by high water`,`A strand of chenille on a hook. Some people will not be seen with one. The trout have no such rule.`)},f=Object.keys(d),p=[`adams`,`caddis`,`pheasant`],m={dun:{id:`dun`,insect:`Mayfly duns`,sizes:[14,18],rise:`nose`,clue:`Calm rises, and you can see noses. They are eating something sitting on top.`,found:`Upright grey wings, like tiny sailboats, riding the current.`,match:{adams:1,emerger:.7,wulff:.6,caddis:.4,pheasant:.45,hare:.4}},caddis:{id:`caddis`,insect:`Caddis`,sizes:[14,18],rise:`splash`,clue:`Splashy, hurried rises. They are chasing something that flutters.`,found:`Tent-shaped wings, skittering over the surface and hiding in the willows.`,match:{caddis:1,stimulator:.6,wulff:.55,adams:.45,emerger:.4,beetle:.3,hare:.45,pheasant:.35}},emerger:{id:`emerger`,insect:`Mayflies hatching`,sizes:[16,20],rise:`back`,clue:`Backs and tails, but no noses. They are eating just under the surface.`,found:`Mayflies struggling half out of their skins, stuck in the film.`,match:{emerger:1,pheasant:.65,adams:.5,hare:.45,zebra:.4,trico:.45,wulff:.35}},nymph:{id:`nymph`,insect:`Mayfly nymphs`,sizes:[14,18],rise:`none`,clue:`No rises at all. Now and then a pale flash, deep down.`,found:`Under a rock: slim brown nymphs with three tails, clinging on.`,match:{pheasant:1,hare:.85,zebra:.6,worm:.45,emerger:.4}},beetle:{id:`beetle`,insect:`Beetles and ants`,sizes:[12,16],rise:`plop`,clue:`One loud gulp every so often. No pattern, no hatch.`,found:`No insects on the water. Black beetles all over the streamside grass.`,match:{beetle:1,hopper:.6,wulff:.6,caddis:.55,stimulator:.5,adams:.5}},midge:{id:`midge`,insect:`Midges`,sizes:[18,22],rise:`dimple`,clue:`Tiny dimples, like the first drops of rain.`,found:`Specks smaller than a grain of rice, hanging just below the surface.`,match:{zebra:1,emerger:.6,trico:.6,pheasant:.5,adams:.4}},hopper:{id:`hopper`,insect:`Grasshoppers`,sizes:[8,12],rise:`plop`,clue:`A heavy gulp, close to the bank, then nothing for a while.`,found:`The grass crackles when you walk through it. Some of them jump the wrong way.`,match:{hopper:1,stimulator:.7,beetle:.65,wulff:.5,caddis:.4}},stone:{id:`stone`,insect:`Stoneflies`,sizes:[8,12],rise:`splash`,clue:`Big, careless splashes near the edges.`,found:`Long brown insects crawling up the willows, some of them longer than your thumb.`,match:{stimulator:1,hopper:.7,caddis:.55,wulff:.5,hare:.45}},trico:{id:`trico`,insect:`Trico spinners`,sizes:[20,24],rise:`dimple`,clue:`Steady little sips, one every few seconds, as regular as breathing.`,found:`A cloud of white specks over the water, and thousands more lying flat on it.`,match:{trico:1,emerger:.6,adams:.5,zebra:.5}},worm:{id:`worm`,insect:`Worms`,sizes:[12,12],rise:`none`,clue:`Nothing on top, and the water has colour in it. Whatever they are eating is on the bottom.`,found:`Fresh mud along the edge, and worms washing out of it.`,match:{worm:1,hare:.65,bugger:.6,pheasant:.5}}},h=(e,t,n,r,i)=>(n.match[e]??.1)*(1-i*.6*(Math.abs(t-r)>2)),g={overcast:{name:`Soft and overcast`,text:`Trout feel safer with no sun on them.`,flow:1,wary:.9,tint:0},bright:{name:`Bright and breezy`,text:`Fish see you coming. Keep your distance.`,flow:.9,wary:1.2,tint:0},runoff:{name:`High water`,text:`Look in the slow edges, and behind anything solid.`,flow:1.35,wary:.8,tint:1},low:{name:`Low and clear`,text:`You can see everything, and so can they.`,flow:.75,wary:1.25,tint:0}},_={foam:{name:`Foam is home`,kind:`sight`,effect:`Foam lines stand out on the water.`,truth:`Whatever gathers foam gathers insects too.`},seams:{name:`Two speeds`,kind:`sight`,effect:`Seams between fast and slow water are marked.`,truth:`A trout wants to rest in one current and eat from the other.`},glasses:{name:`Polarized glasses`,kind:`sight`,effect:`Deep water darkens and holding fish show as faint shadows.`,truth:`Cutting the glare is the cheapest way to see more fish.`},thermo:{name:`Thermometer`,kind:`sight`,effect:`See the water temperature, and what will hatch next.`,truth:`Water temperature decides when insects hatch and how hungry trout are.`},reach:{name:`Reach cast`,kind:`cast`,effect:`Your line lands with a curve upstream.`,truth:`Lean the rod upstream as the line falls: that is a mend made before it lands.`},slack:{name:`Pile cast`,kind:`cast`,effect:`Your line lands with more slack, for longer clean drifts.`,truth:`Stop the rod high and the line falls in loose curves the current must straighten first.`},roll:{name:`Roll cast`,kind:`cast`,effect:`With branches behind you, cast without a back cast. Good to 32 feet.`,truth:`The water holds the line while the rod bends against it, so nothing goes behind you.`},tuck:{name:`Tuck cast`,kind:`cast`,effect:`Nymphs start two feet down.`,truth:`Stop the rod hard and high, and the fly kicks under and dives in ahead of the line.`},tippet:{name:`Finer tippet`,kind:`craft`,effect:`Fish forgive more drag. Your line breaks more easily.`,truth:`Thin tippet bends with the current, but it is weaker. Always a trade.`},feet:{name:`Heron feet`,kind:`craft`,effect:`Wading alarms fish far less.`,truth:`Trout feel footsteps through the water before they see you.`},turnrocks:{name:`Turn over rocks`,kind:`craft`,effect:`Studying the water costs no daylight.`,truth:`Look before you tie anything on. The river will show you the menu.`},patient:{name:`Patient hands`,kind:`craft`,effect:`A flick frees most snags, whichever side you stand.`,truth:`Pulling hard sets the hook in the wood. Slack, then a sharp little roll of line, lifts it out.`},side:{name:`Low rod`,kind:`craft`,effect:`Leaning turns a fish from cover twice as fast.`,truth:`Pull from the side, close to the water, and you turn its head. Where the head goes, the fish goes.`}},v=Object.keys(_),y={drag:{name:`Drag`,text:`The current pulls your line, and the line pulls your fly. A natural insect never water-skis.`},mend:{name:`Mending`,text:`Flip the middle of the line without moving the fly. Fast water in between? Mend upstream. Slow water in between? Mend downstream.`},seam:{name:`Seams`,text:`Where fast water meets slow. Trout rest on one side and eat from the other.`},match:{name:`Match what they eat`,text:`Look at how fish rise before choosing a fly: noses, splashes, backs or nothing at all.`},lining:{name:`Lining a fish`,text:`If the line lands over a trout, it leaves. Cast so only the leader crosses its view.`},approach:{name:`The approach`,text:`Trout face upstream. Come from below, move slowly and stay low.`},strike:{name:`The hook-set`,text:`Lift when the fish has the fly and turns down. Too soon and you pull it away.`},side:{name:`Side pressure`,text:`Pull against the way the fish is swimming. It tires sooner, and is healthier for it.`},lane:{name:`Feeding lanes`,text:`A trout rarely moves far for a small insect. Often a foot is the difference.`},behind:{name:`Look behind you`,text:`The back cast needs as much room as the forward one. Check it before every cast.`},snag:{name:`Snags`,text:`The hook comes out the way it went in. Usually that means getting upstream of it first.`},depth:{name:`Getting down`,text:`A nymph needs time to sink. Land it farther upstream in deep or fast water, closer in thin water.`},size:{name:`Size first`,text:`Where the water is slow and clear, the wrong hook size is refused as firmly as the wrong fly.`},swing:{name:`The swing`,text:`A Woolly Bugger should not drift. Let the line come tight and drag it across the current.`},cover:{name:`Turning a fish`,text:`If it runs for the log, lean the other way at once. In open water, let it run.`},jump:{name:`Bow to it`,text:`When a fish jumps, drop the rod and give slack. A tight line breaks as it falls back.`},warm:{name:`Too warm`,text:`At 68 degrees, stop. Warm water holds little oxygen, and a tired trout may not recover.`},part:{name:`The day turns`,text:`Insects hatch at their own hour. When the rises change, so should your fly.`},release:{name:`Letting it go`,text:`Wet your hands, keep the fish in the water and let it swim off on its own.`}},b=[{q:`There is a V on the surface, and its point faces upstream. What is there?`,a:[`A clear chute`,`Something just under the surface`,`A feeding fish`],right:1,because:`Water splits around an obstacle and trails away downstream, so the point marks the rock.`},{q:`You see a smooth boil on the surface. Where is the rock that made it?`,a:[`Right under it`,`Downstream of it`,`Upstream of it`],right:2,because:`The water is carried down while it rises. The rock is always upstream of its boil.`},{q:`You see backs and tails, but never a nose. What are they eating?`,a:[`Something just under the surface`,`Adult insects on top`,`Minnows`],right:0,because:`If the nose stays down, the food is below. Emergers, most likely.`},{q:`Fast water lies between you and a slow lane with a fish in it. Which way do you mend?`,a:[`Downstream`,`Upstream`,`Neither, pull it tight`],right:1,because:`The fast water will drag your line down first. An upstream mend gives it farther to go.`},{q:`It is a hot afternoon and the river is over 68°F. What is the right thing to do for the trout?`,a:[`Fish deeper`,`Use heavier line`,`Stop fishing for them`],right:2,because:`Warm water holds little oxygen. Even a fish you release may die.`},{q:`On a sharp bend, which side is usually deeper?`,a:[`The outside`,`The inside`,`They are the same`],right:0,because:`The fast current swings to the outside and digs. The inside is where gravel settles.`},{q:`A trout follows your fly, looks closely and turns away. What is the likeliest reason?`,a:[`It is not hungry`,`Drag, or the wrong size`,`It saw you`],right:1,because:`It was interested enough to look. Something small was wrong up close.`},{q:`Your nymph is stuck on a rock, straight upstream of you. What frees it best?`,a:[`Pull harder`,`Walk above it and pull back`,`Wait for the current`],right:1,because:`The hook went in from one direction. It comes out the opposite way.`},{q:`You hear thunder. How long do you stay off the river after the last of it?`,a:[`Until the rain stops`,`10 minutes`,`30 minutes`],right:2,because:`If you can hear it, it can reach you. Half an hour after the last rumble, not the first.`},{q:`Tomorrow you will fish a different river. What do your boots need tonight?`,a:[`Cleaning and drying`,`Oiling`,`Nothing`],right:0,because:`Mud and damp carry invasive plants, snails and algae from one river to the next.`},{q:`You tie on a size 12 fly. Which tippet is a sensible start?`,a:[`0X`,`4X`,`8X`],right:1,because:`Divide the hook size by three. A size 18 would want 6X.`},{q:`What is the difference between a size 12 hook and a size 20?`,a:[`The 20 is bigger`,`The 20 is smaller`,`The 20 is stronger`],right:1,because:`The bigger the number, the smaller the hook. It confuses everybody at first.`},{q:`A hooked trout jumps. What do you do with the rod?`,a:[`Drop it and give slack`,`Hold it high and tight`,`Reel as fast as you can`],right:0,because:`A trout that falls on a tight line can break it. Anglers call it bowing to the fish.`},{q:`You want a photograph of a trout. How long may it be out of the water?`,a:[`A minute or so`,`A few seconds`,`Until it stops moving`],right:1,because:`It has just run a race. Wet your hands, keep it low, and count under ten.`},{q:`Somebody is already fishing the pool you wanted. What now?`,a:[`Start at the other end`,`Give them room, or ask`,`Cast between their casts`],right:1,because:`The first one there has the water. Most people will tell you where they are headed, if you ask.`},{q:`Which way does a trout face while it is feeding in a current?`,a:[`Upstream`,`Downstream`,`Toward the bank`],right:0,because:`It faces the current that brings the food, which is why you come from below.`}];function x(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var S=(e,t,n)=>t+(n-t)*e(),C=(e,t)=>t[Math.floor(e()*t.length)];function w(e,t){let n=[...t];for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}var T=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),E=(e,t,n)=>e+(t-e)*n,D=(e,t,n)=>{let r=T((n-e)/(t-e));return r*r*(3-2*r)},O={rainbow:{id:`rainbow`,name:`Rainbow trout`,fussy:0,lane:1,wary:1,pause:0,jump:.55,cover:.25,note:`Likes quicker water than most, and tends to jump when hooked. Give it slack in the air.`},brown:{id:`brown`,name:`Brown trout`,fussy:.06,lane:.95,wary:1.15,pause:0,jump:.08,cover:.85,note:`Came from Europe in the 1880s. The wariest of them, and it tends to run for cover.`},cutthroat:{id:`cutthroat`,name:`Cutthroat trout`,fussy:-.06,lane:1.15,wary:.9,pause:.5,jump:.1,cover:.3,note:`Named for the red slash under its jaw. It often rises slowly, and most people lift too soon.`},brook:{id:`brook`,name:`Brook trout`,fussy:-.12,lane:1.25,wary:1.05,pause:0,jump:.05,cover:.45,note:`Really a char. The pale spots on a dark back and the white edge on each fin give it away.`}},k={canyon:{id:`canyon`,name:`Alder Canyon`,where:`San Gabriel Mountains, California`,text:`A small stream stepping down through boulders. Wild rainbows, quick to eat and quick to hide.`,asks:`Short casts, and a look behind you before each one.`,gift:`adams`,shape:{width:.72,depth:.95,speed:.95,rocks:1.25,bend:.8},wood:.42,weed:0,sight:1,fussy:-.12,picky:.05,small:.4,species:[[`rainbow`,1]],inches:[6,10.5],kinds:[`pocket`,`pocket`,`riffle`,`bend`,`log`],temp:[57,72],hatches:[[`nymph`,`midge`,`dun`],[`dun`,`nymph`,`dun`],[`beetle`,`beetle`,`caddis`],[`caddis`,`caddis`,`dun`]],olds:[{id:`toll`,name:`The Tollkeeper`,species:`rainbow`,inches:[13,15],text:`He lives below the old footbridge. Everything that drifts under it pays him.`,quirk:`cover`},{id:`magda`,name:`Magdalena`,species:`rainbow`,inches:[12.5,14.5],text:`She can see your hat from the next pool down.`,quirk:`wary`},{id:`clerk`,name:`The Night Clerk`,species:`rainbow`,inches:[13,15],text:`Nobody has ever caught him with the sun on the water.`,quirk:`dusk`}],place:{fir:.12,broad:1,fern:.1,dry:1,grass:1.1,leaf:[1.12,1.02,.62],turf:[1.7,1.18,.6],stone:[1.3,1.16,.94],water:`#3d6a4c`,clear:.95,warm:.9,relief:`chaparral`},need:{text:``}},freestone:{id:`freestone`,name:`Antler River`,where:`Southwest Montana`,text:`Big, fast and full of rocks. Browns, rainbows and cutthroat, and enough current to push you around.`,asks:`Longer casts across several speeds of water. Mend or drag.`,gift:`hopper`,shape:{width:1.18,depth:1.12,speed:1.12,rocks:1,bend:1},wood:.2,weed:0,sight:.9,fussy:0,picky:.2,small:.35,species:[[`brown`,.45],[`rainbow`,.3],[`cutthroat`,.25]],inches:[10,17],kinds:[`riffle`,`pocket`,`bend`,`log`,`flat`],temp:[54,66],hatches:[[`nymph`,`nymph`,`midge`],[`dun`,`caddis`,`stone`],[`hopper`,`hopper`,`caddis`],[`caddis`,`emerger`,`caddis`]],olds:[{id:`deacon`,name:`The Deacon`,species:`brown`,inches:[23,27],text:`Older than some of the bridges. He has seen every fly in the shop.`,quirk:`once`},{id:`mercy`,name:`Old Mercy`,species:`brown`,inches:[22,26],text:`She has broken off four good anglers under the same bank.`,quirk:`cover`},{id:`miller`,name:`The Miller`,species:`brown`,inches:[23,26],text:`He feeds for the last light and not a minute before.`,quirk:`dusk`}],place:{fir:1.5,broad:.35,fern:.3,dry:.5,grass:1.2,leaf:[.86,.98,1],turf:[1,1,.92],stone:[.98,1,1.05],water:`#0f4c5c`,clear:1.2,warm:-.1,relief:`valley`},need:{text:`Land 4 trout`,trout:4}},hollow:{id:`hollow`,name:`Laurel Prong`,where:`Great Smoky Mountains, Tennessee`,text:`A steep little stream in a green tunnel. The trout are small, bright and native, and people here call them specks.`,asks:`No room at all behind you. Creep up, reach out and drop it in.`,gift:`wulff`,shape:{width:.62,depth:.9,speed:.9,rocks:1.35,bend:.7},wood:.72,weed:0,sight:1.45,fussy:-.1,picky:0,small:.3,species:[[`brook`,1]],inches:[4.5,7.5],kinds:[`pocket`,`pocket`,`log`,`riffle`,`bend`],temp:[54,61],hatches:[[`nymph`,`dun`,`nymph`],[`dun`,`caddis`,`dun`],[`beetle`,`caddis`,`beetle`],[`dun`,`caddis`,`emerger`]],olds:[{id:`speck`,name:`Reverend Speck`,species:`brook`,inches:[10,11.5],text:`Ten inches of brook trout is a legend up here. He is more than ten inches.`,quirk:`once`},{id:`lace`,name:`Old Lace`,species:`brook`,inches:[9.5,11],text:`One footstep on the gravel and she is a story you tell instead.`,quirk:`wary`},{id:`root`,name:`The Rootkeeper`,species:`brook`,inches:[9.5,11.5],text:`He never goes more than two feet from the roots, hooked or not.`,quirk:`cover`}],place:{fir:.35,broad:2.2,fern:3,dry:0,grass:.5,leaf:[.55,.9,.5],turf:[.5,.86,.46],stone:[.66,.78,.6],water:`#1d3b26`,clear:1,warm:-.3,relief:`forest`},need:{text:`Land 10 trout`,trout:10}},creek:{id:`creek`,name:`Mirror Creek`,where:`South-central Idaho`,text:`Spring water: slow, clear and full of weed. The trout are large, and so is their opinion of your fly.`,asks:`Tiny flies, a perfect drift, and nobody seeing you make it.`,gift:`trico`,shape:{width:1.12,depth:1.05,speed:.72,rocks:.25,bend:1.2},wood:.06,weed:.6,sight:1.25,fussy:.16,picky:.85,small:.7,species:[[`rainbow`,.6],[`brown`,.4]],inches:[12,19],kinds:[`flat`,`flat`,`bend`,`riffle`,`flat`],temp:[52,64],hatches:[[`trico`,`trico`,`midge`],[`emerger`,`dun`,`emerger`],[`beetle`,`nymph`,`hopper`],[`emerger`,`dun`,`caddis`]],olds:[{id:`prof`,name:`The Professor`,species:`rainbow`,inches:[22,25],text:`He will read your fly slowly, and mark it.`,quirk:`once`},{id:`anna`,name:`Quiet Anna`,species:`rainbow`,inches:[22,25],text:`The herons walk around her pool.`,quirk:`wary`},{id:`lodger`,name:`The Lodger`,species:`brown`,inches:[23,27],text:`He keeps to his room under the bank all day. He comes down for supper.`,quirk:`dusk`}],place:{fir:0,broad:.12,fern:0,dry:.65,grass:2,leaf:[1,1.02,.8],turf:[1.5,1.26,.62],stone:[1.04,.98,.84],water:`#2b7d76`,clear:.82,warm:.4,relief:`plain`},need:{text:`Land 12 trout and meet an old fish`,trout:12,olds:1}}},A=Object.keys(k),j={...k.freestone,shape:{width:1,depth:1,speed:1,rocks:1,bend:1},wood:0,sight:1,species:[[`brown`,1]],picky:0},M=[[`Early`,0],[`Late morning`,600],[`Afternoon`,810],[`Evening`,1050]],N=e=>e>=M[3][1]?3:e>=M[2][1]?2:+(e>=M[1][1]);function P(e,t,n,r){let i={overcast:.6,bright:1,runoff:.45,low:1.12}[t],a=T((n-480)/510),o=T((n-1020)/240);return e.temp[0]+(e.temp[1]-e.temp[0])*i*(Math.sin(a*Math.PI/2)**1.5-o*.45)-r*.7}var t=()=>({v:1,days:0,trout:0,inches:0,lost:0,flies:[...p],skills:{},life:{},olds:{},waters:{},aims:[]}),ee=(e,t)=>(e.skills[t]??0)>=3,te=e=>Object.keys(_).filter(t=>ee(e,t)),ne=(e,t)=>{let n=k[t].need;return e.trout>=(n.trout??0)&&Object.keys(e.olds).length>=(n.olds??0)},re=e=>({flies:Math.min(7,3+Math.floor(e.trout/8)),skills:Math.min(4,1+Object.keys(e.olds).length+ +(e.trout>=20))}),ie={dry:{text:`Land a trout on a floating fly`,done:e=>d[e.fly].level===`surface`},three:{text:`Land three trout from one stretch`,done:e=>e.nth>=3},mend:{text:`Mend the line, and land the fish that eats`,done:e=>e.mended},rock:{text:`Land one from in front of a rock, not behind it`,done:e=>e.where===`In front of the rock`},nymph:{text:`Land one on a fly that sinks`,done:e=>d[e.fly].level===`under`},evening:{text:`Land one after six in the evening`,done:e=>e.minutes>=1080},five:{text:`Land five trout in a day`,done:(e,t)=>t.length>=5},far:{text:`Land one from more than 30 feet away`,done:e=>e.dist>30},alone:{text:`Land one with the guide switched off`,done:e=>!e.helped},swing:{text:`Make one chase: land it on a swung Woolly Bugger`,done:e=>e.fly===`bugger`},kept:{text:`Land four trout, and lose no flies all day`,done:(e,t,n)=>t.length>=4&&n===0,dayEnd:!0}},ae=(e,t)=>{let n=f.filter(t=>!e.flies.includes(t));return n.length?n[t%Math.min(3,n.length)]:null};function I(e,t,n){if(e.aims.includes(t))return[];e.aims.push(t);let r=ae(e,n),i=[{kind:`aim`,id:t,text:`Today's aim, done`}];return r&&(e.flies.push(r),i.push({kind:`fly`,id:r,text:`The ${d[r].name} is yours to tie`})),i}var oe=[`menu`,`habit`,`lie`],se=1230,L={travel:40,cast:6,study:15,fly:6,land:10,bench:30,elder:15,flick:2,fetch:12,snap:4,scrounge:30,rest:20,revive:20},R=(e,t)=>`${e}:${t}`,ce=(e,t)=>d[t].sizes.reduce((n,r)=>n+(e.box[R(t,r)]??0),0),le=e=>f.filter(t=>ce(e,t)>0),ue=e=>k[e.water],de=e=>ue(e).picky>.5;function fe(e,t,n){let r=d[t].sizes;if(!(de(e)&&r.length>1))e.box[R(t,r[0])]=(e.box[R(t,r[0])]??0)+n;else for(let i=0;i<n;i++){let n=r[(i+1)%r.length];e.box[R(t,n)]=(e.box[R(t,n)]??0)+1}}function pe(e,t,n){e.tied=t,e.size=n??d[t].sizes.find(n=>e.box[R(t,n)]>0)??d[t].sizes[0]}function me(e){let t=R(e.tied,e.size);if(e.box[t]=Math.max(0,(e.box[t]??0)-1),e.lost++,e.box[t]>0)return`same`;if(ce(e,e.tied))return pe(e,e.tied),`other`;let n=le(e);return n.length?(pe(e,ge(e,n)),`other`):`last`}var he=(e,t)=>[...e].sort((e,n)=>t(n)-t(e))[0];function ge(e,t=le(e),n=e.at?e.nodes[e.at]:null){let r=m[ve(e,n)],i=ye(e,n);return he(t,t=>Math.max(...d[t].sizes.filter(n=>e.box[R(t,n)]>0||!ce(e,t)).map(n=>h(t,n,r,i,ue(e).picky))))}var _e=(e,t,n=e.at?e.nodes[e.at]:null)=>{let r=m[ve(e,n)],i=ye(e,n),a=d[t].sizes.filter(n=>e.box[R(t,n)]>0);return(a.length?a:d[t].sizes).slice().sort((n,a)=>h(t,a,r,i,ue(e).picky)-h(t,n,r,i,ue(e).picky))[0]},ve=(e,t)=>t?.hatch??e.hatches[N(e.minutes)],ye=(e,t)=>m[ve(e,t)].sizes[+!!e.small[t?.hatch?4:N(e.minutes)]];function z(e,t=`canyon`,n={flies:[`adams`,`caddis`,`pheasant`],skills:[]},r){let i=x(e),a=k[t],o=!r?.days||r.days===1&&r.trout<3,s=o?`overcast`:C(i,Object.keys(g)),c={},l=(e,t)=>`${e}-${t}`,u=(e,t)=>c[l(e,t)]??={id:l(e,t),row:e,col:t,kind:e===6?`boss`:e===5?`bench`:e===0?o?`riffle`:C(i,a.kinds):e===3?C(i,[`bench`,`elder`,`find`,`elder`,`find`]):e===2&&i()<.2?`elder`:(e===1||e===4)&&!o&&i()<.22?`find`:C(i,a.kinds),seed:Math.floor(i()*1e9),next:[],prize:e===0&&o?`flies`:C(i,[`skill`,`word`,`flies`,`skill`,`word`]),big:e>0&&e<5&&i()<.22},d=(e,t,n)=>Object.values(c).some(r=>r.row===e&&r.next.some(e=>{let i=c[e].col;return r.col<t&&i>n||r.col>t&&i<n}));for(let e of w(i,[0,1,2,3]).slice(0,3)){let t=e;for(let e=0;e<6;e++){let n=u(e,t),r=e>=4?1.5:Math.max(0,Math.min(3,t+C(i,[-1,0,1])));r!==1.5&&d(e,t,r)&&(r=t);let a=u(e+1,r);n.next.includes(a.id)||n.next.push(a.id),t=r}}for(let e=0;e<5;e++){let t=Object.values(c).filter(t=>t.row===e&&!(o&&e===0)).sort((e,t)=>e.col-t.col);t.forEach((e,n)=>{let r=t[n-1];r&&r.prize===e.prize&&(e.prize=C(i,[`skill`,`word`,`flies`].filter(e=>e!==r.prize))),r&&r.kind===e.kind&&be(e)?e.kind=C(i,[...a.kinds,e.kind].filter(e=>e!==r.kind).concat(a.kinds.every(e=>e===r.kind)?[e.kind]:[])):r&&r.kind===e.kind&&(e.kind=C(i,[`bench`,`elder`,`find`].filter(e=>e!==r.kind)))})}let f=a.olds.filter(e=>!r?.olds[e.id]),p=C(i,f.length?f:a.olds),m=p.quirk===`dusk`?C(i,a.hatches[3]):C(i,[...a.hatches[2],...a.hatches[3]]),h={v:3,seed:e,water:t,sky:s,hatches:function(e,t,n){let r=x(n+77);return e.hatches.map((n,i)=>{let a=t===`runoff`&&e.weed===0?i<2?[`worm`,`worm`]:[`nymph`]:t===`overcast`?i?[`dun`,`emerger`]:[]:t===`bright`&&i===2?[`beetle`]:[];return C(r,[...n,...a])})}(a,s,e),small:[0,1,2,3,4].map(()=>i()<a.small),nodes:c,at:null,path:[],minutes:420,box:{},tied:`adams`,size:14,skills:[...n.skills],caught:[],old:{...p,long:Math.round(S(i,p.inches[0],p.inches[1])*2)/2},menu:m,words:[],lost:0,aim:r?function(e,t){let n=Object.keys(ie).filter(t=>!e.aims.includes(t)&&(t!==`swing`||e.flies.includes(`bugger`)));return n.length?n[e.days<2?0:t%Math.min(3,n.length)]:null}(r,e):null,aimDone:!1,gains:[],omen:{},kept:[],first:o,hat:!0,over:null};Object.values(c).find(e=>e.kind===`boss`).hatch=m,o&&(h.hatches=[`dun`,`dun`,`beetle`,`caddis`]);for(let e of n.flies)fe(h,e,3);return pe(h,o&&ce(h,`adams`)?`adams`:ge(h)),h}var be=e=>e.kind!==`bench`&&e.kind!==`elder`&&e.kind!==`find`,xe=e=>e.at===null?Object.values(e.nodes).filter(e=>e.row===0):e.nodes[e.at].next.map(t=>e.nodes[t]),Se=e=>Object.values(e.nodes).find(e=>e.kind===`boss`),B=(e,t)=>{e.minutes+=t,e.minutes>=1230&&!e.over&&(e.over=`dark`)},Ce=e=>e.row/6,V=e=>{let t=Math.floor(e/60),n=Math.floor(e%60);return`${(t+11)%12+1}:${String(n).padStart(2,`0`)} ${t<12?`am`:`pm`}`};function H(e,t){return w(x(t+3),v.filter(t=>!e.skills.includes(t))).slice(0,3)}function we(e,t,n=!1){let r=x(t+11),i=n?e.menu:C(r,[e.menu,e.hatches[Math.min(3,N(e.minutes)+1)]]),a=he(f.filter(e=>e!==`bugger`),e=>m[i].match[e]??0);return w(r,[a,...w(r,f.filter(t=>t!==a&&ce(e,t)<2&&(t!==`trico`||e.water===`creek`)&&(t!==`worm`||e.sky===`runoff`)))].slice(0,3))}var Te=e=>oe.find(t=>!e.words.includes(t))??null;function Ee(e){let t=Te(e);return t&&e.words.push(t),t}var et=(e,t)=>t.prize===`word`&&!Te(e)?`skill`:t.prize===`skill`&&!H(e,t.seed).length?`flies`:t.prize,tt={once:`He forgives one mistake, not two. A second refusal and he is done for the day.`,cover:`Hooked, the first thing he does is run for the wood. Lean him away at once.`,dusk:`He does not feed before half past six. Anything you show him earlier, he ignores.`,wary:`He feels you coming from twice as far as other trout. Stay well behind and go slowly.`},nt=(e,t)=>/^(Old Mercy|Magdalena|Old Lace|Quiet Anna)$/.test(t.name)?e.replace(/\bHe\b/g,`She`).replace(/\bhe\b/g,`she`).replace(/\bhim\b/g,`her`).replace(/\bhis\b/g,`her`):e,rt=e=>e.replace(/^The /,`the `),it=(e,t)=>t===`menu`?`What ${rt(e.old.name)} eats: ${m[e.menu].insect.toLowerCase()}. ${m[e.menu].clue}`:nt(t===`habit`?tt[e.old.quirk]:`You know which lie is his. It will be marked when you get there, even with the guide off.`,e.old),at=1110,ot=1e3,st=1001,ct=1002,lt=1003,ut=1004,dt=1005,ft=1006,pt=1007,mt=1008,ht=1009,gt=1010,_t=1011,vt=1012,yt=1013,bt=1014,xt=1015,St=1016,Ct=1017,wt=1018,Tt=1020,Et=35902,en=35899,tn=1021,nn=1022,rn=1023,an=1026,on=1027,sn=1028,cn=1029,ln=1030,un=1031,dn=1033,fn=33776,pn=33777,mn=33778,hn=33779,gn=35840,_n=35841,vn=35842,yn=35843,bn=36196,xn=37492,Sn=37496,Cn=37488,wn=37489,Tn=37490,En=37491,er=37808,tr=37809,nr=37810,rr=37811,ir=37812,ar=37813,or=37814,sr=37815,cr=37816,lr=37817,ur=37818,dr=37819,fr=37820,pr=37821,mr=36492,hr=36494,gr=36495,_r=36283,vr=36284,yr=36285,br=36286,xr=2300,Sr=2301,Cr=2302,wr=2303,Tr=2400,Er=2401,ei=2402,ti=3200,ni=`srgb`,ri=`srgb-linear`,ii=`linear`,ai=`srgb`,oi=7680,si=7681,ci=35044,li=35048,ui=`300 es`,di=2e3;function fi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pi={};function mi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function hi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=hi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=hi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gi(...e){let t=e.join(` `);t in pi||(pi[t]=!0,U(...e))}var _i={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bi=Math.PI/180,xi=180/Math.PI;function Si(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yi[e&255]+yi[e>>8&255]+yi[e>>16&255]+yi[e>>24&255]+`-`+yi[t&255]+yi[t>>8&255]+`-`+yi[t>>16&15|64]+yi[t>>24&255]+`-`+yi[n&63|128]+yi[n>>8&255]+`-`+yi[n>>16&255]+yi[n>>24&255]+yi[r&255]+yi[r>>8&255]+yi[r>>16&255]+yi[r>>24&255]).toLowerCase()}function Ci(e,t,n){return Math.max(t,Math.min(n,e))}function wi(e,t,n){return(1-n)*e+n*t}function Ti(e){return 2**Math.floor(Math.log2(e))}function Ei(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var ea=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ci(this.x,e.x,t.x),this.y=Ci(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ci(this.x,e,t),this.y=Ci(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ta=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ci(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ra.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ra.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ci(this.x,e.x,t.x),this.y=Ci(this.y,e.y,t.y),this.z=Ci(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ci(this.x,e,t),this.y=Ci(this.y,e,t),this.z=Ci(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new G,ra=new ta,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ia.makeScale(e,t)),this}rotate(e){return gi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ia.makeRotation(-e)),this}translate(e,t){return gi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ia=new K,aa=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oa=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),sa=function(){let e={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ca(e.r),e.g=ca(e.g),e.b=ca(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=la(e.r),e.g=la(e.g),e.b=la(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ii:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ri]:{primaries:t,whitePoint:r,transfer:ii,toXYZ:aa,fromXYZ:oa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:r,transfer:ai,toXYZ:aa,fromXYZ:oa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),e}();function ca(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function la(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ua,da=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ua===void 0&&(ua=fi(`canvas`)),ua.width=e.width,ua.height=e.height;let t=ua.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ua}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ca(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ca(t[e]/255)*255):t[e]=ca(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fa=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ma(r[t].image)):e.push(ma(r[t]))}else e=ma(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ma(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?da.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ha=0,ga=new G,_a=class e extends vi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=st,i=st,a=ft,o=mt,s=rn,c=ht,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=Si(),this.name=``,this.source=new pa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ea(0,0),this.repeat=new ea(1,1),this.center=new ea(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ot:e.x-=Math.floor(e.x);break;case st:e.x=e.x<0?0:1;break;case ct:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ot:e.y-=Math.floor(e.y);break;case st:e.y=e.y<0?0:1;break;case ct:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_a.DEFAULT_IMAGE=null,_a.DEFAULT_MAPPING=300,_a.DEFAULT_ANISOTROPY=1;var va=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ci(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ci(this.x,e.x,t.x),this.y=Ci(this.y,e.y,t.y),this.z=Ci(this.z,e.z,t.z),this.w=Ci(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ci(this.x,e,t),this.y=Ci(this.y,e,t),this.z=Ci(this.z,e,t),this.w=Ci(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new va(0,0,e,t),this.scissorTest=!1,this.viewport=new va(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _a({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ba=class extends ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xa=class extends _a{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=st,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n=class extends _a{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=st,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ca=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wa.setFromMatrixColumn(e,0).length(),i=1/wa.setFromMatrixColumn(e,1).length(),a=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ea,e,eo)}lookAt(e,t,n){let r=this.elements;return ro.subVectors(e,t),ro.lengthSq()===0&&(ro.z=1),ro.normalize(),to.crossVectors(n,ro),to.lengthSq()===0&&(Math.abs(n.z)===1?ro.x+=1e-4:ro.z+=1e-4,ro.normalize(),to.crossVectors(n,ro)),to.normalize(),no.crossVectors(ro,to),r[0]=to.x,r[4]=no.x,r[8]=ro.x,r[1]=to.y,r[5]=no.y,r[9]=ro.y,r[2]=to.z,r[6]=no.z,r[10]=ro.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wa.set(r[0],r[1],r[2]).length(),o=wa.set(r[4],r[5],r[6]).length(),s=wa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ta.copy(this);let c=1/a,l=1/o,u=1/s;return Ta.elements[0]*=c,Ta.elements[1]*=c,Ta.elements[2]*=c,Ta.elements[4]*=l,Ta.elements[5]*=l,Ta.elements[6]*=l,Ta.elements[8]*=u,Ta.elements[9]*=u,Ta.elements[10]*=u,t.setFromRotationMatrix(Ta),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=di,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=di,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wa=new G,Ta=new Ca,Ea=new G(0,0,0),eo=new G(1,1,1),to=new G,no=new G,ro=new G,io=new Ca,ao=new ta,oo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ci(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ci(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ci(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ci(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ci(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ci(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return io.makeRotationFromQuaternion(e),this.setFromRotationMatrix(io,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ao.setFromEuler(this),this.setFromQuaternion(ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oo.DEFAULT_ORDER=`XYZ`;var so=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},co=0,lo=new G,uo=new ta,fo=new Ca,po=new G,mo=new G,ho=new G,go=new ta,_o=new G(1,0,0),vo=new G(0,1,0),yo=new G(0,0,1),bo={type:`added`},xo={type:`removed`},So={type:`childadded`,child:null},Co={type:`childremoved`,child:null},wo=!0,To=!0,Eo=class e extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=Si(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new oo,r=new ta,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ca},normalMatrix:{value:new K}}),this.matrix=new Ca,this.matrixWorld=new Ca,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(_o,e)}rotateY(e){return this.rotateOnAxis(vo,e)}rotateZ(e){return this.rotateOnAxis(yo,e)}translateOnAxis(e,t){return lo.copy(e).applyQuaternion(this.quaternion),this.position.add(lo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_o,e)}translateY(e){return this.translateOnAxis(vo,e)}translateZ(e){return this.translateOnAxis(yo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fo.lookAt(mo,po,this.up):fo.lookAt(po,mo,this.up),this.quaternion.setFromRotationMatrix(fo),r&&(fo.extractRotation(r.matrixWorld),uo.setFromRotationMatrix(fo),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bo),So.child=e,this.dispatchEvent(So),So.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xo),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fo.multiply(e.parent.matrixWorld)),e.applyMatrix4(fo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bo),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,ho),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,go,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),To=e}};Eo.DEFAULT_UP=new G(0,1,0);var es=class extends Eo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ts={type:`move`},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ts)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new es;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},is={h:0,s:0,l:0},as={h:0,s:0,l:0};function os(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=sa.workingColorSpace){return this.r=e,this.g=t,this.b=n,sa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=sa.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=Ci(t,0,1),n=Ci(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=os(i,r,e+1/3),this.g=os(i,r,e),this.b=os(i,r,e-1/3)}return sa.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let n=rs[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return sa.workingToColorSpace(ss.copy(this),e),Math.round(Ci(ss.r*255,0,255))*65536+Math.round(Ci(ss.g*255,0,255))*256+Math.round(Ci(ss.b*255,0,255))}getHexString(e=ni){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sa.workingColorSpace){sa.workingToColorSpace(ss.copy(this),t);let n=ss.r,r=ss.g,i=ss.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=sa.workingColorSpace){return sa.workingToColorSpace(ss.copy(this),t),e.r=ss.r,e.g=ss.g,e.b=ss.b,e}getStyle(e=ni){sa.workingToColorSpace(ss.copy(this),e);let t=ss.r,n=ss.g,r=ss.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(as),is.s===0&&(is.h=as.h),as.s===0&&(as.h=is.h);let n=wi(is.h,as.h,t),r=wi(is.s,as.s,t),i=wi(is.l,as.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ss=new q;q.NAMES=rs;var cs=class extends Eo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ls=new G,us=new G,ds=new G,fs=new G,ps=new G,ms=new G,hs=new G,gs=new G,_s=new G,vs=new G,ys=new va,bs=new va,xs=new va,Ss=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ls.subVectors(e,t),r.cross(ls);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ls.subVectors(r,t),us.subVectors(n,t),ds.subVectors(e,t);let a=ls.dot(ls),o=ls.dot(us),s=ls.dot(ds),c=us.dot(us),l=us.dot(ds),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fs)!==null&&fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fs.x),s.addScaledVector(a,fs.y),s.addScaledVector(o,fs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ys.setScalar(0),bs.setScalar(0),xs.setScalar(0),ys.fromBufferAttribute(e,t),bs.fromBufferAttribute(e,n),xs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ys,i.x),a.addScaledVector(bs,i.y),a.addScaledVector(xs,i.z),a}static isFrontFacing(e,t,n,r){return ls.subVectors(n,t),us.subVectors(e,t),ls.cross(us).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ls.subVectors(this.c,this.b),us.subVectors(this.a,this.b),ls.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ps.subVectors(r,n),ms.subVectors(i,n),gs.subVectors(e,n);let s=ps.dot(gs),c=ms.dot(gs);if(s<=0&&c<=0)return t.copy(n);_s.subVectors(e,r);let l=ps.dot(_s),u=ms.dot(_s);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ps,a);vs.subVectors(e,i);let f=ps.dot(vs),p=ms.dot(vs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ms,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cs=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ts):Ts.fromBufferAttribute(r,t),Ts.applyMatrix4(e.matrixWorld),this.expandByPoint(Ts);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ts),Ts.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oc),sc.subVectors(this.max,oc),ec.subVectors(e.a,oc),tc.subVectors(e.b,oc),nc.subVectors(e.c,oc),!dc(uc,ec,tc,nc,sc)))return!1;rc.subVectors(tc,ec),ic.subVectors(nc,tc),ac.subVectors(ec,nc);let t=[0,-rc.z,rc.y,0,-ic.z,ic.y,0,-ac.z,ac.y,rc.z,0,-rc.x,ic.z,0,-ic.x,ac.z,0,-ac.x,-rc.y,rc.x,0,-ic.y,ic.x,0,-ac.y,ac.x,0];return dc(t,ec,tc,nc,sc)?(cc.crossVectors(rc,ic),t=[cc.x,cc.y,cc.z],dc(t,ec,tc,nc,sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new G,new G,new G,new G,new G,new G,new G,new G],Ts=new G,Es=new Cs,ec=new G,tc=new G,nc=new G,rc=new G,ic=new G,ac=new G,oc=new G,sc=new G,cc=new G,lc=new G,uc=[1,0,0,0,1,0,0,0,1];function dc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lc.fromArray(e,a);let o=i.x*Math.abs(lc.x)+i.y*Math.abs(lc.y)+i.z*Math.abs(lc.z),s=t.dot(lc),c=n.dot(lc),l=r.dot(lc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fc=new G,pc=new ea,mc=0,hc=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ci,this.updateRanges=[],this.gpuType=xt,this.version=0,this._normalizationScale=e===void 0?void 0:Ei(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix4(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyNormalMatrix(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.transformDirection(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ei(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ei(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},gc=class extends hc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_c=class extends hc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vc=class extends hc{constructor(e,t,n){super(new Float32Array(e),t,n)}},yc=new Cs,bc=new G,xc=new G,Sc=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bc.subVectors(e,this.center);let t=bc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bc.copy(e.center).add(xc)),this.expandByPoint(bc.copy(e.center).sub(xc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cc=0,wc=new Ca,Tc=new Eo,Ec=new G,el=new Cs,tl=new Cs,nl=new G,rl=new G,il=new G,al=class e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=Si(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_c:gc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wc.makeRotationFromQuaternion(e),this.applyMatrix4(wc),this}rotateX(e){return wc.makeRotationX(e),this.applyMatrix4(wc),this}rotateY(e){return wc.makeRotationY(e),this.applyMatrix4(wc),this}rotateZ(e){return wc.makeRotationZ(e),this.applyMatrix4(wc),this}translate(e,t,n){return wc.makeTranslation(e,t,n),this.applyMatrix4(wc),this}scale(e,t,n){return wc.makeScale(e,t,n),this.applyMatrix4(wc),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ec).negate(),this.translate(Ec.x,Ec.y,Ec.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];el.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,el.min),il.addVectors(this.boundingBox.max,el.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(el.min),this.boundingBox.expandByPoint(el.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(el.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tl.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(el.min,tl.min),il.addVectors(el.max,tl.max),el.expandByPoint(rl),el.expandByPoint(il)):(el.expandByPoint(tl.min),el.expandByPoint(tl.max))}el.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nl.fromBufferAttribute(a,t),o&&(Ec.fromBufferAttribute(e,t),nl.add(Ec)),r=Math.max(r,n.distanceToSquared(nl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new ea,p=new ea,m=new ea,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nl.fromBufferAttribute(e,t),nl.normalize(),e.setXYZ(t,nl.x,nl.y,nl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hc(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ol=new G,sl=new G,cl=new K,ll=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ol.subVectors(n,t).cross(sl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ol),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cl.getNormalMatrix(e),r=this.coplanarPoint(ol).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ul=0,dl=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ul++}),this.uuid=Si(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ll().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ea().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ea().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fl=new G,pl=new G,ml=new G,hl=new G,r=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fl.copy(this.origin).addScaledVector(this.direction,t),fl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pl.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(pl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=hl.dot(this.direction),s=-hl.dot(ml),c=hl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pl).addScaledVector(ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;fl.subVectors(e.center,this.origin);let n=fl.dot(this.direction),r=fl.dot(fl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,I=M-F*N,oe=ae*ie-I*re,se=te*I-ne*ae,L=re*ne-ie*te;if(r){if(oe<0||se<0||L<0)return null}else if((oe<0||se<0||L<0)&&(oe>0||se>0||L>0))return null;let R=oe+se+L;if(R===0)return null;let ce=ee*(oe*D+se*A+L*N);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends dl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vl=new Ca,yl=new r,bl=new Sc,xl=new G,Sl=new G,Cl=new G,wl=new G,Tl=new G,El=new G,eu=new G,tu=new ea,nu=new ea,ru=new ea,iu=new va,au=new va,ou=new G,su=new G,cu=class extends Eo{constructor(e=new al,t=new _l){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){au.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(iu.fromBufferAttribute(a[e],t),o?au.addScaledVector(iu,r):au.addScaledVector(iu.sub(n),r))}n.add(au)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(i),yl.copy(e.ray).recast(e.near),bl.containsPoint(yl.origin)===!1&&(yl.intersectSphere(bl,xl)===null||yl.origin.distanceToSquared(xl)>(e.far-e.near)**2)||(vl.copy(i).invert(),yl.copy(e.ray).applyMatrix4(vl),(n.boundingBox===null||yl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=lu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=lu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=lu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=lu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Sl),e.getVertexAttribute(`position`,c,Cl),e.getVertexAttribute(`position`,l,wl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;su.copy(s),su.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(su);return c<n.near||c>n.far?null:{distance:c,point:su.clone(),object:e}}(e,t,n,r,Sl,Cl,wl,ou);if(u){let t=new G;Ss.getBarycoord(ou,Sl,Cl,wl,t),i&&(e.getVertexAttribute(`uv`,s,tu),e.getVertexAttribute(`uv`,c,nu),e.getVertexAttribute(`uv`,l,ru),u.uv=new ea().addScaledVector(tu,t.x).addScaledVector(nu,t.y).addScaledVector(ru,t.z)),a&&(e.getVertexAttribute(`uv1`,s,tu),e.getVertexAttribute(`uv1`,c,nu),e.getVertexAttribute(`uv1`,l,ru),u.uv1=new ea().addScaledVector(tu,t.x).addScaledVector(nu,t.y).addScaledVector(ru,t.z)),o&&(e.getVertexAttribute(`normal`,s,Tl),e.getVertexAttribute(`normal`,c,El),e.getVertexAttribute(`normal`,l,eu),u.normal=new G().addScaledVector(Tl,t.x).addScaledVector(El,t.y).addScaledVector(eu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Ss.getNormal(Sl,Cl,wl,n.normal),u.face=n,u.barycoord=t}return u}var uu=class extends _a{constructor(e=null,t=1,n=1,r,i,a,o,s,c=lt,l=lt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=class extends hc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fu=new Ca,pu=new Ca,mu=[],hu=new Cs,gu=new Ca,_u=new cu,vu=new Sc,yu=class extends cu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fu),hu.copy(e.boundingBox).applyMatrix4(fu),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fu),vu.copy(e.boundingSphere).applyMatrix4(fu),this.boundingSphere.union(vu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_u.geometry=this.geometry,_u.material=this.material,_u.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(n),e.ray.intersectsSphere(vu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fu),pu.multiplyMatrices(n,fu),_u.matrixWorld=pu,_u.raycast(e,mu);for(let e=0,n=mu.length;e<n;e++){let n=mu[e];n.instanceId=i,n.object=this,t.push(n)}mu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(r*this.count),r,this.count,sn,xt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bu=new Sc,xu=new ea(.5,.5),Su=new G,Cu=class{constructor(e=new ll,t=new ll,n=new ll,r=new ll,i=new ll,a=new ll){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bu)}intersectsSprite(e){return bu.center.set(0,0,0),bu.radius=.7071067811865476+xu.distanceTo(e.center),bu.applyMatrix4(e.matrixWorld),this.intersectsSphere(bu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Su.x=r.normal.x>0?e.max.x:e.min.x,Su.y=r.normal.y>0?e.max.y:e.min.y,Su.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Su)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new Ca,Tu=class e{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cu),n[e].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Eu=class extends _a{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ed=class extends _a{constructor(e,t,n=bt,r,i,a,o=lt,s=lt,c,l=an,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},td=class extends ed{constructor(e,t=bt,n=301,r,i,a=lt,o=lt,s,c=an){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nd=class extends _a{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rd=class e extends al{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vc(c,3)),this.setAttribute(`normal`,new vc(l,3)),this.setAttribute(`uv`,new vc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},id=class e extends al{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vc(p,3)),this.setAttribute(`normal`,new vc(m,3)),this.setAttribute(`uv`,new vc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ad(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sd(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function od(e){let t={};for(let n=0;n<e.length;n++){let r=ad(e[n]);for(let e in r)t[e]=r[e]}return t}function sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:sa.workingColorSpace}var ld={clone:ad,merge:od},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fd=class extends dl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ad(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ea().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new va().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ca().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends fd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},md=class extends dl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ti,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hd=class extends dl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _d(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},yd=class extends vd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tr,endingEnd:Tr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Er:i=e,o=2*t-n;break;case ei:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Er:a=e,s=2*n-t;break;case ei:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bd=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xd=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sd=class extends vd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Td(n,t,g,y,r);i[p]=Cd(x,o,_,b,m)}return i}};function Cd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Td(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ed=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gd(t,this.TimeBufferType),this.values=gd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gd(e.times,Array),values:gd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_d(e.settings)&&(n.settings={inTangents:gd(e.settings.inTangents,Array),outTangents:gd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break;case wr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return wr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_d(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_d(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Cr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_d(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ed.prototype.ValueTypeName=``,Ed.prototype.TimeBufferType=Float32Array,Ed.prototype.ValueBufferType=Float32Array,Ed.prototype.DefaultInterpolation=Sr;var nf=class extends Ed{constructor(e,t,n){super(e,t,n)}};nf.prototype.ValueTypeName=`bool`,nf.prototype.ValueBufferType=Array,nf.prototype.DefaultInterpolation=xr,nf.prototype.InterpolantFactoryMethodLinear=void 0,nf.prototype.InterpolantFactoryMethodSmooth=void 0;var rf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`color`;var af=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`number`;var of=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ta.slerpFlat(i,0,a,c-o,a,c,s);return i}},sf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new of(this.times,this.values,this.getValueSize(),e)}};sf.prototype.ValueTypeName=`quaternion`,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends Ed{constructor(e,t,n){super(e,t,n)}};cf.prototype.ValueTypeName=`string`,cf.prototype.ValueBufferType=Array,cf.prototype.DefaultInterpolation=xr,cf.prototype.InterpolantFactoryMethodLinear=void 0,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`vector`;var uf=new G,df=new ta,ff=new G,pf=class extends Eo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ca,this.projectionMatrix=new Ca,this.projectionMatrixInverse=new Ca,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mf=new G,hf=new ea,gf=new ea,_f=class extends pf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xi*2*Math.atan(Math.tan(bi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mf.x,mf.y).multiplyScalar(-e/mf.z),mf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mf.x,mf.y).multiplyScalar(-e/mf.z)}getViewSize(e,t){return this.getViewBounds(e,hf,gf),t.subVectors(gf,hf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vf=class extends pf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yf=class extends al{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bf=-90,xf=1,Sf=class extends Eo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _f(bf,xf,e,t);r.layers=this.layers,this.add(r);let i=new _f(bf,xf,e,t);i.layers=this.layers,this.add(i);let a=new _f(bf,xf,e,t);a.layers=this.layers,this.add(a);let o=new _f(bf,xf,e,t);o.layers=this.layers,this.add(o);let s=new _f(bf,xf,e,t);s.layers=this.layers,this.add(s);let c=new _f(bf,xf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cf=class extends _f{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tf=`[^\\[\\]\\.:\\/]`,Ef=`((?:WC+[\\/:])*)`.replace(`WC`,Tf),ep=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tf),tp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tf),np=RegExp(`^`+Ef+`([^\\[\\]:\\/]+)?`+ep+tp+`$`),rp=[`material`,`materials`,`bones`,`map`],ip=[`__proto__`,`constructor`,`prototype`],ap=class{constructor(e,t,n){let r=n||op.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},op=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wf,``)}static parseTrackName(e){let t=np.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ip.includes(r)||ip.includes(n.objectIndex)||ip.includes(i)||ip.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};op.Composite=ap,op.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},op.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},op.prototype.GetterByBindingType=[op.prototype._getValue_direct,op.prototype._getValue_array,op.prototype._getValue_arrayElement,op.prototype._getValue_toArray],op.prototype.SetterByBindingTypeAndVersioning=[[op.prototype._setValue_direct,op.prototype._setValue_direct_setNeedsUpdate,op.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[op.prototype._setValue_array,op.prototype._setValue_array_setNeedsUpdate,op.prototype._setValue_array_setMatrixWorldNeedsUpdate],[op.prototype._setValue_arrayElement,op.prototype._setValue_arrayElement_setNeedsUpdate,op.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[op.prototype._setValue_fromArray,op.prototype._setValue_fromArray_setNeedsUpdate,op.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var sp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),cp=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&U(`DataUtils.toHalfFloat(): Value out of range.`),e=Ci(e,-65504,65504),sp.floatView[0]=e;let t=sp.uint32View[0],n=t>>23&511;return sp.baseTable[n]+((t&8388607)>>sp.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return sp.uint32View[0]=sp.mantissaTable[sp.offsetTable[t]+(e&1023)]+sp.exponentTable[t],sp.floatView[0]}(e)}};function lp(e,t,n,r){let i=function(e){switch(e){case ht:case gt:return{byteLength:1,components:1};case vt:case _t:case St:return{byteLength:2,components:1};case Ct:case wt:return{byteLength:2,components:4};case bt:case yt:case xt:return{byteLength:4,components:1};case Et:case en:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case tn:return e*t;case sn:case cn:return e*t/i.components*i.byteLength;case ln:case un:return e*t*2/i.components*i.byteLength;case nn:return e*t*3/i.components*i.byteLength;case rn:case dn:return e*t*4/i.components*i.byteLength;case fn:case pn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mn:case hn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _n:case yn:return Math.max(e,16)*Math.max(t,8)/4;case gn:case vn:return Math.max(e,8)*Math.max(t,8)/2;case bn:case xn:case Cn:case wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sn:case Tn:case En:case er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ar:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case or:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ur:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mr:case hr:case gr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _r:case vr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yr:case br:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function up(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},fp=class extends ba{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rd(5,5,5),i=new fd({name:`CubemapFromEquirect`,uniforms:ad(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ft),new Sf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sf(1,10,null),this._boxMesh=new cu(new rd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mp(e,t,n){return new fp(e,{minFilter:mt,generateMipmaps:t,type:St,colorSpace:ri,depthBuffer:n})}function hp(e,t,n){return new fd({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gp(e){return hp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _p(e){return hp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vp=256,yp=256,bp=512,xp=class{constructor(e){this._cubeMapGenerator=new pp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ti(6/i),16),vp),o=Math.min(2*a,yp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mp(a,!1,!1),n.texture.minFilter=ft);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ti(n),yp),bp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new ea(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new ea(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Sp={basic:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:od([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:od([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:od([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:od([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:od([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:od([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:od([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:od([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:od([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:od([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Sp.physical={uniforms:od([Sp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new ea(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new ea},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new ea},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Cp={r:0,b:0,g:0},wp=new Ca,Tp=new K;Tp.set(-1,0,0,0,1,0,0,0,1);function Ep(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Cp,cd(e)),n.buffers.color.setClear(Cp.r,Cp.g,Cp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new cu(new rd(1,1,1),new fd({name:`BackgroundCubeMaterial`,uniforms:ad(Sp.backgroundCube.uniforms),vertexShader:Sp.backgroundCube.vertexShader,fragmentShader:Sp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tp),l.material.toneMapped=sa.getTransfer(i.colorSpace)!==ai,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cu(new id(2,2),new fd({name:`BackgroundMaterial`,uniforms:ad(Sp.background.uniforms),vertexShader:Sp.background.vertexShader,fragmentShader:Sp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=sa.getTransfer(i.colorSpace)!==ai,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function tm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ll,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var im=256,am=3,om=20,sm=256,cm=16,lm=3,um=new G,dm=new q,fm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=um}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dm));let h=new Sf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,Ti(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mp(e,!1,!1),n=Math.log2(e)-am;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=hp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${om}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function pm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_c:gc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _m(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function vm(e,t,n){let r=new WeakMap,i=new va;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xa(h,p,m,u);g.type=xt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new ea(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ym(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var bm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xm(e,t,n,r,i,a){let o=new ba(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new al;u.setAttribute(`position`,new vc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vc([0,2,0,0,2,0],2));let d=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new cu(u,d),p=new vf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ba(t,n,{type:St,depthBuffer:!1,stencilBuffer:!1}),c=new ba(t,n,{type:St,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ed(t,n),a===!0&&(l.format=on,l.type=Tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},sa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sm=new _a,Cm=new ed(1,1),wm=new td(1),Tm=new xa,Em=new n,eh=new Eu,th=[],nh=[],rh=new Float32Array(16),ih=new Float32Array(9),ah=new Float32Array(4);function oh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=th[i];if(a===void 0&&(a=new Float32Array(i),th[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ch(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lh(e,t){let n=nh[t];n===void 0&&(n=new Int32Array(t),nh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function uh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sh(n,t))return;e.uniform2fv(this.addr,t),ch(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sh(n,t))return;e.uniform3fv(this.addr,t),ch(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sh(n,t))return;e.uniform4fv(this.addr,t),ch(n,t)}}function mh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ch(n,t)}else{if(sh(n,r))return;ah.set(r),e.uniformMatrix2fv(this.addr,!1,ah),ch(n,r)}}function hh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ch(n,t)}else{if(sh(n,r))return;ih.set(r),e.uniformMatrix3fv(this.addr,!1,ih),ch(n,r)}}function gh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ch(n,t)}else{if(sh(n,r))return;rh.set(r),e.uniformMatrix4fv(this.addr,!1,rh),ch(n,r)}}function _h(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sh(n,t))return;e.uniform2iv(this.addr,t),ch(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sh(n,t))return;e.uniform3iv(this.addr,t),ch(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sh(n,t))return;e.uniform4iv(this.addr,t),ch(n,t)}}function xh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sh(n,t))return;e.uniform2uiv(this.addr,t),ch(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sh(n,t))return;e.uniform3uiv(this.addr,t),ch(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sh(n,t))return;e.uniform4uiv(this.addr,t),ch(n,t)}}function Th(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Th(Cm):Sm,n.setTexture2D(t||a,i)}function eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Em,i)}function tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Th(wm):eh,n.setTextureCube(t||a,i)}function ng(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tm,i)}function rg(e,t){e.uniform1fv(this.addr,t)}function ig(e,t){let n=oh(t,this.size,2);e.uniform2fv(this.addr,n)}function ag(e,t){let n=oh(t,this.size,3);e.uniform3fv(this.addr,n)}function og(e,t){let n=oh(t,this.size,4);e.uniform4fv(this.addr,n)}function sg(e,t){let n=oh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cg(e,t){let n=oh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lg(e,t){let n=oh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ug(e,t){e.uniform1iv(this.addr,t)}function dg(e,t){e.uniform2iv(this.addr,t)}function fg(e,t){e.uniform3iv(this.addr,t)}function pg(e,t){e.uniform4iv(this.addr,t)}function mg(e,t){e.uniform1uiv(this.addr,t)}function hg(e,t){e.uniform2uiv(this.addr,t)}function gg(e,t){e.uniform3uiv(this.addr,t)}function _g(e,t){e.uniform4uiv(this.addr,t)}function vg(e,t,n){let r=this.cache,i=t.length,a=lh(n,i),o;sh(r,a)||(e.uniform1iv(this.addr,a),ch(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Th(Cm):Sm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yg(e,t,n){let r=this.cache,i=t.length,a=lh(n,i);sh(r,a)||(e.uniform1iv(this.addr,a),ch(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Em,a[e])}function bg(e,t,n){let r=this.cache,i=t.length,a=lh(n,i),o;sh(r,a)||(e.uniform1iv(this.addr,a),ch(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Th(wm):eh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xg(e,t,n){let r=this.cache,i=t.length,a=lh(n,i);sh(r,a)||(e.uniform1iv(this.addr,a),ch(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tm,a[e])}var Sg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return uh;case 35664:return dh;case 35665:return fh;case 35666:return ph;case 35674:return mh;case 35675:return hh;case 35676:return gh;case 5124:case 35670:return _h;case 35667:case 35671:return vh;case 35668:case 35672:return yh;case 35669:case 35673:return bh;case 5125:return xh;case 36294:return Sh;case 36295:return Ch;case 36296:return wh;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}(t.type)}},Cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return rg;case 35664:return ig;case 35665:return ag;case 35666:return og;case 35674:return sg;case 35675:return cg;case 35676:return lg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return hg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return xg}}(t.type)}},wg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tg=/(\w+)(\])?(\[|\.)?/g;function Eg(e,t){e.seq.push(t),e.map[t.id]=t}function e_(e,t,n){let r=e.name,i=r.length;for(Tg.lastIndex=0;;){let a=Tg.exec(r),o=Tg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Eg(n,l===void 0?new Sg(s,e,t):new Cg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wg(s),Eg(n,e)),n=e}}}var t_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r_=37297,i_=0,a_=new K;function o_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c_=new G;function l_(e){return e!==``}function u_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function p_(e){return e.replace(f_,m_)}function m_(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p_(n)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g_(e){return e.replace(h_,__)}function __(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var y_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b_={302:`ENVMAP_MODE_REFRACTION`},x_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l_).join(`
`)).length>0&&(g+=`
`)):(h=[v_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l_).join(`
`),g=[v_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s_[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){sa._getMatrix(a_,sa.workingColorSpace,e);let t=`mat3( ${a_.elements.map(e=>e.toFixed(4))} )`;switch(sa.getTransfer(e)){case ii:return[t,`LinearTransferOETF`];case ai:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(sa.getLuminanceCoefficients(c_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c_.x.toFixed(4)}, ${c_.y.toFixed(4)}, ${c_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l_).join(`
`)),o=p_(o),o=u_(o,n),o=d_(o,n),s=p_(s),s=u_(s,n),s=d_(s,n),o=g_(o),s=g_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n_(i,i.VERTEX_SHADER,v),x=n_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o_(i,b,`vertex`),n=o_(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C_=0,w_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T_(e),t.set(e,n)),n}},T_=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function E_(e,t,n,r,i,a){let o=new so,s=new w_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,z=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,B=me&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,V=!!i.specularColorMap,H=!!i.specularIntensityMap,we=he&&!!i.transmissionMap,Te=he&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:sa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?at.length-1:null,envMapSize:ne?at[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:L,roughnessMap:R,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:z,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:B,specularMap:Ce,specularColorMap:V,specularIntensityMap:H,transmission:he,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:V&&p(i.specularColorMap.channel),specularIntensityMapUv:H&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||et),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&sa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&sa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sp[t];n=ld.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t1),r.length>1&&r.sort(t||n1),i.length>1&&i.sort(t||n1)}}}function i1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r1,e.set(t,[i])):n>=r.length?(i=new r1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var o1=0;function s1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c1(e){let t=new a1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ea};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ea,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Ca,o=new Ca;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l1(e){let t=new c1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l1(e),t.set(n,[a])):r>=i.length?(a=new l1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],m1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],h1=new Ca,g1=new G,_1=new G;function v1(e,t,n){let r=new Cu,i=new ea,a=new ea,o=new va,s=new md,c=new hd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ea},radius:{value:4}},vertexShader:d1,fragmentShader:f1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new al;m.setAttribute(`position`,new hc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new cu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ba(i.x,i.y,{format:ln,type:St,minFilter:ft,magFilter:ft,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ed(i.x,i.y,xt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=an,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=lt,d.map.depthTexture.magFilter=lt}else l.isPointLight?(d.map=new fp(i.x),d.map.depthTexture=new td(i.x,bt)):(d.map=new ba(i.x,i.y),d.map.depthTexture=new ed(i.x,i.y,bt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=an,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ft,d.map.depthTexture.magFilter=ft):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=lt,d.map.depthTexture.magFilter=lt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g1.setFromMatrixPosition(l.matrixWorld),e.position.copy(g1),_1.copy(e.position),_1.add(p1[t]),e.up.copy(m1[t]),e.lookAt(_1),e.updateMatrixWorld(),n.makeTranslation(-g1.x,-g1.y,-g1.z),h1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(h1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ba(i.x,i.y,{format:ln,type:St}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y1(e,t){let n=new function(){let t=!1,n=new va,r=null,i=new va(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_i[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new va().fromArray(F),ne=new va().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),ae(e.CULL_FACE),L(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:L,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ea,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):fi(`canvas`)}function v(e,t,n){let r=1,i=de(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ii:sa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=sa.getPrimaries(sa.workingColorSpace),r=o.colorSpace===``?null:sa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ue(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===on,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=de(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[ot]:e.REPEAT,[st]:e.CLAMP_TO_EDGE,[ct]:e.MIRRORED_REPEAT},ee={[lt]:e.NEAREST,[ut]:e.NEAREST_MIPMAP_NEAREST,[dt]:e.NEAREST_MIPMAP_LINEAR,[ft]:e.LINEAR,[pt]:e.LINEAR_MIPMAP_NEAREST,[mt]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=lt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ut:lt),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=sa.getPrimaries(sa.workingColorSpace),r=o.colorSpace===``?null:sa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ue(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===on,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=lp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=lp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=de(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=de(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let R=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function le(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ue(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function de(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&le(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&L(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(le(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(R.length=0,R.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&R.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,R))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=I,this.useMultisampledRTT=le,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function x1(e,t){return{convert:function(n,r=``){let i,a=sa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,w1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fd({vertexShader:S1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cu(new id(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T1=class extends vi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ea,C=null,w=null,T=new _f;T.viewport=new va;let E=new _f;E.viewport=new va;let D=[T,E],O=new Cf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?on:an,a=_.stencil?Tt:bt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ba(d.textureWidth,d.textureHeight,{format:rn,type:ht,depthTexture:new ed(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ba(f.framebufferWidth,f.framebufferHeight,{format:rn,type:ht,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new up;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _f,o.layers.enable(n),o.viewport=new va,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},E1=new Ca,e0=new K;e0.set(-1,0,0,0,1,0,0,0,1);function t0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function n0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i0=null,a0=class{constructor(e={}){let{canvas:t=function(){let e=fi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ht}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([dn,un,cn]),g=new Set([ht,bt,vt,Tt,Ct,wt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ni;let j=0,M=0,N=null,P=-1,F=null,ee=new va,te=new va,ne=null,re=new q(0),ie=0,ae=t.width,I=t.height,oe=1,se=null,L=null,R=new va(0,0,ae,I),ce=new va(0,0,ae,I),le=!1,ue=new Cu,de=new Tu,fe=!1,pe=!1,me=new Ca,he=new G,ge=new va,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?oe:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,V,H,we,Te,Ee,et,tt,nt,rt,it,at,ot,ct,lt,ut,dt,pt,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),W(`WebGLRenderer: `+e.message),e}function yt(){xe=new mm(z),xe.init(),pt=new x1(z,xe),Se=new nm(z,xe,e,pt),B=new y1(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new _m(z),V=new e1,H=new b1(z,xe,B,V,Se,pt,Ce),we=new pm(T),Te=new dp(z),gt=new em(z,Te),Ee=new hm(z,Te,Ce,gt),et=new ym(z,Ee,Te,gt,Ce),lt=new vm(z,Se,H),at=new rm(V),tt=new E_(T,we,xe,Se,gt,at),nt=new t0(T,V),rt=new i1,it=new u1(xe),ct=new Ep(T,we,B,et,p,s),ot=new v1(T,et,Se),_t=new n0(z,Ce,Se,B),ut=new tm(z,xe,Ce),dt=new gm(z,xe,Ce),Ce.programs=tt.programs,T.capabilities=Se,T.extensions=xe,T.properties=V,T.renderLists=rt,T.shadowMap=ot,T.state=B,T.info=Ce}m!==1009&&(w=new xm(m,t.width,t.height,o,r,i));let xt=new T1(T,z);function Et(e){e.preventDefault(),mi(`WebGLRenderer: Context Lost.`),E=!0}function en(){mi(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;yt(),Ce.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function tn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nn(e){let t=e.target;t.removeEventListener(`dispose`,nn),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tt.releaseShaderCache(e)})(e),V.remove(e)}(t)}function rn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&e!==oe&&(oe=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){xt.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),B.viewport(ee.copy(R).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(te.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){L=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),w!==null&&w.dispose(),ct.dispose(),rt.dispose(),it.dispose(),H.dispose(),V.dispose(),we.dispose(),et.dispose(),Ee.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,on),xt.removeEventListener(`sessionend`,sn),fn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=_e),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:sa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,H),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,H),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(i0===null&&(i0=new uu(r0,16,16,ln,St),i0.name=`DFG_LUT`,i0.minFilter=ft,i0.magFilter=ft,i0.wrapS=st,i0.wrapT=st,i0.generateMipmaps=!1,i0.needsUpdate=!0),i0)),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}t_.upload(z,bn(v),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t_.upload(z,bn(v),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Te.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=at.init(this.clippingPlanes,pe))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){fn.stop()}function sn(){fn.start()}let fn=new up;function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=et.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&at.setGlobalState(T.clippingPlanes,n),r&&B.viewport(ee.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ba(1,1,{generateMipmaps:!0,type:e?St:ht,minFilter:mt,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&at.setGlobalState(T.clippingPlanes,r),gn(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}fn.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){an=e,xt.setAnimationLoop(e),e===null?fn.stop():fn.start()},xt.addEventListener(`sessionstart`,on),xt.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=xt.enabled===!0&&xt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(t),t=xt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=it.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,di,t.reversedDepth),pe=this.localClippingEnabled,fe=at.init(this.clippingPlanes,pe),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,T.sortObjects)}pn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,L),(ve=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),fe===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);ve&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(b,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),ve&&ct.render(e),mn(b,e,t)}N!==null&&M===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),fe===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,B.viewport(ee),B.scissor(te),B.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(R).multiplyScalar(oe).round(),te.copy(ce).multiplyScalar(oe).round(),ne=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ee),B.scissor(te),B.setScissorTest(ne),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sa._getDrawingBufferColorSpace(e),t.unpackColorSpace=sa._getUnpackColorSpace()}},o0=[{name:`low:rock_moss_set_02:0`,low:!0,set:`rock_moss_set_02`,verts:110,tris:170,size:[2,.8764953518677564,1.630805693713714],p:0,n:880,u:1320,i:2200},{name:`low:rock_moss_set_02:1`,low:!0,set:`rock_moss_set_02`,verts:111,tris:170,size:[2,.748780283071953,1.2418835135663435],p:3220,n:4108,u:4552,i:5440},{name:`low:rock_moss_set_02:2`,low:!0,set:`rock_moss_set_02`,verts:142,tris:170,size:[2,.9319224817527944,1.827677640448692],p:6460,n:7596,u:8164,i:9300},{name:`low:rock_moss_set_02:3`,low:!0,set:`rock_moss_set_02`,verts:126,tris:170,size:[2,1.2015064824916297,1.0885206376131573],p:10320,n:11328,u:11832,i:12840},{name:`low:rock_moss_set_02:4`,low:!0,set:`rock_moss_set_02`,verts:115,tris:170,size:[2,.697667280573428,1.4087061625495374],p:13860,n:14780,u:15240,i:16160},{name:`low:rock_moss_set_02:5`,low:!0,set:`rock_moss_set_02`,verts:123,tris:170,size:[2,1.341582457786746,1.5651161981864454],p:17180,n:18164,u:18656,i:19640},{name:`low:rock_moss_set_02:6`,low:!0,set:`rock_moss_set_02`,verts:135,tris:170,size:[1.9999999999999998,.8798472100799437,1.4354871826358908],p:20660,n:21740,u:22280,i:23360},{name:`rock_moss_set_01:0`,low:!1,set:`rock_moss_set_01`,verts:894,tris:1300,size:[1.3284429563355153,.8743149756648896,2],p:24380,n:31532,u:35108,i:42260},{name:`rock_moss_set_01:1`,low:!1,set:`rock_moss_set_01`,verts:964,tris:1300,size:[1.6272108569222843,.7733451062587606,2],p:50060,n:57772,u:61628,i:69340},{name:`rock_moss_set_01:2`,low:!1,set:`rock_moss_set_01`,verts:827,tris:1300,size:[2,1.0430651797437278,1.9724962675411994],p:77140,n:83756,u:87064,i:93680},{name:`rock_moss_set_01:3`,low:!1,set:`rock_moss_set_01`,verts:827,tris:1300,size:[2,1.6622443221165937,1.8468831648499024],p:101480,n:108096,u:111404,i:118020},{name:`rock_moss_set_01:4`,low:!1,set:`rock_moss_set_01`,verts:740,tris:1300,size:[1.2120883101534923,.8039919194155061,2],p:125820,n:131740,u:134700,i:140620},{name:`rock_moss_set_01:5`,low:!1,set:`rock_moss_set_01`,verts:800,tris:1300,size:[1.5420736140385343,.9152803535643159,2],p:148420,n:154820,u:158020,i:164420},{name:`rock_moss_set_02:0`,low:!1,set:`rock_moss_set_02`,verts:571,tris:1e3,size:[2,.8764953518677564,1.630805693713714],p:172220,n:176788,u:179072,i:183640},{name:`rock_moss_set_02:1`,low:!1,set:`rock_moss_set_02`,verts:569,tris:1e3,size:[2,.748780283071953,1.2418835135663435],p:189640,n:194192,u:196468,i:201020},{name:`rock_moss_set_02:2`,low:!1,set:`rock_moss_set_02`,verts:645,tris:1e3,size:[2,.9319224817527944,1.827677640448692],p:207020,n:212180,u:214760,i:219920},{name:`rock_moss_set_02:3`,low:!1,set:`rock_moss_set_02`,verts:611,tris:1e3,size:[2,1.2015064824916297,1.0885206376131573],p:225920,n:230808,u:233252,i:238140},{name:`rock_moss_set_02:4`,low:!1,set:`rock_moss_set_02`,verts:573,tris:1e3,size:[2,.697667280573428,1.4087061625495374],p:244140,n:248724,u:251016,i:255600},{name:`rock_moss_set_02:5`,low:!1,set:`rock_moss_set_02`,verts:615,tris:998,size:[2,1.341582457786746,1.5651161981864454],p:261600,n:266520,u:268980,i:273900},{name:`rock_moss_set_02:6`,low:!1,set:`rock_moss_set_02`,verts:633,tris:1e3,size:[1.9999999999999998,.8798472100799437,1.4354871826358908],p:279888,n:284952,u:287484,i:292548},{name:`namaqualand_boulder_05:0`,low:!1,set:`namaqualand_boulder_05`,verts:1017,tris:1600,size:[2,.7893102787992539,1.0967192052590038],p:298548,n:306684,u:310752,i:318888},{name:`dead_tree_trunk_02:0`,low:!1,set:`dead_tree_trunk_02`,verts:2132,tris:2592,size:[2,.5208485433407973,.5213695332982201],p:328488,n:345544,u:354072,i:371128},{name:`dry_branches_medium_01:0`,low:!1,set:`dry_branches_medium_01`,verts:566,tris:700,size:[.3360304733667904,.3686914442758434,2],p:386680,n:391208,u:393472,i:398e3},{name:`dry_branches_medium_01:1`,low:!1,set:`dry_branches_medium_01`,verts:573,tris:700,size:[.2911184178430578,.2732535041492373,2],p:402200,n:406784,u:409076,i:413660},{name:`dry_branches_medium_01:2`,low:!1,set:`dry_branches_medium_01`,verts:609,tris:700,size:[.4973452214169023,.5249348417575053,2],p:417860,n:422732,u:425168,i:430040}],s0={fir0:[{x:2,y:2,w:508,h:678,fw:7.886137805829418,fh:10.504581999171217,foot:.1263632834033186},{x:2,y:684,w:508,h:678,fw:7.743270219101912,fh:10.314277909038093,foot:.17222719937536454},{x:2,y:1366,w:508,h:678,fw:7.207157905211161,fh:9.600159553425804,foot:.22652479269182846}],fir1:[{x:514,y:2,w:508,h:678,fw:6.68485350725916,fh:8.904433773341303,foot:.11112158933384218},{x:514,y:684,w:508,h:678,fw:6.463948041936794,fh:8.61018079023612,foot:.15379186828241811},{x:514,y:1366,w:508,h:678,fw:5.906438623259945,fh:7.8675608223892235,foot:.20604361390569867}],fir2:[{x:1026,y:2,w:508,h:678,fw:5.50353302259766,fh:7.330877971507039,foot:.14130216691147993},{x:1026,y:684,w:508,h:678,fw:5.484361342900011,fh:7.30534069503478,foot:.18976024327884025},{x:1026,y:1366,w:508,h:678,fw:5.19338617851516,fh:6.917752683100272,foot:.24532075687871635}],broad0:[{x:1538,y:2,w:508,h:508,fw:6.897991027561721,fh:6.897991027561721,foot:.17460443866782394},{x:1538,y:514,w:508,h:508,fw:7.098973332457775,fh:7.098973332457775,foot:.2270509122011505},{x:1538,y:1026,w:508,h:508,fw:6.966637660947888,fh:6.966637660947888,foot:.28323648548787594}]},c0={shrub0:[{x:2,y:2,w:252,h:252,fw:3.0685588929117946,fh:3.0685588929117946,foot:.16014475858022395},{x:2,y:258,w:252,h:252,fw:3.11450432193877,fh:3.11450432193877,foot:.21115391831569272},{x:2,y:514,w:252,h:252,fw:3.0107534693351568,fh:3.0107534693351568,foot:.26740314545797633}],shrub1:[{x:258,y:2,w:252,h:252,fw:2.5386013008796944,fh:2.5386013008796944,foot:.15005768037998876},{x:258,y:258,w:252,h:252,fw:2.5515293367147147,fh:2.5515293367147147,foot:.1997988810945564},{x:258,y:514,w:252,h:252,fw:2.439794760342784,fh:2.439794760342784,foot:.2557961171451748}],shrub2:[{x:514,y:2,w:252,h:252,fw:2.1210178578599748,fh:2.1210178578599748,foot:.14725120611588596},{x:514,y:258,w:252,h:252,fw:2.1259887078601443,fh:2.1259887078601443,foot:.19659982330792702},{x:514,y:514,w:252,h:252,fw:2.0266125831171937,fh:2.0266125831171937,foot:.2524799909981253}],shrub3:[{x:770,y:2,w:252,h:252,fw:1.744024192632331,fh:1.744024192632331,foot:.13673995029566696},{x:770,y:258,w:252,h:252,fw:1.7301552682413104,fh:1.7301552682413104,foot:.18446064975836432},{x:770,y:514,w:252,h:252,fw:1.629899356495731,fh:1.629899356495731,foot:.2397075149272881}],shrub4:[{x:1026,y:2,w:252,h:252,fw:1.2705218997440717,fh:1.2705218997440717,foot:.14086153858682737},{x:1026,y:258,w:252,h:252,fw:1.265547651930827,fh:1.265547651930827,foot:.18925047207749046},{x:1026,y:514,w:252,h:252,fw:1.1978081026377685,fh:1.1978081026377685,foot:.24478333732543958}],fern0:[{x:1282,y:2,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.21705464052844442},{x:1282,y:258,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.2904758064596041},{x:1282,y:514,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.35560150502257504}],fern1:[{x:1538,y:2,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.21038893144023685},{x:1538,y:258,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.2815553465315959},{x:1538,y:514,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.3446810465700932}],fern2:[{x:1794,y:2,w:252,h:252,fw:.5740182447433472,fh:.5740182447433472,foot:.267160969234921},{x:1794,y:258,w:252,h:252,fw:.6360672980194744,fh:.6360672980194744,foot:.3226536108382977},{x:1794,y:514,w:252,h:252,fw:.68032866595327,fh:.68032866595327,foot:.3692958704253731}],grass0:[{x:2,y:770,w:252,h:252,fw:.6566537880897522,fh:.6566537880897522,foot:.2548652427042293},{x:2,y:1026,w:252,h:252,fw:.6667022819807112,fh:.6667022819807112,foot:.33593558920653843},{x:2,y:1282,w:252,h:252,fw:.7212674191275575,fh:.7212674191275575,foot:.38014148483843624}],grass1:[{x:258,y:770,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.2220145472665285},{x:258,y:1026,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.2971134572658793},{x:258,y:1282,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.3637273405105437}],grass2:[{x:514,y:770,w:252,h:252,fw:.7946346640586853,fh:.7946346640586853,foot:.26754707897699964},{x:514,y:1026,w:252,h:252,fw:.7946346640586853,fh:.7946346640586853,foot:.3580478783708423},{x:514,y:1282,w:252,h:252,fw:.8381665725540374,fh:.8381665725540374,foot:.41555824035444355}],grass3:[{x:770,y:770,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.22658931680270541},{x:770,y:1026,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.30323569389326743},{x:770,y:1282,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.3712222041459643}],grass4:[{x:1026,y:770,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.23396625061020032},{x:1026,y:1026,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.3131079582766239},{x:1026,y:1282,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.3833078649639524}],straw0:[{x:1282,y:770,w:252,h:252,fw:.8368896976029804,fh:.8368896976029804,foot:.2210392442770852},{x:1282,y:1026,w:252,h:252,fw:.8993381261719563,fh:.8993381261719563,foot:.2752678522831633},{x:1282,y:1282,w:252,h:252,fw:.922591197253813,fh:.922591197253813,foot:.32849050226281395}],straw1:[{x:1538,y:770,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.18076332832985056},{x:1538,y:1026,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.2419085509855966},{x:1538,y:1282,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.29614529986775867}],straw2:[{x:1794,y:770,w:252,h:252,fw:.9454254388809205,fh:.9454254388809205,foot:.21234959310679669},{x:1794,y:1026,w:252,h:252,fw:.9454254388809205,fh:.9454254388809205,foot:.28417922399121537},{x:1794,y:1282,w:252,h:252,fw:.9712666877293437,fh:.9712666877293437,foot:.3386372575975483}]},l0=e=>`./world/${e}`,u0=[`pebbles`,`forest`,`meadow`,`rock_moss_set_01`,`rock_moss_set_02`,`namaqualand_boulder_05`,`dead_tree_trunk_02`,`dry_branches_medium_01`];function d0(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=t.map(e=>e/2.4),o=new Float32Array(r.count*3),s=new Float32Array(r.count*3),c=new G,l=new G;for(let e=0;e<r.count;e++){c.set(r.getX(e),r.getY(e),r.getZ(e));let t=Math.hypot(c.x/a[0],c.y/a[1],c.z/a[2])||1,u=1+(.97/t-1)*(t>.97?n:n*.45);l.set(c.x/a[0]**2,c.y/a[1]**2,c.z/a[2]**2).normalize(),c.multiplyScalar(u).toArray(o,e*3),c.set(i.getX(e),i.getY(e),i.getZ(e)).normalize().lerp(l,n*.6).normalize().toArray(s,e*3)}e.setAttribute(`position`,new hc(o,3)),e.setAttribute(`normal`,new hc(s,3))}var f0=null;function p0(e=()=>{}){return f0??=(async()=>{let t=[...u0.flatMap(e=>[e,`${e}-n`]),`trees-a`,`trees-b`,`plants-a`,`plants-b`,`trout-a`,`trout-m`,`angler-skin`],n={},r=0,i=()=>e(++r/(t.length+1)),[a,o]=await Promise.all([fetch(l0(`stones.bin`)).then(e=>e.arrayBuffer()),fetch(l0(`angler.bin`)).then(e=>e.arrayBuffer()),...t.map(async e=>{let t=new _a(await createImageBitmap(await(await fetch(l0(`${e}.webp`))).blob(),{imageOrientation:/^(rock|nama|dead|dry)/.test(e)?`from-image`:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})),r=/^(trees|plants|trout|angler)/.test(e);t.flipY=!1,t.colorSpace=u0.includes(e)||e.endsWith(`-a`)||e===`angler-skin`?ni:``,t.wrapS=t.wrapT=r?st:ot,t.minFilter=mt,t.anisotropy=r?1:4,t.needsUpdate=!0,n[e]=t,i()})]),s={};i();for(let e of o0){let t=new al;t.setAttribute(`position`,new hc(new Int16Array(a,e.p,e.verts*4),4,!0)),t.setAttribute(`normal`,new hc(new Int8Array(a,e.n,e.verts*4),4,!0)),t.setAttribute(`uv`,new hc(new Float32Array(a,e.u,e.verts*2),2)),t.setIndex(new hc(new Uint16Array(a,e.i,e.tris*3),1)),/^(rock|nama)/.test(e.set)&&d0(t,e.size,e.low?.4:.62),s[e.name]={geo:t,set:e.set,size:e.size,low:e.low}}return{tex:n,stones:s,trees:s0,plants:c0,angler:o}})()}var m0=(e,t)=>t*48+e;function X(e,t,n){let r=T(t-.5,0,46.999),i=T(n-.5,0,78.999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=m0(a,o);return E(E(e[l],e[l+1],s),E(e[l+48],e[l+48+1],s),c)}var h0={riffle:{depth:1.3,speed:2.5,width:32,bend:3,rocks:[5,8],size:[.8,1.6],sub:.6},pocket:{depth:2.2,speed:2.3,width:34,bend:3,rocks:[9,12],size:[1.4,3.1],sub:.3},bend:{depth:3,speed:1.8,width:30,bend:8,rocks:[2,4],size:[1.2,2.2],sub:.4},log:{depth:2.6,speed:1.9,width:30,bend:5,rocks:[2,4],size:[1.2,2.2],sub:.4},flat:{depth:2,speed:1.1,width:36,bend:5,rocks:[2,3],size:[1,1.8],sub:.7},boss:{depth:3.4,speed:1.8,width:34,bend:7,rocks:[4,5],size:[1.8,3.2],sub:.35}};function g0(e,t,n,r){let i=Array.from({length:t},()=>({f:S(e,n,r),p:e()*6.28,a:S(e,.4,1)})),a=i.reduce((e,t)=>e+t.a,0);return e=>i.reduce((t,n)=>t+n.a*Math.sin(e*n.f+n.p),0)/a}function _0(e){for(let t=0;t<24;t++){let n=v0({...e,seed:e.seed+t*7919});if(n.lies.length>=Math.min(2,e.lies??3))return n}return v0(e)}function v0(e){let t=x(e.seed),n=function(e){let t=h0[e.kind],n=e.water?.shape;if(!n)return t;let r=1-.1*(e.up??0),i=Math.min(1,n.width*1.1);return{...t,depth:t.depth*n.depth,speed:t.speed*n.speed,width:Math.min(43,t.width*n.width*r),bend:t.bend*n.bend,rocks:[Math.round(t.rocks[0]*n.rocks),Math.round(t.rocks[1]*n.rocks)],size:[t.size[0]*i,t.size[1]*i]}}(e),r=e.flow??1,i=x(e.seed+31337),a=3840,o=()=>new Float32Array(a),s=new Float32Array(80),c=new Float32Array(80),l=t()<.5?-1:1,u=g0(t,3,.05,.13),d=g0(t,2,.06,.12),f=g0(t,3,.08,.2),p=e=>24+l*n.bend*(.5-Math.cos(e/80*Math.PI*2)*.5-.5)+u(e)*1.8;for(let e=0;e<80;e++){let t=p(e),i=n.width*(1+d(e)*.12)*E(.96,1.05,r-.5);s[e]=Math.max(1.5,t-i/2),c[e]=Math.min(46.5,t+i/2)}let m=[],h=[],g=Math.round(S(t,n.rocks[0],n.rocks[1]));for(let e=0;m.length<g&&e<300;e++){let e=S(t,9,60),r=s[e|0],i=c[e|0],a=S(t,n.size[0],n.size[1]),o=S(t,r+4,i-4);m.some(t=>Math.hypot(t.x-o,(t.y-e)*.6)<t.r+a+3)||m.push({x:o,y:e,r:a,submerged:t()<n.sub})}let _=null;if((e.kind===`bend`||e.kind===`boss`||e.kind===`flat`&&t()<.6)&&(_={side:l>0?-1:1,y0:24,y1:52}),e.kind===`log`||e.kind===`boss`&&t()<.6){let e=_?-_.side:t()<.5?-1:1,n=S(t,22,42),r=e<0?s[n|0]-1:c[n|0]+1;h.push({x0:r,y0:n,x1:r-e*S(t,9,14),y1:n+S(t,1,5),r:.9})}let v=e.kind===`riffle`?[0,1,2].map(e=>({x:S(t,.22,.78),y:16+e*17+S(t,-3,3),l:S(t,5,8),w:S(t,2,3)})):[],y=o(),b=o(),C=new Uint8Array(a);for(let e=0;e<80;e++)for(let t=0;t<48;t++){let i=t+.5,a=e+.5,o=m0(t,e),u=s[e],d=c[e];if(i<=u||i>=d){C[o]=1;continue}let p=(i-u)/(d-u),g=.5+.24*(_?_.side:-l*.6)*Math.sin(a/80*Math.PI),x=p<g?p/g:(1-p)/(1-g),S=n.depth*r**.6*(.3+.95*x**.65)*(1+f(a)*.22);S*=D(0,1.6,Math.min(i-u,d-i))*.8+.2;for(let e of v){let t=E(u,d,e.x);S+=1.7*Math.exp(-(((i-t)/e.w)**2)-((a-e.y)/e.l)**2)}for(let e of m){let t=(i-e.x)/(e.r*1.1),n=(a-e.y-e.r*1.7)/(e.r*1.6);S+=e.r*.45*Math.exp(-t*t-n*n);let r=Math.hypot(i-e.x,a-e.y);r<e.r&&(e.submerged?S=Math.max(.35,S*.3):(S=0,C[o]=1)),b[o]=Math.max(b[o],Math.exp(-(((r-e.r)/2.2)**2))*.4)}for(let e of h){let t=x0(i,a,e);t<e.r?C[o]=1:a>e.y0-1&&(S+=.9*Math.exp(-((t/2.6)**2)),b[o]=Math.max(b[o],1.3*Math.exp(-((t/3.2)**2))))}if(_&&a>_.y0&&a<_.y1){let e=_.side<0?i-u:d-i,t=D(_.y0,_.y0+9,a)*(1-D(_.y1-9,_.y1,a));S+=n.depth*.75*t*D(-.8,1,e)*Math.exp(-((e/7)**2)),b[o]=Math.max(b[o],t*1.25*Math.exp(-((e/3)**2)))}y[o]=C[o]?0:Math.max(.15,S)}let w=[],O=o();if(e.water?.weed)for(let t=0;w.length<13*e.water.weed&&t<200;t++){let e=S(i,6,74),t=s[e|0],n=c[e|0],r=S(i,t+3,n-3),a={x:r,y:e,rx:S(i,1.6,3.4),ry:S(i,4,8.5)};w.some(t=>Math.abs(t.x-r)<t.rx+a.rx+2.2&&Math.abs(t.y-e)<t.ry+a.ry)||m.some(t=>Math.hypot(t.x-r,t.y-e)<t.r+3)||w.push(a)}for(let e of w)for(let t=Math.max(0,Math.floor(e.y-e.ry-1));t<Math.min(80,e.y+e.ry+1);t++)for(let n=Math.max(0,Math.floor(e.x-e.rx-1));n<Math.min(48,e.x+e.rx+1);n++){let r=m0(n,t),i=Math.hypot((n+.5-e.x)/e.rx,(t+.5-e.y)/e.ry),a=D(1.1,.6,i);C[r]||a<=0||(O[r]=Math.max(O[r],a),y[r]=Math.max(.35,y[r]*(1-.35*a)),b[r]=Math.max(b[r],.75*D(1.7,1,i)))}let k=o(),A=o();for(let e=0;e<a;e++)k[e]=C[e]?1e-6:y[e]**1.55*(1-.72*O[e]),A[e]=1-(e/48|0)/79;let j=(e,t)=>2*e*t/(e+t);for(let e=0;e<420;e++)for(let e=1;e<79;e++)for(let t=0;t<48;t++){let n=m0(t,e);if(C[n])continue;let r=t?j(k[n],k[n-1]):0,i=t<47?j(k[n],k[n+1]):0,a=j(k[n],k[n-48]),o=j(k[n],k[n+48]),s=(r*(t?A[n-1]:0)+i*(t<47?A[n+1]:0)+a*A[n-48]+o*A[n+48])/(r+i+a+o);A[n]+=1.88*(s-A[n])}let M=o(),N=o(),P=o(),F=0,ee=0;for(let e=0;e<80;e++)for(let t=0;t<48;t++){let n=m0(t,e);if(C[n])continue;let r=t&&!C[n-1]?A[n-1]:A[n],i=t<47&&!C[n+1]?A[n+1]:A[n],a=e&&!C[n-48]?A[n-48]:A[n],o=e<79&&!C[n+48]?A[n+48]:A[n],s=y[n]**.55;M[n]=-s*(i-r)*.5,N[n]=-s*(o-a)*(e===0||e===79?1:.5),F+=Math.hypot(M[n],N[n]),ee++}let te=n.speed*r**.7/(F/ee),ne=n.speed*r*2.1;for(let e=0;e<80;e++)for(let t=0;t<48;t++){let n=m0(t,e);if(C[n])continue;let r=t+.5,i=e+.5,a=1;for(let e of m){let t=i-e.y,n=Math.abs(r-e.x),o=e.submerged?.5:1;a=t>-e.r*.3?Math.min(a,1-.95*o*Math.exp(-((n/(e.r*1.02))**4))*Math.exp(-Math.max(0,t)/(e.r*4.2))):Math.min(a,1-.55*o*Math.exp(-((n/e.r)**2))*Math.exp((t+e.r)/(e.r*.7)))}for(let e of h){let t=Math.min(e.x0,e.x1),n=Math.max(e.x0,e.x1),o=D(t-1.5,t+1,r)*(1-D(n-1,n+1.5,r)),s=i-E(e.y0,e.y1,T((r-e.x0)/(e.x1-e.x0)));s>0&&(a=Math.min(a,1-.85*o*Math.exp(-s/9)))}let o=_&&i>_.y0&&i<_.y1&&(r<(s[e]+c[e])/2?-1:1)===_.side?.45:1;a*=1-.6*O[n],a*=.25+.75*D(0,3.2*o,Math.min(r-s[e],c[e]-r));let l=te*Math.max(.03,a),u=Math.hypot(M[n],N[n])*l;u>ne&&(l*=ne/u),M[n]*=l,N[n]*=l,P[n]=Math.hypot(M[n],N[n])}b0(M,C),b0(N,C);for(let e=0;e<a;e++)P[e]=Math.hypot(M[e],N[e]);let re=o(),ie=o(),ae=o(),I=1e-6,oe=1e-6;for(let e=1;e<79;e++)for(let t=1;t<47;t++){let n=m0(t,e);if(C[n])continue;let r=C[n-1]?N[n]:N[n-1],i=C[n+1]?N[n]:N[n+1];re[n]=Math.abs(i-r)*D(1.2,3,Math.min(t+.5-s[e],c[e]-t-.5)),I=Math.max(I,re[n]),ae[n]=P[n]*y[n],oe=Math.max(oe,ae[n])}b0(re,C);for(let e=0;e<80;e++)for(let t=0;t<48;t++){let r=m0(t,e);if(C[r])continue;re[r]=T(re[r]/(I*.55)),ae[r]=T(ae[r]/oe*.75+re[r]*.55);let i=D(.42,.95,P[r]/Math.sqrt(32*Math.max(.3,y[r]))*1.15);for(let r of m){let a=e+.5-r.y,o=t+.5-r.x;if(r.submerged){let e=r.r+1.2+n.speed*.9;i=Math.max(i,.6*Math.exp(-((o/r.r)**2)-((a-e)/(r.r*.9))**2))}else i=Math.max(i,.8*Math.exp(-(((Math.hypot(o,a)-r.r)/.7)**2))*(a<0?1:.4)*T(n.speed/2))}ie[r]=i}let se={left:new Uint8Array(80),right:new Uint8Array(80)},L=e.water?.wood??0;if(L)for(let e of[se.left,se.right]){let t=g0(i,3,.09,.3),n=E(.75,-.75,L);for(let r=0;r<80;r++)t(r)>n&&(e[r]=1)}let R={wood:se,weeds:w,weed:O,place:e.water?.place??null,kind:e.kind,seed:e.seed,left:s,right:c,depth:y,u:M,v:N,speed:P,white:ie,seam:re,food:ae,cover:b,rocks:m,logs:h,undercut:_,lies:[],start:{x:0,y:0}};return R.start={x:(_?-_.side:l>0?1:-1)<0?s[70]+2.5:c[70]-2.5,y:70},R.lies=function(e,t,n,r){let i=[];for(let r=18;r<58;r++)for(let a=2;a<46;a++){let o=m0(a,r);if(t[o]||e.depth[o]<1.05||Math.min(a+.5-e.left[r],e.right[r]-a-.5)<1.2||e.weed[o]>.4)continue;let s=-1,c=a;for(let i=-3;i<=3;i++){let o=m0(T(a+i,0,47),r-2);if(t[o]||e.speed[o]<n*.3)continue;let l=e.food[o]-Math.abs(i)*.07;l>s&&(s=l,c=a+i)}if(s<0)continue;let l=e.speed[o]/n,u=e.cover[o],d=T(e.depth[o]/4),f=s*1.3-l*.55+u*.8+d*.35,[p,m]=y0(e,a,r,c);i.push({x:a+.5,y:r+.5,laneX:c+.5,laneY:r-1.5,score:f,why:p,note:m})}let a=[];for(;a.length<r;){let t=null,n=-9;for(let r of i){let i=r.score-.45*a.filter(e=>e.why===r.why).length;if(i<=n||a.some(e=>Math.hypot(e.x-r.x,e.y-r.y)<9))continue;let o=!0;for(let t=0;t<5;t++)(X(e.depth,r.laneX,r.laneY-t)<.3||X(e.weed,r.laneX,r.laneY-t)>.45)&&(o=!1);o&&(t=r,n=i)}if(!t)break;a.push(t)}return a}(R,C,n.speed*r**.7,e.lies??3),R}function y0(e,t,n,r){for(let r of e.logs)if(x0(t,n,r)<4.5)return[`Beside the log`,`Cover overhead, food sweeping past the tip.`];if(e.undercut&&n>e.undercut.y0&&n<e.undercut.y1&&(e.undercut.side<0?t-e.left[n]:e.right[n]-t)<5)return[`Under the cut bank`,`The outside of the bend is deep, shaded and gets the main flow.`];for(let r of e.rocks){let e=n-r.y,i=Math.abs(t-r.x);if(i<r.r+2&&e>-r.r-3&&e<0)return[`In front of the rock`,`Water piles up and slows on the upstream face. A cushion most people walk past.`];if(i<r.r+2.5&&e>=0&&e<r.r*3.2+2)return[`On the seam behind the rock`,`Resting in slow water, eating from the fast lane beside it.`]}return e.weeds.some(e=>Math.hypot((t+.5-e.x)/(e.rx+2),(n+.5-e.y)/(e.ry+2))<1)?[`Beside the weed bed`,`Weed holds the insects and hides the trout. It eats along the edge, where a lane runs clear.`]:e.kind===`riffle`?[`In a slot in the riffle`,`A slightly deeper, darker trough. Broken water hides the fish from above.`]:Math.abs(r-t)>=2?[`On a current seam`,`Slow water to rest in, fast water to eat from.`]:[`In the main feeding lane`,`Deep enough to feel safe, with the most food going by.`]}function b0(e,t){let n=e.slice();for(let r=1;r<79;r++)for(let i=1;i<47;i++){let a=m0(i,r);if(t[a])continue;let o=n[a]*4,s=4;for(let e of[a-1,a+1,a-48,a+48])t[e]||(o+=n[e],s++);e[a]=o/s}}function x0(e,t,n){let r=n.x1-n.x0,i=n.y1-n.y0,a=T(((e-n.x0)*r+(t-n.y0)*i)/(r*r+i*i));return Math.hypot(e-n.x0-r*a,t-n.y0-i*a)}var S0=e=>Math.min(19,6+e*.5);function C0(e,t,n){let r=Math.hypot(n.x-t.x,n.y-t.y)||1,i=(t.x-n.x)/r,a=(t.y-n.y)/r,o=S0(r);for(let n=4;n<=o;n+=.5){let r=t.x+i*n,o=t.y+a*n,s=T(Math.floor(o),0,79);if(r<e.left[s]-1.4?e.wood.left[s]:r>e.right[s]+1.4&&e.wood.right[s])return{x:r,y:o}}return null}var w0=.45,T0=.15,E0={x:24,bottom:83,near:43,tilt:75},ev=class e{w=390;h=800;shot={...E0};tanV=.3;pitch=1;H=100;z=100;sp=0;cp=0;resize(e,t){this.w=e,this.h=t,this.set(this.shot)}set(e){this.shot=e,this.tanV=T0*this.h/this.w;let t=Math.atan(this.tanV),n=e.tilt*Math.PI/180;this.pitch=n-t,this.H=e.near/(2*T0)/Math.cos(t)*Math.sin(n),this.z=e.bottom+this.H/Math.tan(n),this.sp=Math.sin(this.pitch),this.cp=Math.cos(this.pitch)}mix(e,t,n){this.set({x:E(e.x,t.x,n),bottom:E(e.bottom,t.bottom,n),near:E(e.near,t.near,n),tilt:E(e.tilt,t.tilt,n)})}framing(t,n,r,i){let a=new e;a.w=this.w,a.h=this.h;let o={x:t.x,bottom:t.y+6,near:this.w/r,tilt:i};a.set(o);for(let e=0;e<40;e++)o.near*=a.scale(t.y)/r,a.set(o),o.bottom+=(a.y(t.y)-n)/a.scale(t.y)*.9,a.set(o);return o}profile(e,t){let n=this.H-t,r=this.z-e+w0*t,i=Math.atan2(n,r+w0*n),a=Math.cos(i),o=Math.sin(i);return{roll:i,squash:Math.hypot(n,r)/(a*r+(o+w0*a)*n)}}get lens(){return T0}depth(e,t){return(this.H-t)*this.sp+(this.z-e+w0*t)*this.cp}scale(e,t=0){return this.w/(2*T0*this.depth(e,t))}x(e,t,n=0){return this.w/2+(e-this.shot.x)*this.scale(t,n)}y(e,t=0){let n=(t-this.H)*this.cp+(this.z-e+w0*t)*this.sp;return this.h/2*(1-n/this.depth(e,t)/this.tanV)}back(e,t){let n=(1-2*t/this.h)*this.tanV,r=Math.min(-.02,n*this.cp-this.sp),i=-(this.cp+n*this.sp),a=-this.H/r,o=this.z+i*a;return{x:this.shot.x+(e-this.w/2)/this.scale(o),y:o}}},tv=5.2,nv=(e,t)=>T(e*t/10),rv=e=>{let t=e*.3048;return t<.2?1-t/.2*.41:Math.max(.35,.64-.25*t)},iv=1/60,av={aloft:5,slack:1.06};function ov(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y)||1,r=Math.min(7,n*.6)/n;return{x:e.x+(t.x-e.x)*r,y:e.y+(t.y-e.y)*r}}function sv(e,t,n){let r=Math.hypot(t.x-e.x,t.y-e.y),i=[];for(let r=0;r<26;r++){let a=r/25,o=Math.sin(Math.PI*a);i.push({x:E(e.x,t.x,a)+Math.sin(r*1.9)*(n.slack-1)*1.6*o,y:E(e.y,t.y,a)-n.reach*o})}return{pts:i,seg:(r*n.slack+n.reach*.35)/25,t:0,drag:0,trail:[{...t,drag:0}],rod:{...e}}}function cv(e,t,n,r=5.5){let i=r/(Math.hypot(t,n)||1);for(let r=1;r<25;r++){let a=r/25,o=Math.sin(Math.PI*a**.9)*(a>.88?.15:1);e.pts[r].x+=t*i*o,e.pts[r].y+=n*i*o}let a=e.pts.map(e=>({...e})),o=[0];for(let e=1;e<26;e++)o.push(o[e-1]+Math.hypot(a[e].x-a[e-1].x,a[e].y-a[e-1].y));let s=o[25];for(let t=1,n=1;t<25;t++){let r=s*t/25;for(;o[n]<r;)n++;let i=(r-o[n-1])/(o[n]-o[n-1]||1);e.pts[t].x=E(a[n-1].x,a[n].x,i),e.pts[t].y=E(a[n-1].y,a[n].y,i)}e.seg=Math.max(e.seg,s*1.02/25)}function lv(e,t,n){let r=t.pts[25],i=r.x,a=r.y,o=X(e.u,i,a),s=X(e.v,i,a),c=0;for(let r=1;r<26;r++){let i=t.pts[r];c+=t.seg;let a=r===25?1:T((c-av.aloft)/4);i.x+=X(e.u,i.x,i.y)*n*a,i.y+=X(e.v,i.x,i.y)*n*a}for(let e=0;e<14;e++){t.pts[0].x=t.rod.x,t.pts[0].y=t.rod.y;for(let e=1;e<26;e++){let n=t.pts[e-1],r=t.pts[e],i=r.x-n.x,a=r.y-n.y,o=Math.hypot(i,a);if(o<=t.seg||o<1e-6)continue;let s=(o-t.seg)/o,c=e===1?0:.5,l=1-c;n.x+=i*s*c,n.y+=a*s*c,r.x-=i*s*l,r.y-=a*s*l}}let l=Math.hypot(r.x-t.rod.x,r.y-t.rod.y),u=t.seg*25;u>l*1.5+3&&(t.seg-=Math.min(u-l*1.5-3,3*n)/25);let d=Math.hypot((r.x-i)/n-o,(r.y-a)/n-s);t.drag+=(d-t.drag)*Math.min(1,n*7),t.t+=n;let f=t.trail[t.trail.length-1];Math.hypot(r.x-f.x,r.y-f.y)>.4&&t.trail.push({x:r.x,y:r.y,drag:t.drag})}function uv(e,t=3){let n=e.drag,r=dv(e).y;for(let i=e.trail.length-1;i>0&&r-e.trail[i].y<t;i--)n=Math.max(n,e.trail[i].drag);return n}var dv=e=>e.pts[25],fv=(e,t,n)=>{let r=dv(t);return t.t>16||r.y>Math.min(77,n.y+9)||t.t>.8&&X(e.depth,r.x,r.y)<.12},pv=e=>({...e,pts:e.pts.map(e=>({...e})),trail:e.trail.slice(-12).map(e=>({...e})),rod:{...e.rod}});function mv(e,t,n,r,i,a=6){let o=pv(t),s=o.t;i&&cv(o,i.x,i.y,Math.hypot(i.x,i.y));let c=o.pts.map(e=>({...e})),l=[{...dv(o),drag:o.drag}],u=-1,d=0;for(;o.t-s<a&&!fv(e,o,n);){o.rod=ov(n,dv(o)),lv(e,o,iv);let t=dv(o),i=l[l.length-1];Math.hypot(t.x-i.x,t.y-i.y)>.5&&l.push({x:t.x,y:t.y,drag:o.drag}),d=o.drag>r?d+iv:0,u<0&&d>.12&&(u=o.t-s-d)}let f=o.t-s;return{path:l,line:c,clean:u<0?f:u,end:f}}var hv=e=>E(2.5,1.5,e.fussy)*O[e.species].lane,gv=(e,t)=>E(.5,.24,e.fussy)*(t.forgiving?1.4:1),_v=e=>E(.35,.62,e.fussy),vv=.55;function yv(e,t,n,r,i){if(d[t].level===`swing`)return r<.55?`still`:e.fussy>.68?`chase`:`take`;let a=i.size??d[t].sizes[0],o=i.real??a,s=h(t,a,n,o,0),c=h(t,a,n,o,i.picky??0);return s<.33?`ignore`:s<_v(e)?`fly`:c<_v(e)?`size`:r>gv(e,i)?`drag`:`take`}function bv(e,t,n,r=0,i=0){if(e===`drag`)return`It came up, looked and turned away. Your fly was moving faster or slower than its water.`;if(e===`ignore`)return`It never moved. Your fly drifted through the right lane, but it is not on the menu.`;if(e===`size`)return`So close to it that its nose touched. Right insect, wrong size: yours is too ${r<i?`big`:`small`}.`;if(e===`chase`)return`It followed, almost had it and thought better of it. This one is too careful for a chase.`;if(e===`still`)return`It watched your streamer drift by like a dead leaf. This is the one fly that should be pulled.`;if(e===`asleep`)return`Nothing. It is there, and it is not feeding.`;let a=d[t].level,o=n.rise===`none`||n.rise===`back`||n.rise===`dimple`;return a===`surface`&&o?`It looked and sank back. A clean drift, but your fly is riding too high.`:a===`under`&&!o?`A flash, then nothing. A clean drift, but your fly is too deep.`:`It looked closely and turned away. The drift was clean, so think about the fly.`}function xv(e,t,n,r,i,a){let o=Math.hypot(e.x-t,e.y-n),s=n<e.y,c=e.old?.quirk===`wary`?1.5:1;return T((s?24*c-o:13*c-o)/12)*((s?.08:.012)+r*.13)*i*O[e.species].wary*(a?.35:1)}function Sv(e){let t=new Uint8Array(3840),n=[Math.floor(e.start.y)*48+Math.floor(e.start.x)];t[n[0]]=1;let r=(t,n)=>e.depth[n*48+t]>2.6||nv(e.depth[n*48+t],e.speed[n*48+t])>=1||e.rocks.some(e=>!e.submerged&&Math.hypot(t+.5-e.x,n+.5-e.y)<e.r);for(;n.length;){let e=n.pop(),i=e%48,a=e/48|0;for(let[e,o]of[[i-1,a],[i+1,a],[i,a-1],[i,a+1]])e<0||o<0||e>=48||o>=78||t[o*48+e]||r(e,o)||(t[o*48+e]=1,n.push(o*48+e))}return t}function Cv(e,t,n,r=0){let i=null;for(let a of[!1,!0])for(let o of[8,13,18,3])for(let s of a?[5,-5,9,-9,15,-15,22,-22]:[5,-5,9,-9,14,-14,20,-20])for(let c of a?[5]:[4,6]){let l={x:t.x+s,y:Math.min(76,t.y+o)};if(l.x<.5||l.x>47.5||!n[Math.floor(l.y)*48+Math.floor(l.x)])continue;let u={x:t.laneX,y:t.laneY-c};if(C0(e,l,u))continue;let d=sv(ov(l,u),u,{slack:av.slack,reach:0}),f=!1;for(let n=0;n<600&&!fv(e,d,l);n++){a&&!f&&d.t>.3&&(cv(d,0,-1),f=!0),d.rod=ov(l,dv(d)),lv(e,d,1/60);let n=dv(d);if(Math.abs(n.x-t.laneX)>5)break;if(n.y>=t.laneY){Math.abs(n.x-t.laneX)<1.5&&(!i||uv(d)<i.drag)&&(i={ax:l.x,ay:l.y,tx:u.x,ty:u.y,mend:a,drag:uv(d)});break}}if(i&&i.drag<r)return i}return i}function wv(e,t){let n=x(e.seed+611);if(n()>.36)return null;let r=[];for(let t of e.logs)r.push({x:t.x1,y:t.y1+.5,what:`log`});for(let t=16;t<66;t+=3)e.wood.left[t]&&r.push({x:e.left[t]-1,y:t,what:`willow`}),e.wood.right[t]&&r.push({x:e.right[t]+1,y:t,what:`willow`});for(let t of e.rocks)t.submerged||r.push({x:t.x,y:t.y+t.r,what:`rock`});let i=r.filter(e=>{for(let n=0;n<6.3;n+=.5)for(let r of[1,2.4]){let i=Math.floor(e.x+Math.cos(n)*r),a=Math.floor(e.y+Math.sin(n)*r);if(i>=0&&a>=0&&i<48&&a<80&&t[a*48+i])return!0}return!1});return i.length?C(n,i):null}var Tv={kind:`riffle`,seed:81,fish:2,start:{x:38.6,y:57},stand:{x:35.5,y:49.5},land:{x:17.5,y:33.5},wait:.5},Ev=()=>({id:`lesson`,row:0,col:0,kind:Tv.kind,hatch:`dun`,seed:Tv.seed,next:[],prize:`word`,big:!1}),ey=null,ty=null,ny=localStorage.getItem(`hw.mute`)===`1`,ry=()=>ny;function iy(){if(ey){ey.state===`suspended`&&ey.resume();return}ey=new AudioContext;let e=ey.createBuffer(1,ey.sampleRate*4,ey.sampleRate),t=e.getChannelData(0),n=0;for(let e=0;e<t.length;e++)n=n*.97+(Math.random()*2-1)*.03,t[e]=n*5+(Math.random()*2-1)*.05;let r=ey.createBufferSource();r.buffer=e,r.loop=!0;let i=ey.createBiquadFilter();i.type=`bandpass`,i.frequency.value=620,i.Q.value=.4,ty=ey.createGain(),ty.gain.value=0,r.connect(i).connect(ty).connect(ey.destination),r.start()}document.addEventListener(`visibilitychange`,()=>{ey&&(document.hidden?ey.suspend():ey.resume())});function ay(e){ey&&ty&&ty.gain.setTargetAtTime(ny?0:e,ey.currentTime,.6)}function oy(e,t,n,r=.12,i=`sine`){if(!ey||ny)return;let a=ey.createOscillator(),o=ey.createGain(),s=ey.currentTime;a.type=i,a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(t,s+n),o.gain.setValueAtTime(r,s),o.gain.exponentialRampToValueAtTime(8e-4,s+n),a.connect(o).connect(ey.destination),a.start(),a.stop(s+n)}var sy=e=>{try{navigator.vibrate?.(e)}catch{}},cy=localStorage,ly=`hw.guest`,uy=`hw-guest.`,dy=cy.getItem(ly)===`1`,fy=dy?uy:`hw.`,py=[`hw.mute`,`hw.detail`,ly],my=e=>{for(let t of Object.keys(cy))t.startsWith(e)&&!py.includes(t)&&cy.removeItem(t)},hy={get:e=>cy.getItem(fy+e),set:(e,t)=>cy.setItem(fy+e,t),drop:e=>cy.removeItem(fy+e)};function gy(){my(uy),cy.setItem(ly,`1`),location.reload()}var _y={pace:1.15,forgive:1,strike:1,...JSON.parse(hy.get(`tune`)??`{}`)},vy={every:.14},yy={on:hy.get(`guide`)!==`0`},by={dimple:.45,fly:.35,back:.8,nose:.85,splash:1.1,plop:1.4,none:0,eat:1.3,bolt:1.2},xy=1.4,Sy=7,Cy=.4,wy=class{run;node;view;hooks;lesson;rv;fish;phase=`idle`;me;vel={x:0,y:0};aim={x:24,y:40};drift=null;fightS=null;t=0;drain=0;casts=0;moved=!1;mended=!1;paths=[];picked=-1;frozen=!1;slow=1;floats=[];rings=[];rises=new Map;hold=!1;holdX=0;bt=0;need=0;take=null;look=null;grab=null;flip=null;future=null;hint=null;shown=!1;sunk=0;ticking=!1;snagged=null;rolled=!1;taken=!1;bumps=0;bumpsTo=10;dist=0;part;wary=1;glare=!1;doomed=null;told=new Set;ghost=null;quality=1;tapped=!1;judged=new Set;acc=0;was=[];futureAt=0;hinted=!1;lastY=0;wadeTo=null;pace=0;balked=!1;step=0;down=null;used=!1;holdX0=0;r=x(1);clickT=0;constructor(e,t,n,r,i=!1){this.run=e,this.node=t,this.view=n,this.hooks=r,this.lesson=i;let a=t.kind===`boss`,o=g[e.sky],s=ue(e),c={...s,wood:e.first?t.row?s.wood*.6:0:s.wood};this.rv=function(e){let t=e.lies??3,n=null;for(let r=0;r<12;r++){let i=_0({...e,seed:e.seed+r*104729,lies:t+3}),a=Sv(i),o=[],s=[];for(let e of i.lies){if(o.length>=t)break;let n=Cv(i,e,a,.2);n&&n.drag<.22&&(o.push(e),s.push(n))}let c={...i,lies:o,mask:a,ways:s,found:wv(i,a)};if(o.length>=Math.min(2,t))return c;(!n||o.length>n.lies.length)&&(n=c)}return n}({kind:t.kind,seed:t.seed,flow:i?1:o.flow,lies:a?2:3,...i?{}:{water:c,up:Ce(t)}}),this.fish=function(e,t,n){let r=n.water??j,i=r===j,a=x(e.seed+404);return e.lies.slice(0,n.fewer?Math.max(1,e.lies.length-1):99).map((e,o)=>{let s=o===0,c=s?n.boss??null:null,l=c?c.species:function(e,t){let n=t();for(let[t,r]of e.species)if((n-=r)<=0)return t;return e.species[0][0]}(r,a),u=O[l],d=!!n.big&&s,f=E(8,15,n.level)+(s?S(t,2,4):S(t,-1,2)),p=T(n.level*.55+(s?.38:.05)+S(t,-.06,.12)),m=c?c.long:i?f:E(r.inches[0],r.inches[1],p)*(d?1.22:1),h=T(n.level*.6+(s?.1:0)+r.fussy+u.fussy+(d?.12:0)+S(t,-.05,.05));return{lie:e,x:e.x,y:e.y,inches:Math.round(m*2)/2,species:l,old:c,big:d,fussy:c?T(.8+r.fussy*.6,.6,.9):h,alarm:0,refusals:0,down:!1,caught:!1,rested:!1,nextRise:S(t,1,4),lastWhy:``}})}(this.rv,x(t.seed+5),{level:Ce(t),boss:a?e.old:null,...i?{}:{big:t.big,water:c,fewer:e.omen.fewer}}),this.part=ve(e,t),i||(this.wary=e.omen.wary??1,this.glare=!!e.omen.glasses,e.omen={}),this.me={...i?Tv.start:this.rv.start},i&&(this.fish=[this.fish[Tv.fish]],Object.assign(this.fish[0],{inches:11,fussy:0})),this.r=x(t.seed+9),ay(.05+.05*o.flow)}get hatch(){return m[ve(this.run,this.node)]}get real(){return ye(this.run,this.node)}get temp(){return P(ue(this.run),this.run.sky,this.run.minutes,this.node.row)}get old(){return this.fish.find(e=>e.old)??null}spotted=!1;lastNo={v:``,id:``,n:0};known(e){return!e.old||this.spotted||this.run.words.includes(`lie`)}watchFor(){let e=this.old;return!e||e.down||e.caught?``:this.waiting?(this.quiet=!0,`No sign of ${rt(e.old.name)}. Nothing that size moves in this much light.`):this.known(e)?``:(this.spotted=!0,`Then one heavy rise, and a wide slow ring. That is ${rt(e.old.name)}. You mark the place.`)}quiet=!1;studied=!1;get waiting(){let e=this.old;return!!e&&!e.down&&!e.caught&&e.old.quirk===`dusk`&&this.run.minutes<1110}has(e){return!this.lesson&&(this.run.skills.includes(e)||e===`glasses`&&this.glare)}pass(e){if(this.lesson)return;B(this.run,e);let t=ve(this.run,this.node);t!==this.part&&(this.part=t,this.hooks.say(`The river has changed its mind. ${this.hatch.clue}`,`clue`),this.hooks.note(`part`))}get rod(){return ov(this.me,this.phase===`drift`&&this.drift?dv(this.drift):this.aim)}get active(){return this.fish.filter(e=>!e.down&&!e.caught)}get helped(){return this.lesson||yy.on}get onSpot(){return Math.hypot(this.me.x-Tv.stand.x,this.me.y-Tv.stand.y)<1.6}get why(){return this.lesson&&!this.shown&&this.frozen&&this.phase===`drift`}busy(){return![`idle`,`drained`].includes(this.phase)}outlook(){let e=this.drift,t=this.future;if(!e||!t)return null;let n=this.meets(t);return n?n.drag<=this.limit(e):null}get dragLimit(){return this.drift?this.limit(this.drift):.4}line(){let e=this.drift;if(!e)return[];let t=T(this.acc/iv);return e.pts.map((e,n)=>{let r=this.was[n]??e;return{x:E(r.x,e.x,t),y:E(r.y,e.y,t)}})}pointerDown(e,t,n){if(this.phase===`landed`||this.phase===`drained`||this.phase===`snag`)return;if(this.down={x:e,y:t,t:this.t},this.used=!1,this.holdX0=e,this.holdX=0,this.hold=!0,this.phase===`back`){this.tapped=!0;return}if(this.phase===`drift`){this.why?(this.used=!0,this.shown=!0,this.endDrift()):this.take?.open&&(this.used=!0,this.hook(this.take.f));return}if(this.phase!==`idle`)return;let r=this.view,i=r.x(this.me.x,this.me.y,4),a=r.y(this.me.y),o=r.y(this.me.y,9);Math.hypot(e-i,t-T(t,o,a))<30?(this.phase=`wade`,this.pace=0,this.wadeTo={...this.me}):(this.phase=`aim`,this.setAim(e,t,n))}setAim(e,t,n){let r=this.view.back(e,t-(n?52:0)),i=Math.hypot(r.x-this.me.x,r.y-this.me.y),a=i>46?46/i:1;this.aim={x:T(this.me.x+(r.x-this.me.x)*a,0,48),y:T(this.me.y+(r.y-this.me.y)*a,1,77)}}snap(){this.lesson&&Math.hypot(this.aim.x-Tv.land.x,this.aim.y-Tv.land.y)<4.5&&(this.aim={...Tv.land})}pointerMove(e,t,n){if(this.down&&(this.holdX=T((e-this.holdX0)/90,-1,1),this.phase===`aim`&&this.setAim(e,t,n),this.phase===`wade`&&(this.wadeTo=this.view.back(e,t+(n?-8:0))),this.phase===`drift`&&this.drift&&!this.used&&!this.take&&Math.hypot(e-this.down.x,t-this.down.y)>12)){let n=this.view.back(this.down.x,this.down.y),r=this.view.back(e,t),i=(r.x-n.x)*1.15,a=(r.y-n.y)*1.15,o=Math.min(1,Sy/(Math.hypot(i,a)||1));this.grab||this.hooks.changed(),this.grab={x:i*o,y:a*o},this.futureAt=0}}pointerUp(e=!1){let t=this.down,n=this.grab;this.down=null,this.hold=!1,this.grab=null,t&&(this.phase===`wade`?(this.phase=`idle`,this.wadeTo=null,this.lesson&&Math.hypot(this.me.x-Tv.stand.x,this.me.y-Tv.stand.y)<3&&(this.me={...Tv.stand})):this.phase===`aim`?e?this.phase=`idle`:this.cast():this.phase===`drift`&&!this.used&&this.drift&&(n?!e&&Math.hypot(n.x,n.y)>xy&&this.mend(n):!e&&this.t-t.t<.45&&!(this.lesson&&this.frozen)&&this.lift()),this.hooks.changed())}cast(){if(this.snap(),this.lesson&&(!this.onSpot||Math.hypot(this.aim.x-Tv.land.x,this.aim.y-Tv.land.y)>.1)){this.phase=`idle`,this.hooks.say(this.onSpot?`Aim for the gold target, upstream of the fish.`:`First wade to the gold spot.`,`clue`);return}if(Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y)<7||X(this.rv.depth,this.aim.x,this.aim.y)<.12){this.phase=`idle`,this.hooks.say(`Pick a landing spot on the water.`);return}this.dist=Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y);let e=this.woods(this.aim);this.rolled=!!e&&this.has(`roll`)&&this.dist<=32,this.doomed=e&&!this.rolled?e:null,this.rolled&&this.hooks.note(`behind`),this.phase=`back`,this.bt=0,this.tapped=!1,this.need=.5+this.dist*.014,oy(180,420,.25,.03,`triangle`)}woods(e){return this.lesson?null:C0(this.rv,this.me,e)}log(e){return!this.lesson&&this.rv.logs.some(t=>x0(e.x,e.y,t)<t.r+.35)}catchOn(e,t,n,r){this.drift&&this.paths.push(this.drift.trail),this.drift=null,this.take=this.look=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.snagged={...t,up:n,what:e,tries:0},this.phase=`snag`,this.hold=!1,this.down=null,sy([30,40,30]),oy(260,120,.2,.1,`square`),this.hooks.say(r,`bad`),this.hooks.note(e===`willow`?`behind`:`snag`),this.hooks.snag(this.snagged),this.hooks.changed()}flick(){let e=this.snagged;if(!e)return!1;this.pass(L.flick),e.tries++;let t=this.has(`patient`)||(e.what===`willow`?this.r()<.5:this.me.y<e.y-1);return oy(300,700,.12,.08),t?this.unsnag(e.what===`willow`?`One sharp little flick, and it drops out of the leaves.`:`You were above it. It slides straight back out.`,`good`):(this.hooks.say(e.what===`willow`?`The branch shakes. The fly stays.`:`That sets it deeper. It went in from this side, so it comes out toward the other.`,`bad`),this.hooks.snag(e),this.dusk()),t}get canFetch(){let e=this.snagged;return!!e&&!!this.near(e,e.what===`willow`?7:5)}near(e,t){let n=null,r=t;for(let i=Math.max(4,Math.floor(e.y-t));i<Math.min(77,e.y+t);i++)for(let a=Math.max(1,Math.floor(e.x-t));a<Math.min(47,e.x+t);a++){if(!this.rv.mask[i*48+a])continue;let t=Math.hypot(a+.5-e.x,i+.5-e.y);t<r&&(r=t,n={x:a+.5,y:i+.5})}return n}fetch(){let e=this.snagged,t=e&&this.near(e,e.what===`willow`?7:5);if(e&&t){this.pass(L.fetch),this.me=t,this.moved=!0;for(let e of this.active){let n=Math.hypot(e.x-t.x,e.y-t.y);n<16&&(e.lastWhy=`You walked over to unhook your fly`,this.scare(e,this.has(`feet`)?.3:1.1-n/20))}this.unsnag(`You wade over and pick it out by hand. Anything nearby has gone.`,``)}}breakOff(){this.snagged&&(this.pass(L.snap),this.unsnag(``,``),this.gone(`You point the rod at it, pull straight back and it breaks.`))}unsnag(e,t){this.snagged=null,this.phase=`idle`,this.hooks.snag(null),e&&this.hooks.say(e,t||void 0),this.hooks.changed(),this.dusk()}gone(e){if(this.lesson)return;let t=this.run.tied,n=me(this.run),r=ce(this.run,t);this.hooks.say(`${e} ${n===`same`||r?`${r} left.`:n===`other`?`That was your last ${d[t].name}. You tie on the ${d[this.run.tied].name}.`:`That was your last fly.`}`,`bad`),this.hooks.changed(),n===`last`&&!this.run.over&&this.hooks.empty()}dusk(){this.run.minutes>=1230&&this.hooks.dark()}rest(){if(this.phase!==`idle`)return;this.pass(L.rest);let e=0;for(let t of this.fish)t.alarm=0,t.down&&!t.caught&&!t.rested&&t.old?.quirk!==`once`&&(t.down=!1,t.rested=!0,t.refusals=0,t.nextRise=1,e++);this.hooks.say(e?`Twenty quiet minutes. ${e===1?`A fish is`:`${e} fish are`} feeding again.`:`Twenty quiet minutes. Everything settles.`,`good`),this.hooks.changed(),this.dusk()}wait(){if(this.phase===`idle`&&this.waiting){this.pass(at-this.run.minutes);for(let e of this.fish)e.alarm=0;this.hooks.say(`The sun leaves the water. Something large moves up into the lane.`,`good`),this.hooks.changed()}}get opts(){return{slack:this.has(`slack`)?1.24:av.slack,reach:this.has(`reach`)?4.5:0}}get how(){return{forgiving:this.has(`tippet`),size:this.run.size,real:this.real,picky:ue(this.run).picky}}get dim(){let e=this.run.minutes;return this.run.sky===`overcast`||this.run.sky===`runoff`||e<540||e>1080}limit(e){let t=dv(e).y,n=this.active.filter(e=>e.lie.laneY>t).sort((e,t)=>e.lie.laneY-t.lie.laneY)[0];return n?gv(n,{forgiving:this.has(`tippet`)})*_y.forgive:.4}meets(e){for(let t=1;t<e.path.length;t++)for(let n of this.active){let r=e.path[t-1],i=e.path[t],a=n.lie;if(r.y<a.laneY&&i.y>=a.laneY&&Math.abs(i.x-a.laneX)<hv(n))return{f:n,drag:Math.max(...e.path.slice(0,t+1).filter(e=>a.laneY-e.y<3).map(e=>e.drag))}}return null}mend(e){let t=this.drift,n=this.limit(t),r=mv(this.rv,t,this.me,n),i=mv(this.rv,t,this.me,n,e),a=i.clean-r.clean;if(this.lesson){let t=this.meets(i);if(!t||t.drag>n){this.hooks.say(e.y>-1?`That way, the fast water still has your line. Push it upstream, toward the top of the screen.`:`Almost. Push it a little farther, until the path ahead turns gold.`,`clue`);return}}this.flip={t:0,from:this.line(),push:e},cv(t,e.x,e.y,Math.hypot(e.x,e.y)),this.was=t.pts.map(e=>({...e})),this.mended=!0,this.hint=null,this.futureAt=0,this.hooks.note(`mend`),oy(300,520,.16,.05),sy(12);let o=Math.round(a);this.hooks.say(a>.6?`Good mend. ${o<2?`A second`:`${o} seconds`} more of clean drift.`:a<-.6?`Wrong way. Now the current will pull your fly sooner.`:r.clean>r.end-.3?`No harm done, but that drift was already clean.`:`That changed little. Look for the fast water that is pulling your line.`,a>.6?`good`:`clue`)}lift(){let e=this.take;if(e?.open)return this.hook(e.f);e&&(this.hooks.say(`Too soon. Let it turn down with the fly, then lift.`,`bad`),this.hooks.note(`strike`),this.scare(e.f,.25),this.take=null),this.endDrift()}endDrift(){this.drift&&(this.paths.push(this.drift.trail),this.paths.length>8&&this.paths.shift()),this.drift=null,this.take=null,this.look=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.sunk=0,this.ticking=!1,this.phase=`idle`,this.hooks.changed(),this.dusk()}ring(e,t,n,r=0){this.rings.push({x:e,y:t,t:0,kind:n,big:r,fresh:!0})}scare(e,t){this.lesson||e.down||e.caught||(e.alarm+=t,e.alarm>=1&&(e.down=!0,e.lastWhy||=`Spooked`,this.ring(e.x,e.y,`bolt`,1),oy(140,60,.3,.1)))}land(){let e=(1-this.quality)*(this.lesson?0:2.8),t=this.r()*6.28,n={x:this.aim.x+Math.cos(t)*e,y:this.aim.y+Math.sin(t)*e};if(this.drift=sv(this.rod,n,this.opts),this.was=this.drift.pts.map(e=>({...e})),this.acc=0,this.phase=`drift`,this.judged.clear(),this.lastY=n.y,this.casts++,this.mended=!1,this.hinted=!1,this.hint=null,this.future=null,this.futureAt=0,this.sunk=this.has(`tuck`)&&d[this.run.tied].sink?2:0,this.bumps=0,this.ticking=!1,this.bumpsTo=S(this.r,8,15),this.log(n))return this.pass(L.cast),this.catchOn(`log`,n,.6,`Your fly lands on the log, and stays there.`);this.ring(n.x,n.y,`fly`,1-this.quality),oy(900,500,.08,.05);for(let e of this.active)this.drift.pts.some((t,n)=>n<21&&n>4&&Math.hypot(t.x-e.x,t.y-e.y)<1.7)?(e.lastWhy=`You lined it`,this.scare(e,.5),this.hooks.say(`Your line fell right over a fish. Watch the angle.`,`bad`),this.hooks.note(`lining`)):Math.hypot(n.x-e.x,n.y-e.y)<2.5&&this.scare(e,.12+(1-this.quality)*.4);let r=this.active.find(e=>Math.abs(n.x-e.lie.laneX)<4&&n.y>e.lie.laneY-1&&n.y<e.lie.laneY+7);r&&(r.lastWhy=`Your fly landed behind its nose`,this.float(r,`Too close`),this.hooks.say(`Your fly landed too close to see. Aim 5 or 6 feet upstream of the rings and let it drift down.`,`clue`)),this.pass(L.cast),this.hooks.changed()}float(e,t){this.floats.push({x:e.lie.laneX,y:e.lie.laneY-1.5,t:0,text:t})}check(){let e=this.drift,t=dv(e),n=this.run.tied;if(!this.take&&!this.look)for(let r of this.active){let i=r.lie;if(this.judged.has(r)||!(this.lastY<i.laneY&&t.y>=i.laneY))continue;let a=Math.abs(t.x-i.laneX);if(this.judged.add(r),a>hv(r)){if(a<7){let e=Math.max(1,Math.round(a)),n=t.x<i.laneX?`left`:`right`;r.lastWhy=`Your fly passed ${e} ft to its ${n}`,this.float(r,`${e} ft ${n}`),this.hooks.say(`So close. A fish let your fly pass ${e} feet to the ${n}. Trout rarely move far to eat.`,`clue`),this.hooks.note(`lane`)}continue}let o=d[n],s=X(this.rv.depth,i.laneX,i.laneY);if(o.sink&&this.sunk<s*Cy){r.lastWhy=`Your ${o.level===`swing`?`streamer`:`nymph`} had not sunk`,this.float(r,`Too high`),this.hooks.say(`It passed over its head. Your fly was ${Math.max(1,Math.round(this.sunk*12))} inches down in ${s.toFixed(1)} feet of water. Land it farther upstream.`,`clue`),this.hooks.note(`depth`);continue}let c=o.level===`swing`,l=r.old?.quirk===`dusk`&&this.run.minutes<1110,u=yv(r,n,this.hatch,(c?e.drag:uv(e))/_y.forgive,this.how),f=l?`asleep`:u===`take`&&c&&r.fussy>.3&&!this.dim?`chase`:u;if(c&&e.drag>=.55&&this.hooks.note(`swing`),f===`take`)this.take={f:r,t:0,open:!1},this.grab=null,r.lastWhy=`It ate, and you missed`;else{let e=f===`ignore`||f===`still`||f===`asleep`;r.lastWhy={drag:`Refused: drag`,fly:`Refused: wrong fly`,size:`Refused: wrong size`,chase:`Followed, then turned back`,still:`Your streamer hung still`,asleep:`Not feeding yet`,ignore:`Ignored your fly`}[f],this.look={f:r,t:0,away:!e},r.old&&(this.spotted=!0);let t=f===this.lastNo.v&&n===this.lastNo.id;this.lastNo={v:f,id:n,n:t?this.lastNo.n+1:1},this.lesson||this.hooks.say(this.lastNo.n>1&&(f===`ignore`||f===`fly`||f===`size`)?f===`size`?`The same answer. Same fly, other size.`:`The same answer as last time. Try something that isn't ${/^[AEIOU]/.test(d[n].name)?`an`:`a`} ${d[n].name}.`:bv(f,n,this.hatch,this.run.size,this.real),`clue`),this.lesson||this.float(r,{drag:`Dragging`,fly:`Wrong fly`,size:`Wrong size`,chase:`Changed its mind`,still:`Make it move`,asleep:`Not feeding`,ignore:`Wrong fly`}[f]),this.hooks.note(f===`drag`?`drag`:f===`size`?`size`:c?`swing`:`match`),r.refusals+=+!e,this.scare(r,e?.06:r.old?.quirk===`once`?.55:.2)}break}!this.take&&e.t>1&&e.drag>1.1&&this.hooks.note(`drag`),this.lastY=t.y}hook(e){this.drift&&this.paths.push(this.drift.trail),this.take=null,this.look=null,this.drift=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.phase=`fight`,sy(60),oy(220,660,.18,.14),this.hooks.note(`lane`),this.ring(e.lie.laneX,e.lie.laneY,`bolt`,1),e.x=e.lie.laneX,e.y=e.lie.laneY,this.fightS={f:e,tension:.45,stamina:1,run:1.1,next:0,dir:this.r()<.5?-1:1,slack:0,hot:0,len:Math.hypot(e.x-this.me.x,e.y-this.me.y),t:0,side:0,to:null,turned:0,jump:0,air:0},this.hooks.fight(this.fightS),this.hooks.changed()}refuge(e){let t=this.rv,n=[];for(let e of t.logs)for(let t of[.35,.65,.95])n.push({x:E(e.x0,e.x1,t),y:E(e.y0,e.y1,t)+.6,what:`the log`});for(let e of t.rocks)!e.submerged&&e.r>1&&n.push({x:e.x,y:e.y+e.r*.4,what:`the boulder`});for(let e of t.weeds)n.push({x:e.x,y:e.y,what:`the weed`});if(t.undercut){let r=t.undercut,i=T(e.y,r.y0+4,r.y1-4);n.push({x:r.side<0?t.left[i|0]+.5:t.right[i|0]-.5,y:i,what:`the bank`})}let r=t=>Math.hypot(t.x-e.x,t.y-e.y);return n.filter(e=>r(e)>3.5&&r(e)<20).sort((e,t)=>r(e)-r(t))[0]??null}stepFight(e){let t=this.fightS,n=t.f,r=O[n.species],i=T((n.inches-7)/20),a=this.lesson||this.run.first&&!this.node.row,o=a?0:n.old?n.old.quirk===`cover`?1.1:.45:r.cover*(this.run.first?.4:.7),s=t.jump;if(t.t+=e,t.next-=e,t.run-=e,t.jump=Math.max(0,t.jump-e),t.next<=0){let e=this.r()<.35+i*.3+t.stamina*.2||o>1&&t.t<4;if(e){t.run=S(this.r,.7,1.3)+i*.9,t.dir=this.r()<.6?-t.dir:t.dir,sy(30),t.to=null;let e=this.r();e<o&&t.stamina>.18?(t.to=this.refuge(n),t.to&&(t.dir=t.to.x<n.x?-1:1,t.turned=0,t.run=9)):!a&&e>1-r.jump*.8&&t.stamina>.25&&(t.jump=1.25,t.run=1.25,this.ring(n.x,n.y,`bolt`,1))}t.next=S(this.r,1.3,2.6)*(n.old?.75:1)+(e?Math.min(3,t.run):0)}let c=t.run>0,l=this.hold?-this.holdX*t.dir:0,u=t.jump>0&&t.jump<.95,d=u?Math.sin((1-t.jump/.95)*Math.PI):0,f=l>.35?.42:1;t.side=l,t.air=d*(1.2+i*2.2),s>=.95&&u&&(this.ring(n.x,n.y,`splash`,1),oy(200,700,.2,.12)),s>0&&t.jump===0&&(this.ring(n.x,n.y,`eat`,1),oy(500,100,.3,.14),this.hooks.note(`jump`));let p=u?this.hold?1.2:.34:(this.hold?.56:.13)+(c?(.26+i*.3)*(this.hold?f:.7)*(.45+t.stamina*.55):0)+(this.has(`tippet`)?.05:0);t.tension+=(p-t.tension)*Math.min(1,e*(u?7:4.5)),t.stamina-=e*t.tension*(.13-i*.075)*(1+Math.max(0,l)*1.1)*(n.old?.5:1+T((10-n.inches)/4)*1.5),l>.4&&this.hooks.note(`side`);let m=this.me.x-n.x,h=this.me.y-n.y,g=Math.hypot(m,h)||1;if(t.to){let r=t.to,a=r.x-n.x,o=r.y-n.y,s=Math.hypot(a,o)||1,c=T(l,-.4,1)*(this.has(`side`)?2:1);t.turned+=Math.max(0,c)*e;let u=(2.5+i*2.6)*(1-Math.min(1.1,Math.max(0,c)*.85));if(n.x+=a/s*u*e,n.y+=o/s*u*e,this.hooks.note(`cover`),t.turned>.75)t.to=null,t.run=0,t.next=S(this.r,1.2,2.2),this.hooks.say(`You turned it.`,`good`),sy(20);else if(s<1.3)return this.lose(`It got into ${r.what} and broke you off. Lean the other way, early.`,!0)}else{let r=this.hold&&!c?2.6+(1-t.stamina)*4.5:0,a=c?4+i*5:1;n.x+=(m/g*r+t.dir*a*.9+X(this.rv.u,n.x,n.y)*.3)*e,n.y+=(h/g*r-(c?a*.35:0)+X(this.rv.v,n.x,n.y)*.25)*e}let _=this.rv.left[T(n.y,0,79)|0]+1.5,v=this.rv.right[T(n.y,0,79)|0]-1.5;if(!t.to&&(n.x<_||n.x>v)&&(n.x=T(n.x,_,v),t.dir*=-1),n.y=T(n.y,6,76),t.len=g,t.hot=t.tension>.92?t.hot+e:Math.max(0,t.hot-e*2),t.slack=t.tension<.2&&!c?t.slack+e:Math.max(0,t.slack-e*2),!u&&this.r()<e*(c?9:2)&&this.ring(n.x,n.y,c?`splash`:`dimple`,i),this.hold&&!c&&(this.clickT+=e,this.clickT>.11&&(this.clickT=0,oy(1500,1100,.02,.025,`square`))),t.hot>(u?.42:.55))return this.lose(u?`It fell back on a tight line, and the tippet broke. When it jumps, let go.`:`It ran, you held on and the tippet snapped. When it wants to go, let it.`,!0);if(t.slack>2.4)return this.lose(`The line went slack and the hook fell out. Keep a bend in the rod.`);!t.to&&!u&&(t.stamina<=0||t.stamina<.25&&g<6)&&this.net(n)}net(e){let t=!this.lesson&&this.temp>=68,n={inches:e.inches,species:e.species,where:e.lie.why,old:e.old?.id??null,fly:this.run.tied,size:this.run.size,minutes:this.run.minutes,dist:Math.round(this.dist),mended:this.mended,helped:yy.on,nth:this.fish.filter(e=>e.caught).length+1};e.caught=!0,this.phase=`landed`,this.fightS=null,this.hooks.fight(null),this.lesson||this.run.caught.push(n),e.old&&(this.run.over=`won`),e.lastWhy=`Landed`,oy(440,880,.35,.12),sy([40,60,40]),this.hooks.note(`release`),t&&this.hooks.note(`warm`),e.x=e.lie.x,e.y=e.lie.y;let r=this.run.over;this.pass(L.land+(t?L.revive:0)),r&&(this.run.over=r),this.hooks.landed(e,n,t),this.hooks.changed()}lose(e,t=!1){let n=this.fightS.f;n.down=!this.lesson,n.rested=!0,n.lastWhy=t?`Hooked, then broke you off`:`Hooked, then lost`,this.ring(n.x,n.y,`bolt`,1),n.x=n.lie.x,n.y=n.lie.y,this.fightS=null,this.phase=`idle`,this.hooks.fight(null),t?(this.pass(L.snap),this.gone(e)):this.hooks.say(e,`bad`),oy(300,80,.4,.12),sy(120),this.hooks.changed(),this.dusk()}resume(){this.phase===`landed`&&(this.phase=`idle`)}finish(){this.phase=`drained`,this.hooks.note(`seam`)}get flow(){return this.frozen?0:_y.pace*this.slow}stopped(){if(!this.lesson)return!1;let e=this.drift;return this.phase===`back`?this.bt>=this.need&&!this.tapped:this.phase!==`drift`||!e?!1:this.shown?e.t>Tv.wait&&!this.mended||!!this.take?.open:!!this.look&&this.look.t>.7}tick(e){let t=Math.min(.05,e);this.t+=t,this.vel={x:0,y:0};let n=this.drift;this.frozen=this.stopped(),this.slow+=((this.grab?this.helped?.1:.35:1)-this.slow)*Math.min(1,t*14);let r=t*(this.grab?this.slow:1),i=t*this.flow;for(let e of this.floats)e.t+=t;this.floats=this.floats.filter(e=>e.t<2.4),this.drain+=(+(this.phase===`drained`)-this.drain)*Math.min(1,t*2.6);for(let e of this.rings)e.t+=this.frozen?t*.15:r,e.y+=X(this.rv.v,e.x,e.y)*i,e.x+=X(this.rv.u,e.x,e.y)*i;this.rings=this.rings.filter(e=>e.t<2.2);for(let[e,t]of this.rises)(t.t+=r)>1.1&&this.rises.delete(e);if(this.flip&&(this.flip.t+=t)>.42&&(this.flip=null),this.phase===`drained`||this.phase===`landed`)return;let a=this.phase===`wade`&&this.wadeTo?this.wade(r):0;if(!(a<0)){if(this.phase!==`fight`&&this.watch(r,a),this.phase===`back`){this.frozen?this.bt=this.need:this.bt+=r;let e=this.bt-this.need;if(this.tapped||e>.5){let t=Math.abs(e);if(this.quality=this.tapped?t<.17?1:T(1-(t-.17)*2,.3,.92):.4,this.casts<3&&this.hooks.say(this.quality===1?`Clean cast.`:e<0?`Early. The line had not straightened behind you.`:`Late. The line was already falling.`,this.quality===1?`good`:`clue`),this.doomed){let e=this.doomed;return this.doomed=null,this.pass(L.cast),this.catchOn(`willow`,e,6,`The line stops dead behind you. Willows.`)}this.phase=`forward`,this.bt=0,oy(420,180,.22,.03,`triangle`)}}else this.phase===`forward`?(this.bt+=r,this.bt>.42&&this.land()):this.phase===`drift`&&n?this.stepDrift(n,r,i):this.phase===`fight`&&this.stepFight(r)}}stepDrift(e,t,n){for(this.acc+=n;this.acc>=.016666666666666666&&this.drift;){if(this.acc-=iv,this.was=e.pts.map(e=>({...e})),e.rod=this.rod,lv(this.rv,e,iv),!this.lesson&&this.under(e))return;this.check()}if(this.look&&(this.look.t+=this.frozen?0:t)>1.3&&(this.look=null),this.take){let n=this.take;this.frozen||(n.t+=t);let r=.42+O[n.f.species].pause;!n.open&&n.t>r&&(n.open=!0,this.ring(dv(e).x,dv(e).y,`eat`,T((n.f.inches-8)/14)),oy(500,140,.16,.16),sy(35),this.hooks.changed()),n.t>r+1.05*_y.strike&&(this.hooks.say(`It ate and spat it out. Lift when you see the take.`,`bad`),this.hooks.note(`strike`),this.scare(n.f,.25),this.take=null)}if((this.helped||this.grab)&&!this.take&&this.t>this.futureAt){this.futureAt=this.t+vy.every;let t=this.limit(e);if(this.future=mv(this.rv,e,this.me,t,this.grab??void 0),this.helped&&!this.hinted&&d[this.run.tied].level!==`swing`&&e.t>(this.lesson?Tv.wait:.3)){this.hinted=!0;let n=this.meets(this.future);n&&n.drag>t&&(!this.lesson||this.shown)&&(this.hint=this.lesson?{x:0,y:-5}:function(e,t,n,r){let i=mv(e,t,n,r).clean,a=null;for(let o=0;o<8;o++)for(let s of[3.5,6]){let c=o/8*Math.PI*2,l={x:Math.sin(c)*s,y:-Math.cos(c)*s},u=mv(e,t,n,r,l).clean-i;u>(a?.gain??.6)+.15&&(a={push:l,gain:u})}return a}(this.rv,e,this.me,t)?.push??null,this.hooks.changed())}}this.phase===`drift`&&!this.take&&!this.look&&fv(this.rv,e,this.me)&&this.endDrift()}under(e){let t=d[this.run.tied],n=dv(e),r=X(this.rv.depth,n.x,n.y);return!this.take&&this.log(n)?(this.catchOn(`log`,n,.3,`The current carries your fly into the log, and the hook finds it.`),!0):t.sink?(this.sunk=Math.min(r,this.sunk+t.sink*iv*(1-Math.min(.75,e.drag*.5))),this.ticking=this.sunk>r-.12,this.ticking&&!this.take&&(this.bumps+=X(this.rv.speed,n.x,n.y)*iv),X(this.rv.weed,n.x,n.y)>.5&&this.sunk>r*.35&&!this.take?(this.hooks.say(`Weed on your hook. Clear it, and use the open lanes between the beds.`,`clue`),this.endDrift(),!0):(this.ticking&&this.bumps>1&&!this.told.has(`tick`)&&(this.told.add(`tick`),this.hooks.say(`Your fly is ticking along the bottom. Good. Tap to lift it before it sticks.`,`clue`)),this.bumps>this.bumpsTo&&!this.take&&(this.catchOn(`rock`,n,-r,`It ticked along the bottom one stone too long. Now it is stuck.`),!0))):!1}wade(e){let t=this.wadeTo.x-this.me.x,n=this.wadeTo.y-this.me.y,r=Math.hypot(t,n),i=0;if(r<=.4)return this.pace=0,0;this.pace+=(Math.min(function(e,t,n,r,i){let a=X(e.depth,t,n),o=X(e.u,t,n),s=X(e.v,t,n),c=Math.hypot(o,s),l=(o*r+s*i)/((c||1)*(Math.hypot(r,i)||1)),u=nv(a,c);return tv*rv(a)*(1-.3*u)*(1+.25*u*l)}(this.rv,this.me.x,this.me.y,t,n),r*1.8)-this.pace)*Math.min(1,e*4.5);let a=this.pace,o=(e,t)=>e>.5&&t>4&&e<47.5&&t<77&&this.rv.mask[(t|0)*48+(e|0)],s=this.me.x+t/r*a*e,c=this.me.y+n/r*a*e,l={...this.me};if(o(s,c)?(this.me={x:s,y:c},i=a):Math.abs(t)>.2&&o(s,this.me.y)?this.me.x=s:Math.abs(n)>.2&&o(this.me.x,c)?this.me.y=c:this.pace=0,i=Math.hypot(this.me.x-l.x,this.me.y-l.y)/Math.max(e,1e-4),!this.balked&&!o(s,c)){let e=(c|0)*48+(s|0),t=this.rv.depth[e]??0,n=nv(t,this.rv.speed[e]??0)>=1;(n||t>2.6)&&(this.balked=!0,this.hooks.say(n?`Too strong to stand in. Deep is fine and fast is fine, but not both.`:`Too deep to wade. Go around, or cast from here.`,`clue`))}return e>0&&(this.vel={x:(this.me.x-l.x)/e,y:(this.me.y-l.y)/e}),this.step+=i*e,this.step>3&&(this.step=0,this.moved=!0,this.pass(1),this.pickUp(),this.hooks.changed(),X(this.rv.depth,this.me.x,this.me.y)>0&&(this.ring(this.me.x,this.me.y,`dimple`,0),oy(200,130,.09,.04))),this.run.minutes>=1230?(this.phase=`idle`,this.hooks.dark(),-1):i}pickUp(){let e=this.rv.found;if(this.lesson||this.taken||!e||Math.hypot(e.x-this.me.x,e.y-this.me.y)>3)return;this.taken=!0;let t=x(this.node.seed+21),n=f.filter(e=>!le(this.run).includes(e)),r=C(t,n.length?n:f);fe(this.run,r,2),this.hooks.found(r)}watch(e,t){let n=g[this.run.sky].wary*this.wary*(this.lesson?1:ue(this.run).sight);for(let r of this.active){let i=xv(r,this.me.x,this.me.y,t,n,this.has(`feet`))*e;if(r.alarm=Math.max(0,r.alarm-e*.018),i>0){let e=r.alarm;this.scare(r,i),r.down?(r.lastWhy=`You waded too close`,this.hooks.say(`A dark shape shoots away. It saw or felt you coming.`,`bad`),this.hooks.note(`approach`)):e<.55&&r.alarm>=.55&&this.hooks.say(`A fish nearby is getting nervous. Stop, or back away.`,`clue`)}if(this.frozen||(r.nextRise-=e*(1-r.alarm*.7)),r.nextRise<=0&&this.take?.f!==r&&this.look?.f!==r){let e=this.hatch.rise,t=T((r.inches-8)/16);r.nextRise=S(this.r,3.2,6.5)*(e===`plop`?2:1)+r.fussy*1.5,this.rises.set(r,{t:0,kind:e}),e!==`none`&&this.ring(r.lie.laneX,r.lie.laneY,e,t),(e===`splash`||e===`plop`)&&oy(420,160,.1,.04)}}}ghosted(){let e=[this.aim.x,this.aim.y,this.active.length+(this.spotted?.5:0)].map(e=>Math.round(e*2)).join()+this.run.tied;if(this.ghost?.key===e)return this.ghost;let t=sv(ov(this.me,this.aim),this.aim,this.opts),n=d[this.run.tied],r=Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y),i=`No fish on this path`,a=!1,o=!1,s=this.aim.y,c=this.has(`tuck`)&&n.sink?2:0,l=this.woods(this.aim),u=l&&this.has(`roll`)&&r<=32;for(;!fv(this.rv,t,this.me)&&t.t<9;){if(t.rod=ov(this.me,dv(t)),lv(this.rv,t,iv),this.log(dv(t))){i=`It will catch on the log`,o=!0;break}let e=dv(t);c=Math.min(X(this.rv.depth,e.x,e.y),c+n.sink*iv*(1-Math.min(.75,t.drag*.5)));let r=dv(t),l=this.active.find(e=>this.known(e)&&s<e.lie.laneY&&r.y>=e.lie.laneY&&Math.abs(r.x-e.lie.laneX)<7);if(s=r.y,l){if(Math.abs(r.x-l.lie.laneX)>hv(l))i=r.x<l.lie.laneX?`A bit more to the right`:`A bit more to the left`;else{let e=X(this.rv.depth,l.lie.laneX,l.lie.laneY),r=n.level===`swing`;a=r?t.drag>=vv:uv(t)<gv(l,{forgiving:this.has(`tippet`)})*_y.forgive,i=a?r?`It will swing past the fish`:`Clean drift to the fish`:r?`It will only float past. Aim more across`:`It will drag. Plan to mend`,n.sink&&c<e*Cy&&(a=!1,i=`No time to sink. Aim farther upstream`);break}}}return i===`No fish on this path`&&this.active.some(e=>this.known(e)&&Math.abs(this.aim.x-e.lie.laneX)<4&&this.aim.y>=e.lie.laneY-1&&this.aim.y<e.lie.laneY+7)&&(i=`Too close. Aim farther upstream`),X(this.rv.depth,this.aim.x,this.aim.y)<.12&&(i=`Dry rock. Aim for water`,a=!1),l&&!u?(i=`Branches behind you`,a=!1,o=!0):u&&a&&(i=`Clean, with a roll cast`),this.ghost={trail:t.trail,verdict:i,good:a,bad:o,key:e,at:l&&!u?l:null}}},Ty={verts:5982,tris:9636,p:0,n:47856,u:71784,si:95712,sw:119640,i:143568,bones:[{name:`Pelvis`,up:-1,at:[0,89.52,0]},{name:`Spine`,up:0,at:[0,101.54,-.16]},{name:`Spine1`,up:1,at:[0,116.85,-.86]},{name:`Spine2`,up:2,at:[0,132.12,-1.97]},{name:`Neck`,up:3,at:[0,152.08,-1.22]},{name:`Head`,up:4,at:[0,158.71,.81]},{name:`L_Clavicle`,up:3,at:[7.28,145.94,-2.36]},{name:`L_UpperArm`,up:6,at:[21.04,142.81,-2.54]},{name:`L_Forearm`,up:7,at:[41.61,122.99,-1.92]},{name:`L_Hand`,up:8,at:[58.76,104.56,8.09]},{name:`R_Clavicle`,up:3,at:[-7.28,145.94,-2.36]},{name:`R_UpperArm`,up:10,at:[-21.04,142.81,-2.54]},{name:`R_Forearm`,up:11,at:[-41.61,122.99,-1.92]},{name:`R_Hand`,up:12,at:[-58.76,104.56,8.09]},{name:`L_Thigh`,up:0,at:[8.84,89.52,0]},{name:`L_Calf`,up:14,at:[10.95,49.7,1.63]},{name:`L_Foot`,up:15,at:[11.7,10.16,-1.45]},{name:`R_Thigh`,up:0,at:[-8.84,89.52,0]},{name:`R_Calf`,up:17,at:[-10.95,49.7,1.63]},{name:`R_Foot`,up:18,at:[-11.7,10.16,-1.45]}]},Ey=(e,t)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e)),e2=.45,t2=class{feet=[1,-1].map(e=>({side:e,x:0,y:0,yaw:0,t:1,lift:0,pitch:0,fx:0,fy:0,fyaw:0}));weight=.5;landed=null;lead=-1;last=-1;rest=1;set=!1;home(e,t,n,r,i){let a=e.side*i.wide,o=e.side*i.ahead*.5,s=Math.cos(r),c=Math.sin(r);return{x:t+a*s+o*c,y:n-a*c+o*s}}step(e,t,n,r,i,a,o,s,c=0,l=0){if(this.landed=null,!this.set||Math.hypot(this.feet[0].x-t,this.feet[0].y-n)>5){this.set=!0;for(let e of this.feet)Object.assign(e,this.home(e,t,n,a,o),{yaw:a,t:1,lift:0,pitch:0});this.weight=.5}let u=Math.hypot(r,i),d=this.lead<0?1:T(1.7/(u*1.3+.01),.6,1),f=E(.42,.5,s)*d,p=E(.07,.15,s)*d,m=f+p*2,h=u?r/u:0,g=u?i/u:0;if(u<.3||s<.28)this.lead=-1;else if(this.lead<0&&s>.36){let e=this.feet.map(e=>(e.x-t)*c+(e.y-n)*l+((e.x-t)*h+(e.y-n)*g)*1.5);this.lead=e[0]>e[1]?0:1}let _=this.feet.find(e=>e.t<1);if(_){_.t=Math.min(1,_.t+e/(u>.3?f:.36));let c=_.t,l=this.home(_,t,n,a,o),d=(1-c)*f+m/2;if(l.x+=r*d,l.y+=i*d,this.lead>=0){let e=this.feet[+(_===this.feet[0])],t=(l.x-e.x)*h+(l.y-e.y)*g,n=this.feet[this.lead]===_?Math.max(t,e2)+.4:Math.min(t,-.45);l.x+=h*(n-t),l.y+=g*(n-t)}let p=1-(1-c)**2.2*(1+1.2*c);_.x=E(_.fx,l.x,p),_.y=E(_.fy,l.y,p),_.yaw=E(_.fyaw,Ey(_.fyaw,a),p);let v=T(Math.hypot(_.x-_.fx,_.y-_.fy)+.35);_.lift=Math.sin(Math.PI*c**.8)*E(.5,.34,s)*v,_.pitch=Math.sin(Math.PI*Math.min(1,c*1.7))*.55*(1-c)*v,c>=1&&(_.lift=_.pitch=0,this.landed=_,this.rest=0)}else{this.rest+=e;let r=this.feet.map(e=>{let r=this.home(e,t,n,a,o);return Math.hypot(e.x-r.x,e.y-r.y)+Math.abs(Ey(0,e.yaw-a))*.35}),i=u>.3,s=r[0]>r[1]?0:1;if(i&&this.last>=0&&r[1-this.last]>.12&&(s=1-this.last),this.rest>p&&r[s]>(i?this.rest>.5?.1:Math.max(.2,u*m/2*.8):.34)||r[s]>1.5){let e=this.feet[s];e.t=0,e.fx=e.x,e.fy=e.y,e.fyaw=e.yaw,this.last=s}}let v=this.feet.find(e=>e.t<1),y=v?v.side>0?0:1:u>.3&&this.last>=0?this.last===0?.62:.38:.5;this.weight+=(y-this.weight)*(1-Math.exp(-e*9))}},n2=`
precision highp float;
uniform sampler2D tMask,tSky,tA,tB; uniform vec4 uBox; uniform vec3 uSun,uCast,uSunCol,uSkyCol,uBounce,uHorizon,uZenith,uFog,uScatter,uAbsorb,uLeaf,uTurf,uStony; uniform float uFogK,uMist,uSheen,uSoft,uTime,uMirror;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(mat2(.8,.6,-.6,.8)*p*2.1+7.)*.32+vn(mat2(.54,-.84,.84,.54)*p*4.3+3.)*.18; }
vec2 wuv(vec2 p){ return (p-uBox.xy)*uBox.zw; }
vec2 alongSun(vec3 P){ return P.xz-uCast.xz/uCast.y*max(P.y,0.); }
/** x: sun through the trees, y: sun past the rocks, z: open sky overhead */
vec3 shade(vec3 P){ vec2 m=texture(tMask,wuv(alongSun(P))).rg; float s=.28+.72*texture(tSky,wuv(P.xz)).r; return vec3(mix(m.x,.82,uSoft*.8),mix(m.y,.75,uSoft*.8),s); }
/** Far water and trees fade into the air; low mist drifts on the river. */
vec3 air(vec3 c,vec2 p,float up){
  float d=max(0.,-4.-p.y), f=1.-exp(-d*uFogK/88.); float m=fb(p*.035+vec2(uTime*.05,uTime*.03))*.65+fb(p*.09-vec2(uTime*.07,0.))*.35;
  float low=uMist*smoothstep(.34,.72,m)*exp(-max(up,0.)*.16)*(.03+.97*smoothstep(26.,-40.,p.y)); f=1.-(1.-f)*(1.-low*.85); return mix(c,uFog*(.92+.12*m),clamp(f,0.,.97)); }
`,Z={tMask:{value:null},tSky:{value:null},tA:{value:null},tB:{value:null},uBox:{value:new va},uSun:{value:new G(-.62,.6,-.5)},uCast:{value:new G(-.62,.8,-.5)},uSunCol:{value:new q},uSkyCol:{value:new q},uBounce:{value:new q},uHorizon:{value:new q},uZenith:{value:new q},uFog:{value:new q},uFogK:{value:.5},uMist:{value:.2},uScatter:{value:new q},uAbsorb:{value:new G},uSheen:{value:1},uSoft:{value:0},uLeaf:{value:new q},uTurf:{value:new G(1,1,1)},uStony:{value:new G(1,1,1)},uTime:{value:0},uMirror:{value:1},uExposure:{value:1},uShadowTint:{value:new q},uLightTint:{value:new q},uContrast:{value:1},uSat:{value:1},uVignette:{value:.3},uGrain:{value:.03},uBloom:{value:.1}},r2=e=>new q(e),i2=new q,a2=null;function o2(e,t){let n=u.light.keys,r=T(e,n[0].at,n[n.length-1].at),i=Math.max(0,n.findIndex((e,t)=>t<n.length-1&&r<=n[t+1].at)),a=n[i],o=n[i+1],s=T((r-a.at)/(o.at-a.at)),c=u.light.sky[t],l=e=>E(a[e],o[e],s),d=(e,t)=>e.copy(r2(a[t])).lerp(i2.copy(r2(o[t])),s),f=l(`sunHeight`)*Math.PI/180;Z.uSun.value.set(-.78*Math.cos(f),Math.sin(f),-.62*Math.cos(f)).normalize();let p=Math.max(f,.86);if(Z.uCast.value.set(-.78*Math.cos(p),Math.sin(p),-.62*Math.cos(p)).normalize(),d(Z.uSunCol.value,`sun`).multiplyScalar(l(`sunPower`)*c.sun),d(Z.uSkyCol.value,`sky`).multiplyScalar(l(`skyPower`)*c.ambient),d(Z.uFog.value,`fog`),d(Z.uHorizon.value,`horizon`),d(Z.uZenith.value,`zenith`),d(Z.uShadowTint.value,`shadows`),d(Z.uLightTint.value,`lights`),Z.uBounce.value.copy(Z.uSunCol.value).multiplyScalar(.07).add(i2.copy(Z.uSkyCol.value).multiplyScalar(.2)),Z.uFogK.value=l(`fogPower`)*c.fog,Z.uMist.value=l(`mist`)*c.mist,Z.uSoft.value=c.soft,Z.uExposure.value=l(`exposure`)*c.exposure,Z.uScatter.value.copy(r2(c.water)),Z.uAbsorb.value.fromArray(u.water.absorb).multiplyScalar(c.murk),Z.uSheen.value=u.water.sheen,Z.uLeaf.value.copy(r2(c.leaf)),a2){Z.uScatter.value.lerp(i2.copy(r2(a2.water)),.82),Z.uAbsorb.value.multiplyScalar(a2.clear);let[e,t,n]=a2.leaf;Z.uLeaf.value.r*=e,Z.uLeaf.value.g*=t,Z.uLeaf.value.b*=n;let r=a2.warm*.1;Z.uSunCol.value.r*=1+r,Z.uSunCol.value.b*=1-r,Z.uFogK.value*=a2.relief===`forest`?1.25:a2.relief===`chaparral`?.7:1}Z.uContrast.value=u.grade.contrast,Z.uSat.value=u.grade.saturation,Z.uVignette.value=u.grade.vignette,Z.uGrain.value=u.grade.grain,Z.uBloom.value=u.grade.glow}var s2=Ty.bones.map(e=>new G(...e.at)),c2=Ty.bones.map(e=>e.up),l2=G,u2=(e=0,t=0,n=0)=>new l2(e,t,n),d2=1.5,f2=6/178*d2,p2=(s2[14].distanceTo(s2[15])+s2[15].distanceTo(s2[16]))*.985,m2=e=>e<0?e*d2:e,h2=(e,t,n,r=0,i=0,a=0)=>({rod:u2(...e),line:u2(...t),lean:n,twist:r,crouch:i,side:a}),g2={idle:h2([30,108,32],[-18,104,26],.06),aim:h2([30,122,44],[-20,112,30],.12,.05,2),back:h2([40,176,4],[-26,118,26],-.12,.25,0,.04),forward:h2([30,140,62],[-30,98,14],.26,-.18,4),drift:h2([28,122,54],[-6,110,42],.12,-.04,3),mend:h2([36,158,40],[-14,112,34],.02,.12,2),fight:h2([22,146,34],[4,128,36],-.2,.05,8),landed:h2([40,128,10],[-10,58,56],.5,.1,34),wade:h2([32,134,26],[-42,90,30],.15,0,2.5)},_2=`in vec4 si,sw; out vec3 vP,vN,vB; out vec2 vU; out float vK; uniform mat4 uB[${s2.length}]; uniform float uFlat;
void main(){ vec3 p=position.xyz*200.; vB=p; if(aK>6.5) p.z+=5.; if(abs(aK-2.)<.4) p+=normal.xyz*(1.5*smoothstep(-.6,1.4,vestAt(p))+1.1*smoothstep(.6,-.8,p.y-97.)*smoothstep(20.,60.,p.y)); if((abs(aK-2.)<.4||aK<.4)&&abs(p.x)>19.&&uv.x<.5){ vec2 w=sleeve(p); float in_=smoothstep(1.,10.,w.x)*smoothstep(54.5,50.,w.x); p+=normal.xyz*in_*(.9+1.5*exp(-pow((w.x-29.)/9.,2.))+1.1*exp(-pow((w.x-45.)/6.,2.))+1.5*(crease(w)-.45)); } mat4 m=uB[int(si.x)]*sw.x+uB[int(si.y)]*sw.y+uB[int(si.z)]*sw.z+uB[int(si.w)]*sw.w; vec4 w=modelMatrix*(m*vec4(p,1.)); vN=normalize(mat3(modelMatrix)*(mat3(m)*normal.xyz)); if(uFlat<.5&&w.y<0.){ float d=-w.y; w.y*=${(1/d2).toFixed(3)}; w.x+=sin(d*4.+uTime*2.6+w.z*2.)*.07*smoothstep(0.,.8,d); } vP=w.xyz; vU=uv; vK=aK; if(uFlat>.5){ float h=max(w.y-.05,0.); w.x-=uCast.x/uCast.y*h; w.z-=uCast.z/uCast.y*h; w.y=0.; } gl_Position=projectionMatrix*viewMatrix*w; }`,v2=`float vestAt(vec3 b){ float ax=abs(b.x), arm=mix(14.6,18.6,smoothstep(148.,128.,b.y)); arm=mix(arm,30.,smoothstep(127.,119.,b.y)); float e=min(arm-ax,min(b.y-99.,152.-b.y-ax*.1)); if(b.z>1.) e=min(e,ax-(b.y-121.)*.30); return e; }
// the sleeve: x is centimetres down the arm from the shoulder (elbow 28, wrist 54), y is the angle round it
vec2 sleeve(vec3 b){ vec2 q=vec2(abs(b.x)-21.,b.y-142.8); float a=dot(q,vec2(.707,-.707)), out_=dot(q,vec2(.707,.707)); return vec2(a,atan(b.z-mix(-2.5,8.,smoothstep(28.,56.,a)),out_+1.)); }
float crease(vec2 w){ return vn(vec2(w.x*.42+sin(w.y)*1.3,cos(w.y)*1.4+3.))*.6+vn(vec2(w.x*.95-cos(w.y)*1.1,sin(w.y)*1.8+9.))*.4; }`,y2=`in vec3 vP,vN,vB; in vec2 vU; in float vK; out vec4 o; uniform sampler2D tSkin; uniform vec3 uWear[9]; uniform vec3 uEye; uniform float uDim,uShow,uWet,uDip;
float seam(float d,float w){ return 1.-smoothstep(w*.4,w,abs(d)); }
vec3 check(vec3 c,vec2 q){ vec2 f=abs(fract(q/5.2)-.5)*5.2,w=max(fwidth(q),vec2(.02)); vec2 l=smoothstep(vec2(.62)+w,vec2(.62)-w,f)*smoothstep(3.,.8,max(w.x,w.y)); vec2 t=smoothstep(vec2(.12)+w,vec2(.12)-w,abs(f-1.35))*smoothstep(.8,.2,max(w.x,w.y)); return mix(c,uWear[6]*1.5*(.6+.8*dot(c,vec3(.5))),clamp(l.x*.42+l.y*.42+(t.x+t.y)*.25,0.,.72)); }
/** Shirt sleeve: folds that run round the arm, a cuff, and a lit nap instead of a shine. */
vec3 cloth(vec3 b,inout vec3 N){ vec2 s=sleeve(b); float f=crease(s), h=.8; vec3 g=vec3(crease(sleeve(b+vec3(h*sign(b.x),0.,0.)))-f,crease(sleeve(b+vec3(0.,h,0.)))-f,crease(sleeve(b+vec3(0.,0.,h)))-f)/h; N=normalize(N-g*1.1);
  vec3 c=check(uWear[2]*(.58+.62*f),vec2(s.x,s.y*4.6)); float cuff=smoothstep(49.2,49.8,s.x); c=mix(c,uWear[2]*(.86+.14*f),cuff*.7); c*=1.-.45*seam(s.x-49.4,.5)-.35*seam(s.x-53.,.35); return c; }
void main(){ int k=int(vK+.5); if(k==1) k=vK<1.?0:2; if(k==3) k=4; vec3 N=normalize(vN),E=normalize(uEye-vP); if(!gl_FrontFacing) N=-N; vec3 t=texture(tSkin,vU).rgb; float l=dot(t,vec3(.3,.55,.15)); vec3 c=t*.62, b=vB; float gloss=0.; if(k==0){ float hi=max(t.r,max(t.g,t.b)),lo=min(t.r,min(t.g,t.b)); c=mix(c,vec3(.035,.022,.014),vU.x<.5?0.:smoothstep(.16,.06,hi-lo)*smoothstep(.22,.34,hi)*smoothstep(3.,-1.,b.z)); if(vU.x<.5&&abs(b.x)>17.){ float on=smoothstep(54.2,53.4,sleeve(b).x); vec3 M=N,sl=cloth(b,M); N=normalize(mix(N,M,on)); c=mix(c,sl*.5,on); c=mix(c,uWear[2]*.16,smoothstep(-.02,.03,t.b-t.r)*(1.-on)); } else if(vU.x<.5) c=check(uWear[2]*(.62+.6*l),b.xy)*.5; if(vU.x>=.5) c=mix(c,vec3(.040,.025,.015)*(.7+.6*vn(vec2(b.x*2.6,b.y*.5))),smoothstep(1.5,-1.5,b.z)*smoothstep(156.,159.5,b.y)); }
  if(k==2){ float w=max(fwidth(b.y),.05), ve=vestAt(b), ax=abs(b.x); bool back=b.z<1.; float fold=vn(vec2(b.x*.16+b.z*.1,b.y*.11))*.6+vn(vec2(b.x*.35,b.y*.42+b.z*.2))*.4, weave=vn(b.xy*3.1+b.z*2.)*.5+vn(b.xy*7.)*.5;
    N=normalize(N+vec3(vn(b.xy*.22)-.5,vn(b.yx*.19+7.)-.5,vn(b.zy*.2+3.)-.5)*.26);
    vec3 shirt=uWear[2]*(.62+.42*fold+.35*l); shirt*=1.-.16*seam(fract(b.x*.19+b.y*.02)-.5,.13)-.12*seam(fract(b.y*.19)-.5,.13);
    vec3 wad=uWear[1]*(.70+.40*fold+.12*weave); wad*=1.-.3*seam(b.x-sign(b.x)*(b.y>84.?0.:11.5),.5); wad=mix(wad,uWear[4]*.8,smoothstep(w,-w,abs(b.y-97.)-1.7)); wad=mix(wad,wad*.72,smoothstep(3.,-3.,b.y-46.)*.5); gloss=.10;
    vec3 vest=uWear[3]*(.72+.30*fold+.22*weave); float ln=back?max(seam(b.y-138.,.55),max(seam(max(ax-11.5,abs(b.y-113.)-9.5),.55),seam(b.y-118.,.4)*step(ax,11.5))):max(seam(max(abs(ax-10.5)-5.,abs(b.y-126.)-5.5),.5),max(seam(max(abs(ax-10.)-6.5,abs(b.y-108.)-6.),.5),seam(ax-.4,.5))); vest*=1.-.38*ln; vest=mix(vest,uWear[3]*.52,smoothstep(1.5,.7,ve));
    if(ax>17.&&b.y>99.) shirt=cloth(b,N); else shirt=check(uWear[2]*(.66+.40*fold+.22*l),vec2(b.x,b.y));
    c=mix(shirt,wad,smoothstep(w,-w,b.y-99.)); float iv=smoothstep(-w,w,ve); c=mix(c,vest,iv); c*=1.-.42*(1.-iv)*smoothstep(-2.6,0.,ve); gloss*=1.-iv; }
  else if(k==4) c=uWear[4]*(.7+.6*l); else if(k==5) c=uWear[5]*(.80+.30*vn(b.xz*.9)+.12*vn(b.xz*5.)); else if(k==7) c=uWear[7]*(.7+.5*vn(vec2(b.x*2.,b.y*.5))); else if(k>5) c=uWear[k];
  if(k<5){ float wl=uWet+.10*(vn(b.xz*.35+b.y*.05)-.5), wt=smoothstep(wl+.10,wl-.10,vP.y); c*=mix(1.,.66,wt); gloss+=.08*wt; } if(k>0) c*=.50; vec3 s=shade(vP); float sun=mix(s.x,1.,.35); float d=max(0.,dot(N,uSun)*.88+.12); float ao=k==8?1.:mix(.62,1.,clamp(N.y*.5+.6,0.,1.));
  vec3 col=c*(uSunCol*d*sun*.82+uSkyCol*(.62+.42*N.y)*ao*1.35+uBounce*2.0*(1.-N.y)); float ne=dot(N,E), rim=pow(1.-max(0.,ne),3.)*smoothstep(-.30,.0,ne)*smoothstep(-.75,.0,N.y); col+=(uHorizon*.12+uSunCol*.08*sun*max(0.,dot(N,normalize(vec3(uSun.x,.3,uSun.z)))))*rim; col+=uSunCol*gloss*pow(max(0.,dot(N,normalize(uSun+E))),18.)*sun; float a=1.;
  float lap=vP.y+.16*(vn(vP.xz*3.2+vec2(uTime*.7,-uTime*.5))-.5), under=smoothstep(.10,-.10,lap); vec3 T=exp(min(vP.y,0.)*1.4*uAbsorb), low=col*T*.72+uScatter*(uSkyCol*.55+uSunCol*.25*s.x)*(1.-T); col+=(uSkyCol*.018+uSunCol*.006*sun)*smoothstep(.22,.0,lap)*uDip; col=mix(col,low,under); a=mix(1.,mix(.80,.34,smoothstep(0.,-1.9,vP.y)),under); o=vec4(air(col,vP.xz,vP.y)*uDim,a*uShow); }`,b2=()=>{let e=u.angler;return[`#ffffff`,e.waders,e.shirt,e.vest,e.boots,e.hat,e.band,e.net,e.mesh].map(e=>new q(e))},x2=class{recolour(){this.u.uWear.value.forEach((e,t)=>e.copy(b2()[t]))}group=new es;bones=s2.map(()=>new Ca);pos=s2.map(e=>e.clone());rot=s2.map(()=>new ta);now={...g2.idle,rod:g2.idle.rod.clone(),line:g2.idle.line.clone()};yaw=Math.PI;u;show(e){this.u.uShow.value=e,this.group.visible=e>.02}grip=u2();line=u2();fore=u2();butt(e){let t=e.clone().normalize(),n=t.dot(this.fore),r=Math.sqrt(Math.max(0,1-n*n));return this.grip.clone().addScaledVector(t,-.05056179775280899*(n>0?E(3,15,D(.55,.95,r)):15))}constructor(e,t){let n=new al,r=e.angler,i=Ty.verts,a=new Int16Array(r,Ty.p,i*4),o=new Float32Array(i),s=new Int16Array(i*4);for(let e=0;e<i;e++)o[e]=a[e*4+3],s.set([a[e*4],a[e*4+1],a[e*4+2],0],e*4);n.setAttribute(`position`,new hc(s,4,!0)),n.setAttribute(`aK`,new hc(o,1)),n.setAttribute(`normal`,new hc(function(e,t,n){let r=new Map,i=Array.from(n,(t,n)=>{let i=`${t>6?t:0}|${[0,1,2].map(t=>Math.round(e[n*4+t]/25)).join()}`;return r.has(i)||r.set(i,r.size),r.get(i)}),a=new Float32Array(r.size*3),o=new Float32Array(n.length*3),s=t=>new l2(e[t*4],e[t*4+1],e[t*4+2]);for(let e=0;e<t.length;e+=3){let n=s(t[e]),r=s(t[e+1]).sub(n).cross(s(t[e+2]).sub(n)).multiplyScalar(1e-6);for(let n=0;n<3;n++){let o=i[t[e+n]]*3;a[o]+=r.x,a[o+1]+=r.y,a[o+2]+=r.z}}return i.forEach((e,t)=>{let n=Math.hypot(a[e*3],a[e*3+1],a[e*3+2])||1;for(let r=0;r<3;r++)o[t*3+r]=a[e*3+r]/n}),o}(s,new Uint16Array(r,Ty.i,Ty.tris*3),o),3)),n.setAttribute(`uv`,new hc(new Uint16Array(r,Ty.u,i*2),2,!0)),n.setAttribute(`si`,new hc(new Uint8Array(r,Ty.si,i*4),4)),n.setAttribute(`sw`,new hc(new Uint8Array(r,Ty.sw,i*4),4,!0)),n.setIndex(new hc(new Uint16Array(r,Ty.i,Ty.tris*3),1));let c=b2();this.u={...Z,tSkin:{value:e.tex[`angler-skin`]},uB:{value:this.bones},uWear:{value:c},uEye:t,uDim:{value:1},uShow:{value:1},uWet:{value:0},uDip:{value:0},uFlat:{value:0}};let l=(e,t)=>{let r=new cu(n,new fd({glslVersion:ui,uniforms:{...this.u,uFlat:{value:e}},vertexShader:`${n2}in float aK;${v2}${_2}`,fragmentShader:n2+(e?`out vec4 o; uniform float uShow; void main(){ o=vec4(.0,.025,.03,.60*uShow); }`:v2+y2),side:2,transparent:!0,...t}));return r.frustumCulled=!1,this.group.add(r),r};l(1,{depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilFunc:517,stencilRef:1,stencilZPass:si}).renderOrder=0,l(0,{colorWrite:!1}).renderOrder=2.9,l(0,{}).renderOrder=3}aimBone(e,t,n,r){this.pos[e].copy(t);let i=r.clone().sub(s2[e]).normalize(),a=n.clone().sub(t).normalize();this.rot[e].setFromUnitVectors(i,a)}reach(e,t,n,r,i,a){let o=s2[e].distanceTo(s2[t]),s=s2[t].distanceTo(s2[n]),c=i.clone().sub(r),l=T(c.length(),Math.abs(o-s)+1,o+s-.4);c.normalize();let u=(o*o-s*s+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-u*u)),f=a.clone().addScaledVector(c,-a.dot(c)).normalize(),p=r.clone().addScaledVector(c,u).addScaledVector(f,d),m=r.clone().addScaledVector(c,l);return this.aimBone(e,r,p,s2[t]),this.aimBone(t,p,m,s2[n]),this.pos[n].copy(m),m}gait=new t2;going={x:0,y:0};hipY=s2[0].y;floor=0;soaked=0;tilt=[0,0];shin=[u2(),u2()];legs=[null,null];get stepped(){return this.gait.landed}pose(e,t,n,r,i,a,o=0,s=1){let c=this.going,l=1-Math.exp(-e*8);c.x+=(i.x-c.x)*l,c.y+=(i.y-c.y)*l;let u=Math.hypot(c.x,c.y),d=D(.3,1.2,u),f=Math.max(0,-a.ground(n.x,n.y)),[p,m]=a.flow(n.x,n.y),h=Math.hypot(p,m),g=f>.05?nv(f,h):0,_=g2[u>.4?`wade`:t]??g2.idle,v=this.now,y=1-Math.exp(-e*(t===`forward`?24:t===`back`?11:u>.4?5:9));v.rod.lerp(_.rod,y),v.line.lerp(_.line,y);for(let e of[`lean`,`twist`,`crouch`,`side`])v[e]=E(v[e],_[e],y);let b=Math.atan2(r.x-n.x,r.y-n.y)-this.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw+=b*(1-Math.exp(-e*(u>.4?3.4:6))),this.u.uDim.value=s;let x=Z.uTime.value,S=Math.sin(x*1.6)*.012,C=new ta,w=new oo,O=Math.cos(this.yaw),k=Math.sin(this.yaw);this.gait.step(e,n.x,n.y,c.x,c.y,this.yaw,{wide:E(17,E(11,15,g),d)*f2,ahead:E(22,4,d)*f2},g,p/(h||1),m/(h||1));let A=m2(a.ground(n.x,n.y));this.floor+=(A-this.floor)*(Math.abs(A-this.floor)>2?1:1-Math.exp(-e*6));let j=this.gait.feet,M=j.map(e=>((e,t)=>({x:((e-n.x)*O-(t-n.y)*k)/f2,z:((e-n.x)*k+(t-n.y)*O)/f2}))(e.x,e.y)),N=j.map(e=>(m2(a.ground(e.x,e.y))-this.floor)/f2),P=this.gait.weight,F={x:E(M[1].x,M[0].x,P),z:E(M[1].z,M[0].z,P)},ee=T((M[0].z-M[1].z)/60,-1,1)*d,te=-ee*.24,ne=u2(T(F.x*.22,-5,5),0,T(F.z*.34,-9,9)-v.lean*14),re=s2[0].y-1.5-v.crouch;j.forEach((t,n)=>{let r=t.t<1?t.pitch:T((ne.z-M[n].z-8)/26)*.75*d;this.tilt[n]+=(r-this.tilt[n])*(1-Math.exp(-e*13))}),j.forEach((e,t)=>{if(e.t<1&&e.t<.75)return;let n=s2[e.side>0?14:17],r=s2[e.side>0?16:19],i=this.tilt[t],a=Math.hypot(M[t].x-ne.x-n.x,M[t].z+i*5-ne.z);re=Math.min(re,N[t]+r.y+Math.sin(i)*15+Math.sqrt(Math.max(900,p2*p2-a*a)))}),this.hipY+=(re-this.hipY)*(1-Math.exp(-e*11)),ne.y=this.hipY;let ie=g*.24/(h||1),ae=(-p*O+m*k)*ie,I=(-p*k-m*O)*ie,oe=(P-.5)*.03*d;this.pos[0].copy(ne),this.rot[0].setFromEuler(w.set(v.lean*.3+I*.5+d*.03,v.twist*.3+te,-ae*.5+oe));for(let e of[1,2,3]){let t=c2[e];this.pos[e].copy(s2[e]).sub(s2[t]).applyQuaternion(this.rot[t]).add(this.pos[t]),this.rot[e].copy(this.rot[t]).multiply(C.setFromEuler(w.set(v.lean*.3+I*.2+(e===3?S-o*.1:0),-v.twist*.35-te*.5,v.side*.3-ae*.2-oe*.4)))}for(let e of[4,5,6,10]){let t=c2[e];this.pos[e].copy(s2[e]).sub(s2[t]).applyQuaternion(this.rot[t]).add(this.pos[t]),this.rot[e].copy(this.rot[t]),e===5&&this.rot[e].multiply(C.setFromEuler(w.set(.16+d*.16-v.lean*.6-I,v.twist*.5+te*.5+Math.sin(x*.37)*.12,ae)))}let se=u2(ne.x*.8,(ne.y-s2[0].y+1.5+v.crouch)*.8,(ne.z+v.lean*14)*.8),L=(e,t,n,r,i)=>{let a=c2[e],o=s2[e].clone().sub(s2[a]).applyQuaternion(this.rot[a]).add(this.pos[a]),s=this.reach(e,t,n,o,u2(-r.x,r.y-v.crouch*.6+S*40,r.z).add(se),u2(i*.75,-.8,-.45));return this.rot[n].copy(this.rot[t]),s},R=v.line.clone().add(u2(-d*g*9,d*(g*7+Math.abs(ee)*3),-ee*11)),ce=L(11,12,13,v.rod,-1),le=L(7,8,9,R,1);j.forEach((e,t)=>{let[n,r,i]=e.side>0?[14,15,16]:[17,18,19],a=s2[n].clone().sub(s2[0]).applyQuaternion(this.rot[0]).add(this.pos[0]),o=u2(M[t].x,N[t]+s2[i].y+e.lift/f2+Math.sin(this.tilt[t])*15,M[t].z+this.tilt[t]*5+s2[i].z);this.reach(n,r,i,a,o,u2(e.side*.22,0,1)),this.rot[i].setFromEuler(w.set(this.tilt[t],e.yaw-this.yaw,0,`YXZ`)),w.order=`XYZ`}),this.bones.forEach((e,t)=>e.compose(this.pos[t],this.rot[t],u2(1,1,1)).multiply(new Ca().makeTranslation(-s2[t].x,-s2[t].y,-s2[t].z))),this.group.position.set(n.x,this.floor,n.y),this.group.scale.setScalar(f2),this.group.rotation.set(0,this.yaw,0),this.group.updateMatrixWorld(!0);let ue=this.group.matrixWorld;this.fore.copy(ce).sub(this.pos[12]).normalize(),this.grip.copy(ce).addScaledVector(this.fore,8).applyMatrix4(ue),this.fore.transformDirection(ue),this.line.copy(le).applyMatrix4(ue),[[14,15,16],[17,18,19]].forEach((t,n)=>{let[r,i,a]=t.map(e=>this.pos[e].clone().applyMatrix4(ue)),[o,s]=i.y>0?[i,a]:[r,i],c=this.shin[n];if(s.y>-.05){this.legs[n]=null;return}let l=s.clone().lerp(o,T(-s.y/(o.y-s.y))),u=this.legs[n],d=1-Math.exp(-e*12),f=l.distanceTo(c)>1||e<=0;this.legs[n]={x:l.x,y:l.z,vx:u&&!f?E(u.vx,(l.x-c.x)/e,d):0,vy:u&&!f?E(u.vy,(l.z-c.z)/e,d):0},c.copy(l)}),this.soaked=Math.max(this.soaked-e*.012,f*d2+.18),this.u.uWet.value=this.floor+this.soaked,this.u.uDip.value=D(.02,.12,f)}},S2=`in vec3 aPrev,aNext; in vec4 aCol; in vec2 aSide; out vec4 vC; out float vS; out vec3 vP; uniform vec2 uRes; uniform float uFlat;
vec3 f(vec3 p){ return uFlat>.5?vec3(p.x-uCast.x/uCast.y*p.y,0.,p.z-uCast.z/uCast.y*p.y):p; }
void main(){ mat4 m=projectionMatrix*viewMatrix; vec4 a=m*vec4(f(aPrev),1.),b=m*vec4(f(position),1.),c=m*vec4(f(aNext),1.); vec2 d=(c.xy/c.w-a.xy/a.w)*uRes; d=normalize(d+vec2(1e-6,0.)); vec2 n=vec2(-d.y,d.x); b.xy+=n*aSide.x*aSide.y/uRes*b.w; vC=aCol; vS=aSide.x; vP=position; gl_Position=b; }`,C2=`in vec4 vC; in float vS; in vec3 vP; out vec4 o; uniform float uFlat,uGlow,uDim; void main(){ if(uFlat>.5){ o=vec4(.0,.03,.03,.34*uDim*vC.a*smoothstep(1.,.3,abs(vS))); return; } vec3 s=shade(vP); float round_=sqrt(max(0.,1.-vS*vS)); vec3 L=uSkyCol*.8+uSunCol*mix(.35,1.,s.x)*(.35+.65*smoothstep(1.,-.7,vS))*.7; vec3 c=vC.rgb*mix(L,vec3(1.25),uGlow)*(.55+.45*round_); o=vec4(air(c,vP.xz,vP.y),vC.a*uDim); }`,w2=class{max;mesh;shadow;g=new al;a;m;constructor(e,t,n=0,r=4){this.max=e;let i=t=>new hc(new Float32Array(e*2*t),t).setUsage(li);this.a={position:i(3),aPrev:i(3),aNext:i(3),aCol:i(4),aSide:i(2)};for(let[e,t]of Object.entries(this.a))this.g.setAttribute(e,t);let a=[];for(let t=0;t<e-1;t++)a.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);this.g.setIndex(a),this.m=[0,1].map(e=>new fd({glslVersion:ui,uniforms:{...Z,uRes:t,uFlat:{value:e},uGlow:{value:n},uDim:{value:1}},vertexShader:n2+S2,fragmentShader:n2+C2,transparent:!0,side:2,depthWrite:!1,depthTest:e===0})),this.mesh=new cu(this.g,this.m[0]),this.shadow=new cu(this.g,this.m[1]),this.mesh.renderOrder=r,this.shadow.renderOrder=0,this.mesh.frustumCulled=this.shadow.frustumCulled=!1}set(e,t,n){let r=Math.min(e.length,this.max),{position:i,aPrev:a,aNext:o,aCol:s,aSide:c}=this.a;if(this.mesh.visible=this.shadow.visible=r>1,!(r<2)){for(let l=0;l<r;l++){let u=e[l],d=e[Math.max(0,l-1)],f=e[Math.min(r-1,l+1)],p=u.c??t;for(let e of[0,1]){let t=l*2+e;i.setXYZ(t,u.x,u.up,u.y),a.setXYZ(t,d.x,d.up,d.y),o.setXYZ(t,f.x,f.up,f.y),s.setXYZW(t,p.r,p.g,p.b,u.a??1),c.setXY(t,e?1:-1,u.w*n)}}for(let e of Object.values(this.a))e.needsUpdate=!0;this.g.setDrawRange(0,(r-1)*6)}}hide(){this.mesh.visible=this.shadow.visible=!1}dim(e){for(let t of this.m)t.uniforms.uDim.value=e}},T2=-160,E2=new va(-44,T2,1/136,1/256),e4=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function t4(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return E(E(e4(n,r),e4(n+1,r),o),E(e4(n,r+1),e4(n+1,r+1),o),s)}var n4=(e,t)=>t4(e,t)*.55+t4(e*2.1+7,t*2.1+3)*.3+t4(e*4.3+1,t*4.3+9)*.15,r4=class{rv;L;R;filled;mean;deep;s;constructor(e){this.rv=e;let t=x(e.seed+71),n=(e.left[0]+e.right[0])/2,r=(e.right[0]-e.left[0])/2,i=(e.left[0]+e.right[0]-e.left[4]-e.right[4])/8;this.s=e.seed%997,this.L=new Float32Array(257),this.R=new Float32Array(257);let a=t()<.5?-1:1,o=11+t()*5,s=27+t()*6;for(let t=0;t<257;t++){let c=t+T2;if(c<0){let e=-c,l=n+i*9*(1-Math.exp(-e/9))+a*o*(1-Math.cos(e/s))*D(0,30,e)*.8,u=E(r,13.5,D(0,60,e))*(1+.1*Math.sin(e/11));this.L[t]=l-u,this.R[t]=l+u}else{let n=Math.min(79,c);this.L[t]=e.left[n],this.R[t]=e.right[n]}}let c=this.filled=e.depth.slice(),l=new Uint8Array(3840),u=0,d=0,f=0;for(let t=0;t<80;t++)for(let n=0;n<48;n++){let r=t*48+n,i=n+.5,a=t+.5;i<=e.left[t]||i>=e.right[t]||(c[r]===0||e.rocks.some(e=>Math.hypot(i-e.x,a-e.y)<e.r+.4)?l[r]=1:(u+=e.speed[r],f+=c[r],d++))}this.mean=u/d,this.deep=f/d;for(let e=0;e<60;e++)for(let e=1;e<79;e++)for(let t=1;t<47;t++){let n=e*48+t;l[n]&&(c[n]=(c[n-1]+c[n+1]+c[n-48]+c[n+48])/4||this.deep)}}row(e,t){let n=T(t-T2,0,e.length-1.001),r=Math.floor(n);return E(e[r],e[r+1],n-r)}left(e){return this.row(this.L,e)}right(e){return this.row(this.R,e)}sd(e,t){let n=Math.min(e-this.left(t),this.right(t)-e);return n+(n4(e*.42+this.s,t*.42)-.5)*2.1*D(7,1,Math.abs(n))}depth(e,t,n=this.sd(e,t)){if(n<=0)return 0;let r=this.left(t),i=this.right(t),a=T((e-r)/(i-r));return E(this.deep*1.15*(.25+1.1*(Math.min(a,1-a)*2)**.7),t>-8?Math.max(.25,X(this.filled,T(e,r+.8,i-.8),T(t,.5,79))):0,D(-8,0,t))*D(-.2,1.7,n)}ground(e,t){let n=this.sd(e,t);if(n>0)return-this.depth(e,t,n)+(n4(e*.9,t*.9)-.5)*.3*D(0,1.5,n);let r=-n,i=this.rv.undercut,a=i&&(e<(this.left(t)+this.right(t))/2?-1:1)===i.side?D(i.y0-6,i.y0+4,t)*(1-D(i.y1-4,i.y1+8,t)):0,o=T(t4(t*.05+this.s,e<24?3:9)*1.5-.25),s=E(E(8,4,o),1.2,a),c=E(1.1,2,o)+a*.6;return D(0,1.6,r)*.22+D(E(1,.1,Math.max(a,o*.7)),s,r)*c+(Math.max(0,r-9)/10)**1.35*3.4+(n4(e*.35,t*.35)-.5)*1.3*D(1,6,r)}flow(e,t){let n=T(t,.5,75),r=T(e,.5,47.5),i=D(-10,0,t),a=this.left(t),o=this.right(t),s=T((e-a)/(o-a)),c=this.mean*1.25*D(0,.22,Math.min(s,1-s));return[E(c*((this.left(t+2)+this.right(t+2)-this.left(t-2)-this.right(t-2))/8),X(this.rv.u,r,n),i),E(c,X(this.rv.v,r,n),i)]}textures(){let e=new Float32Array(557056),t=new Float32Array(557056),n=cp.toHalfFloat;for(let n=0;n<512;n++)for(let r=0;r<272;r++){let i=-44+(r+.5)/2,a=T2+(n+.5)/2,o=(n*272+r)*4,s=this.sd(i,a);if(t[o]=s,s<-3)continue;let[c,l]=this.flow(i,a),u=T(i,.5,47.5),d=T(a,.5,75),f=D(-10,0,a),p=D(.52,.74,n4(a*.06+this.s,i*.012))*(.3+.7*D(.35,.65,n4(i*.28+7,a*.09)))*.55*D(0,4,s);e[o]=c,e[o+1]=l,e[o+2]=this.depth(i,a,s),e[o+3]=E(p,X(this.rv.white,u,d)*D(82,66,a),f),t[o+1]=X(this.rv.seam,u,d)*f,t[o+2]=X(this.rv.food,u,d)*f,t[o+3]=X(this.rv.weed,u,d)*f}return[e,t].map(e=>{let t=new uu(Uint16Array.from(e,n),272,512,rn,St);return t.minFilter=t.magFilter=ft,t.needsUpdate=!0,t})}},i4=`out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,a4=`${n2}in vec3 vP; out vec4 o;
uniform sampler2D tPlate,tMirror,tWave,tFoamTex,tCaust,tFoam; uniform vec2 uRes; uniform vec3 uEye; uniform vec4 uRing[10]; uniform vec4 uLeg[2],uFly; uniform float uGlass,uDrain,uFoamHint,uSeamHint,uFlowT,uCalm;
vec3 wave(vec2 u){ return texture(tWave,u).xyz*2.-1.; }
void main(){
  vec2 p=vP.xz,q=wuv(p); vec4 B=texture(tB,q); if(B.x<-.35) discard; vec4 A=texture(tA,q); vec2 v=A.xy; float dep=A.z,white=A.w,sp=length(v),t=uFlowT; vec2 uv=gl_FragCoord.xy/uRes, dir=v/max(sp,.05);
  float ft=length(vec2(dFdx(p.x),dFdx(p.y))); // feet per pixel: fades out detail too fine to draw
  // two copies of each ripple pattern take turns being carried downstream
  float Pd=2.1,ph=vn(p*.11)*1.7, a1=fract(t/Pd+ph),a2=fract(a1+.5),m=abs(1.-2.*a1); vec2 s1=p-v*a1*Pd,s2=p-v*a2*Pd; float r1=floor(t/Pd+ph),r2=floor(t/Pd+ph+.5);
  vec2 j1=vec2(h1(vec2(r1,3.)),h1(vec2(r1,8.))),j2=vec2(h1(vec2(r2,5.)),h1(vec2(r2,1.)))+.4;
  vec3 w1=mix(wave(s1/15.+j1),wave(s2/15.+j2),m), w2=mix(wave(s1.yx/6.3+j1.yx),wave(s2.yx/6.3+j2.yx),m).yxz, w3=wave(p/27.+vec2(t*.012,t*.02));
  float quick=smoothstep(.5,3.4,sp), rough=mix(.10,1.,quick)*(1.-.35*uGlass), thin=smoothstep(.02,.5,dep);
  vec3 w4=mix(wave(s1/2.3+j1.yx),wave(s2/2.3+j2.yx),m)*.55*rough; vec2 n=(w1.xy*.62+w2.xy*.62)*rough+w3.xy*.10;
  // standing waves: stay put while the water runs through them
  vec2 st=vec2(dot(p,vec2(-dir.y,dir.x))/7.5,dot(p,dir)/2.9); vec3 sw=wave(st*.5+vec2(sin(t*.9+p.x*.3)*.02,t*.03)); float chop=smoothstep(.12,.6,white)+quick*.22; n+=(dir*sw.y+vec2(-dir.y,dir.x)*sw.x*.35)*chop*.75;
  vec2 e=vec2(.8*uBox.z,.8*uBox.w); float gx=texture(tA,q+vec2(e.x,0)).w-texture(tA,q-vec2(e.x,0)).w, gy=texture(tA,q+vec2(0,e.y)).w-texture(tA,q-vec2(0,e.y)).w; n+=vec2(gx,gy)*.55;
  float ringF=0.; for(int i=0;i<10;i++){ vec4 R=uRing[i]; if(R.w<=0.) continue; vec2 d=p-R.xy; float l=length(d),r=R.z*2.1; if(l>r+1.2) continue; float env=exp(-pow((l-r*.72)/(.34*r+.16),2.))*exp(-R.z*1.35), k=cos((l-r)*6.2831/(.42+.26*R.z)); n+=d/max(l,.05)*k*env*R.w*.95; ringF+=max(0.,k)*env*R.w; }
  float tear=0.; for(int i=0;i<2;i++){ // each of the angler's legs parts the current: water piles up in front, a V trails behind, and the slick between is calm. zw: the river's speed past that leg
    vec4 G=uLeg[i]; float ws=length(G.zw); if(ws<.02) continue; vec2 d=p-G.xy,fl=G.zw/ws; if(dot(d,d)>70.) continue; float al=dot(d,fl),cr=dot(d,vec2(-fl.y,fl.x)),l=length(d); ws=min(ws*.42,1.35);
    float rag=vn(vec2(cr*3.1,al*1.7-uTime*(1.5+ws*2.))+float(i)*9.), V=exp(-pow((abs(cr)-.40-max(al,0.)*.27)/(.20+.075*max(al,0.)),2.))*smoothstep(-.5,.2,al)*exp(-max(al,0.)/(1.5+1.5*ws))*(.35+1.1*rag); float bow=exp(-pow((l-.52)/.17,2.))*smoothstep(.15,-.4,al); float slick=exp(-pow(cr/(.30+al*.12),2.))*smoothstep(.0,.5,al)*exp(-max(al,0.)/2.2); n*=1.-.55*slick*min(ws,1.);
    n+=vec2(-fl.y,fl.x)*sign(cr)*V*ws*.5-fl*bow*ws*.7; n+=d/max(l,.1)*cos(l*8.5-uTime*5.)*exp(-pow((l-.8)/.42,2.))*.22*ws; n+=(vec2(vn(p*3.3+uTime*1.3),vn(p.yx*3.3-uTime*1.1))-.5)*slick*ws*.55; tear+=(V*1.1+bow*.9+slick*rag*1.3)*ws*smoothstep(.12,.9,ws); ringF+=(V*.5+bow*.5)*ws; }
  if(uFly.w>.01){ vec2 d=p-uFly.xy; float an=uFly.z; vec2 f=vec2(cos(an),sin(an)); float al=dot(d,f),cr=dot(d,vec2(-f.y,f.x)); float V=exp(-pow((abs(cr)-al*.42)/.12,2.))*smoothstep(-.1,.2,al)*exp(-max(al,0.)/1.9); n+=vec2(-f.y,f.x)*sign(cr)*V*uFly.w*1.4; ringF+=V*uFly.w*1.3; }
  n*=thin*(1.-uDrain)*(1.-.62*uCalm); vec3 N=normalize(vec3(-n.x*.5,1.,-n.y*.5));
  // the bed, bent and tinted by the water above it
  vec2 off=vec2(-N.x,N.z*.8)*min(dep,3.2)*mix(.6,1.25,quick)/(ft*uRes); vec4 bed=texture(tPlate,uv+off); if(bed.a<.9) bed=texture(tPlate,uv); vec4 raw=texture(tPlate,uv);
  vec3 s=shade(vec3(p.x,0.,p.y)); float sun=s.x*mix(s.y,1.,.3);
  float c1=texture(tCaust,p*.21+n*.02+vec2(t*.02,t*.05)).r,c2=texture(tCaust,p*.17+n*.02+vec2(-t*.03,t*.035)+.4).r, ca=min(c1,c2); bed.rgb*=1.+(ca*3.4-.45)*sun*(1.-uSoft)*smoothstep(.1,.8,dep)*exp(-dep*.32)*(1.-uDrain);
  float D=dep*(1.-uDrain); vec3 T=exp(-max(D-.12,0.)*uAbsorb*mix(1.12,.86,uGlass)); vec3 light=uSkyCol*.55*s.z+uSunCol*.30*sun*(1.-uSoft*.4);
  vec3 col=bed.rgb*T*.93+uScatter*light*(1.-T);
  // sky and trees on the surface
  vec3 E=normalize(uEye-vP); float f=.028+.97*pow(1.-max(0.,dot(N,E)),4.2); vec4 mr=texture(tMirror,uv+vec2(n.x*.030,-n.y*.045)); vec3 sky=mix(uHorizon,uZenith,clamp(.42+n.y*.9+.25*(vn(p*.05+t*.03)-.5),0.,1.)); vec3 refl=mix(sky*1.05,mr.rgb,mr.a);
  float sheen=(f*2.3+.055*smoothstep(-.1,.9,-n.y+w1.z*.25)*rough*1.7)*uSheen*mix(1.,.35,uGlass)*(1.-uDrain)*smoothstep(0.,.35,dep); col=mix(col,refl,clamp(sheen,0.,.62));
  col*=1.+clamp(dot(n,normalize(uSun.xz))*-.34-n.y*.12,-.38,.55)*rough*mix(.55,1.,sun)*(1.-uDrain); // lit and shaded faces of waves
  vec3 Hh=normalize(uSun+E); float gl=pow(max(0.,dot(normalize(vec3(-(n.x+w4.x)*1.05,1.,-(n.y+w4.y)*1.05)),Hh)),420.); col+=uSunCol*gl*3.2*sun*(1.-uSoft)*(1.-uSoft)*(1.-uGlass*.6)*(1.-uDrain);
  // foam: thick where the simulation makes it, torn into lace as it travels
  float fo=texture(tFoam,q).r; vec3 l1=mix(texture(tFoamTex,s1/vec2(10.,19.)+j1).rgb,texture(tFoamTex,s2/vec2(10.,19.)+j2).rgb,m),l2=mix(texture(tFoamTex,s1/vec2(4.6,8.)+j1.yx).rgb,texture(tFoamTex,s2/vec2(4.6,8.)+j2.yx).rgb,m); float lace=l1.r*.55+l2.g*.45;
  float den=clamp(fo*1.05+white*.72+ringF*.22+tear*.62,0.,.94); den+=.10*(l2.b-.5); float fm=smoothstep(1.0-den*.72,1.34-den*.80,lace+.10*sw.z*chop)*thin*(1.-uDrain); fm=max(fm,smoothstep(.72,1.,ringF)*.35); fm=max(fm,smoothstep(.55,1.3,tear*(.55+lace))*.55*thin*(1.-uDrain));
  vec3 fc=vec3(.90,.92,.90)*(uSunCol*.30*sun+vec3(dot(uSkyCol,vec3(.33)))*mix(vec3(1.),uSkyCol/max(uSkyCol.b,.01),.35)*1.05*mix(.6,1.,s.z))*(.50+.75*lace); float fine=smoothstep(.18,.74,l2.g*.6+l2.b*.5); fm*=(.40+.55*lace)*mix(.42,1.,fine); col=mix(col,fc,clamp(fm,0.,.86));
  col=mix(col,vec3(.98,.86,.55)*(uSkyCol+uSunCol*.3)*.9,uFoamHint*smoothstep(.45,.85,B.z)*smoothstep(.42,.66,lace)*.55*(1.-uDrain));
  col=mix(col,vec3(.50,.78,.92)*(uSkyCol+uSunCol*.25),uSeamHint*smoothstep(.38,.8,B.y)*(.32+.22*sin(dot(p,dir)*2.2-t*4.))*(1.-uDrain));
  if(uDrain>.01){ // the river taken away: depth drawn as contour lines, the way a survey would
    float dd=A.z*2.,w=fwidth(dd),ln=1.-smoothstep(w*.6,w*1.6,abs(fract(dd-.5)-.5)); float bold=1.-smoothstep(w*.4,w*1.3,abs(fract(dd*.5-.5)-.5)*2.); vec3 dry=raw.rgb*mix(vec3(1.05),vec3(.30,.54,.62),smoothstep(.3,4.4,A.z)); dry+=vec3(.012,.03,.034)*(uSkyCol+uSunCol*.4)*smoothstep(.12,.0,dot(raw.rgb,vec3(.33)))*smoothstep(.2,1.,A.z); dry+=vec3(.55,.72,.74)*(ln*.10+bold*.16)*smoothstep(.1,.5,A.z); col=mix(col,dry,uDrain); }
  col=mix(raw.rgb,col,mix(smoothstep(.0,.16,dep),1.,0.)); o=vec4(air(col,p,0.),1.); }`,o4=`${n2}in vec2 v; out vec4 o; uniform sampler2D tPrev; uniform float uDt; uniform vec4 uKick;
void main(){ vec2 p=uBox.xy+v/uBox.zw; vec4 B=texture(tB,v); if(B.x<-1.){ o=vec4(0.); return; } vec4 A=texture(tA,v); vec2 b=p-A.xy*uDt; float d=texture(tPrev,wuv(b)).r; vec2 e=vec2(.6)*uBox.zw; d=mix(d,(texture(tPrev,wuv(b)+vec2(e.x,0)).r+texture(tPrev,wuv(b)-vec2(e.x,0)).r)*.5,.02);
  float patchy=smoothstep(.35,.75,vn(p*.8+uTime*.6)); d+=uDt*(smoothstep(.30,.75,A.w)*1.5*patchy+smoothstep(.55,1.,B.y)*.05+smoothstep(.62,1.,B.z)*.035); d*=exp(-uDt*mix(.16,.42,smoothstep(0.,2.5,length(A.xy)))); d+=uKick.w*exp(-pow(length(p-uKick.xy)/uKick.z,2.)); o=vec4(clamp(d,0.,1.)); }`,s4=`precision highp float; in vec2 v; out vec4 o; float h(float n){ return fract(sin(n*91.17)*43758.5); }
void main(){ vec2 g=vec2(0.); float H=0.; for(int i=0;i<46;i++){ float f=float(i),a=h(f)*6.2832,m=2.+floor(pow(h(f+50.),1.6)*17.); vec2 k=vec2(floor(cos(a)*m+.5),floor(sin(a)*m+.5)); float l=length(k); if(l<1.) continue; float am=1./pow(l,1.15),ph=dot(k,v)*6.2832+h(f+90.)*6.2832,s=sin(ph); H+=am*(1.-2.*abs(s)*.6)*.8; g+=k/l*am*l*(cos(ph)+.35*cos(2.*ph+1.)); } o=vec4(g*.055*.5+.5,H*.12+.5,1.); }`,c4=`precision highp float; in vec2 v; out vec4 o; vec2 h2(vec2 p,float n){ p=mod(p,n); p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
vec2 wor(vec2 p,float n){ p*=n; vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); float d=length(g+h2(i+g,n)-f); if(d<a){b=a;a=d;} else if(d<b) b=d; } return vec2(a,b); }
float vn(vec2 p,float n){ p*=n; vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i,n).x,h2(i+vec2(1,0),n).x,f.x),mix(h2(i+vec2(0,1),n).x,h2(i+vec2(1,1),n).x,f.x),f.y); }
void main(){ vec2 wv=v+vec2(vn(v,9.),vn(v+.3,9.))*.05; vec2 a=wor(wv,16.),b=wor(wv,31.),c=wor(v,64.); float hole=(1.-smoothstep(.0,.42,a.y-a.x))*.6+(1.-smoothstep(0.,.45,b.y-b.x))*.4, fine=(1.-smoothstep(0.,.5,b.y-b.x))*.5+(1.-smoothstep(0.,.5,c.y-c.x))*.5, cl=vn(wv,6.)*.42+vn(wv+.13,13.)*.30+vn(wv+.37,29.)*.18+vn(v,61.)*.10; cl=smoothstep(.22,.78,cl); float c2=vn(v+.5,9.)*.45+vn(wv+.71,22.)*.33+vn(v+.2,47.)*.22; c2=smoothstep(.22,.78,c2); o=vec4(cl*.78+hole*.22,c2*.7+fine*.3,1.-c.x,1.); }`,l4=`precision highp float; in vec2 v; out vec4 o; void main(){ vec2 p=mod(v*6.28318,6.28318)-250.,i=p; float c=1.,q=.005,t=23.4; for(int n=0;n<5;n++){ float k=t*(1.-(3.5/float(n+1))); i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x)); c+=1./length(vec2(p.x/(sin(i.x+k)/q),p.y/(cos(i.y+k)/q))); } c/=5.; c=1.17-pow(c,1.4); o=vec4(clamp(pow(abs(c),8.)*.9,0.,1.)); }`,u4=new Ca,d4=new ta,f4=new oo,p4=new G,m4=new G,h4=(e,t,n={},r={})=>new fd({glslVersion:ui,uniforms:{...Z,...n},vertexShader:n2+e,fragmentShader:`${n2}out vec4 o;${t}`,side:2,...r}),g4={depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201},_4=`out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,v4=`in vec3 vP; in vec3 vN; uniform sampler2D tPeb,tPebN,tFor,tForN,tMea,tMeaN;
struct Skin { vec3 c; vec3 n; };
Skin skin(sampler2D a,sampler2D b,vec2 p,float ft){ // the same scan laid twice at odd angles, so it never looks tiled
  vec2 u=vec2(p.x,-p.y)/ft, w=mat2(.819,.574,-.574,.819)*u*.77+.37; float k=smoothstep(.36,.64,fb(p*.13+ft)); vec3 n1=texture(b,u).xyz,n2=texture(b,w).xyz; n1.xy=n1.xy*2.-1.; n2.xy=n2.xy*2.-1.; n2.xy=mat2(.819,-.574,.574,.819)*n2.xy; return Skin(mix(texture(a,u).rgb,texture(a,w).rgb,k),mix(n1,n2,k)); }
void main(){
  vec2 p=vP.xz; float h=vP.y,sd=texture(tB,wuv(p)).x,t=max(0.,-sd),n=fb(p*.5),big=fb(p*.09+4.); vec3 Ng=normalize(vN);
  Skin P=skin(tPeb,tPebN,p,9.),F=skin(tFor,tForN,p,8.),G=skin(tMea,tMeaN,p,7.);
  vec3 peb=P.c*mix(vec3(1.05,1.,.92),vec3(.92,1.,1.02),big); peb=mix(peb,vec3(dot(peb,vec3(.33)))*vec3(1.05,1.,.9),.35);
  peb*=uStony; float wet=smoothstep(.34+.2*n,.04,h); vec3 stone=peb*mix(1.25,.62,wet);
  if(h<0.){ float al=smoothstep(.35,.7,fb(p*.35+2.))*smoothstep(.2,1.6,-h); stone=mix(peb*.95,peb*vec3(.72,.74,.44),al*.7); float silt=smoothstep(.52,.72,fb(p*.16+9.))*smoothstep(.6,2.,-h); stone=mix(stone,vec3(.21,.18,.12)*(.8+.4*P.n.z),silt*.55);
    float wd=texture(tB,wuv(p)).w; if(wd>.02){ vec2 fl=texture(tA,wuv(p)).xy; fl/=max(length(fl),.05); vec2 q=vec2(dot(p,vec2(-fl.y,fl.x)),dot(p,fl)); q.x+=.35*sin(q.y*.9+vn(p*.4)*5.); float st=vn(vec2(q.x*5.2,q.y*.75)),s2=vn(vec2(q.x*11.,q.y*1.3+4.)),edge=smoothstep(.22,.62,wd+.55*(st-.5)); vec3 gr=mix(vec3(.045,.085,.022),vec3(.20,.30,.075),st*.65+s2*.45); gr=mix(gr,vec3(.33,.36,.13),smoothstep(.70,.95,s2)*.5); stone=mix(stone,gr*1.25,edge*.94); } }
  float gw=smoothstep(.0,.34,h-.32-.5*(n-.5)+(P.n.z-.5)*-.35); vec3 soil=F.c*vec3(.95,.88,.74), turf=G.c*mix(vec3(.82,.95,.66),vec3(1.12,1.02,.66),smoothstep(.4,.7,big)); turf*=mix(vec3(1.),uLeaf/dot(uLeaf,vec3(.333)),.2); turf=mix(turf,vec3(dot(turf,vec3(.33)))*vec3(1.,1.04,.8),.45);
  float forest=smoothstep(6.,16.,t+8.*(big-.5)); soil*=.8; turf*=vec3(.52,.62,.50)*uTurf; float gr=smoothstep(.5,1.1,h+.9*(n-.5)+(G.n.z-.5)*.6)*(1.-forest*.75); vec3 land=mix(soil,turf,gr); vec3 c=mix(stone,land,gw);
  vec3 nt=mix(P.n,mix(F.n,G.n,gr),gw); vec3 N=normalize(vec3(Ng.x,Ng.y,Ng.z)+vec3(nt.x,0.,-nt.y)*mix(.85,.7,gw));
  vec3 s=shade(vP); float cav=mix(.55,1.1,mix(P.n.z,.75,gw)), sun=max(0.,dot(N,uSun))*s.x*s.y;
  vec3 L=uSunCol*sun+uSkyCol*(.35+.65*N.y)*s.z*cav+uBounce*cav*.6; c*=L; // the water shader takes over from here for anything below the surface
  vec3 H=normalize(uSun+normalize(vec3(0.,.86,.5))); c+=uSunCol*pow(max(0.,dot(N,H)),60.)*wet*step(0.,h)*s.x*s.y*.25; c+=uZenith*wet*step(0.,h)*.05*s.z;
  o=vec4(c,h<0.?1.:0.); }`,y4=`out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; out float vK;
void main(){ vec3 q=position.xyz*1.2; vec4 w=instanceMatrix*vec4(q,1.); vP=w.xyz; mat3 m=mat3(instanceMatrix); vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])); vN=normalize(m*(normal.xyz/s)); vU=uv; vC=instanceColor; vK=clamp(q.y*.9+.55,0.,1.); w.y*=uMirror; gl_Position=projectionMatrix*viewMatrix*w; }`,b4=`in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC; in float vK; uniform sampler2D tC,tN; uniform float uMoss;
void main(){
  if(uMirror<0.&&vP.y<0.) discard; vec3 N=normalize(vN),t=texture(tN,vU).xyz; vec3 dx=dFdx(vP),dy=dFdy(vP); vec2 ux=dFdx(vU),uy=dFdy(vU); vec3 T=dx*uy.y-dy*ux.y,Bt=dy*ux.x-dx*uy.x; float inv=1./(max(dot(T,T),dot(Bt,Bt))+1e-9); float sg=sign(ux.x*uy.y-ux.y*uy.x);
  vec2 nx=(t.xy*2.-1.)*1.1; N=normalize(N+(T*nx.x+Bt*nx.y)*sqrt(inv)*sg);
  vec3 c=texture(tC,vU).rgb*vC*mix(vec3(1.),uStony,.8); float n=fb(vP.xz*1.7+vP.y*1.3), wet=smoothstep(.42+.25*n,.08,vP.y); float lu=dot(c,vec3(.3,.5,.2)); c=mix(c,vec3(lu)*vec3(1.05,1.,.95),uMoss>0.?.72:.2); if(uMoss>.2) c=c/(c+.18)*.60; 
  c=mix(c,c*vec3(.70,.80,.40)*1.25,uMoss*smoothstep(.45,.75,N.y*.6+n*.6)*(1.-wet));
  if(vP.y<0.) c=mix(c,c*vec3(.75,.78,.5),.6*smoothstep(0.,-1.2,vP.y)); else c*=mix(1.12,.60,wet);
  vec3 s=shade(vP); float ao=smoothstep(-.2,.55,vK)*.6+.4; float sun=max(0.,dot(N,uSun))*s.x*smoothstep(0.,.25,vK+.1);
  vec3 L=uSunCol*sun+uSkyCol*(.42+.58*N.y)*ao*t.z*mix(1.,s.z,.5)+uBounce*(1.2-N.y)*.8; c*=L;
  if(vP.y>0.){ vec3 H=normalize(uSun+normalize(vec3(0.,.86,.5))); c+=uSunCol*pow(max(0.,dot(N,H)),mix(14.,70.,wet))*mix(.02,.35,wet)*s.x; c+=uHorizon*wet*pow(1.-max(0.,dot(N,normalize(vec3(0.,.8,.6)))),3.)*.25; }
  o=vec4(c,vP.y<0.?1.:0.); }`,x4=`in vec4 iPos; in vec4 iC01; in vec4 iC2; in vec3 iW; in vec3 iH; in vec3 iF; in vec4 iTint; out vec2 vU; out vec3 vG; out vec4 vT; out float vY; uniform vec3 uEye; uniform float uLean;
void main(){
  vec3 P=iPos.xyz, d=normalize(uEye-P); float g=d.y,v=sqrt(1.-g*g)+uLean*g,e=degrees(atan(g,v)); int b=e<36.?0:e<48.5?1:2;
  vec2 c=b==0?iC01.xy:b==1?iC01.zw:iC2.xy; float w=iW[b]*iPos.w,h=iH[b]*iPos.w*length(vec2(g,v)),f=iF[b];
  vU=c+position.xy*vec2(iC2.z,iC2.w)+vec2(iC2.z*.5,0.); vG=P; vT=iTint; vY=position.y; P.y*=uMirror; vec4 q=viewMatrix*vec4(P,1.); q.xy+=vec2(position.x*w,(position.y-f)*h*uMirror); q.z+=w*.22; vG.y+=max(0.,position.y-f)*h/v; gl_Position=projectionMatrix*q; }`,S4=`in vec2 vU; in vec3 vG; in vec4 vT; in float vY; uniform sampler2D tCard,tCardL; uniform float uRand,uKind;
void main(){
  vec4 t=texture(tCard,vU); vec2 z=fwidth(vU)*2048.; float a=t.a*(1.+max(0.,log2(max(z.x,z.y)))*.28); if(a<(uRand<0.?.5:.12+.8*fract(h1(floor(gl_FragCoord.xy))+uRand))) discard;
  vec3 l=texture(tCardL,vU).rgb, c=t.rgb; float lu=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(lu)*vec3(1.02,1.04,.74),uKind>.5?.68:.42)*vT.rgb*(uKind>.5?1.9:1.); vec3 s=shade(vG); float hi=smoothstep(0.,.55,vY); float sun=l.b*mix(.72,1.,hi);
  float open=uKind>.5?s.x:mix(1.,s.x,.25); vec3 L=uSunCol*sun*1.55*open*mix(1.,.6,uSoft)+uSkyCol*l.g*mix(.5,1.15,hi)*(uKind>.5?mix(.6,1.,s.z):1.)*1.35+uBounce*.9;
  vec3 lit=c*L+c*c*uSunCol*l.g*open*1.1*(1.-uSoft*.6); // leaves glow a little when the sun is behind them
  o=vec4(lit,vT.a*hi*.45); }`,C4=`in vec4 iPos; in vec4 iC01; in vec4 iC2; in vec3 iW; in vec3 iH; in vec3 iF; out vec2 vU; uniform vec3 uRay;
void main(){ vec2 d=-normalize(uRay.xz+1e-5),s=vec2(-d.y,d.x); float len=(position.y-iF.x)*iH.x*iPos.w*length(uRay.xz)/uRay.y; vU=iC01.xy+position.xy*iC2.zw+vec2(iC2.z*.5,0.); vec2 g=iPos.xz-uRay.xz/uRay.y*max(iPos.y,0.)+d*len+s*position.x*iW.x*iPos.w; gl_Position=vec4(wuv(g)*2.-1.,0.,1.); }`,w4=`in vec2 vU; uniform sampler2D tCard; uniform vec4 uOut; void main(){ if(texture(tCard,vU).a<.4) discard; o=uOut; }`,T4=`uniform vec3 uRay; void main(){ vec4 w=instanceMatrix*vec4(position.xyz*1.2,1.); vec2 g=w.xz-uRay.xz/uRay.y*w.y; if(w.y<-.6) g=w.xz; gl_Position=vec4(wuv(g)*2.-1.,0.,1.); }`;function E4(e,t,n=2048){let r=new yf,i=e.length;r.setAttribute(`position`,new vc([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=i;let a=new Float32Array(i*4),o=new Float32Array(i*4),s=new Float32Array(i*4),c=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*3),d=new Float32Array(i*4);e.forEach((e,r)=>{let i=t[e.name],f=e=>[i[e].x/n,1-(i[e].y+i[e].h)/n];a.set([e.x,e.up,e.y,e.s],r*4),o.set([...f(0),...f(1)],r*4),s.set([...f(2),i[0].w/n,i[0].h/n],r*4);for(let e=0;e<3;e++)c[r*3+e]=i[e].fw,l[r*3+e]=i[e].fh,u[r*3+e]=i[e].foot;d.set([...e.tint,e.sway],r*4)});for(let[e,t,n]of[[`iPos`,a,4],[`iC01`,o,4],[`iC2`,s,4],[`iW`,c,3],[`iH`,l,3],[`iF`,u,3],[`iTint`,d,4]])r.setAttribute(e,new du(t,n));return r}var e3=class{R;rv;scene=new cs;junk=[];sunCast=new cs;stoneCast=new cs;ray={value:new G};out1={value:new va(1,0,0,1)};out3={value:new va(.7,0,0,1)};out2={value:new va(0,1,0,1)};land;fields;sun=this.maskTarget();sky=this.maskTarget(512);tmp=this.maskTarget(1024,ht);ground;eye;rand;constructor(e,t,n,r,i,a){this.R=e,this.rv=n,this.eye=r,this.rand=i;let o=this.land=new r4(n),s=x(n.seed+401);this.fields=o.textures(),Z.uBox.value.copy(E2),this.ground=new cu(this.terrain(),this.keep(h4(_4,v4,{tPeb:{value:t.tex.pebbles},tPebN:{value:t.tex[`pebbles-n`]},tFor:{value:t.tex.forest},tForN:{value:t.tex[`forest-n`]},tMea:{value:t.tex.meadow},tMeaN:{value:t.tex[`meadow-n`]}}))),this.ground.frustumCulled=!1,this.scene.add(this.ground),this.stones(t,s),this.flora(t,s,a),this.use(),this.skylight()}keep(e){return this.junk.push(e),e}maskTarget(e=1024,t=St){return new ba(e,Math.round(e*(96-T2)/136),{type:t,depthBuffer:!1,minFilter:ft,magFilter:ft})}use(){Z.tA.value=this.fields[0],Z.tB.value=this.fields[1],Z.tMask.value=this.sun.texture,Z.tSky.value=this.sky.texture}terrain(){let e=[],t=[];for(let t=-44;t<=92;t+=t>-2&&t<50?.5:1.5)e.push(t);for(let e=T2;e<=96;e+=e>-20?.5:1.25)t.push(e);let n=e.length,r=t.length,i=new Float32Array(n*r*3),a=new Uint32Array((n-1)*(r-1)*6),o=0;for(let a=0;a<r;a++)for(let r=0;r<n;r++)i.set([e[r],this.land.ground(e[r],t[a]),t[a]],(a*n+r)*3);for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;a.set([r,r+n,r+1,r+1,r+n,r+n+1],o),o+=6}let s=this.keep(new al);return s.setAttribute(`position`,new hc(i,3)),s.setIndex(new hc(a,1)),s.computeVertexNormals(),s}stones(e,t){let n=this.land,r=this.rv,i={},a=(e,t)=>(i[e]??=[]).push(t),o=()=>{let e=S(t,.82,1.18),n=S(t,-.05,.05);return[e+n,e,e-n]},s=[`rock_moss_set_01:2`,`rock_moss_set_01:3`,`rock_moss_set_01:0`,`rock_moss_set_01:1`,`rock_moss_set_01:5`,`rock_moss_set_02:0`,`rock_moss_set_02:2`,`rock_moss_set_02:5`,`rock_moss_set_02:6`],c=Object.keys(e.stones).filter(t=>e.stones[t].low),l=(n,r,i,s,c,l)=>{let u=e.stones[n].size,d=s*2/u[0],f=s*2/u[2],p=(d+f)/2,m=p*T((c-l+s*.25)/(u[1]*p),.7,1.5),h=u[1]*m;a(n,{x:r,y:c-h/2,z:i,sx:E(p,d,.75),sy:m,sz:E(p,f,.75),ry:t()*6.28,rx:S(t,-.12,.12),rz:S(t,-.12,.12),c:o()})};for(let e of r.rocks){let r=n.depth(e.x,e.y),i=s[Math.floor(t()*s.length)];if(e.submerged)l(i,e.x,e.y,e.r*1.05,-Math.max(.42,r*.3),-r);else{l(i,e.x,e.y,e.r*1.12,.3+e.r*S(t,.42,.62),-r);for(let n=0;n<3;n++)if(t()<.6){let n=S(t,-.4,3.5),i=e.r*S(t,.95,1.15),a=e.r*S(t,.2,.36);l(s[Math.floor(t()*s.length)],e.x+Math.cos(n)*i,e.y+Math.sin(n)*i,a,t()<.5?a*.5:-.15,-r)}}}for(let e=0;e<26;e++){let e=S(t,-125,-5),r=n.left(e),i=n.right(e),a=S(t,r+1,i-1),o=S(t,.7,1)*S(t,.8,3.4),c=n.depth(a,e);l(s[Math.floor(t()*s.length)],a,e,o,t()<.75?.2+o*.5:-.2,-c)}for(let e=0;e<520;e++){let e=S(t,-110,92),i=t()<.5?-1:1,a=t4(e*.14+i*20,2.5);if(a<.42)continue;let o=S(t,-.25,3.4)*(.4+a),u=i<0?n.left(e)-o:n.right(e)+o,d=t()**2.2*1.7*a*1.3+.22,f=n.ground(u,e);r.logs.some(t=>Math.abs(e-t.y0)<2&&Math.abs(u-t.x0)<3)||l((d<.6?c:s)[Math.floor(t()*(d<.6?c:s).length)],u,e,d,f+d*S(t,.35,.75),f-d*.2)}for(let e=0;e<2600;e++){let e=t()<.75?S(t,-6,90):S(t,-70,0),r=S(t,n.left(e)-4,n.right(e)+4),i=n.ground(r,e);if(i>.45||t()>D(.3,.62,n4(r*.13+5,e*.1)))continue;let a=.1+t()**3*.5;l(c[Math.floor(t()*c.length)],r,e,a,i+a*S(t,.25,.7),i-a*.4)}for(let n of r.logs){let r=n.x1-n.x0,i=n.y1-n.y0,o=Math.hypot(r,i)+5,s=Math.atan2(i,r),c=e.stones[`dead_tree_trunk_02:0`].size,l=n.r/(c[1]/2);a(`dead_tree_trunk_02:0`,{x:(n.x0+n.x1)/2-Math.cos(s)*2.2,y:.35,z:(n.y0+n.y1)/2-Math.sin(s)*2.2,sx:o/2,sy:l*.95,sz:l*.95,ry:-s,rx:.4,rz:.05,c:[1,.95,.9]});for(let e=0;e<4;e++){let r=S(t,.45,.95);a(`dry_branches_medium_01:${e%3}`,{x:E(n.x0,n.x1,r),y:.7,z:E(n.y0,n.y1,r),sx:2.2,sy:2.2,sz:S(t,1.6,2.6),ry:-s+S(t,.5,2.4),rx:S(t,-.7,.1),rz:0,c:[.9,.85,.8]})}}for(let e=0;e<16;e++){let r=S(t,-40,86),i=t()<.5?-1:1,o=S(t,.6,5),s=i<0?n.left(r)-o:n.right(r)+o;a(`dry_branches_medium_01:${e%3}`,{x:s,y:n.ground(s,r)+.12,z:r,sx:1.7,sy:1.7,sz:S(t,1.4,2.8),ry:t()*6.28,rx:0,rz:t()*6,c:[1.1,1.05,1]})}let u=new q,d={},f=this.keep(h4(T4,`uniform vec4 uOut; void main(){ o=uOut; }`,{uRay:this.ray,uOut:this.out2},g4));for(let[t,n]of Object.entries(i)){let r=e.stones[t],i=d[r.set]??=this.keep(h4(y4,b4,{tC:{value:e.tex[r.set]},tN:{value:e.tex[`${r.set}-n`]},uMoss:{value:r.set.startsWith(`rock`)?.75:.1}})),a=this.keep(new yu(r.geo,i,n.length));if(a.frustumCulled=!1,n.forEach((e,t)=>{a.setMatrixAt(t,u4.compose(p4.set(e.x,e.y,e.z),d4.setFromEuler(f4.set(e.rx,e.ry,e.rz,`YXZ`)),m4.set(e.sx,e.sy,e.sz))),a.setColorAt(t,u.setRGB(...e.c))}),this.scene.add(a),!r.low){let e=this.keep(new yu(r.geo,f,n.length));e.instanceMatrix=a.instanceMatrix,e.frustumCulled=!1,this.stoneCast.add(e)}}}flora(e,t,n){let r=this.land,i=[],a=[],o=e=>{let t=E(66,44,D(70,-60,e))*Math.PI/180;return(Math.cos(t)+n*Math.sin(t))/Math.sin(t)},s=(e,t,n,i,a)=>{let s=n*o(t);for(let n=0;n<=1;n+=.1){let o=t-s*n,c=i/2*(1-n*.9),l=a+D(6,-40,o)*9;if(r.sd(e<24?e+c:e-c,o)>l)return!0}return!1},c=(e,t,n)=>t<0?r.left(e)-n:r.right(e)+n,l=(e,n)=>S(t,e,n),u=()=>{let e=l(1.5,2.3),t=l(-.08,.12);return[e*(.95+t),e*1.08,e*(.82-t)]},d=this.rv.place,f=this.rv.wood,p=d?.fir??1,m=d?.broad??1;for(let n=0;n<2600*Math.min(1,p)&&i.length<420*p;n++){let n=T2+6+(122-T2)*t(),a=t()<.5?-1:1,o=2.5+t()**.8*46,d=c(T(n,T2,96),a,o);if(d<-50||d>98)continue;let f=l(20,36)+o*.35;if(s(d,n,f,f*.55,.6)||i.some(e=>Math.hypot(e.x-d,e.y-n)<4.2+o*.03))continue;let p=e.trees.fir0[1];i.push({x:d,y:n,up:r.ground(T(d,-44,92),T(n,T2,95))-.4,s:f/(p.fh*.86),name:`fir${Math.floor(t()*3)}`,tint:u(),sway:.35})}let h=Z.uLeaf.value,g=(h.r+h.g+h.b)/3,_={r:h.r/g,g:h.g/g,b:h.b/g},v=i.length+40*m+(d&&m>1?150*m:0);for(let e=0;e<500*Math.max(1,m*2)&&i.length<v;e++){let e=l(-100,90),n=c(e,t()<.5?-1:1,l(3,d&&m>1?44:16)),a=l(12,22);if(s(n,e,a,a,.4)||i.some(t=>Math.hypot(t.x-n,t.y-e)<5)||t()>.4*Math.max(.5,m))continue;let o=l(1,1.5)*(d?.relief===`forest`?.86:1);i.push({x:n,y:e,up:r.ground(n,e)-.3,s:a/4.6,name:`broad0`,tint:[o*E(1,_.r,.55),o*E(1,_.g,.5),o*E(1,_.b,.35)],sway:.8})}for(let[e,n]of[[-1,f.left],[1,f.right]])for(let i=.5;i<80;i+=.85)if(n[i|0])for(let n=0;n<2;n++){let n=l(1.5,6.5),o=c(i,e,n),u=l(4.6,8.2);for(;u>2&&s(o,i,u,u*.9,.55);)u*=.8;if(u<=2)continue;let f=l(.7,1.15)*(d?.relief===`forest`?.72:1);a.push({x:o,y:i,up:r.ground(o,i)-.15,s:u/1.9,name:`shrub${Math.floor(t()*5)}`,tint:[f*E(1,_.r,.45),f*E(1,_.g,.5),f*E(.9,_.b,.5)],sway:.9})}let y=f.left.some(e=>e)||f.right.some(e=>e)||(d?.broad??1)<.5;for(let e=0;e<1500;e++){let e=l(-90,92),n=t()<.5?-1:1,i=c(e,n,1.4+t()*12),o=l(2.2,5.5);if(y&&e>-4&&e<84&&o>2.8||t4(e*.07+n*9,7)<((d?.broad??1)<.5?.66:.4)||s(i,e,o,o*.9,.25)||a.some(t=>Math.hypot(t.x-i,t.y-e)<1.7))continue;let u=l(.8,1.35);a.push({x:i,y:e,up:r.ground(i,e)-.15,s:o/1.9,name:`shrub${Math.floor(t()*5)}`,tint:[u*E(1,_.r,.45),u*E(1,_.g,.5),u*E(.9,_.b,.5)],sway:.9})}let b=a.length+2200*Math.min(1.35,d?.grass??1),x=.06*(d?.fern??1),C=.52-((d?.dry??.5)-.5)*.34;for(let e=0;e<9e3&&a.length<b;e++){let e=t()<.8?l(-20,94):l(-80,0),n=c(e,t()<.5?-1:1,.7+t()**1.5*15),i=-r.sd(n,e),o=r.ground(n,e);if(o<.32||t()>D(.25,.55,n4(n*.2+3,e*.2)))continue;let u=t(),d=n4(n*.07+20,e*.07)>C,f=l(.9,1.5),p=u<x&&i>(x>.1?1.2:3)?`fern${Math.floor(t()*3)}`:d&&u<.62?`straw${Math.floor(t()*3)}`:`grass${Math.floor(t()*5)}`,m=p[0]===`f`?l(1.6,2.8):l(2.4,4.4);s(n,e,m*.4,m*.6,.15)||a.push({x:n,y:e,up:o-.08,s:m,name:p,tint:p[0]===`g`?[f*1.35,f*1.42,f*.95]:p[0]===`s`?[f*1.35,f*1.12,f*.72]:[f*.8,f*.9,f*.6],sway:.7})}let w=(t,r,i,a)=>{t.sort((e,t)=>e.y-t.y);let o=this.keep(E4(t,r)),s={value:e.tex[`${i}-a`]},c=new cu(o,this.keep(h4(x4,S4,{tCard:s,tCardL:{value:e.tex[`${i}-b`]},uRand:this.rand,uKind:{value:a},uEye:this.eye,uLean:{value:n}}))),l=new cu(o,this.keep(h4(C4,w4,{tCard:s,uRay:this.ray,uOut:a?this.out3:this.out1},g4)));c.frustumCulled=l.frustumCulled=!1,this.scene.add(c),this.sunCast.add(l)};w(i,e.trees,`trees`,0),w(a,e.plants,`plants`,1)}quad=new cu(new id(2,2),new fd({uniforms:{t:{value:this.tmp.texture},k:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 v; void main(){ gl_FragColor=(vec4(1.)-texture2D(t,v))*k; }`,blending:5,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1}));qs=new cs().add(this.quad);cam=new pf;gather(e,t,n){let r=this.R,i=n.reduce((e,t)=>e+t,0),a=r.autoClear;r.autoClear=!1,r.setClearColor(0,0),r.setRenderTarget(e),r.clear(),t.forEach((t,a)=>{this.ray.value.copy(t),r.setRenderTarget(this.tmp),r.clear(),r.render(this.sunCast,this.cam),r.render(this.stoneCast,this.cam),this.quad.material.uniforms.k.value=n[a]/i,r.setRenderTarget(e),r.render(this.qs,this.cam)}),r.setRenderTarget(null),r.autoClear=a}sunlight(){let e=Z.uCast.value,t=[],n=.035+Z.uSoft.value*.12;for(let r=0;r<14;r++){let i=r*2.4,a=Math.sqrt((r+.5)/14)*n;t.push(e.clone().add(p4.set(Math.cos(i)*a,Math.sin(i)*a*.6,Math.sin(i*1.7)*a)).normalize())}this.out1.value.set(1,0,0,1),this.out2.value.set(0,1,0,1),this.out3.value.set(.7,0,0,1),this.gather(this.sun,t,t.map(()=>1)),this.use()}skylight(){let e=[],t=[];for(let n=0;n<22;n++){let r=.3+.7*((n+.5)/22),i=n*2.39996,a=Math.sqrt(1-r*r);e.push(new G(Math.cos(i)*a,r,Math.sin(i)*a)),t.push(r)}this.out1.value.set(.75,0,0,1),this.out2.value.set(1,0,0,1),this.out3.value.set(.25,0,0,1),this.gather(this.sky,e,t)}mirror(e){Z.uMirror.value=e?-1:1,this.ground.visible=!e}dispose(){for(let e of this.junk)e.dispose();for(let e of this.fields)e.dispose();for(let e of[this.sun,this.sky,this.tmp])e.dispose()}},t3=12,n3=`out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,r3=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},i3=class{canvas;kit;view;R;cam=new _f;live=new cs;world=null;quality=1;eye={value:new G};rand={value:-1};quad=new cu(new id(2,2));qs=new cs().add(this.quad);flat=new pf;w=1;h=1;one;acc;old;mirror;main;foam=[];n=0;fade=1;shotKey=``;lightKey=``;t=0;W;water;lay;back;foamM;post;kick=new va(0,0,1,0);constructor(e,t,n){this.canvas=e,this.kit=t,this.view=n;let r=this.R=new a0({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`});r.autoClear=!1,r.info.autoReset=!0,r.outputColorSpace=ri,r.toneMapping=0,r.setPixelRatio(1);let i=(e,t,n=!0)=>{let r=new ba(t,t,{depthBuffer:!1,generateMipmaps:n,wrapS:ot,wrapT:ot,minFilter:n?mt:ft,magFilter:ft,anisotropy:4});return this.pass(new fd({glslVersion:ui,vertexShader:n3,fragmentShader:e}),r),r.texture};this.W={...Z,tPlate:{value:null},tMirror:{value:null},tFoam:{value:null},tWave:{value:i(s4,512)},tFoamTex:{value:i(c4,512)},tCaust:{value:i(l4,256)},uRes:{value:new ea},uEye:this.eye,uRing:{value:Array.from({length:10},()=>new va)},uLeg:{value:[new va,new va]},uFly:{value:new va},uGlass:{value:0},uDrain:{value:0},uFoamHint:{value:0},uSeamHint:{value:0},uFlowT:{value:0},uCalm:{value:0}};let a=new id(136,96-T2).rotateX(-Math.PI/2).translate(24,0,(T2+96)/2);this.water=new cu(a,new fd({glslVersion:ui,uniforms:this.W,vertexShader:i4,fragmentShader:a4,depthWrite:!1})),this.water.frustumCulled=!1,this.water.renderOrder=-5,this.live.add(this.water);let o=(e,t,n={})=>new fd({glslVersion:ui,uniforms:t,vertexShader:n3,fragmentShader:e,depthTest:!1,depthWrite:!1,...n});this.lay=o(`precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform float k; void main(){ o=vec4(texture(t,v)); o.rgb=min(o.rgb,vec3(12.)); o*=k; }`,{t:{value:null},k:{value:1}},{blending:5,blendSrc:201,blendDst:201}),this.back=o(`${n2}in vec2 v; out vec4 o; uniform sampler2D tPlate,tOld,tDepth; uniform float uFade; uniform mat4 uInv; uniform float uAsp;
      void main(){ vec4 c=texture(tPlate,v); float s=c.a<.75?c.a:0.; vec2 u=v; if(s>.01) u.x+=s*(sin(uTime*1.25+v.x*26.+v.y*17.)+.5*sin(uTime*2.7+v.x*61.))*.0028; c=texture(tPlate,u); if(uFade<1.) c=mix(texture(tOld,u),c,uFade); float d=texture(tDepth,v).r; vec4 w=uInv*vec4(v*2.-1.,d*2.-1.,1.); w/=w.w; w.z+=0.; o=vec4(air(c.rgb,vec2(w.x,w.z),w.y),1.); gl_FragDepth=d; }`,{...Z,tPlate:{value:null},tOld:{value:null},tDepth:{value:null},uFade:{value:1},uInv:{value:new Ca},uAsp:{value:1}},{depthTest:!0,depthWrite:!0,depthFunc:1}),this.foamM=o(o4,{...Z,tPrev:{value:null},uDt:{value:.016},uKick:{value:this.kick}}),this.post=o(`precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform vec2 uRes; uniform float uExposure,uContrast,uSat,uVignette,uGrain,uBloom,uTime,uDim; uniform vec3 uShadowTint,uLightTint;
      vec3 film(vec3 x){ x*=.95; return clamp((x*(2.2*x+.16))/(x*(2.1*x+.74)+.16),0.,1.); }
      float g(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 c=texture(t,v).rgb; vec3 b=textureLod(t,v,3.5).rgb*.45+textureLod(t,v,5.).rgb*.35+textureLod(t,v,6.5).rgb*.2; c=mix(c,b,uBloom); c+=max(b-.9,0.)*uBloom*2.2; c*=uExposure; c=film(c);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); c=mix(c,c*uLightTint,smoothstep(.35,1.,l)); c+=uShadowTint*.10*(1.-smoothstep(0.,.45,l)); c=(c-.22)*uContrast+.22; vec2 q=v-vec2(.5,.52); q.x*=.82; c*=1.-uVignette*smoothstep(.22,.78,dot(q,q)*2.1); c=max(c,0.); c=pow(c,vec3(1./2.2)); c+=(g(v*uRes+fract(uTime)*91.)-.5)*uGrain; o=vec4(c*uDim,1.); }`,{...Z,t:{value:null},uRes:this.W.uRes,uDim:{value:1}})}pass(e,t){this.quad.material=e,this.R.setRenderTarget(t),this.R.render(this.qs,this.flat)}resize(e,t){this.w=Math.max(2,Math.round(e)),this.h=Math.max(2,Math.round(t)),this.R.setSize(this.w,this.h,!1);for(let e of[this.one,this.acc,this.old,this.mirror,this.main])e?.dispose();let n=St,r=(e,t)=>new ba(Math.round(this.w*e),Math.round(this.h*e),{type:n,minFilter:ft,magFilter:ft,...t});this.one=r(1,{}),this.one.depthTexture=new ed(this.w,this.h,bt),this.acc=r(1,{depthBuffer:!1}),this.old=r(1,{depthBuffer:!1}),this.mirror=r(.5,{}),this.main=r(1,{samples:4,stencilBuffer:!0,generateMipmaps:!0,minFilter:mt}),this.W.uRes.value.set(this.w,this.h),this.shotKey=``,this.n=0}load(e,t){this.world?.dispose(),function(e){a2=e,Z.uTurf.value.fromArray(e?.turf??[1,1,1]),Z.uStony.value.fromArray(e?.stone??[1,1,1])}(e.place),o2(t.day,t.sky),this.world=new e3(this.R,this.kit,e,this.eye,this.rand,w0),this.world.sunlight(),this.lightKey=this.key(t),this.n=0,this.fade=1,this.shotKey=``;for(let e of this.foam)e.dispose();this.foam=[0,1].map(()=>new ba(340,640,{type:St,depthBuffer:!1,minFilter:ft,magFilter:ft})),this.R.setClearColor(0,0);for(let e of this.foam)this.R.setRenderTarget(e),this.R.clear();for(let e=0;e<160;e++)this.stepFoam(.1)}stepFoam(e){let t=this.foamM.uniforms;t.uDt.value=e,t.tPrev.value=this.foam[0].texture,Z.uTime.value+=1e-4,this.pass(this.foamM,this.foam[1]),this.foam.reverse(),this.kick.w=0,this.W.tFoam.value=this.foam[0].texture}key(e){return`${Math.round(e.day*60)}|${e.sky}`}relight(){this.lightKey=``}aim(e=0,t=0){let n=this.view,r=this.cam;r.position.set(n.shot.x,n.H,n.z),this.eye.value.copy(r.position),r.rotation.set(-n.pitch,0,0),r.updateMatrix();let i=n.H*.35,a=n.H*9,o=i*n.lens,s=i*n.tanV,c=e*2*o/this.w,l=t*2*s/this.h;r.projectionMatrix.makePerspective(-o+c,o+c,s+l,-s+l,i,a),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1;let u=new Ca().set(1,0,0,0,0,1,0,0,0,-w0,1,0,0,0,0,1);r.matrixWorldInverse.copy(r.matrix).invert().multiply(u),r.matrixWorld.copy(r.matrixWorldInverse).invert()}plate(){let e=this.R,t=this.world,n=this.n;this.rand.value=n?r3(n,5):-1,this.aim(n?r3(n,2)-.5:0,n?r3(n,3)-.5:0),e.setClearColor(0,0),e.setRenderTarget(this.one),e.clear(),e.render(t.scene,this.cam),n===0&&(t.mirror(!0),e.setRenderTarget(this.mirror),e.clear(),e.render(t.scene,this.cam),t.mirror(!1)),n===0&&(e.setRenderTarget(this.acc),e.clear()),this.lay.uniforms.t.value=this.one.texture,this.lay.uniforms.k.value=1,this.pass(this.lay,this.acc),this.n++}frame(e,t,n=e,r=1){if(!this.world)return;let i=this.R,a=this.view;this.t+=e,Z.uTime.value=this.t,this.W.uFlowT.value+=n;let o=this.key(t),s=[a.shot.x,a.shot.bottom,a.shot.near,a.shot.tilt].map(e=>e.toFixed(3)).join();o2(t.day,t.sky);let c=s!==this.shotKey;c&&(this.shotKey=s,this.n=0,this.fade=1),o!==this.lightKey&&(this.lightKey=o,this.world.sunlight(),!c&&this.n&&([this.acc,this.old]=[this.old,this.acc],this.oldN=this.n,this.fade=0),this.n=0),this.n<t3&&this.plate(),this.fade=Math.min(1,this.fade+(this.n>5?e*1.4:0)),this.norm(),this.aim();let l=this.W;l.tPlate.value=this.mean.texture,l.tMirror.value=this.mirror.texture,l.uGlass.value=t.glass,l.uDrain.value=t.drain,l.uFoamHint.value=t.foam,l.uSeamHint.value=t.seams,l.uCalm.value=t.calm??0,n>0&&this.stepFoam(Math.min(.05,n)),Z.uTime.value=this.t;let u=this.back.uniforms;u.tPlate.value=this.mean.texture,u.tOld.value=this.mean.texture,u.uFade.value=1,u.tDepth.value=this.one.depthTexture,u.uInv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),i.setRenderTarget(this.main),i.setClearColor(0,1),i.clear(),this.pass(this.back,this.main),i.render(this.live,this.cam),this.post.uniforms.t.value=this.main.texture,this.post.uniforms.uDim.value=r,this.pass(this.post,null)}mean=null;oldN=1;stamp=``;avg=new fd({glslVersion:ui,vertexShader:n3,fragmentShader:`precision highp float; in vec2 v; out vec4 o; uniform sampler2D a,b; uniform float ka,kb,f; void main(){ o=texture(a,v)*ka; if(f<1.) o=mix(texture(b,v)*kb,o,f); }`,uniforms:{a:{value:null},b:{value:null},ka:{value:1},kb:{value:1},f:{value:1}},depthTest:!1,depthWrite:!1});norm(){this.mean&&this.mean.width===this.w&&this.mean.height===this.h||(this.mean?.dispose(),this.mean=new ba(this.w,this.h,{type:St,depthBuffer:!1,minFilter:ft,magFilter:ft}),this.stamp=``);let e=`${this.n}|${this.fade.toFixed(3)}|${this.shotKey}|${this.lightKey}`;if(e===this.stamp)return;this.stamp=e;let t=this.avg.uniforms;t.a.value=this.acc.texture,t.b.value=this.old.texture,t.ka.value=1/this.n,t.kb.value=1/this.oldN,t.f.value=this.fade,this.pass(this.avg,this.mean)}rings(e){let t=this.W.uRing.value;for(let n=0;n<10;n++){let r=e[e.length-1-n];r?t[n].set(r.x,r.y,r.t,r.big):t[n].w=0}}legs(e){e.forEach((e,t)=>{let n=this.W.uLeg.value[t];if(!e||!this.world){n.set(0,0,0,0);return}let r=this.world.land.flow(e.x,e.y);n.set(e.x,e.y,r[0]-e.vx,r[1]-e.vy)})}fly(e,t,n,r){this.W.uFly.value.set(e,t,n,r)}},a3={x:[.0317,.865],c:[.4667,.4668,.4673,.4682,.4697,.472,.4753,.4792,.4833,.4874,.4915,.4952,.4981,.5007,.5033,.5054,.507,.5085,.5097,.5096,.5086,.5076,.5073,.5075,.5091,.5105,.5104,.5109,.5118,.5129,.5081,.4991,.5036,.5043,.5084,.5171,.5161,.5065,.5082,.5067,.5044,.5012,.4967,.5006,.4986,.4839,.4749,.4663,.4584,.459,.4671,.4682,.4663,.4666,.4676,.4681,.4672,.4657,.4653,.4659,.4669,.4678,.4684,.4686],h:[0,.0083,.0294,.0443,.059,.0728,.0842,.0918,.0995,.1073,.1153,.1235,.1318,.14,.1476,.1543,.1606,.1672,.1749,.1828,.1912,.1991,.2045,.2099,.2164,.2208,.2227,.2254,.228,.2307,.2388,.2489,.2444,.2438,.245,.243,.241,.2343,.2161,.2117,.2078,.2003,.1912,.1902,.1851,.1729,.1626,.1546,.1486,.1409,.1288,.1126,.1033,.1024,.104,.1036,.097,.0839,.0679,.0523,.0379,.0246,.0069,0],p:[[.4967,.5917]]},o3=(e,t=5)=>{let n=e;for(let r=0;r<t;r++)n=n.map((t,r)=>r<2||r>e.length-2?t:(n[r-1]+2*t+n[r+1])/4);return n};a3.c=o3(a3.c,9),a3.h=o3(a3.h,9);var[s3,c3]=a3.x,l3=a3.c.length,u3=.42,d3=Math.max(...a3.h)*u3,f3=e=>{let t=Math.acos(T(1-2*(e-s3)/(c3-s3),-1,1))/Math.PI*(l3-1),n=Math.min(l3-2,Math.floor(t)),r=t-n;return{c:(.5-(a3.c[n]+(a3.c[n+1]-a3.c[n])*r))*u3,h:(a3.h[n]+(a3.h[n+1]-a3.h[n])*r)*u3}},p3=(e,t)=>{let n=(e-s3)/(c3-s3);return d3*.6*(t/d3)**1.12*(1-.42*D(.5,1,n))*(1+.16*D(.02,.2,n)*(1-D(.25,.5,n)))*(1-.9*D(.86,1,n))};function m3(e,t){let n=[],r=[],i=[],a=[],o=[];for(let o=0;o<=e;o++){let s=s3+(c3-s3)*(1-Math.cos(Math.PI*o/e))/2,{c,h:l}=f3(s),u=p3(s,l);for(let e=0;e<=t;e++){let o=e/t*Math.PI*2,d=e<=t/2?1:-1,f=Math.cos(o),p=Math.sin(o),m=c+l*f,h=u*Math.sign(p)*Math.abs(p)**.86;n.push(s,m,h),r.push(0,0,0),i.push(s,.5-m/u3),a.push(1-Math.abs(1-e/t*2),d,(1-Math.abs(1-e/t*2))*Math.PI*(l+u)*.5,0)}}let s=(e,t,s,c,l,u,d)=>{let f=n.length/3;for(let o=0;o<=u;o++)for(let f=0;f<=l;f++){let p=e+(s-e)*f/l,m=t+(c-t)*o/u;n.push(...d(p,(.5-m)*u3)),r.push(0,0,0),i.push(p,m),a.push(0,1,0,1)}for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=f+e*(l+1)+t,r=n+l+1;o.push(n,r,n+1,n+1,r,r+1)}};s(.4,.03,.62,.32,10,8,(e,t)=>[e,t,0]),s(.68,.23,.8,.37,6,5,(e,t)=>[e,t,0]),s(.79,.2,.99,.75,14,12,(e,t)=>[e,t,0]),s(.665,.57,.815,.88,8,8,(e,t)=>[e,t,0]);for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+t+1;o.push(r,r+1,i,r+1,i+1,i)}for(let e of[1,-1])s(.485,.68,.6,.97,6,8,(t,n)=>{let r=f3(t),i=Math.max(0,r.c-r.h*.8-n);return[t,n+i*.25,e*(p3(t,r.h)*.35+i*.65)]}),s(.222,.52,.378,.75,10,8,(t,n)=>{let r=.236,i=-.14*u3,a=f3(r),o=t-r,s=n-i,c=Math.max(0,o);return[r+c*.72,i+s*.62-c*.16,e*(p3(r,a.h)*.8+c*.72+s*.25)]});let c=new al;c.setAttribute(`position`,new vc(n,3)),c.setAttribute(`uv`,new vc(i,2)),c.setAttribute(`aS`,new vc(a,4)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal;for(let n=0;n<=e;n++){let e=n*(t+1),r=e+t,i=l.getX(e)+l.getX(r),a=l.getY(e)+l.getY(r),o=l.getZ(e)+l.getZ(r),s=Math.hypot(i,a,o)||1;l.setXYZ(e,i/s,a/s,o/s),l.setXYZ(r,i/s,a/s,o/s)}return c}var h3=`in vec4 aS; out vec3 vP,vN,vL; out vec2 vU; out vec4 vS; uniform float uBeat,uAmp,uCurl,uLen,uIdle;
vec2 turn(vec2 p,vec2 o,float a){ p-=o; return o+vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a)); }
void main(){ vec3 q=position; float x=q.x-.18, k=smoothstep(-.1,1.,x); float ph=uBeat-x*5.2, w=uAmp*(.012+.10*k*k), b=sin(ph)*w+uCurl*x*x, db=-cos(ph)*5.2*w+2.*uCurl*x; vec3 T=normalize(vec3(1.,0.,db)); 
  if(uIdle>.01){ // what a trout holding still does, seen from the side: front fins scull, soft fins ripple, gill covers lift, a swept tail looks shorter
    if(aS.w>.5){ float sd=sign(position.z); if(uv.x<.4){ float s=sin(uBeat*.8+sd*.6); q.xy=turn(q.xy,vec2(.236,-.059),(.16+.26*s)*uIdle); q.z+=sd*(.012+.02*s)*uIdle*smoothstep(.236,.34,uv.x); }
      else if(uv.x<.62&&uv.y>.6) q.xy=turn(q.xy,vec2(.50,-.078),sin(uBeat*.8+1.4+sd*.5)*.13*uIdle); else if(uv.x<.82){ float up=abs(uv.y-.45)-.18; q.x+=sin(uBeat*1.1-uv.x*9.+up*7.)*max(up,0.)*.09*uIdle; } else q.x+=sin(uBeat-1.+abs(uv.y-.47)*5.)*.018*smoothstep(.84,1.,uv.x)*uIdle; }
    else { float g=exp(-pow((position.x-.205)/.035,2.))*smoothstep(.09,.0,abs(position.y+.015)); q.z+=sign(position.z)*g*.010*(.5+.5*sin(uTime*3.4))*uIdle; }
  }
  q.x-=.5*db*db*max(x-.1,0.)*.75; q.z+=b; vec3 n=normal; n=normalize(vec3(n.x-n.z*db,n.y,n.z+n.x*db)); if(aS.w>.5&&uv.x>.82) q.z+=sin(ph-.9)*w*.5*smoothstep(.84,1.,uv.x);
  vS=aS; vU=uv; vL=position; vN=normalize(mat3(modelMatrix)*n); vec4 p=modelMatrix*vec4(q-vec3(.45,0.,0.),1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,g3=`in vec3 vP,vN,vL; in vec2 vU; in vec4 vS; out vec4 o; uniform sampler2D tPlateT,tFins; uniform float uSeed,uBoss,uLen,uFade,uDeep,uDry,uFlat; uniform int uKind; /* 0 brown, 1 rainbow, 2 cutthroat, 3 brook */ uniform vec3 uEye;
float n2(vec2 p){ return vn(p+uSeed*17.); }
vec4 spots(vec2 p,vec2 shift,float per,float cell,float red,float r0){ vec2 q=p/cell,i=floor(q); vec4 best=vec4(9.,0.,0.,0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y); float a=h1(g+uSeed*3.1),b=h1(g+uSeed*7.7+4.),c=h1(g+uSeed*1.3+9.); vec2 mid=g+vec2(.22+.56*a,.22+.56*b), w=mid*cell-shift; float tc=w.y/1.1/per; // where its middle is: along the fish, and round from the back
  float keep=red>.5?.60*step(.305,w.x)*step(w.x,.79)*step(.35,tc)*step(tc,.63):uKind==1?mix(.84,.42,smoothstep(.15,.7,tc))*step(.25,w.x)*step(tc,.70):uKind==2?mix(.10,.92,smoothstep(.34,.72,w.x))*step(.27,w.x)*step(tc,.66):uKind==3?.52*step(.30,w.x)*step(.20,tc)*step(tc,.62):mix(.62,.34,smoothstep(.2,.6,tc))*mix(.5,1.,smoothstep(.95,.7,w.x))*step(.285,w.x)*step(tc,.60); if(c>keep) continue; vec2 d=q-mid; float r=r0*(.55+.75*h1(g+2.+uSeed)); float th=atan(d.y,d.x),wob=1.+.13*sin(th*2.+a*20.)+.07*sin(th*3.+b*20.); float l=length(d)/(r*wob); if(l<best.x) best=vec4(l,r,a,b); } return best; }
void main(){
  vec3 E=normalize(uEye-vP), Nn=normalize(vN); vec3 pl=texture(tPlateT,vec2(vU.x,1.-vU.y)).rgb; vec3 c; float wetK=1.,alpha=1.; float thru=0.;
  if(vS.w>.5){ float d=(texture(tFins,vec2(vU.x,1.-vU.y)).r-.5)*28.-1.1, a=smoothstep(-.6,.6,d/max(fwidth(d),.001)); if(a<.02) discard; if(dot(Nn,E)<0.) Nn=-Nn; c=pow(pl,vec3(1.35))*vec3(.92,.80,.56); c=mix(c,c*vec3(1.25,.72,.42),uBoss*.35);
    if(uKind==1) c=mix(vec3(dot(c,vec3(.33))),c,.45)*vec3(.92,1.,.92); if(uKind==2) c*=vec3(1.18,.78,.50);
    if(uKind==3){ c=vU.y>.5?mix(c,vec3(.74,.20,.05),.82):c*vec3(.80,.86,.62); float fr=(texture(tFins,vec2(vU.x+.010,1.-vU.y)).r-texture(tFins,vec2(vU.x-.010,1.-vU.y)).r); if(vU.y>.5&&vU.x<.80&&fr>.0){ c=mix(c,vec3(.02,.015,.01),smoothstep(7.,4.6,d)); c=mix(c,vec3(.93,.90,.84),smoothstep(3.9,3.1,d)); } }
    if(uKind==1&&vU.y<.75&&(vU.x>.80||vU.y<.35)){ vec2 sq=vec2(vU.x*52.,vU.y*24.),si=floor(sq); float sd=length(fract(sq)-.5-.3*(vec2(h1(si+uSeed),h1(si+4.+uSeed))-.5)); c=mix(c,vec3(.03),smoothstep(.27,.20,sd)*step(h1(si+uSeed*5.),.62)*.85); }
    alpha=a*mix(.74,.95,smoothstep(0.,9.,d)); thru=.55; }
  else {
    float t=vS.x,x=vL.x,arc=vS.z; vec2 p=vec2(x,arc*1.1+(vS.y>0.?0.:3.7)); float mott=n2(vec2(x*26.,arc*30.+vS.y*5.))*.6+n2(vec2(x*70.,arc*80.))*.4;
    vec3 back=vec3(.060,.052,.022),bronze=vec3(.215,.150,.060),gold=vec3(.43,.295,.115),butter=vec3(.58,.455,.235),cream=vec3(.70,.65,.53);
    if(uKind==1){ back=vec3(.052,.064,.034); bronze=vec3(.150,.170,.100); gold=vec3(.40,.41,.35); butter=vec3(.60,.60,.55); cream=vec3(.76,.75,.70); }
    if(uKind==2){ back=vec3(.105,.085,.030); bronze=vec3(.300,.215,.075); gold=vec3(.54,.375,.140); butter=vec3(.66,.47,.21); cream=vec3(.74,.60,.38); }
    if(uKind==3){ back=vec3(.030,.040,.020); bronze=vec3(.075,.085,.045); gold=vec3(.150,.140,.085); butter=vec3(.46,.20,.055); cream=vec3(.78,.66,.50); }
    c=mix(back,bronze,smoothstep(.10,.34,t+(mott-.5)*.10)); c=mix(c,gold,smoothstep(.32,.52,t)); c=mix(c,butter,smoothstep(.52,.70,t)); c=mix(c,cream,smoothstep(.72,.92,t)); c*=.78+.44*mott; c=mix(c,c*vec3(1.12,.80,.52),uBoss*smoothstep(.35,.8,t)*.6);
    if(uKind==1) c=mix(c,vec3(.60,.135,.130)*(.8+.4*mott),smoothstep(.36,.45,t+(mott-.5)*.05)*(1.-smoothstep(.52,.62,t+(mott-.5)*.05))*.70*smoothstep(.20,.32,x));
    if(uKind==2) c=mix(c,vec3(.62,.24,.10),smoothstep(.42,.5,t)*(1.-smoothstep(.55,.66,t))*.28);
    if(uKind==3){ float w1=abs(n2(vec2(x*46.,arc*60.)+vS.y*3.)-.5),w2=abs(n2(vec2(x*82.,arc*70.)+9.)-.5); c=mix(c,vec3(.36,.36,.17),smoothstep(.075,.02,min(w1,w2*1.3))*(1.-smoothstep(.26,.42,t))*smoothstep(.22,.3,x)*.85); c=mix(c,vec3(.80,.27,.06),smoothstep(.62,.74,t)*(1.-smoothstep(.88,.97,t))*.85); }
    // scales: small overlapping plates that catch the light
    vec2 sc=vec2(x*150.,arc*175.); sc.x+=mod(floor(sc.y),2.)*.5; vec2 sf=fract(sc)-.5; float det=smoothstep(.016,.004,length(vec2(dFdx(x),dFdy(x)))), body=smoothstep(.235,.28,x); float edge=smoothstep(.28,.52,length(sf+vec2(.18,0.))); c*=1.-edge*.26*det*body; Nn=normalize(Nn+(vec3(sf.x*.34,0.,0.)-vec3(0.,sf.y*.20,0.))*det*body*(1.-smoothstep(.85,1.,t)));
    // black spots over the back and flank, red ones ringed with pale blue along the side
    float per=arc/max(t,.001); vec2 sh=p-vec2(x,arc*1.1); vec4 b=spots(p,sh,per,uKind==1?.0215:uKind==2?.0265:uKind==3?.040:.031,0.,uKind==1?.20:uKind==2?.25:uKind==3?.25:mix(.25,.32,uBoss)); float blk=smoothstep(1.12,.82,b.x), halo=uKind==0?smoothstep(1.9,1.2,b.x)*(1.-smoothstep(1.2,1.,b.x))*smoothstep(.2,.4,t):0.;
    c=mix(c,c*1.35+.07,halo*.55); c=uKind==3?mix(c,vec3(.62,.54,.25),blk*.75):mix(c,vec3(.022,.017,.012),blk*(uKind==1?.86:.93));
    vec4 r=uKind==0||uKind==3?spots(p+5.3,sh+5.3,per,uKind==3?.066:.060,1.,uKind==3?.105:.135):vec4(9.); float rh=smoothstep(2.0,1.45,r.x),rd=smoothstep(1.1,.8,r.x); c=mix(c,uKind==3?vec3(.26,.38,.62):vec3(.46,.53,.55),rh*(uKind==3?.8:.6)); c=mix(c,vec3(.62,.075,.022),rd*.95);
    float line=smoothstep(.0045,.0012,abs(t-.475))*body; c*=1.-line*.22*det;
    // the head is the engraver's, warmed to match
    float hk=1.-smoothstep(.205,.262,x+.03*cos(t*3.4)); vec3 hc=pow(pl,vec3(1.45))*vec3(.98,.84,.55); hc=mix(hc,back*1.7,smoothstep(.24,.06,t)*.8); if(uKind==1){ hc=mix(vec3(dot(hc,vec3(.33))),hc,.5)*vec3(.94,1.,.92); hc=mix(hc,vec3(.62,.16,.15),smoothstep(.135,.175,x)*(1.-smoothstep(.24,.27,x))*smoothstep(.36,.46,t)*(1.-smoothstep(.58,.70,t))*.62); } if(uKind==2) hc*=vec3(1.10,.88,.62); if(uKind==3) hc=mix(hc*vec3(.62,.62,.50),vec3(.62,.24,.08),smoothstep(.66,.82,t)*.6); c=mix(c,hc,hk);
    if(uKind==2) c=mix(c,vec3(.72,.055,.020),smoothstep(.066,.085,x)*(1.-smoothstep(.170,.196,x))*smoothstep(.80,.835,t)*(1.-smoothstep(.90,.935,t))*.92);
    vec2 ey=vec2((vL.x-.1075)*1.,(vL.y-(.5-.452)*.42)); float er=length(ey)/.0165; if(hk>.3&&er<1.25){ vec3 iris=mix(vec3(.72,.50,.12),vec3(.30,.18,.05),smoothstep(.62,1.,er)); vec3 eye=mix(vec3(.004),iris,smoothstep(.50,.58,er)); c=mix(c,eye,smoothstep(1.08,.98,er)); wetK=mix(wetK,1.3,smoothstep(1.,.9,er)); }
    alpha=1.-smoothstep(.806,.842,x);
  }
  vec3 s=shade(vec3(vP.x,max(vP.y,0.),vP.z)); float sun=mix(s.x*s.y,1.,uFlat*.55); float d=dot(Nn,uSun),wrap=max(0.,(d+.25)/1.25); vec3 L=uSunCol*(wrap+thru*max(0.,-d))*sun+uSkyCol*(.55+.45*Nn.y)*1.1+uBounce*1.4*(.5-.5*Nn.y); vec3 lit=c*L;
  vec3 H=normalize(uSun+E); float nh=max(0.,dot(Nn,H)),fr=pow(1.-max(0.,dot(Nn,E)),4.); float sheen=pow(nh,26.)*.16+pow(nh,150.)*1.1; if(vS.w<.5) sheen*=.65+.7*n2(vec2(vL.x*90.,vS.z*120.)); vec3 irid=.5+.5*cos(6.2831*(vec3(.0,.33,.67)+dot(Nn,E)*1.3+vL.x*1.5)); lit+=uSunCol*sheen*sun*wetK*mix(vec3(1.),irid,.25)*(vS.w>.5?.35:1.); lit+=mix(uHorizon,uZenith,.5)*fr*.30*(vS.w>.5?.3:1.);
  // seen through the river: deeper is greener and dimmer
  vec3 T=exp(-uDeep*uAbsorb*.9); lit=lit*T+uScatter*(uSkyCol*.55+uSunCol*.3*sun)*(1.-T); o=vec4(air(lit,vP.xz,0.),alpha*uFade); }`,_3=new id(1.15,1).rotateX(-Math.PI/2),v3=null,y3=null,b3=class{feet;mesh;u;beat=0;constructor(e,t,n,r,i=!1,a=!1,o=0){this.feet=r;let s=a?v3??=m3(96,64):y3??=m3(30,20);this.u={...Z,tPlateT:{value:e.tex[`trout-a`]},tFins:{value:e.tex[`trout-m`]},uSeed:{value:t%1e3/1e3},uBoss:{value:i&&o===0?1:0},uKind:{value:o},uLen:{value:r},uBeat:{value:0},uAmp:{value:1},uCurl:{value:0},uFade:{value:1},uDeep:{value:1},uDry:{value:0},uFlat:{value:+!!a},uIdle:{value:+!!a},uEye:n},this.mesh=new cu(s,new fd({glslVersion:ui,uniforms:this.u,vertexShader:n2+h3,fragmentShader:n2+g3,side:2,transparent:!0})),this.mesh.frustumCulled=!1,this.mesh.scale.set(r,r*(a?1:1.1),r*(a?1:1.5))}place(e,t,n,r,i=0){this.mesh.position.set(e,n,t),this.mesh.rotation.set(i,Math.PI/2-r-Math.PI,0,`YXZ`)}swim(e,t,n,r=0){this.beat+=e*t,this.u.uBeat.value=this.beat,this.u.uAmp.value+=(n-this.u.uAmp.value)*Math.min(1,e*6),this.u.uCurl.value+=(r-this.u.uCurl.value)*Math.min(1,e*5)}shadow=new cu(_3,new fd({glslVersion:ui,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{a:{value:.5}},vertexShader:`out vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; in vec2 v; out vec4 o; uniform float a; void main(){ float w=.62*sqrt(max(0.,1.-v.x*v.x))*(1.+.25*v.x); float d=length(vec2(v.x*.95,v.y/max(w,.12)*.62)); o=vec4(.01,.03,.03,a*smoothstep(1.,.15,d)); }`}));cast(e,t){let n=this.mesh.position,r=Z.uCast.value;this.shadow.position.set(n.x-r.x/r.y*e,0,n.z-r.z/r.y*e),this.shadow.rotation.set(0,this.mesh.rotation.y,0),this.shadow.scale.set(this.feet,1,this.feet*.36),this.shadow.material.uniforms.a.value=t,this.shadow.renderOrder=0}dispose(){this.shadow.removeFromParent(),this.shadow.material.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},x3=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S3=e=>new q(e),C3=e=>Math.atan2(Math.sin(e),Math.cos(e)),w3=e=>1.9+e*.16,T3={brown:0,rainbow:1,cutthroat:2,brook:3},E3=class{kit;view;stage;angler;rod;line;leader;scene=null;back=null;fish=new Map;hero=null;drops=[];tip=new G(24,12,60);t=0;from=E0;to=E0;move=1;span=1;flyWas=null;wake={x:0,y:0};look={day:.2,sky:`bright`,glass:0,foam:0,seams:0,drain:0,calm:0};w=1;h=1;dpr=1;C={line:S3(u.angler.line),rod:S3(u.angler.rod),leader:S3(`#f1efe2`),hot:S3(u.colour.spot)};dim=1;dimTo=1;close=!1;here=1;cover=0;detail=T(Number(localStorage.getItem(`hw.detail`)??1),.45,1);slow=0;n=0;settle=0;constructor(e,t,n){this.kit=t,this.view=n,this.stage=new i3(e,t,n);let r={value:new ea(1,1)};this.res=r,this.angler=new x2(t,this.stage.eye),this.rod=new w2(18,r,0,5),this.line=new w2(64,r,.55,6),this.leader=new w2(8,r,.5,6);let i=this.stage.live;i.add(this.angler.group);for(let e of[this.rod,this.line,this.leader])i.add(e.mesh,e.shadow),e.hide()}res;rebrand(){this.C={line:S3(u.angler.line),rod:S3(u.angler.rod),leader:S3(`#f1efe2`),hot:S3(u.colour.spot)},this.angler.recolour(),this.stage.relight()}rebuild(){let e=this.scene?.rv??this.back?.rv;e&&this.stage.load(e,this.look)}hour(e,t){this.back&&(this.back.day=e,t&&(this.back.sky=t)),t&&(this.look.sky=t)}resize(e,t,n){this.w=e,this.h=t,this.dpr=n,this.fit()}fit(){let e=this.dpr*this.detail;this.stage.resize(this.w*e,this.h*e),this.res.value.set(this.w*e,this.h*e)}get px(){return this.dpr*this.detail}clear(){for(let e of this.fish.values())e.m.dispose();this.fish.clear(),this.hero?.m.dispose(),this.hero=null,this.drops=[],this.flyWas=null,this.stage.fly(0,0,0,0),this.stage.rings([])}open(e){this.clear(),this.scene=e,this.back=null,this.look={...this.look,day:this.day(e),sky:e.run.sky,drain:0,calm:0},this.stage.load(e.rv,this.look),this.dim=0,this.dimTo=1,this.close=!1,this.cover=0;for(let t of e.fish){let e=new b3(this.kit,Math.round(t.inches*100+t.x*10),this.stage.eye,w3(t.inches),!!t.old,!1,T3[t.species]);this.stage.live.add(e.mesh,e.shadow),this.fish.set(t,{m:e,h:0,a:0,x:t.x,y:t.y})}this.tip.set(e.me.x,12,e.me.y-4),this.cut({x:24,bottom:70,near:30,tilt:62}),this.go(E0,1.5)}backdrop(e,t,n,r,i,a,o=1){this.back?.rv!==e&&(this.clear(),this.stage.load(e,{...this.look,sky:t,day:n,drain:0}),this.dim=0),this.scene=null,this.back={rv:e,sky:t,day:n,shot:r,me:i,to:a},this.dimTo=o,this.cut(r),i&&this.tip.set(i.x+(a.x-i.x)*.3,9,i.y+(a.y-i.y)*.3)}shade(e){this.dimTo=e}day(e){return T((e.run.minutes-420)/(se-420))}cut(e){this.from=this.to=e,this.move=1,this.view.set({...e})}go(e,t){x3&&(t=.01),this.from={...this.view.shot},this.to=e,this.move=0,this.span=t}get arriving(){return this.move<1}land(e){let t=this.scene,n=t.me.x<24?1:-1,r={x:t.me.x+n*6,y:t.me.y-1},i=-9;for(let e=5;e<15;e+=1.5)for(let a=-1.2;a<=1.2;a+=.3){let o=t.me.x+n*Math.cos(a)*e,s=t.me.y+Math.sin(a)*e;if(o<3||o>45||s<14||s>70)continue;let c=X(t.rv.depth,o,s),l=Math.min(9,...t.rv.rocks.map(e=>Math.hypot(e.x-o,e.y-s)-e.r)),u=-Math.abs(c-.9)*1.6+Math.min(l,3.4)*1.3-e*.06-X(t.rv.speed,o,s)*.3;c>.35&&u>i&&(i=u,r={x:o,y:s})}let a=new b3(this.kit,Math.round(e.inches*100+e.x*10),this.stage.eye,1.4+e.inches*.125,!!e.old,!0,T3[e.species]);this.stage.live.add(a.mesh,a.shadow),this.hero={m:a,f:e,at:r,t:0,gone:0};let o=this.view,s=T(.6+(e.inches-8)*.022,.6,.9);this.go(o.framing(r,74+(o.h-this.cover-74)*.52,o.w*s/(1.4+e.inches*.125),66),1.1)}drawHero(e){let t=this.hero;if(!t)return;let n=this.scene;t.gone===0&&n&&n.phase!==`landed`&&(t.gone=.001),t.t+=e;let r=t.m.u,i=t.gone;t.gone>0&&(t.gone+=e);let a=t.gone;i&&i<1&&a>=1&&(this.close=!1,this.go(E0,1.5));let o=D(.15,1.3,a),s=Math.sin(t.t*1.7)*.03,c=E(.1+s,-.9,o),l=this.view.profile(t.at.y,c),u=D(0,.45,a),d=(1-u)*(x3?.3:1),f=.5+.5*Math.sin(t.t*.9+Math.sin(t.t*.37)*1.3),p=Math.sin(t.t*.9+Math.sin(t.t*.37)*1.3-1.1);t.m.place(t.at.x+t.m.feet*(.05*(1-u)+p*.022*d)+Math.sin(a*1.5)*o*1.2,t.at.y-o*o*13+Math.sin(t.t*.71+1)*.012*t.m.feet*d,c,E(Math.PI/2+Math.sin(t.t*.62)*.05*d,.12,D(0,.7,a)),E(l.roll+s,0,u)),t.m.mesh.rotation.z=Math.sin(t.t*.83)*.022*d,t.m.mesh.scale.y=t.m.feet*E(l.squash,1,u),t.m.swim(e,a?15:3.4+f*3.2,a?1.4:(.5+f*.65)*(x3?.5:1),a?0:Math.sin(t.t*.6)*.03),r.uDeep.value=o*1.4,r.uFade.value=Math.min(1,t.t*2.5)*(1-D(.9,1.6,a)),t.m.cast(1.1,.5*(1-o)*Math.min(1,t.t*2)),a>1.7&&(t.m.dispose(),this.hero=null)}framed(){let e=this.view;return(74+(e.h-this.cover-74)*.52)/e.h}get posing(){return!!this.hero}*seen(){for(let[e,t]of this.fish)t.a>.05&&(yield{f:e,x:t.x,y:t.y,up:t.m.mesh.position.y,a:t.a})}frame(e){let t=Math.min(.05,e),n=this.scene,r=this.look;if(this.t+=t,this.dim+=(this.dimTo-this.dim)*Math.min(1,t*5),this.move<1){this.move=Math.min(1,this.move+t/this.span);let e=(e=>1-(1-T(e))**3)(this.move);this.view.mix(this.from,this.to,e)}if(n){let e=n.lesson&&n.onSpot&&!n.fish[0].caught&&[`idle`,`aim`,`back`,`forward`,`drift`].includes(n.phase);e!==this.close&&n.phase!==`landed`&&!this.hero&&(this.close=e,this.go(e?this.view.framing({x:26.6,y:43},this.view.h*.47,this.view.w/32,73):E0,e?1.5:.9)),r.day+=(this.day(n)-r.day)*Math.min(1,t*2),r.drain=n.drain,r.glass=+!!n.has(`glasses`),r.foam=+!!n.has(`foam`),r.seams=+!!n.has(`seams`),n.phase===`landed`&&!this.hero&&this.land(n.fightS?.f??n.fish.filter(e=>e.caught).at(-1)),r.calm=E(r.calm??0,+(n.phase===`landed`),Math.min(1,t*4)),this.anglerIn(n,t),this.fishIn(n,t),this.splash(n,t)}else this.back&&this.still(this.back,t);this.drawHero(t),this.stage.frame(t,r,n?t*n.flow:t,this.dim),this.pace(e)}pace(e){if(this.arriving||document.hidden||e>.25){this.settle=0;return}if(++this.settle<30||(this.slow+=e,++this.n<75))return;let t=this.slow/this.n*1e3;this.slow=this.n=0,t>23&&this.detail>.5&&(this.detail=Math.max(.45,this.detail*(t>34?.72:.85)),localStorage.setItem(`hw.detail`,this.detail.toFixed(2)),this.fit(),this.settle=0)}still(e,t){this.look.day+=(e.day-this.look.day)*Math.min(1,t*2),this.look.sky=e.sky,this.look.drain=this.look.glass=this.look.foam=this.look.seams=0,this.look.calm=0;let n=!!e.me;if(this.angler.show(+!!n),!e.me){this.rod.hide(),this.line.hide(),this.leader.hide();return}let r=e.me;this.angler.pose(t,`drift`,r,e.to,{x:0,y:0},this.stage.world.land),this.stage.legs(this.angler.legs);let i=Math.hypot(e.to.x-r.x,e.to.y-r.y),a=(e.to.x-r.x)/i,o=(e.to.y-r.y)/i;this.rodTo(new G(r.x+a*6.5,10.5+Math.sin(this.t*.7)*.15,r.y+o*6.5),4,t,.4);let s=[];for(let t=0;t<=30;t++){let n=t/30,r=(1-T(n/.35))**1.7,i=Math.sin(Math.PI*n)*(2.6+Math.sin(this.t*.3)*.4);s.push({x:E(this.tip.x,e.to.x,n)-o*i*.6,up:this.tip.y*r+.05,y:E(this.tip.z,e.to.y,n)+i,w:this.width(e.to.y,.085)})}this.line.set(s,this.C.line,this.px),this.leader.hide()}width(e,t,n=.62){return Math.max(n,t*this.view.scale(e)/2)}rodTo(e,t,n,r){this.tip.lerp(e,1-Math.exp(-n*t));let i=this.angler.grip,a=this.tip,o=[],s=new G().lerpVectors(i,a,.55).add(new G(0,.8+r*4.6,0)),c=this.angler.butt(s.clone().sub(i));o.push({x:c.x,up:c.y,y:c.z,w:this.width(c.z,.2,1)},{x:i.x,up:i.y,y:i.z,w:this.width(i.z,.2,1),c:S3(`#c9a877`)});for(let e=1;e<=14;e++){let t=e/14,n=1-t;o.push({x:n*n*i.x+2*n*t*s.x+t*t*a.x,up:n*n*i.y+2*n*t*s.y+t*t*a.y,y:n*n*i.z+2*n*t*s.z+t*t*a.z,w:this.width(a.z,E(.13,.05,t),E(1.1,.55,t))})}this.rod.set(o,this.C.rod,this.px)}anglerIn(e,t){let n=e.phase,r=e.me,i=e.fightS,a=e.drift?e.line().at(-1):null,o=this.stage.world.land,s=i?i.f:a??e.snagged??e.aim,c=Math.hypot(s.x-r.x,s.y-r.y)||1,l=(s.x-r.x)/c,u=(s.y-r.y)/c,d=!!e.flip||!!e.grab,f=this.view.scale(r.y)/(this.view.w/E0.near);this.here=this.hero?D(2.1,1.35,f):Math.min(1,this.here+t*5),this.angler.show(this.here);let p=n===`drained`?`idle`:n===`snag`?`fight`:d?`mend`:n in g2?n:`idle`,m=Math.hypot(e.vel.x,e.vel.y);this.angler.pose(t,p,r,m>.4?this.heading(e,o):s,e.vel,o,i?.tension??(n===`snag`?.6:0),1-e.drain*.35),this.stage.legs(this.here>.1?this.angler.legs:[null,null]),this.boots(o);let h=(e,t,n=0)=>new G(r.x+l*e-u*n,t,r.y+u*e+l*n),g=h(4.2,12.6),_=9,v=.12;if(n===`back`)g=h(-3.2,14.5),_=13,v=.35;else if(n===`forward`)g=h(6,11.4),_=22,v=-.25;else if(n===`drift`){let t=e.rod,n=e.grab??e.flip?.push,r=e.flip?Math.sin(T(e.flip.t/.42)*Math.PI):e.grab?.35:0;g=new G(t.x+(n?.x??0)*.45*r,9+3.4*r,t.y+(n?.y??0)*.45*r),_=e.flip?18:9,v=.15+.3*r}else n===`fight`&&i?(g=h(4.4-i.tension*1.2,13.4-i.tension*3.2,0).add(new G(e.holdX*4.6,0,0)),_=10,v=i.tension*1.05):n===`landed`?g=h(3,9):n===`snag`&&(g=h(3.6,11.6),v=.75);this.rodTo(g,_,t,v),this.lineIn(e,l,u);let y=(1-e.drain*.5)*this.here;for(let e of[this.rod,this.line,this.leader])e.dim(y);this.here<.02&&(this.rod.hide(),this.line.hide(),this.leader.hide())}heading(e,t){let n=e.me,r=T(Math.max(0,-t.ground(n.x,n.y))*Math.hypot(...t.flow(n.x,n.y))/3),i=Math.atan2(e.vel.x,-e.vel.y),a=E(Math.PI,1.95,r),o=T(i*E(1,.86,r),-a,a);return{x:n.x+Math.sin(o)*9,y:n.y-Math.cos(o)*9}}boots(e){let t=this.angler.stepped;if(!t||this.here<.5)return;let n=-e.ground(t.x,t.y);if(n<.05)return;this.stage.kick.set(t.x,t.y,.5,.22);let r=n<.9?5:2;for(let e=0;e<r;e++){let e=Math.random()*6.283,n=Math.random();this.drops.push({x:t.x+Math.cos(e)*.3,y:t.y+Math.sin(e)*.3,up:.05,vx:Math.cos(e)*(.5+n),vy:Math.sin(e)*(.4+n),vu:1.6+Math.random()*2,t:0,r:.035+Math.random()*.04})}}lineIn(e,t,n){let r=e.phase,i=this.tip,a=[],o=this.width(e.aim.y,.085),s=e.fightS;if(this.leader.hide(),this.stage.fly(0,0,0,0),r===`back`&&e.rolled){let r=T(e.bt/e.need),s=Math.min(16,Math.hypot(e.aim.x-e.me.x,e.aim.y-e.me.y)*.6);for(let c=0;c<=24;c++){let l=c/24,u=1-l,d=i.x-t*4.5*r,f=i.z-n*4.5*r,p=e.me.x+t*s,m=e.me.y+n*s;a.push({x:u*u*i.x+2*u*l*d+l*l*p,up:Math.max(.06,u*u*i.y+2*u*l*1.5),y:u*u*i.z+2*u*l*f+l*l*m,w:o})}this.line.set(a,this.C.line,this.px);return}if(r===`snag`&&e.snagged){let t=e.snagged;for(let e=0;e<=20;e++){let n=e/20;a.push({x:E(i.x,t.x,n),up:Math.max(.05,E(i.y,Math.max(0,t.up),n)-Math.sin(Math.PI*n)*(.5+.3*Math.sin(this.t*3))),y:E(i.z,t.y,n),w:o})}this.line.set(a,this.C.line,this.px);return}if(r===`back`||r===`forward`){let s=r===`forward`,c=s?Math.hypot(e.aim.x-i.x,e.aim.y-i.z):Math.min(19,6+Math.hypot(e.aim.x-e.me.x,e.aim.y-e.me.y)*.5),l=T(s?e.bt/.42:e.bt/e.need),u=l*c,d=s?(e.aim.x-i.x)/(c||1):-t,f=s?(e.aim.y-i.z)/(c||1):-n,p=s?D(.45,1,l):0,m=s?0:Math.max(0,e.bt-e.need)*7;for(let e=0;e<=44;e++){let t=e/44*c,n=t>u?2*u-t:t,r=(i.y-Math.min(1,t/6)*.4)*(1-p*(t/c)**.8)+2.6*D(u-1.3,u+1.3,t)*(1-p)-m*t/c;a.push({x:i.x+d*n,up:Math.max(.06,r),y:i.z+f*n,w:o})}this.line.set(a,this.C.line,this.px);return}if(r===`drift`&&e.drift){let t=e.line(),n=t.length,r=e.drift.seg,s=e.flip,c=s?T(s.t/.42):1,l=c*c*(3-2*c),u=t[n-1],d=e.helped&&!s,f=X(e.rv.u,u.x,u.y),p=X(e.rv.v,u.x,u.y),m=(a,u)=>{let m=s?{x:E(s.from[a].x,t[a].x,l),y:E(s.from[a].y,t[a].y,l)}:t[a],h=Math.sin(Math.PI*a/(n-1)),g=(1-T(a*r/7.5))**1.8,_=d?T((Math.hypot(X(e.rv.u,m.x,m.y)-f,X(e.rv.v,m.x,m.y)-p)-.55)/1.1)*T((a*r-5)/3)*T((e.drift.drag-.12)/.4):0;return{x:E(m.x,i.x,a?g*.25:1),up:a?i.y*g+.06+(s?Math.sin(Math.PI*c)*4.6*h**.7:0):i.y,y:E(m.y,i.z,a?g*.25:1),w:u?o*.5:o*(1+_*.5),c:u?this.C.leader:_>.02?this.C.line.clone().lerp(this.C.hot,_):void 0}};for(let e=0;e<n-3;e++)a.push(m(e,!1));if(this.line.set(a,this.C.line,this.px),this.leader.set([n-4,n-3,n-2,n-1].map(e=>m(e,!0)),this.C.leader,this.px),this.flyWas&&e.flow>0){let t=.016*Math.max(.2,e.flow);this.wake.x+=((u.x-this.flyWas.x)/t-f-this.wake.x)*.12,this.wake.y+=((u.y-this.flyWas.y)/t-p-this.wake.y)*.12}this.flyWas=u;let h=e.drift.drag;e.drift.t>.45&&h>.25&&!e.take&&this.stage.fly(u.x,u.y,Math.atan2(-this.wake.y,-this.wake.x),T((h-.25)*1.5,0,1.3));return}if(this.flyWas=null,r===`fight`&&s){let e=Math.max(0,.7-s.tension)*5;for(let t=0;t<=24;t++){let n=t/24;a.push({x:E(i.x,s.f.x,n),up:Math.max(.05,E(i.y,s.air,n)-Math.sin(Math.PI*n)*e),y:E(i.z,s.f.y,n),w:o,c:s.tension>.86?this.C.hot:void 0})}this.line.set(a,this.C.line,this.px);return}if(r===`landed`){this.line.hide();return}let c=this.angler.line;for(let e=0;e<=14;e++){let r=e/14;a.push({x:E(i.x,c.x,r)+t*Math.sin(Math.PI*r)*1.6,up:Math.max(.3,E(i.y,c.y,r)-Math.sin(Math.PI*r)*3.6),y:E(i.z,c.z,r)+n*Math.sin(Math.PI*r)*1.6,w:o*.8})}this.line.set(a,this.C.line,this.px)}fishIn(e,t){let n=e.helped?.96:e.has(`glasses`)?.4:0;for(let[r,i]of this.fish){let a=i.m,o=a.u,s=X(e.rv.depth,r.x,r.y),c=-Math.min(s*.6,1.5),l=e.fightS?.f===r,u=e.rises.get(r),d=r.down||r.caught?0:n,f=0,p=r.x,m=r.y,h=Math.sin(this.t*1.1+r.x)*.07,g=5+X(e.rv.speed,r.x,r.y)*1.8,_=.75,v=0,y=0;if(l){let t=e.fightS,n=t.run>0?t.dir:e.me.x-r.x>0?.6:-.6,i=t.run>0?-.55:.35;h=Math.atan2(n,-i),d=1,f=.85,g=t.run>0?21:10,_=1.5,v=Math.sin(this.t*9)*.35,y=.4}else if(e.take?.f===r){let t=.42+O[r.species].pause,n=Math.min(1,e.take.t/t),i=e.take.open?D(t+.08,t+1,e.take.t):0;p=E(r.x,r.lie.laneX,n),m=E(r.y,r.lie.laneY+.9,n),f=n*(1-i*.5),d=Math.max(d,.85*n),g=11}else if(e.look?.f===r&&e.look.away){let t=Math.sin(Math.min(1,e.look.t/1.3)*Math.PI);p=E(r.x,r.lie.laneX,t),m=E(r.y,r.lie.laneY+.9,t),f=t*.85,d=Math.max(d,.8*t),e.look.t>.6&&(h+=.9*t*Math.sign(r.x-r.lie.laneX||1)),g=9}else if(u){let e=Math.sin(T(u.t/1.1)*Math.PI);u.kind===`none`?(v=Math.sin(T(u.t/.6)*Math.PI)*1.1,d=Math.max(d,.55*e),y=e*.8):(p=E(r.x,r.lie.laneX,e),m=E(r.y,r.lie.laneY+.9,e),f=e*(u.kind===`dimple`?.6:.95),d=Math.max(d,.62*e),g=9)}d=Math.max(d,e.drain*(r.caught?.35:1)),e.phase===`landed`&&r.caught&&(d=0);let b=Math.min(1,t*(l?14:8));i.a+=(d-i.a)*Math.min(1,t*9),i.h+=C3(h-i.h)*Math.min(1,t*7),i.x+=(p-i.x)*b,i.y+=(m-i.y)*b;let x=i.a>.015;if(a.mesh.visible=a.shadow.visible=x,!x){i.x=p,i.y=m;continue}let S=l?e.fightS.air:0;a.place(i.x,i.y,E(E(c,-.06,f),-s+.35,e.drain)+S,i.h,S>.1?Math.sin(this.t*13)*.9:v),a.swim(t*(e.frozen?.25:1),g,_*(1-e.drain*.6),0),o.uFade.value=i.a,o.uDeep.value=E(T(s*(e.helped&&e.known(r)?.22:.42),.1,1.5)*(1-f)*(1-y),.02,e.drain),o.uFlat.value=Math.max(e.helped?.35:0,y),a.cast(E(s*.55,.4,e.drain),(e.helped?.8:.5)*i.a)}}splash(e,t){for(let t of e.rings)if(t.fresh){t.fresh=!1;let e=.7+t.big*.9,n={splash:16,plop:20,eat:18,bolt:26,nose:3,fly:2}[t.kind]??0;for(let r=0;r<n;r++){let n=Math.random()*6.283,r=Math.random();this.drops.push({x:t.x,y:t.y,up:.05,vx:Math.cos(n)*(.8+r*2.6)*e,vy:Math.sin(n)*(.6+r*1.8)*e,vu:(3+Math.random()*5.5)*Math.sqrt(e),t:0,r:.05+Math.random()*.09})}n>8&&this.stage.kick.set(t.x,t.y,.9*e,.6)}for(let e of this.drops)e.t+=t,e.vu-=20*t,e.x+=e.vx*t,e.y+=e.vy*t,e.up+=e.vu*t;this.drops=this.drops.filter(e=>e.up>0&&e.t<1.5),this.stage.rings(e.rings.filter(e=>e.kind!==`none`).map(t=>({x:t.x,y:t.y,t:t.t,big:by[t.kind]*(.8+t.big*.7)*(1-e.drain)})))}},e6=e=>`./world/fly-${e}.webp`,t6={};function n6(e){let t=t6[e]??=Object.assign(new Image,{src:e6(e)});return t.complete&&t.naturalWidth?t:null}var r6=(e,t=72)=>`<img class="flyart" src="${e6(e)}" width="${t}" height="${Math.round(t*2/3)}" alt="">`,i6=(e=64,t=``)=>`<svg class="mark ${t}" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30.500" fill="none" stroke="currentColor" stroke-width="1.100" opacity=".32"/><circle cx="32" cy="32" r="22.500" fill="none" stroke="currentColor" stroke-width="1.600" opacity=".62"/><circle cx="32" cy="32" r="14.500" fill="var(--halo)"/><path d="M32.400 23.200c5.300-.300 8.700 3.500 8.800 8.500.100 5.400-3.700 9.300-9 9.300-5.500 0-9.200-3.800-9.300-8.900-.100-5.200 4.200-8.600 9.500-8.900z" fill="var(--spot)"/></svg>`,a6={riffle:`M-7-4q3.5-3 7 0t7 0M-7 1q3.5-3 7 0t7 0M-7 6q3.5-3 7 0t7 0`,pocket:`M-5-1a2.6 2.6 0 1 0 .1 0M4-6a2 2 0 1 0 .1 0M4 2a2.8 2.8 0 1 0 .1 0`,bend:`M-5-7q10 2 6 8t4 7`,log:`M-7 4L7-4M-1 .5l-1-5M3-1.7l3 3`,flat:`M-7-3H7M-5 2H5`,bench:`M-5-5v5a5 5 0 0 0 10 0v-7`,elder:`M-3.5-3a3.6 3.6 0 1 1 4.6 3.6q-1 .5-1 2.4m0 3v.2`,find:`M0-7v8M0 5.500v.1M-8 7.500L0-9.500L8 7.500z`,boss:`M-10 0q8-8 16 0 3-3 5-4v8q-2-1-5-4-8 8-16 0`},o6=(e,t,n,r=1,i=`#fbf3d7`)=>`<path transform="translate(${t} ${n}) scale(${r})" d="${a6[e]}" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,s6={sound:`M4 9v6h4l5 4V5L8 9zM16.500 9q2.500 3 0 6M19 6.500q4.500 5.500 0 11`,mute:`M4 9v6h4l5 4V5L8 9zM17 9.500l5 5m0-5l-5 5`,help:`M9 9a3.200 3.200 0 1 1 4.200 3.100q-1.200.500-1.200 2.300m0 3.200v.1`,eye:`M2 12q10-13 20 0-10 13-20 0zM12 9a3 3 0 1 0 .1 0`,study:`M10 4a6 6 0 1 0 .1 0M14.500 14.500L20 20`,on:`M5 19L19 5M10 5h9v9`,back:`M14 5l-7 7 7 7`,skill:`M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600 6.500 19.700l1.300-6.100L3.200 9.400l6.200-.700z`,flies:`M14 3v11a4.500 4.500 0 1 1-9 0v-3l3 2.500M14 6l5-2M14 9l5 0`,word:`M4 5h16v11H11l-4 4v-4H4z`,big:`M2 12q8-8 15-1l5-4v10l-5-4q-7 7-15-1zM7 11.500v.1`,lock:`M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3`,check:`M5 12.500l4.500 4.500L19 7`,rest:`M12 3a9 9 0 1 0 .1 0M12 7.500V12l3 2`,water:`M3 9q4.500-4 9 0t9 0M3 15q4.500-4 9 0t9 0`,temp:`M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z`,aim:`M12 4a8 8 0 1 0 .1 0M12 8.500a3.500 3.500 0 1 0 .1 0`},c6=(e,t=24)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${s6[e]}"/></svg>`,l6=(e,t)=>{try{return JSON.parse(hy.get(e)??`null`)??t}catch{return t}},u6=l6(`day`,null),d6=l6(`career`,null),Q={run:(e=>e?.v===3&&!!e.nodes&&!!e.box&&!!e.old&&!!e.water&&Array.isArray(e.caught)&&Array.isArray(e.hatches)&&(e.at===null||!!e.nodes[e.at]))(u6)?u6:null,career:d6?.v===1?{...t(),...d6}:t(),scene:null,show:null,over:null,view:new ev,fight:null,awake:!0,last:null,chosen:null,fresh:[],stretch:0,learned:hy.get(`learned`)===`1`,notes:new Set(l6(`notes`,[])),taught:new Set(l6(`taught`,[])),photo:null},f6=document.querySelector(`#app`),p6=document.querySelector(`#ui`),m6=e=>document.querySelector(e),h6=e=>{p6.innerHTML=e},$=(e,t)=>p6.querySelectorAll(e).forEach(e=>e.addEventListener(`click`,()=>{iy(),t(e)}));function g6(e,t=!1){let n=p6.querySelector(`#over`)??p6,r=document.createElement(`div`);return r.className=`shade ${t?`clear`:``}`,r.innerHTML=`<div class="sheet ${t?`catch`:``}">${e}</div>`,n.append(r),r}var _6=()=>{Q.run&&!Q.run.over?hy.set(`day`,JSON.stringify(Q.run)):hy.drop(`day`),hy.set(`career`,JSON.stringify(Q.career))},v6=e=>{Q.taught.add(e),hy.set(`taught`,JSON.stringify([...Q.taught]))},y6=e=>hy.get(`photo.${e}`),b6=(e,t)=>{try{hy.set(`photo.${e}`,t)}catch{}},x6=(e,t)=>`${e} ${e===1?t:/fly$/.test(t)?t.replace(/fly$/,`flies`):/trout|fish$/.test(t)?t:`${t}s`}`;function S6(e,t){let n=re(e),r=f.filter(t=>e.flies.includes(t)),i=te(e),a=Math.min(n.flies,r.length),o=Math.min(n.skills,i.length),s=k[t],c=e=>s.hatches.flat().reduce((t,n)=>t+(m[n].match[e]??0),0)+(e===s.gift?2:0),l=[...r].sort((e,t)=>c(t)-c(e)),u=l.slice(0,a),p=l.find(e=>d[e].level===`under`);return p&&!u.includes(p)&&a>1&&(u[a-1]=p),{flies:r,skills:i,roomFlies:n.flies,roomSkills:n.skills,choice:r.length>a||i.length>o,pack:{flies:u,skills:i.slice(0,o)}}}var C6=(e,t,n=3)=>{fe(e,t,n),ce(e,e.tied)||pe(e,t)},w6=(e,t)=>{e.skills.includes(t)||e.skills.push(t)},T6=e=>`${e} minutes`,E6=(e,t)=>{if(e.kept.length)return`They are friendly enough, until they see the fly box in your hand. They know whose it is. They have nothing to tell you.`;let n=Ee(e);if(n)return`${t} ${it(e,n)}`;let r=C(x(e.seed+e.minutes),f);return fe(e,r,2),`${t} You already know all there is to know about ${rt(e.old.name)}, so you leave with two ${d[r].name}s instead.`},eb=(e,t)=>{for(let n=0;n<t;n++){let t=le(e);if(t.reduce((t,n)=>t+ce(e,n),0)<=2)break;let n=[...t].sort((t,n)=>ce(e,n)-ce(e,t))[0],r=d[n].sizes.find(t=>e.box[R(n,t)]>0);e.box[R(n,r)]--,e.lost++}e.box[R(e.tied,e.size)]||(e.lost--,e.box[R(e.tied,e.size)]=1,me(e))},tb={canyon:[`A rattlesnake on the path`,`It is stretched out in the sun, right where the trail squeezes past a boulder. It has noticed you.`,`Rattlesnakes want to be left alone. Most bites happen to people who try to move one or step over it.`],freestone:[`A moose in the willows`,`A cow moose, up to her knees in the side channel. A calf is behind her.`,`A moose with a calf is one of the more dangerous animals you will meet on a river. Give her all the room she wants.`],hollow:[`A bear, turning over logs`,`A black bear, busy with something in a rotten log, thirty yards up the bank.`,`Let a bear know you are there, back away, and never run. In the park you must stay at least 50 yards off.`],creek:[`A moose in the willows`,`A cow moose, belly deep in the weed, looking straight at you. A calf is behind her.`,`A moose with a calf is one of the more dangerous animals you will meet on a river. Give her all the room she wants.`]},nb=[{id:`company`,title:`Somebody is in your pool`,text:`One angler, halfway up it, casting well. They have not seen you.`,truth:`Whoever was there first has the water. Give them plenty of it, or ask.`,ways:[{label:`Walk well around them`,price:T6(20),go:e=>(B(e,20),e.omen.wary=.55,{text:`They lift a hand. You come back to the river far above, on water nobody has touched today. The fish there are at ease.`})},{label:`Ask how it is going`,price:T6(10),go:e=>(B(e,10),{text:E6(e,`They are glad to stop for a minute.`)})},{label:`Step in just above them`,price:`Free, for now`,go:e=>(e.omen.wary=1.7,{text:`They reel in and leave without a word. Everything they stirred up has run upstream, ahead of you. The next fish will be nervous.`})}]},{id:`thunder`,title:`Thunder`,text:`Low, and not far off. The light has gone a strange yellow.`,truth:`Get off the water and into a car or a building, and stay there until 30 minutes after the last thunder. A graphite rod conducts.`,ways:[{label:`Leave the rod and wait in the car`,price:T6(45),go:e=>(B(e,45),e.sky=`overcast`,e.omen.wary=.7,{text:`The rain arrives as you shut the door. You wait until it has been quiet for half an hour. When you come back the river is grey and soft, and the trout have stopped worrying.`})},{label:`Fish on, it is miles away`,price:`A gamble`,go:e=>(B(e,60),eb(e,3),{text:`It is not miles away. The next one hits the ridge and you run, and three flies stay behind on the rocks. It is an hour before your hands stop shaking.`})}]},{id:`kid`,title:`A kid on a rock`,text:`Eight or nine, with a borrowed rod and a knot the size of a grape. "Are there really fish in here?"`,truth:`Most people who fish were shown how by somebody who had the time.`,ways:[{label:`Show them how to cast`,price:T6(25),go:(e,t)=>{B(e,25);let n=e.skills.find(e=>!ee(t,e));return n?(t.skills[n]=3,e.gains.push({kind:`skill`,id:n,text:`${_[n].name} is yours for good`}),{text:`You show them ${_[n].name.toLowerCase()}, and find that you can explain it. You only borrowed that one this morning. Now it is yours for good.`}):{text:`By the end they can put it in the river three times out of five. Explaining it, you notice something you had been doing wrong for years.`,pick:`skill`}}},{label:`Give them a good fly`,price:`One fly`,go:e=>(eb(e,1),{text:E6(e,`They hold it like a jewel, and pay you with a secret.`)})},{label:`Wish them luck`,price:`Free`,go:()=>({text:`"There are," you say, and there are.`})}]},{id:`redd`,title:`A clean patch in the gravel`,text:`A pale oval in a side channel, two or three feet across, cleaner than the stones around it. Two cutthroat hang just above.`,truth:`That is a redd. Trout sweep the gravel clean and bury their eggs in it. A boot can crush them weeks after the fish have gone. Cutthroat do it in spring and early summer.`,ok:e=>e.water===`freestone`,ways:[{label:`Climb out and go around`,price:T6(10),go:e=>(B(e,10),e.omen.wary=.7,{text:`You go up through the brush and come down well above. Neither fish moves. In a couple of years, some of what is under there will be worth meeting.`})},{label:`Wade straight across`,price:`Free`,go:e=>(e.omen.fewer=!0,{text:`Both fish bolt. The gravel is soft and gives under your boots. There will be fewer trout above here than there should be.`})}]},{id:`box`,title:`A fly box on a flat stone`,text:`Open, dry and full. There is a phone number inside the lid.`,truth:`Everybody loses a box once.`,ways:[{label:`Call the number`,price:T6(20),go:e=>(B(e,20),{text:`The owner is one pool up, going through every pocket for the third time. "Take a few. Please. Any you like."`,pick:`flies`})},{label:`Keep it`,price:`Free, for now`,go:e=>{e.kept=w(x(e.seed+5),f).slice(0,3);for(let t of e.kept)fe(e,t,2);return{text:`Six good flies. It is a small river, though, and word travels up it faster than you do.`}}}]},{id:`kingfisher`,title:`A kingfisher drops`,text:`It falls off its branch like something thrown, and comes up with a trout as long as your finger.`,truth:`Danger to a trout comes from above, which is why they sit under broken water, wood and banks.`,ways:[{label:`Sit and watch where it hunts`,price:T6(15),go:e=>(B(e,15),e.omen.glasses=!0,{text:`It works the same three places, over and over. You begin to see what it sees: dark shapes that are not stones. On the next stretch, you will too.`})},{label:`Move while the fish are hiding`,price:`Free`,go:e=>(e.omen.wary=1.35,{text:`You make good time. But a trout that has just seen a kingfisher is looking up, and it will be looking at you.`})}]},{id:`trade`,title:`A drift boat on the gravel`,text:`A guide is eating a sandwich and not hurrying. "What have you got in there?"`,truth:`The flies that work this week are in the boxes of the people who were here last week.`,ok:e=>e.water===`freestone`||e.water===`creek`,ways:[{label:`Trade three of yours for three of theirs`,price:`Three flies`,go:e=>(eb(e,3),{text:`You both think you got the better of it.`,pick:`flies`})},{label:`Ask what they have seen upriver`,price:T6(10),go:e=>(B(e,10),{text:E6(e,`They look around first, though there is nobody for a mile.`)})},{label:`Keep moving`,price:`Free`,go:()=>({text:`"Can't blame you," says the guide, and goes back to the sandwich.`})}]},{id:`beast`,title:``,text:``,truth:``,ways:[{label:`Back away and take the long way`,price:T6(25),go:e=>(B(e,25),{text:`It costs you a scramble through the brush. It costs nobody anything else.`})},{label:`Sit down and wait for it to leave`,price:T6(40),go:e=>(B(e,40),e.omen.wary=.55,{text:`You wait a good way off. In the end it goes, in its own time. The water above has been resting as long as you have.`})},{label:`Slip past, quietly`,price:`A gamble`,go:e=>(B(e,55),eb(e,2),{text:`You are not as quiet as you think. You leave quickly, by way of the river, and lose two flies and the best part of an hour.`})}]}],rb=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ib=(e,t,n)=>[0,1,2].map(r=>e[r]+(t[r]-e[r])*n),ab=(e,t)=>{let n=(e.y0+e.y1)/2,r=1-t,i=r*r*r,a=3*r*r*t,o=3*r*t*t,s=t*t*t,c=Math.sin(t*Math.PI)*Math.sin(t*9+e.x0*.3+e.y1)*5;return[i*e.x0+a*e.x0+o*e.x1+s*e.x1+c,i*e.y0+a*n+o*n+s*e.y1]};function ob(e,t,n,r,i,a,o=`valley`){let s=Math.round(e*1.6),c=Math.round(t*1.6),l=Math.ceil(e/5)+2,d=Math.ceil(t/5)+2,f=[],p=i%991,m=x(i+5),h=u.colour;for(let e of n)for(let t=0;t<=22;t++){let[n,r]=ab(e,t/22);f.push(n,r)}let g=new Float32Array(l*d);for(let e=0;e<d;e++)for(let t=0;t<l;t++){let n=1e9,r=t*5,i=e*5;for(let e=0;e<f.length;e+=2){let t=(f[e]-r)**2+(f[e+1]-i)**2;t<n&&(n=t)}g[e*l+t]=Math.sqrt(n)}let _=(e,t)=>{let n=T(e/5,0,l-1.01),r=T(t/5,0,d-1.01),i=n|0,a=r|0,o=n-i,s=r-a,c=a*l+i;return E(E(g[c],g[c+1],o),E(g[c+l],g[c+l+1],o),s)},v=new Float32Array((s+1)*(c+1));for(let e=0;e<=c;e++)for(let n=0;n<=s;n++){let r=n/1.6,i=e/1.6,a=1-i/t,c=_(r,i)+(t4(r*.09+p,i*.09)-.5)*7,l=1-Math.abs(n4(r*.017+p,i*.017)*2-1),u=n4(r*.075+p,i*.075),d=D(3,52,c),f={chaparral:1.12,forest:.72,valley:1,plain:.2}[o];v[e*(s+1)+n]=a*(o===`plain`?6:26)+d*(15+a*40)*(.4+l*l*.8)*f+d*u*(5+a*9)*(o===`forest`?1.7:o===`plain`?.5:1)+u*.9}let y=document.createElement(`canvas`);y.width=s,y.height=c;let b=y.getContext(`2d`),S=b.createImageData(s,c),C=S.data,w=a?[92,84,42]:[58,82,46],O=a?[74,66,36]:[32,56,40],k=a?[138,116,74]:[120,118,82],A=[142,138,126],j=[226,231,229],M=rb(h.pool),N=rb(h.sunlit);o===`chaparral`&&(w.splice(0,3,112,104,62),O.splice(0,3,82,84,50),k.splice(0,3,158,138,98),A.splice(0,3,172,158,134),j.splice(0,3,190,176,150)),o===`forest`&&(w.splice(0,3,40,74,42),O.splice(0,3,28,58,38),k.splice(0,3,48,80,58),A.splice(0,3,74,98,88),j.splice(0,3,96,118,116)),o===`plain`&&(w.splice(0,3,124,122,70),O.splice(0,3,138,130,80),k.splice(0,3,160,146,98));for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=v[n],i=(v[n+1]-r)*.62,a=(v[n+s+1]-r)*.62,o=1/Math.hypot(i,a,1),l=(i*.6+a*.5+.66)*o,u=1-e/c,d=1-o,f=r+(t4(t*.05,e*.05)-.5)*9,p=ib(w,O,D(6,22,f-u*22));p=ib(p,k,D(46,62,f)),p=ib(p,A,D(58,74,f+d*14)),p=ib(p,j,D(70,84,f-d*30)*.92);let g=T(l,0,1.25),y=.46+.86*g;p=ib(ib(M,p,.42),p,D(.05,.62,g)).map(e=>e*y),p=ib(p,N,.13*D(.72,1.05,g));let b=D(.5,1,u)*.3+(1-D(4,34,_(t/1.6,e/1.6)))*.06,x=(e*s+t)*4;p=ib(p,rb(h.mist),b);let S=(m()-.5)*7;C[x]=p[0]+S,C[x+1]=p[1]+S,C[x+2]=p[2]+S,C[x+3]=255}b.putImageData(S,0,0),b.scale(1.6,1.6),b.lineCap=b.lineJoin=`round`;let P=(e,t,r=0,i=0)=>{b.strokeStyle=t;for(let t of n)for(let n=0;n<22;n++){let[a,o]=ab(t,n/22),[s,c]=ab(t,(n+1)/22);b.lineWidth=t.w*e,b.beginPath(),b.moveTo(a+r,o+i),b.lineTo(s+r,c+i),b.stroke()}},F=(e,t,n=0,i=0)=>{b.fillStyle=t,b.beginPath();for(let t=0;t<=40;t++){let a=t/40*Math.PI*2,o=1+.12*Math.sin(a*3+p)+.07*Math.sin(a*5);b.lineTo(r.x+Math.cos(a)*47*o*e+n,r.y+Math.sin(a)*25*o*e+i)}b.fill()};P(1.9,`rgba(12,26,22,.34)`,.8,1.2),F(1.12,`rgba(12,26,22,.4)`,1,1.6),P(1.35,`#a9a487`),F(1.05,`#a9a487`),P(1,`#1f5a58`),F(1,`#1b5254`),P(.5,`#3f8f8a`,-.5,-.4),F(.66,`#2c7473`,-3,-3),b.globalAlpha=.5,P(.13,`#dff0ea`,-.9,-.8),b.globalAlpha=1;let ee=[];for(let n=0;n<{chaparral:1500,forest:7e3,valley:3400,plain:260}[o];n++){let n=m()*e,i=m()*t,a=_(n,i),c=v[Math.round(i*1.6)*(s+1)+Math.round(n*1.6)];a<9||(n-r.x)**2/3400+(i-r.y)**2/1e3<1||c>56+m()*12||n4(n*.05+p,i*.05+9)<(o===`forest`?.24:.4)+m()*.12||ee.push([n,i,1.5+m()*1.7])}if(ee.sort((e,t)=>e[1]-t[1]),o!==`valley`)for(let[e,t,n]of ee){b.fillStyle=`rgba(8,20,16,.34)`,b.beginPath(),b.ellipse(e+n*.8,t+.2,n*1.15,n*.5,.2,0,7),b.fill();let r=m(),i=o===`forest`?r<.5?[`#24472f`,`#41683f`]:[`#2c5236`,`#517848`]:r<.6?[`#4a5631`,`#6f7a45`]:[`#5b5a35`,`#86814e`];b.fillStyle=i[0],b.beginPath(),b.arc(e,t-n*.6,n*.95,0,7),b.fill(),b.fillStyle=i[1],b.beginPath(),b.arc(e-n*.24,t-n*.86,n*.6,0,7),b.fill()}else for(let[e,t,n]of ee){b.fillStyle=`rgba(8,20,16,.38)`,b.beginPath(),b.ellipse(e+n*.9,t+.3,n*1.1,n*.42,.2,0,7),b.fill();let r=a&&m()<.28;b.fillStyle=r?`#8a6a2a`:m()<.5?`#1f3f2f`:`#294b34`,b.beginPath(),b.moveTo(e-n*.62,t),b.lineTo(e,t-n*2.3),b.lineTo(e+n*.62,t),b.fill(),b.fillStyle=r?`#b08a3c`:`#4a6d44`,b.beginPath(),b.moveTo(e-n*.6,t),b.lineTo(e,t-n*2.3),b.lineTo(e-n*.05,t),b.fill()}return y}var sb=[{id:`start`,text:`Get below a ringed trout. Then cast about five feet above it.`,when:e=>e.guide&&e.S.phase===`idle`&&!e.S.casts&&e.ever<=1,done:e=>e.S.casts>0},{id:`study`,text:`It wants something else. Study shows you what they are eating.`,light:`#study`,when:e=>e.wrongFly&&e.S.phase===`idle`,done:e=>!e.wrongFly},{id:`move`,text:e=>e.S.active.length?`Stay for another, or move on. Daylight is what you spend.`:`That is everyone who was home. Time to move on.`,light:`#leave`,when:e=>e.S.phase===`idle`&&e.S.casts>0&&(e.caught>0||!e.S.active.length),done:e=>e.S.phase===`drained`},{id:`woods`,text:`There are branches behind you, and your line has to go there first. Step sideways, or turn the cast.`,when:e=>e.S.phase===`aim`&&e.guide&&e.S.ghosted().verdict.startsWith(`Branches`),done:e=>e.S.phase!==`aim`&&e.S.phase!==`idle`&&e.S.phase!==`wade`},{id:`guide`,text:`When you want to find the fish yourself, turn the guide off here.`,light:`#guide`,when:e=>e.stretch>=2&&e.S.phase===`idle`&&e.S.casts>2&&e.guide,done:e=>!e.guide},{id:`warm`,text:`The water is 68 degrees. A trout that fights now needs a long time to recover. Move higher, or wait for the cool.`,when:e=>e.S.phase===`idle`&&e.S.temp>=68,done:e=>e.S.temp<68}],cb=0,lb=!1,ub=null,db=0,fb=0,pb=Number(hy.get(`ever`)??0);function mb(e,t=!1){let n=Q.run;Q.fresh=[],Q.awake=!0,lb=!1,ub=null,fb=0,t||(Q.stretch++,hy.set(`ever`,String(++pb))),h6(`<div class="hud"><button class="ico" id="mute" aria-label="Sound">${c6(ry()?`mute`:`sound`)}</button><button class="ico" id="help" aria-label="How to fish">${c6(`help`)}</button>${t?`<span style="flex:1"></span><button class="ico wide" id="skip">Skip lesson</button>`:`<button class="ico wide" id="guide">${c6(`eye`)}Guide</button><div class="day"><div class="time"></div><div class="sun"><i></i><b></b></div></div>`}</div>
    <div class="say off"></div><div class="coach off"></div>
    <div class="fight" hidden><span></span><div class="meter"><u></u></div><div class="tired"><u></u></div><small></small></div><div class="snag" hidden></div>
    ${t?``:`<button class="extra" id="extra" hidden></button><div class="dock"><button id="study">${c6(`study`)}<span>Study<small></small></span></button><button class="fly" id="fly"></button><button id="leave">${c6(`on`)}<span>Move on<small>${e.kind===`boss`?`End the day`:`Next water`}</small></span></button></div>`}<div id="over"></div>`),Q.scene=new wy(n,e,Q.view,{say:hb,note:e=>{Q.notes.has(e)||(Q.notes.add(e),Q.fresh.push(e),hy.set(`notes`,JSON.stringify([...Q.notes])))},changed:_b,landed:t?c8:r8,fight:e=>{Q.fight=e,m6(`.fight`).hidden=!e},dark:()=>i8(!0),snag:Sb,found:Cb,empty:wb},t),Q.last=Q.scene.rv,Q.show.open(Q.scene),n6(n.tied),$(`#mute`,e=>{e.innerHTML=c6((ny=!ny,localStorage.setItem(`hw.mute`,ny?`1`:`0`),ny&&ay(0),ny?`mute`:`sound`)),ry()||ay(.09)}),$(`#study`,Eb),$(`#fly`,()=>e8()),$(`#leave`,()=>i8(!1)),$(`#help`,xb),$(`#skip`,()=>{o8(),ex()}),$(`#extra`,()=>{let e=Q.scene;e&&(e.waiting?e.wait():e.rest(),_b())}),$(`#guide`,()=>{yy.on=!yy.on,hy.set(`guide`,yy.on?`1`:`0`),hb(yy.on?`Guide on. You can see the fish and where your fly will drift.`:`Guide off. Now you read the water yourself.`),_b()}),_b(),e.kind===`boss`?hb(n.words.includes(`lie`)?`${n.old.name} is here, right where they said.`:`${n.old.name} is here somewhere. The guide has never seen it. Look for one heavy rise.`):e.big&&!t&&hb(`There is a very big fish in here.`)}function hb(e,t=``){let n=p6.querySelector(`.say`);n&&(n.textContent=e,n.className=`say ${t}`,cb=performance.now()+1800+e.length*45)}var gb=e=>Q.taught.has(`see-${e}`)||!!Q.career.days&&Q.career.days>1;function _b(){let e=Q.scene,t=Q.run;if(!e||!t||!p6.querySelector(`.hud`))return;if(e.lesson)return bb();lb=e.fish.some(e=>/Ignored|wrong/.test(e.lastWhy))?ge(t)!==t.tied||de(t)&&_e(t,t.tied)!==t.size:!1,Q.stretch>=2&&!gb(`guide`)&&v6(`see-guide`),(lb||Q.stretch>=3)&&!gb(`study`)&&v6(`see-study`),m6(`.time`).textContent=V(t.minutes),m6(`.sun b`).style.left=`${Math.min(100,(t.minutes-420)/(se-420)*100)}%`,m6(`.dock`).classList.toggle(`off`,e.phase!==`idle`),m6(`#study`).hidden=!gb(`study`),m6(`#guide`).hidden=!gb(`guide`);let n=m6(`#fly`),r=`${t.tied}${t.size}${ce(t,t.tied)}`;n.dataset.f!==r&&(n.dataset.f=r,n.innerHTML=`${r6(t.tied,54)}<span>${d[t.tied].name}<small>${de(t)?`Size ${t.size}, `:``}${ce(t,t.tied)} left</small></span>`),m6(`#study small`).textContent=e.has(`turnrocks`)?`Free`:`${L.study} min`,m6(`#guide`).setAttribute(`aria-pressed`,String(yy.on));let i=m6(`#extra`),a=e.fish.some(e=>e.down&&!e.caught&&!e.rested&&e.old?.quirk!==`once`),o=e.waiting&&(t.words.includes(`habit`)||e.quiet||e.old.lastWhy===`Not feeding yet`);i.hidden=e.phase!==`idle`||!(o||a),i.hidden||(i.innerHTML=`${c6(`rest`,18)}${o?`Wait for the last light, ${V(at)}`:`Rest the water, ${L.rest} min`}`),bb()}var vb=()=>({S:Q.scene,R:Q.run,C:Q.career,stretch:Q.stretch,ever:pb,guide:yy.on,wrongFly:lb,caught:Q.scene.fish.filter(e=>e.caught).length}),yb=[``,`Wade`,`Cast`,`Time it`,`Watch it drag`,`Mend the line`,`Set the hook`];function bb(){let e=Q.scene,t=p6.querySelector(`.coach`);if(!e||!t)return;let n=0,r=``,i=``;if(e.lesson&&e.fish[0].caught)r=``;else if(e.lesson){let t=e.shown;(e.phase===`idle`||e.phase===`wade`)&&([n,r]=e.onSpot?t?[5,`Make the same cast again. This time you will fix the line before it pulls.`]:[2,`Press on the water, slide to the gold target and let go. The fly will drift down to the fish.`]:[1,`The white ring marks a trout, facing upstream. Drag your angler to the gold spot, behind it.`]),e.phase===`aim`&&([n,r]=[t?5:2,`Slide to the gold target, then let go.`]),e.phase===`back`&&([n,r]=[t?5:3,e.frozen?`Now! Tap anywhere to send the line forward.`:`The line is unrolling behind you. Wait for it.`]),e.phase===`forward`&&([n,r]=[t?5:3,`There it goes.`]),e.phase===`drift`&&([n,r]=t?e.take?.open?[6,`It ate your fly! Tap to set the hook.`]:e.mended?[5,`That slack has to run out before the current can pull. Your fly floats free.`]:e.grab?[5,e.outlook()?`The path is gold. Let go!`:`Keep going, up the screen, until the path turns gold.`]:e.frozen?[5,`Press your line and drag it upstream, the way the arrow shows. This is called a mend.`]:[5,`Here it comes.`]:[4,e.why?`The trout came up, looked and turned away. Real insects are never towed. Tap to try again.`:`Leave it alone and watch. Your line is lying across faster water.`])}else if(yy.on&&e.phase===`back`&&e.casts<4&&pb<=3&&(r=`Tap when the ring closes`),yy.on&&e.phase===`drift`&&!e.take&&!e.grab&&e.hint&&(r=`The current will pull your fly. Drag the line ${e.hint.y<-1.5?`upstream`:e.hint.y>1.5?`downstream`:e.hint.x>0?`to the right`:`to the left`} to mend.`),!r&&!Q.show.arriving&&!Q.show.posing&&!p6.querySelector(`.shade`)){let t=vb();if(ub&&(ub.done(t)||e.t-db>9)&&(ub=null,db=e.t),!ub&&fb<2&&(e.t-db>2||!fb)){let n=sb.find(e=>!Q.taught.has(e.id)&&e.when(t));n&&(ub=n,db=e.t,fb++,v6(n.id))}ub&&(e.phase===`idle`||e.phase===`wade`||e.phase===`aim`)&&(r=typeof ub.text==`string`?ub.text:ub.text(t),i=ub.light??``)}p6.querySelectorAll(`.lit`).forEach(e=>{i&&e.matches(i)||e.classList.remove(`lit`)}),i&&p6.querySelector(i)?.classList.add(`lit`);let a=r&&n?`<b>${yb[n]}<i style="--at:${Math.round(n/6*100)}%"></i>${n} of 6</b>${r}`:r;t.dataset.h!==a&&(t.innerHTML=a,t.dataset.h=a),t.classList.toggle(`off`,!r),t.classList.toggle(`lesson`,e.lesson),t.classList.toggle(`high`,!p6.querySelector(`#extra[hidden]`)&&!!p6.querySelector(`#extra`))}function xb(){let e=Q.scene;if(!e||e.busy())return;let t=g6(`<h2>How to fish</h2>${[[`Wade`,`Drag your angler. Stay below the fish: they face upstream.`],[`Cast`,`Press on the water, slide to aim, let go. Then tap when the ring closes.`],[`Where to aim`,`Five or six feet upstream of the fish, so the fly drifts down to it.`],[`Mend`,`While the fly drifts, press the water and drag your line. Fast water between you and the fly? Drag it upstream. Slow water? Downstream. Gold dots mean a clean drift, red ones mean drag.`],[`Set the hook`,`When the red ring appears, tap.`],[`Fight`,`Hold to pull. Let go when it runs or jumps. If it heads for cover, hold and lean the other way.`],[`Read the rings`,`Noses: insects on top. Backs: just under. Splashes: caddis. Nothing: they are eating deep.`],[`Snags`,`A flick works from upstream of the snag. Otherwise go and get it, or break it off.`]].map(([e,t])=>`<p><strong class="term">${e}</strong>${t}</p>`).join(``)}<button class="btn" id="ok">Back to the water</button>`);$(`#ok`,()=>t.remove())}function Sb(e){let t=Q.scene,n=Q.run,r=p6.querySelector(`.snag`);if(!r||(r.hidden=!e,!e))return;let i=t.me.y<e.y-1,a=e.what===`willow`,o=t.has(`patient`);r.innerHTML=`<strong>${a?`Your fly is in the willows`:e.what===`log`?`Your fly is stuck in the log`:`Your fly is stuck on the bottom`}</strong><div>
    <button data-g="flick" ${e.tries>1?`disabled`:``}>Flick it<small>${e.tries>1?`Not coming`:o?`It will come`:a?`Even chance`:i?`You are above it`:`You are below it`}</small></button>
    <button data-g="fetch" ${t.canFetch?``:`disabled`}>Go and get it<small>${t.canFetch?`${L.fetch} min, scares fish`:`Too deep`}</small></button>
    <button data-g="snap">Break it off<small>${ce(n,n.tied)>1?`Lose the fly`:`Your last one`}</small></button></div>`,$(`[data-g]`,e=>{let n=e.dataset.g;n===`flick`?t.flick():n===`fetch`?t.fetch():t.breakOff(),_b()})}function Cb(e){let t=Q.career.flies.includes(e),n=g6(`${r6(e,230)}<h2>Somebody's ${d[e].name}</h2><p>Left here by an angler who did not want to get wet. There were two on the same tippet.</p>${t?``:`<p class="soft">Land a fish with it, and you will know how to tie it.</p>`}<button class="btn" id="ok">Put them in the box</button>`);$(`#ok`,()=>{n.remove(),_b()})}function wb(){let{fly:e,hat:t}=function(e,t){let n=e.hat,r=n?`adams`:ge(e,t);return e.hat=!1,fe(e,r,2),pe(e,r,_e(e,r)),n||B(e,L.scrounge),{fly:r,hat:n}}(Q.run,Q.career.flies),n=g6(`${r6(e,230)}<h2>${t?`Two in your hat`:`Tied on the bank`}</h2><p>${t?`Your box is empty. But there are always two old flies stuck in your hat.`:`Your box is empty again. You sit on a stone for ${L.scrounge} minutes and tie a pair.`}</p><button class="btn" id="ok">Tie one on</button>`);$(`#ok`,()=>{n.remove(),_b(),Tb()})}var Tb=()=>{Q.run?.over===`dark`&&i8(!0)};function Eb(){let e=Q.scene,t=Q.run;if(!e||e.busy())return;let n=e.hatch,r=e.watchFor();e.studied=!0,e.has(`turnrocks`)||B(t,L.study);let i=g6(`<h2>${n.insect}</h2><p>${n.clue}</p><p class="soft">${n.found}${de(t)?` They would fit a size ${e.real} hook.`:``}</p>${e.has(`thermo`)?`<p class="soft">The water is ${Math.round(e.temp)}°F.</p>`:``}${r?`<p class="fact">${r}</p>`:``}<button class="btn" id="box2">Open the fly box</button><button class="btn quiet" id="ok">Back to the water</button>`);$(`#ok`,()=>{i.remove(),_b(),Tb()}),$(`#box2`,()=>{i.remove(),t.over===`dark`?i8(!0):e8(!0)}),_b()}function e8(e=!1){let t=Q.scene,n=Q.run;if(!t||t.busy())return;let r=ge(n),i=t.node.kind===`boss`?n.words.includes(`menu`)||t.studied:yy.on||e,a=de(n),o=ye(n,t.node),s=e=>(e===n.tied?2:0)+(i&&e===r?1:0),c=g6(`<h2>Fly box</h2>${e?`<p class="soft">They are eating ${t.hatch.insect.toLowerCase()}${a?`, size ${o}`:``}.</p>`:``}${a&&!Q.taught.has(`size`)?`<p>These trout look closely. Size counts here, and a bigger number is a smaller hook.</p>`:``}${[...le(n)].sort((e,t)=>s(t)-s(e)).map(e=>`<div class="opt ${n.tied===e?`on`:``}" data-row="${e}"><button class="pickfly" data-f="${e}">${r6(e)}<div><strong>${d[e].name}${i&&e===r?` <em>Best here</em>`:``}</strong><span>${d[e].copies}</span>${a?``:`<span class="true">${ce(n,e)} left</span>`}</div></button>${a?`<div class="sizes">${d[e].sizes.map(t=>`<button data-f="${e}" data-s="${t}" ${n.box[R(e,t)]?``:`disabled`} aria-pressed="${n.tied===e&&n.size===t}">${((e,t)=>d[e].sizes.length<2?``:t===d[e].sizes[0]?`Large`:`Small`)(e,t)} ${t}<small>${n.box[R(e,t)]??0}</small></button>`).join(``)}</div>`:``}</div>`).join(``)}<p class="soft">Tying on a new one takes ${L.fly} minutes.</p><button class="btn quiet" id="ok">Close</button>`);a&&v6(`size`),$(`#ok`,()=>c.remove()),$(`.sheet button[data-f]`,e=>{let r=e.dataset.f,i=e.dataset.s?Number(e.dataset.s):t8(n,r);(r!==n.tied||i!==n.size)&&(pe(n,r,i),B(n,L.fly),r===`bugger`&&hb(`This one swims. Cast across, and let the line pull it.`)),c.remove();for(let e of t.fish)/Ignored|wrong/.test(e.lastWhy)&&(e.lastWhy=``);_b(),Tb()})}var t8=(e,t)=>d[t].sizes.find(n=>e.box[R(t,n)]>0)??d[t].sizes[0],n8=(e,t,n,r)=>{let i=g6(`<div class="size"><h2>${t}</h2><span>${e.inches} inches</span></div>${n}${r}`,!0);return Q.show.cover=i.querySelector(`.sheet`).offsetHeight,i.style.opacity=`0`,i.style.transition=`opacity .5s .35s`,requestAnimationFrame(()=>{i.style.opacity=`1`}),i};function r8(e,t,n){let r=Q.run,i=Q.career,a=i.life[e.species]?.inches??0,o=function(e,t,n){let r=function(e,t,n,r,i,a,o,s){let c=[],l=A.filter(t=>!ne(e,t)),u=re(e),f=(e,t,n)=>c.push({kind:e,id:t,text:n});e.trout++,e.inches+=n.inches;let p=e.waters[t]??={days:1,trout:0,best:0};p.trout++,p.best=Math.max(p.best,n.inches);let m=e.life[n.species];m?(m.n++,n.inches>m.inches&&(Object.assign(m,{inches:n.inches,water:t,day:e.days}),m.n>3&&f(`record`,n.species,`Your biggest ${O[n.species].name.toLowerCase()} yet`))):(e.life[n.species]={n:1,inches:n.inches,water:t,day:e.days},f(`species`,n.species,`Your first ${O[n.species].name.toLowerCase()}`)),n.old&&(e.olds[n.old]=Math.max(e.olds[n.old]??0,n.inches),f(`old`,n.old,`An old fish, met`)),e.flies.includes(n.fly)||(e.flies.push(n.fly),f(`fly`,n.fly,`You can tie the ${d[n.fly].name} from now on`));for(let t of i)ee(e,t)||(e.skills[t]=(e.skills[t]??0)+1)>=3&&f(`skill`,t,`${_[t].name} is yours for good`);a&&!ie[a].dayEnd&&ie[a].done(n,r,o)&&c.push(...I(e,a,s));for(let t of l)ne(e,t)&&f(`water`,t,`${k[t].name} is open`);let h=re(e);return h.flies>u.flies&&f(`room`,`flies`,`Room for one more pattern`),h.skills>u.skills&&f(`room`,`skills`,`Room to pack another skill`),c}(t,e.water,n,e.caught,e.skills,e.aimDone?null:e.aim,e.lost,e.seed);return r.some(e=>e.kind===`aim`)&&(e.aimDone=!0),e.gains.push(...r),r}(r,i,t);_6();let s=O[e.species],c=!Q.taught.has(`lie:${e.lie.why}`),l=o.some(e=>e.kind===`species`);c&&v6(`lie:${e.lie.why}`),e.inches>a&&(Q.photo={key:e.species,at:performance.now()+1500}),e.old&&(Q.photo={key:e.old.id,at:performance.now()+1500});let u=r.skills.map(e=>[e,i.skills[e]??0]).filter(([,e])=>e&&e<3).length&&!o.some(e=>e.kind===`skill`)&&!Q.taught.has(`toward`)?`<p class="soft">Every fish counts toward keeping the skills you borrowed.</p>`:``;u&&v6(`toward`);let f=`<p>${c?`<strong>${e.lie.why}.</strong> ${e.lie.note}`:`<strong>${e.lie.why}.</strong>`}</p>${l?`<p class="soft">${s.note}</p>`:``}${n?`<p class="soft">The water is too warm. You hold it facing the current for ${L.revive} minutes before it kicks.</p>`:``}${S8(o)}${u}`,p=n8(e,e.old?e.old.name:s.name,f,`<button class="btn" id="ok">Let it go</button>`);$(`#ok`,()=>{p.remove(),Q.scene.resume(),_b(),r.over?setTimeout(()=>i8(r.over===`dark`),1500):hb(Q.taught.has(`wet`)?`Gone.`:`Wet hands, a slow turn into the current, gone.`,`good`),v6(`wet`)})}function i8(e){let t=Q.scene,n=Q.run;if(!t||!n||t.phase===`drained`)return;t.finish();let r=t.fish.some(e=>e.caught),i=t.node,a=i.kind===`boss`,o=i.big&&t.fish[0].caught;p6.querySelector(`.snag`)?.remove();let s=Q.taught.has(`drained`)?``:t.paths.length?`Solid lines are your drifts: gold ran true, red dragged. Fish eat inside the dashed boxes. `:`Fish eat inside the dashed boxes. `;v6(`drained`);let c={skill:`Try something new`,flies:`See what they left you`,word:`Hear about ${rt(n.old.name)}`}[et(n,i)];h6(`<div class="sheet peek"><div class="row" style="align-items:center"><h2 style="flex:1">${e?`Dark. The river, drained`:`The river, drained`}</h2>${t.fish.map((e,t)=>`<button class="pick" data-p="${t}" aria-label="Fish ${t+1}"><span class="dot">${t+1}</span></button>`).join(``)}</div>
    <p id="why" class="soft">${s}Tap a number to see what that fish was doing.</p>${Q.fresh.length?`<p>New in your journal: <strong>${Q.fresh.map(e=>y[e].name).join(`, `)}</strong></p>`:``}
    <button class="btn" id="on">${n.over||a?`End the day`:r?c:`Head upriver`}</button></div>`),$(`[data-p]`,e=>{let n=Number(e.dataset.p),r=t.fish[n];t.picked=n,m6(`#why`).innerHTML=`<strong>${r.old?r.old.name:O[r.species].name}, ${r.inches} inches.</strong> ${r.lie.why}. ${r.lie.note} <span style="color:var(--sunlit)">${r.lastWhy||`You never showed it a fly`}.</span>`}),$(`#on`,()=>{a&&!n.over&&(n.over=`dark`),n.over?C8():r?function(e,t){let n=Q.run,r=function(e,t){let n=et(e,t);return{kind:n,skills:n===`skill`?H(e,t.seed):[],flies:n===`flies`?we(e,t.seed):[],word:n===`word`?Ee(e):null}}(n,e),i=t?()=>b8(we(n,e.seed+9),`And for the big one`):h8;if(E8(`here`),r.kind===`skill`)return y8(r.skills,i);if(r.kind===`flies`)return b8(r.flies,`Somebody left you these`,i);h6(`<div class="screen low"><small class="over">Word of ${rt(n.old.name)}</small><h1 class="ask">${it(n,r.word)}</h1><p class="promise">${oe.map(e=>`<span class="${n.words.includes(e)?`on`:`off`}">${{menu:`Supper`,habit:`Habit`,lie:`Lie`}[e]}</span>`).join(``)}</p><button class="btn" id="on">Head upriver</button></div>`),$(`#on`,i)}(i,o):h8()})}var a8=null;function o8(){Q.learned=!0,hy.set(`learned`,`1`),Q.run=a8,a8=null,Q.scene=null}function s8(){a8=Q.run;let e=z(4);Q.run=e,e.sky=`bright`,e.minutes=585,mb(Ev(),!0);let t=g6(`${r6(`adams`,250)}<h2>Catch your first fish</h2><p>A trout sits in one place, faces upstream and lets the river bring it food. Your job is to float a fake insect past its nose so naturally that it doesn't notice the string.</p><p class="soft">Six short steps, about two minutes. You can't scare this one.</p><button class="btn" id="ok">Show me</button>`);$(`#ok`,()=>t.remove())}function c8(e){let t=n8(e,`Your first trout`,`<p>You stood below it, landed the fly upstream, and mended so the current couldn't drag your line. That is most of fly fishing.</p>`,`<button class="btn" id="ok">Let it go, and go fishing</button><button class="btn quiet" id="home">Back to the title</button>`),n=e=>{t.remove(),Q.scene?.resume(),setTimeout(()=>{o8(),e()},1500)};$(`#ok`,()=>n(()=>{Q.run?h8():tx()})),$(`#home`,()=>n(ex))}var l8={riffle:{name:`Riffle`,text:`Quick, broken, shallow water. Easy to approach. Look for the darker slots.`},pocket:{name:`Pocket water`,text:`Boulders everywhere, each with its own small current. Short casts, short drifts.`},bend:{name:`Bend pool`,text:`The current swings wide and digs in under the far bank.`},log:{name:`Fallen log`,text:`Cover, shade and a tricky current sweeping past the tip. Logs eat flies.`},flat:{name:`Glassy flat`,text:`Slow and clear. Fish have all day to look at your fly, and at you.`},bench:{name:`Tying bench`,text:`Sit down and tie a few flies for your box.`},elder:{name:`Old angler`,text:`Someone on a stump has a question for you. Answer well and learn something.`},find:{name:`Something ahead`,text:`You can't make it out from here.`},boss:{name:`The last pool`,text:``}},u8={skill:[`skill`,`A skill to try`],flies:[`flies`,`Three flies`],word:[`word`,`Word of the old fish`]},d8=null,f8=390,p8=600,m8=e=>{let t=p8-66,n=(t-Math.max(104,Math.min(158,p8*.262)))/6;return{x:e.kind===`boss`?195:58+e.col*91+Math.sin(e.row*2.1+e.col*1.7)*13,y:t-e.row*n+(e.kind===`boss`?0:Math.cos(e.col*2.3+e.row)*n*.1)}};function h8(){if(!Q.run)return ex();Q.scene=null,ay(0),_6();let e=Q.run;if(e.over)return C8();Q.awake=!1;let t=ue(e),n=f6.getBoundingClientRect();p8=Math.round((n.height-(n.height<=700?214:246))*(f8/n.width));let r=xe(e),i=g[e.sky],a=function(e){return Object.values(e.nodes).flatMap(t=>t.next.map(n=>{let r=m8(t),i=m8(e.nodes[n]);return{a:t.id,b:n,x0:r.x,y0:r.y,x1:i.x,y1:i.y,w:8.6-t.row*.75}}))}(e),o=m8(Se(e)),s=Object.values(e.nodes).filter(e=>e.row===0).map(e=>({...m8(e),w:9.2}));(d8?.seed!==e.seed||d8.high!==p8)&&(d8={seed:e.seed,high:p8,art:ob(f8,p8,[...a,...s.map(e=>({x0:e.x+(e.x-195)*.12,y0:p8+40,x1:e.x,y1:e.y,w:e.w}))],{x:o.x,y:o.y-4},e.seed,e.sky===`low`,t.place.relief)}),Q.chosen&&e.nodes[Q.chosen]||(Q.chosen=r[0].id);let c=Q.chosen,l=``,u=e=>Array.from({length:19},(t,n)=>ab(e,n/18)).map((e,t)=>`${t?`L`:`M`}${e[0].toFixed(1)} ${e[1].toFixed(1)}`).join(``);for(let t of a){let n=e.path.includes(t.a)&&e.path.includes(t.b),r=t.a===e.at;n?l+=`<path d="${u(t)}" fill="none" stroke="var(--sunlit)" stroke-width="3.4" stroke-linecap="round"/>`:r&&(l+=`<path d="${u(t)}" fill="none" stroke="var(--foam)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 7"/>`)}let f=(e,t,n,r,i)=>`<g transform="translate(${e} ${t})"><circle r="9.5" fill="${r}" stroke="var(--spruce)" stroke-width="1.6"/><g transform="scale(.52) translate(-12 -12)">${c6(n).replace(/<svg[^>]*>|<\/svg>/g,``).replace(`<path`,`<path fill="none" stroke="${i}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`)}</g></g>`,p=t=>t.kind===`boss`?e.old.name:t.row===5?`Camp`:l8[t.kind].name;for(let t of Object.values(e.nodes)){let n=m8(t),i=r.includes(t),a=e.path.includes(t.id),o=t.id===c,s=t.kind===`boss`,u=s?21:i||o?16:12.5,d=p(t),m=i||s?u*1.42:u,h=a&&!o?`<circle cx="${n.x}" cy="${n.y}" r="7" fill="var(--sunlit)" stroke="var(--spruce)" stroke-width="2"/>`:i||s?`<circle cx="${n.x}" cy="${n.y}" r="${u*1.42}" fill="var(--halo)"/><circle cx="${n.x}" cy="${n.y}" r="${u}" fill="var(--spot)"/>${o6(t.kind,n.x,n.y,s?1.25:.98,`var(--foam)`)}`:`<circle cx="${n.x}" cy="${n.y}" r="${u}" fill="var(--spruce)" fill-opacity=".8" stroke="var(--mist)" stroke-opacity=".55" stroke-width="1.2"/>${o6(t.kind,n.x,n.y,.76,`var(--mist)`)}`,g=!a&&be(t)&&!s?f(n.x+m*.78,n.y-m*.78,u8[et(e,t)][0],`var(--spruce)`,`var(--foam)`)+(t.big?f(n.x-m*.78,n.y-m*.78,`big`,`var(--sunlit)`,`var(--spruce)`):``):``;l+=`<g class="node" data-id="${t.id}" role="button" tabindex="0" aria-label="${d}${i?``:a?`, already fished`:`, not reachable yet`}">${i&&!o?`<circle class="pulse" cx="${n.x}" cy="${n.y}" r="${u*1.42}" fill="none" stroke="var(--foam)" stroke-width="1.600"/>`:``}${o?`<circle cx="${n.x}" cy="${n.y}" r="${m+5}" fill="none" stroke="var(--foam)" stroke-width="2.6"/>`:``}${h}${g}<circle class="hit" cx="${n.x}" cy="${n.y}" r="25" fill="transparent"/>${i||o||s?`<text x="${n.x}" y="${n.y+m+18}">${d}</text>`:``}</g>`}let h=e.nodes[c],_=r.includes(h),v=e.path.includes(h.id),y=(e.minutes-420)/(se-420),b=be(h)&&h.kind!==`boss`&&!v?u8[et(e,h)]:null,S=N(e.minutes)+1,C=h.kind===`boss`?`<p class="promise">${oe.map(t=>e.words.includes(t)?`<span class="on">${c6(`check`,15)}${{menu:`What it eats`,habit:`Its habit`,lie:`Where it lies`}[t]}</span>`:`<span class="off">${{menu:`What does it eat?`,habit:`Any habits?`,lie:`Where does it lie?`}[t]}</span>`).join(``)}</p>`:b?`<p class="promise"><span>${c6(b[0],16)}${b[1]}</span>${h.big?`<span class="gold">${c6(`big`,16)}A very big fish</span>`:``}</p>`:``;h6(`<div class="screen map"><header><div><h2>${t.name}</h2><p>${i.name}. ${e.skills.includes(`thermo`)?`The water is ${Math.round(P(t,e.sky,e.minutes,h.row))}°F${P(t,e.sky,e.minutes,h.row)>=68?`, too warm`:``}. ${S<4?`Next, ${m[e.hatches[S]].insect.toLowerCase()} around ${V(M[S][1])}.`:``}`:i.text}</p>${e.aim?`<div class="aim ${e.aimDone?`met`:``}">${c6(e.aimDone?`check`:`aim`,17)}<span>${ie[e.aim].text}</span></div>`:``}</div><button class="ico" id="menu">Bag</button></header>
    <div class="land" id="land"><svg viewBox="0 0 ${f8} ${p8}" preserveAspectRatio="xMidYMid slice">${l}</svg></div>
    <div class="foot"><h2>${p(h)}</h2><p class="soft">${h.kind===`boss`?e.old.text:h.row===5?`A fire, a bench and time to think about the last pool.`:l8[h.kind].text}</p>${C}
    <button class="btn" id="enter" ${_?``:`disabled`}>${_?h.kind===`bench`?`Sit down`:h.kind===`elder`?`Say hello`:h.kind===`find`?`Go and see`:`Fish here`:v?`Already fished`:`Upriver from here`}</button><small>${V(e.minutes)}, dark at ${V(se)}. A ${L.travel} minute walk.</small></div></div>`),d8.art.style.filter=y>.72?`brightness(${1.05-(y-.72)*1.3}) saturate(.92)`:``,m6(`#land`).prepend(d8.art);let T=e=>{Q.chosen=e.dataset.id,h8()};p6.querySelectorAll(`.node`).forEach(e=>{e.addEventListener(`click`,()=>{iy(),T(e)}),e.addEventListener(`keydown`,t=>{t.key===`Enter`&&T(e)})}),$(`#menu`,g8),$(`#enter`,()=>function(e){let t=Q.run;if(t.at=e.id,t.path.push(e.id),B(t,L.travel),Q.chosen=null,t.over)return _6(),C8();if(e.kind===`bench`)return function(e){let t=Q.run,n=e.row===5,r=we(t,e.seed,n),i=t.words.includes(`menu`)?ge(t,r,Se(t)):null;B(t,L.bench),E8(`here`),h6(`<div class="screen low"><h1>${n?`Camp below the last pool`:`Tying bench`}</h1><p>${n?`Something is moving in the pool above. ${m[t.menu].clue}`:`Thread, feather and time enough for 3 flies.`}</p>${r.map(e=>_8(e,e===i?` <em>Its supper</em>`:``)).join(``)}</div>`),$(`[data-f]`,e=>{let r=e.dataset.f;C6(t,r);let i=n&&t.minutes<1060&&t.old.quirk===`dusk`&&t.words.includes(`habit`);E8(`here`),h6(`<div class="screen low">${r6(r,210)}<h1>${x6(3,d[r].name)}</h1><p>${d[r].story}</p>${i?`<button class="btn" id="stay">Rest here until ${V(at-45)}</button><button class="btn quiet" id="on">Go up now</button>`:`<button class="btn" id="on">Head upriver</button>`}</div>`),$(`#on`,h8),$(`#stay`,()=>{B(t,at-45-t.minutes),h8()})})}(e);if(e.kind===`elder`)return v8(e);if(e.kind===`find`)return function(e){let t=Q.run,n=function(e,t){let n=w(x(e.seed+909),nb.filter(t=>!t.ok||t.ok(e))),r=Object.values(e.nodes).filter(e=>e.kind===`find`).sort((e,t)=>e.row-t.row||e.col-t.col).indexOf(t),i=n[Math.max(0,r)%n.length];if(i.id!==`beast`)return i;let[a,o,s]=tb[e.water];return{...i,title:a,text:o,truth:s}}(t,e);E8(`here`),h6(`<div class="screen low"><h1>${n.title}</h1><p>${n.text}</p>${n.ways.map((e,t)=>`<button class="opt" data-i="${t}"><div><strong>${e.label}</strong><span>${e.price}</span></div></button>`).join(``)}</div>`),$(`[data-i]`,r=>{let i=t.gains.length,a=n.ways[Number(r.dataset.i)].go(t,Q.career,e.seed),o=t.gains.slice(i);E8(`here`),h6(`<div class="screen low"><p class="tale">${a.text}</p><p class="fact">${n.truth}</p>${S8(o)}<button class="btn" id="on">${a.pick===`skill`?`What was it?`:a.pick===`flies`?`Choose`:t.over?`End the day`:`Head upriver`}</button></div>`),_6(),$(`#on`,()=>a.pick===`skill`?y8(H(t,e.seed)):a.pick===`flies`?b8(we(t,e.seed),`Take three of one kind`):h8())})}(e);mb(e)}(h))}function g8(){let e=Q.run,t=Q.career,n=g6(`<h2>Your bag</h2><div class="tiny">${Object.keys(d).filter(t=>ce(e,t)).map(n=>`<span>${r6(n,60)}<b>${ce(e,n)}</b><i>${d[n].name}${t.flies.includes(n)?``:`<em>borrowed</em>`}</i></span>`).join(``)}</div>${e.skills.map(e=>`<p><strong class="term">${_[e].name}${ee(t,e)?``:dx(t.skills[e]??0,3)}</strong>${_[e].effect}</p>`).join(``)||`<p class="soft">No skills yet. Land a fish where the map shows a star.</p>`}${e.words.map(t=>`<p>${it(e,t)}</p>`).join(``)}<button class="btn" id="ok">Back to the map</button><button class="btn quiet" id="quit">Go home</button>`);$(`#ok`,()=>n.remove()),$(`#quit`,ex)}var _8=(e,t=``)=>{let n=ce(Q.run,e),r=Q.career.flies.includes(e);return`<button class="opt" data-f="${e}">${r6(e,84)}<div><strong>${d[e].name}${t}</strong><span>${d[e].copies}</span>${n?`<span class="true">You have ${n}</span>`:r?``:`<span class="true">New to you</span>`}</div></button>`};function v8(e){let t=Q.run,n=C(x(e.seed),b);E8(`here`),t.kept.length?(h6(`<div class="screen low"><p>The old angler looks at the fly box in your hand for a long time.</p><h1 class="ask">“That one isn't yours.”</h1><button class="opt" id="give"><div><strong>Hand it over</strong><span>${x6(t.kept.length*2,`fly`)}, less any you have lost</span></div></button><button class="opt" id="on"><div><strong>Say nothing, and walk on</strong><span>Nobody up here will talk to you today</span></div></button></div>`),$(`#give`,()=>{(function(e){for(let t of e.kept)for(let n=0;n<2;n++){let n=d[t].sizes.find(n=>e.box[R(t,n)]>0);n&&e.box[R(t,n)]--}if(e.kept=[],!e.box[R(e.tied,e.size)]){let t=le(e);t.length?pe(e,ge(e,t)):fe(e,e.tied,1)}})(t),v8(e)}),$(`#on`,h8)):(B(t,L.elder),h6(`<div class="screen low"><p>The old angler doesn't look up.</p><h1 class="ask">${n.q}</h1>${n.a.map((e,t)=>`<button class="opt" data-i="${t}"><strong>${e}</strong></button>`).join(``)}<div id="after"></div></div>`),$(`[data-i]`,r=>{let i=Number(r.dataset.i)===n.right;p6.querySelectorAll(`[data-i]`).forEach((e,t)=>{e.disabled=!0,e.classList.toggle(`right`,t===n.right),e.classList.toggle(`wrong`,e===r&&!i)}),m6(`#after`).innerHTML=`<p class="because">${i?`A nod. `:`A slow shake of the head. `}${n.because}</p><button class="btn" id="on">${i?`Learn something`:`Head upriver`}</button>`,$(`#on`,()=>i?y8(H(t,e.seed)):h8())}))}function y8(e,t=h8){let n=Q.run,r=Q.career;if(!e.length)return t();E8(`here`),h6(`<div class="screen low"><h1>Try one until dark</h1>${Q.taught.has(`borrow`)?``:`<p>Land 3 fish with it today, or on any day, and you keep it.</p>`}${e.map(e=>`<button class="opt" data-i="${e}"><div><strong>${_[e].name}${ee(r,e)?` <em>Yours</em>`:``}</strong><span>${_[e].effect}</span><span class="true">${_[e].truth}</span></div>${ee(r,e)?``:dx(r.skills[e]??0,3)}</button>`).join(``)}</div>`),v6(`borrow`),$(`[data-i]`,e=>{w6(n,e.dataset.i),t()})}function b8(e,t=`Three flies, one kind`,n=h8){let r=Q.run;if(!e.length)return n();E8(`here`),h6(`<div class="screen low"><h1>${t}</h1>${e.map(e=>_8(e)).join(``)}</div>`),$(`[data-f]`,e=>{C6(r,e.dataset.f),n()})}var x8={fly:`flies`,skill:`skill`,water:`water`,species:`big`,record:`big`,old:`big`,aim:`aim`,room:`check`},S8=e=>e.length?`<ul class="gains">${e.map(e=>`<li class="${e.kind}">${e.kind===`fly`?r6(e.id,46):c6(x8[e.kind],20)}<span>${e.text}</span></li>`).join(``)}</ul>`:``;function C8(){let e=Q.run,t=Q.career,n=ue(e),r=function(e,t){t.lost+=e.lost;let n=e.aim;return n&&!e.aimDone&&ie[n].dayEnd&&e.caught.length&&ie[n].done(e.caught.at(-1),e.caught,e.lost)&&(e.aimDone=!0,e.gains.push(...I(t,n,e.seed))),e.gains}(e,t),i=e.over===`won`,a=[...e.caught].sort((e,t)=>t.inches-e.inches)[0],o=e.at?e.nodes[e.at]:null,s=a&&y6(a.old??a.species);E8(Q.last?`here`:`home`),Q.run=null,_6();let c=r.filter(e=>e.kind===`fly`||e.kind===`skill`||e.kind===`water`||e.kind===`aim`||e.kind===`room`),l=Object.values(k).find(e=>!ne(t,e.id)),u=l?[Math.max(0,(l.need.trout??0)-t.trout),Math.max(0,(l.need.olds??0)-Object.keys(t.olds).length)]:[],d=l?`${[u[0]&&x6(u[0],`more trout`),u[1]&&`one old fish`].filter(Boolean).join(` and `)}, and ${l.name} opens.`:``;h6(`<div class="screen low ending">${s&&i?`<img class="proof" src="${s}" alt="${e.old.name}">`:i6(46)}<h1>${i?`You met ${rt(e.old.name)}`:o?.kind===`boss`?`${e.old.name} is still up there`:`The light went first`}</h1>
    <p>${e.caught.length?`${x6(e.caught.length,`trout`)} from ${n.name}, the best ${a.inches} inches.`:`No fish today. You still know more than you did this morning.`}${e.lost?` ${x6(e.lost,`fly`)} left in the river.`:e.caught.length?` You lost no flies.`:``}</p>
    ${c.length?`<h3>Yours for good</h3>${S8(c)}`:``}${e.over===`dark`&&!c.length&&e.caught.length?`<p class="soft">What you borrowed goes back to the river.</p>`:``}${d?`<p class="soft">${d[0].toUpperCase()}${d.slice(1)}</p>`:``}
    <button class="btn" id="again">${c.some(e=>e.kind===`water`)?`See the new water`:`Another day`}</button><div class="row"><button class="btn quiet" id="same">This river again</button><button class="btn quiet" id="home">Go home</button></div></div>`),$(`#again`,tx),$(`#same`,()=>ix(e.seed,e.water)),$(`#home`,ex)}var w8={x:25,bottom:82,near:31,tilt:66},T8={};function E8(e,t=1){Q.scene=null,ay(0),Q.awake=!0;let n=Q.run,r=n?(n.minutes-420)/(se-420):.2;if(e===`here`&&Q.last)return Q.show.backdrop(Q.last,n?.sky??`bright`,r,{x:24,bottom:66,near:27,tilt:60},null,{x:19,y:41},t);if(e===`home`||e===`here`)return Q.show.backdrop(T8.home??=_0({kind:`bend`,seed:12}),`bright`,.16,w8,{x:32,y:58},{x:19,y:41},t);let i=T8[e]??=_0({kind:k[e].kinds[0],seed:40+A.indexOf(e)*7,water:k[e]});Q.show.backdrop(i,e===`hollow`?`overcast`:`bright`,{canyon:.3,freestone:.24,hollow:.4,creek:.1}[e],{x:24,bottom:74,near:40,tilt:62},null,{x:19,y:41},t)}function ex(){E8(`home`);let e=Q.career,t=Q.run;h6(`<div class="screen title"><header>${i6(56)}<h1>${u.name}</h1><p>${e.trout?`Day ${e.days}. ${x6(e.trout,`trout`)}${Object.keys(e.olds).length?`, ${x6(Object.keys(e.olds).length,`old fish`)} met`:``}.`:u.line}</p></header><div class="gap"></div>
    ${Q.learned?t?`<button class="btn" id="go">Back to ${ue(t).name}</button><button class="btn quiet" id="new">Start another day</button>`:`<button class="btn" id="new">Go fishing</button>`:`<button class="btn" id="learn">Catch your first fish</button><button class="btn quiet" id="new">I have fished before</button>`}
    ${Q.learned?`<div class="row"><button class="btn quiet" id="book">Journal</button><button class="btn quiet" id="learn">Lesson</button><button class="btn quiet" id="tune">Tune</button></div>`:``}${dy?`<button class="aside" id="return">Guest game. End it</button>`:``}</div>`),$(`#learn`,s8),$(`#go`,h8),$(`#new`,()=>{Q.learned||(Q.learned=!0,hy.set(`learned`,`1`)),tx()}),$(`#book`,()=>ux(`trout`)),$(`#tune`,fx),$(`#return`,t=>{t.dataset.sure||!e.trout?(my(uy),cy.removeItem(ly),location.reload()):(t.dataset.sure=`1`,t.textContent=`This guest's game will be forgotten. Tap again`)})}function tx(){let e=A.filter(e=>ne(Q.career,e));if(e.length===1&&!Q.career.days)return cx(e[0]);sx()}var nx=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()};function rx(e){let t=`${nx()}${e}`;return hy.get(`today`)===t?Math.floor(Math.random()*1e9):(hy.set(`today`,t),nx()+A.indexOf(e)*31)}function ix(e,t=`canyon`,n){let{run:r,gift:i}=function(e,t,n,r){let i=z(t,n,r,e),a=function(e,t){let n=k[t].gift,r=!e.waters[t];return(e.waters[t]??={days:0,trout:0,best:0}).days++,e.days++,!r||e.flies.includes(n)?null:(e.flies.push(n),n)}(e,n);return a&&(fe(i,a,3),i.first||pe(i,ge(i))),{run:i,gift:a}}(Q.career,e,t,n??S6(Q.career,t).pack);if(Q.run=r,Q.chosen=null,Q.fresh=[],Q.last=null,Q.stretch=0,_6(),h8(),i){let e=g6(`${r6(i,250)}<h2>${d[i].name}</h2><p>Everybody here carries one. ${d[i].story}</p><button class="btn" id="ok">Three for the box</button>`);$(`#ok`,()=>e.remove())}}var ax=e=>{let t=e.map((e,t)=>t?e.toLowerCase():e);return t.length>1?`${t.slice(0,-1).join(`, `)} and ${t.at(-1)}`:t[0]},ox=`canyon`;function sx(e){let t=Q.career,n=A.filter(e=>ne(t,e));ox=e??n.find(e=>!t.waters[e])??ox;let r=k[ox],i=ne(t,ox),a=t.waters[ox],o=r.species.map(e=>O[e[0]].name.replace(` trout`,``));E8(ox,i?1:.5),h6(`<div class="screen waters"><header><button class="ico" id="home" aria-label="Back">${c6(`back`)}</button><h2>Choose your water</h2></header><div class="gap"></div>
    <div class="place"><small>${r.where}</small><h1>${r.name}</h1><p>${r.text}</p><p class="ask">${r.asks}</p>
    <ul class="facts"><li>${c6(`big`,18)}${ax(o)}, ${r.inches[0]} to ${Math.round(r.inches[1])} inches</li><li class="olds">${r.olds.map(e=>t.olds[e.id]?`<b>${c6(`check`,15)}${e.name}</b>`:`<i aria-label="An old fish you have not met"></i>`).join(``)}<span>${r.olds.filter(e=>t.olds[e.id]).length} of 3 old fish met</span></li></ul></div>
    <button class="btn" id="fish" ${i?``:`disabled`}>${i?a?`Fish here today`:`Fish it for the first time`:`${c6(`lock`,18)} ${r.need.text} to open`}</button>
    <nav class="tabs">${A.map(e=>`<button data-w="${e}" aria-pressed="${e===ox}" class="${ne(t,e)?``:`shut`}">${ne(t,e)?``:c6(`lock`,13)}<span>${k[e].name}</span></button>`).join(``)}</nav></div>`),$(`#home`,ex),$(`[data-w]`,e=>sx(e.dataset.w)),$(`#fish`,()=>cx(ox))}function cx(e){let t=S6(Q.career,e);t.choice?function(e){let t=S6(Q.career,e),n=new Set(t.pack.flies),r=new Set(t.pack.skills);E8(e,.6);let i=()=>{h6(`<div class="screen pack"><header><button class="ico" id="back" aria-label="Back">${c6(`back`)}</button><h2>Pack for ${k[e].name}</h2></header>
      <p class="count"><strong>Flies</strong><span>${n.size} of ${t.roomFlies}</span></p><div class="grid">${t.flies.map(e=>`<button data-f="${e}" aria-pressed="${n.has(e)}">${r6(e,92)}<span>${d[e].name}</span></button>`).join(``)}</div>
      ${t.skills.length?`<p class="count"><strong>Skills</strong><span>${r.size} of ${t.roomSkills}</span></p><div class="list">${t.skills.map(e=>`<button class="opt" data-s="${e}" aria-pressed="${r.has(e)}"><div><strong>${_[e].name}</strong><span>${_[e].effect}</span></div></button>`).join(``)}</div>`:``}<div class="gap"></div>
      <button class="btn" id="go" ${n.size?``:`disabled`}>Start the day</button></div>`);let a=(e,t,n)=>{e.has(t)?e.delete(t):(e.size>=n&&e.delete([...e][0]),e.add(t));let r=m6(`.screen`).scrollTop;i(),m6(`.screen`).scrollTop=r};$(`#back`,()=>sx(e)),$(`[data-f]`,e=>a(n,e.dataset.f,t.roomFlies)),$(`[data-s]`,e=>a(r,e.dataset.s,t.roomSkills)),$(`#go`,()=>ix(rx(e),e,{flies:[...n],skills:[...r]}))};i()}(e):ix(rx(e),e,t.pack)}var lx=[[`trout`,`Trout`],[`flies`,`Flies`],[`skills`,`Skills`],[`notes`,`Notes`]];function ux(e,t=ex){let n=Q.career,r=(e,t)=>{let n=y6(e);return n?`<img src="${n}" alt="${t}">`:`<div class="none">${c6(`big`,34)}</div>`};E8(`home`,.35);let i=``;if(e===`trout`)i=`<div class="life">${Object.keys(O).map(e=>{let t=n.life[e],i=O[e];return`<figure class="${t?``:`no`}">${r(t?e:`-`,i.name)}<figcaption><strong>${t?i.name:`Not yet`}</strong><span>${t?`${t.inches} inches, ${k[t.water].name}. ${t.n} landed.`:A.filter(t=>k[t].species.some(t=>t[0]===e)).map(e=>k[e].name).join(` or `)}</span></figcaption></figure>`}).join(``)}</div>
      <h3>Old fish</h3><div class="olds">${A.flatMap(e=>k[e].olds.map(t=>`<figure class="${n.olds[t.id]?``:`no`}">${r(n.olds[t.id]?t.id:`-`,t.name)}<figcaption><strong>${n.olds[t.id]?t.name:`?`}</strong><span>${n.olds[t.id]?`${n.olds[t.id]} in.`:k[e].name}</span></figcaption></figure>`)).join(``)}</div>`;else if(e===`flies`)i=`<p class="soft">Land a fish with a borrowed pattern and you can tie it from then on.</p><div class="grid">${f.map(e=>n.flies.includes(e)?`<button data-f="${e}">${r6(e,92)}<span>${d[e].name}</span></button>`:`<button class="no" disabled><div class="none"></div><span>Not yet</span></button>`).join(``)}</div>`;else if(e===`skills`){let e=v.filter(e=>n.skills[e]).sort((e,t)=>(n.skills[t]??0)-(n.skills[e]??0)),t=v.length-e.length;i=`<p class="soft">${e.length?``:`Nothing yet. `}Land 3 fish with a borrowed skill and it is yours to pack.</p><div class="list">${e.map(e=>`<div class="opt"><div><strong class="term">${_[e].name}${ee(n,e)?``:dx(n.skills[e],3)}</strong><span>${_[e].effect}</span><span class="true">${_[e].truth}</span></div></div>`).join(``)}</div>${t?`<p class="soft">${t} more to learn. People on the river teach them, and so do fish.</p>`:``}`}else i=`<p class="soft">Things you have seen for yourself.</p><div class="list">${Object.keys(y).filter(e=>Q.notes.has(e)).map(e=>`<div class="opt"><div><strong>${y[e].name}</strong><span>${y[e].text}</span></div></div>`).join(``)}</div><p class="soft">${x6(Object.keys(y).length-Q.notes.size,`more thing`)} to notice.</p><h3>Aims met</h3><div class="list">${Object.keys(ie).map(e=>`<p class="aimrow ${n.aims.includes(e)?`met`:``}">${c6(n.aims.includes(e)?`check`:`aim`,18)}${ie[e].text}</p>`).join(``)}</div>`;h6(`<div class="screen journal"><header><button class="ico" id="back" aria-label="Back">${c6(`back`)}</button><h2>Journal</h2></header><nav class="tabs">${lx.map(([t,n])=>`<button data-t="${t}" aria-pressed="${t===e}"><span>${n}</span></button>`).join(``)}</nav><div class="page">${i}</div></div>`),$(`#back`,t),$(`[data-t]`,e=>ux(e.dataset.t,t)),$(`[data-f]`,e=>{let t=d[e.dataset.f],n=g6(`${r6(t.id,250)}<h2>${t.name}</h2><p>${t.story}</p><p class="soft">It copies: ${t.copies[0].toLowerCase()}${t.copies.slice(1)}.</p><button class="btn" id="ok">Back</button>`);$(`#ok`,()=>n.remove())})}var dx=(e,t)=>`<span class="pips" aria-label="${e} of ${t}">${Array.from({length:t},(t,n)=>`<i class="${n<e?`on`:``}"></i>`).join(``)}</span>`;function fx(){let e=[[`pace`,`Current speed`,.6,1.8],[`forgive`,`Forgiveness for drag`,.6,2],[`strike`,`Time to set the hook`,.5,2]],t=_y;h6(`<div class="screen tune solid"><h1>Tune</h1><p class="soft">Adjust the feel, then tell me which numbers you liked.</p>${e.map(([e,n,r,i])=>`<label><span>${n}: <b>${t[e].toFixed(2)}</b></span><input type="range" min="${r}" max="${i}" step="0.05" value="${t[e]}" data-k="${e}"></label>`).join(``)}<button class="btn quiet" id="reset">Reset these numbers</button>${dy?``:`<button class="btn quiet" id="lend">Let someone new play<small>Your own game is kept</small></button>`}<button class="btn quiet" id="fresh">${dy?`Start again for someone else`:`Erase my game and start again`}</button><button class="btn" id="b">Back</button></div>`),document.querySelectorAll(`.tune input`).forEach(e=>e.addEventListener(`input`,()=>{t[e.dataset.k]=Number(e.value),e.parentElement.querySelector(`b`).textContent=Number(e.value).toFixed(2),hy.set(`tune`,JSON.stringify(_y))})),$(`#reset`,()=>{hy.drop(`tune`),Object.assign(_y,{pace:1.15,forgive:1,strike:1}),fx()}),$(`#b`,ex),$(`#lend`,gy),$(`#fresh`,e=>{e.dataset.sure?(my(fy),location.reload()):(e.dataset.sure=`1`,e.textContent=dy?`Forget this guest's game? Tap again`:`Erase every trout, fly and skill? Tap again`)})}var px={"On the seam behind the rock":`Seam behind a rock`,"In front of the rock":`Cushion before a rock`,"Under the cut bank":`Cut bank`,"In a slot in the riffle":`Deep slot`,"On a current seam":`Current seam`,"In the main feeding lane":`Feeding lane`,"Beside the weed bed":`Edge of the weed`,"Beside the log":`Beside the log`},mx=(e,t,n)=>{let r=(e,t)=>parseInt(e.slice(1+t*2,3+t*2),16);return`rgb(${[0,1,2].map(i=>Math.round(E(r(e,i),r(t,i),T(n)))).join()})`},hx=class{c;V;show;bugs=[];r=x(7);last=0;constructor(e,t,n){this.c=e,this.V=t,this.show=n}clear(e){this.c.setTransform(e,0,0,e,0,0),this.c.clearRect(0,0,this.V.w,this.V.h)}draw(e,t){let n=this.c,r=1-e.drain,i=Math.min(.05,e.t-this.last);this.last=e.t,this.clear(t),n.lineCap=n.lineJoin=`round`,n.textAlign=`center`,this.insects(e,i*e.flow,r),this.spray(),n.globalAlpha=this.show.arriving&&e.phase!==`landed`?.35:1,e.phase!==`landed`&&!this.show.posing&&(e.helped&&r>.5&&(this.marks(e),this.lanes(e)),e.drain>.05&&this.drained(e),e.phase===`aim`&&this.aiming(e),e.phase===`back`&&this.timing(e),e.phase===`drift`&&this.drifting(e),e.phase===`fight`&&this.running(e),e.phase===`snag`&&this.stuck(e),this.lost(e),!e.helped&&r>.5&&this.whispered(e),e.lesson&&!e.fish[0].caught&&this.targets(e)),n.globalAlpha=1,n.font=Sa(`text`,15,700);for(let t of e.floats)n.globalAlpha=Math.min(1,2.4-t.t)*r,this.outlined(t.text,this.x(t),this.y(t)-14-t.t*11,F(`foam`),4);n.globalAlpha=1,e.phase!==`idle`||!e.helped||e.lesson||!e.run.first||e.moved||e.casts||this.show.arriving||this.show.posing||this.tag(`Drag to wade`,this.V.x(e.me.x,e.me.y)+(e.me.x<24?82:-82),this.V.y(e.me.y,4))}x(e){return this.V.x(e.x,e.y)}y(e,t=0){return this.V.y(e.y,t)}outlined(e,t,n,r,i){let a=this.c;a.lineWidth=i,a.strokeStyle=F(`spruce`,.82),a.strokeText(e,t,n),a.fillStyle=r,a.fillText(e,t,n)}tag(e,t,n,r=F(`spruce`,.84),i=F(`foam`)){let a=this.c;a.font=Sa(`text`,13.5,600);let o=a.measureText(e).width+20,s=T(t,o/2+8,this.V.w-o/2-8);a.fillStyle=r,a.beginPath(),a.roundRect(s-o/2,n-13,o,26,13),a.fill(),a.fillStyle=i,a.fillText(e,s,n+4.8)}path(e){let t=this.c;t.beginPath(),e.forEach((e,n)=>n?t.lineTo(this.x(e),this.y(e)):t.moveTo(this.x(e),this.y(e)))}arrow(e,t,n,r,i){let a=this.c,o=Math.atan2(r-t,n-e);a.beginPath(),a.moveTo(e,t),a.lineTo(n,r),a.moveTo(n-Math.cos(o-.6)*i,r-Math.sin(o-.6)*i),a.lineTo(n,r),a.lineTo(n-Math.cos(o+.6)*i,r-Math.sin(o+.6)*i),a.stroke()}oval(e,t,n){this.c.beginPath(),this.c.ellipse(e,t,n,n*.86,0,0,7)}running(e){let t=e.fightS,n=this.c;if(!t)return;let r=this.x(t.f),i=this.y(t.f)-10;if(t.jump>0){n.font=Sa(`display`,32),this.outlined(`Let go!`,T(r,70,this.V.w-70),i-74,F(`sunlit`),7);return}if(!t.to)return;let a=this.x(t.to),o=this.y(t.to),s=.5+.5*Math.sin(e.t*11),c=t.dir>0?-1:1,l=t.side>.35;n.setLineDash([5,7]),n.lineWidth=2.6,n.strokeStyle=F(`spot`,.9),n.beginPath(),n.moveTo(r,i),n.lineTo(a,o),n.stroke(),n.setLineDash([]),n.strokeStyle=F(`spot`),n.lineWidth=3,this.oval(a,o,15+s*5),n.stroke();let u=T(r+c*34,40,this.V.w-40),d=i-34;n.strokeStyle=F(`spruce`,.65),n.lineWidth=12,this.arrow(u,d,u+c*(52+s*10),d,17),n.strokeStyle=F(l?`sunlit`:`foam`),n.lineWidth=6,this.arrow(u,d,u+c*(52+s*10),d,17)}stuck(e){let t=e.snagged,n=this.c;if(!t)return;let r=T(this.x(t),22,this.V.w-22),i=T(this.V.y(t.y,t.up),90,this.V.h-168),a=.5+.5*Math.sin(e.t*6),o=this.V.x(e.me.x,e.me.y,5),s=this.V.y(e.me.y,5);n.strokeStyle=F(`foam`,.75),n.lineWidth=1.6,n.beginPath(),n.moveTo(o,s),n.quadraticCurveTo((r+o)/2,Math.max(i,s)-6,r,i),n.stroke(),n.strokeStyle=F(`spot`,.95),n.lineWidth=3,n.beginPath(),n.arc(r,i,12+a*5,0,7),n.stroke(),n.fillStyle=F(`spot`),n.beginPath(),n.arc(r,i,4,0,7),n.fill()}lost(e){let t=e.rv.found,n=this.c;if(!t||e.taken||e.lesson||e.drain>.1||e.phase===`fight`)return;let r=this.x(t),i=this.y(t,t.what===`willow`?3:.8),a=(.5+.5*Math.sin(e.t*2.1))**6,o=5+a*9,s=Math.hypot(t.x-e.me.x,t.y-e.me.y)<12;n.fillStyle=`#d8512c`,n.beginPath(),n.arc(r,i,2.6,0,7),n.fill(),n.strokeStyle=`rgba(255,240,196,${.35+a*.6})`,n.lineWidth=1.6,n.beginPath();for(let e=0;e<4;e++){let t=e*Math.PI/2;n.moveTo(r+Math.cos(t)*2,i+Math.sin(t)*2),n.lineTo(r+Math.cos(t)*o,i+Math.sin(t)*o)}n.stroke(),s&&e.phase!==`drift`&&this.tag(`A lost fly`,r,i-22)}whispered(e){let t=e.old,n=this.c;if(!t||t.down||t.caught||!e.run.words.includes(`lie`)||e.phase===`fight`)return;let r=this.x(t),i=this.y(t);n.setLineDash([4,6]),n.lineWidth=2,n.strokeStyle=F(`sunlit`,.85),this.oval(r,i,w3(t.inches)*this.V.scale(t.y)*.6),n.stroke(),n.setLineDash([])}plumb(e,t,n){let r=this.c,i=e.drift?e.line().at(-1):null,a=i?X(e.rv.depth,i.x,i.y):0;if(!d[e.run.tied].sink||a<.2||e.take)return;let o=12+Math.min(4.5,a)*9,s=T(e.sunk/a),c=t+17,l=n-6,u=s>=.4,f=e.ticking?Math.sin(e.t*40)*1.2:0;r.strokeStyle=F(`spruce`,.6),r.lineWidth=7,r.beginPath(),r.moveTo(c,l),r.lineTo(c,l+o),r.stroke(),r.strokeStyle=F(`foam`,.55),r.lineWidth=2,r.beginPath(),r.moveTo(c,l),r.lineTo(c,l+o),r.moveTo(c-5,l+o),r.lineTo(c+5,l+o),r.stroke(),r.fillStyle=e.ticking?F(`spot`):F(u?`sunlit`:`foam`),r.beginPath(),r.arc(c+f,l+o*s,4,0,7),r.fill()}insects(e,t,n){let r=this.show.posing?`none`:e.hatch.rise,i=e.hatch.id===`trico`,a=e.hatch.id===`stone`?1.7:e.real>=18?.8:1;if(!(r===`nose`||r===`splash`||r===`back`||i&&r!==`none`)){this.bugs=[];return}let o=this.c,s=e.rv;for(;this.bugs.length<26;){let t=(this.bugs.length<20&&e.t,this.r()*80),n=24,r=-1,i=T(t|0,1,78);for(let e=0;e<6;e++){let e=E(s.left[i]+1,s.right[i]-1,this.r()),a=X(s.food,e,t)+this.r()*.35;a>r&&(r=a,n=e)}this.bugs.push({x:n,y:t,t:0,life:S(this.r,7,16),f:this.r()})}for(let e of this.bugs){e.t+=t,e.x+=X(s.u,e.x,e.y)*t,e.y+=Math.max(.04,X(s.v,e.x,e.y))*t;let c=Math.min(1,e.t,e.life-e.t)*n;if(c<=.02||X(s.depth,e.x,e.y)<.2)continue;let l=Math.min(8,this.V.scale(e.y)*.62)*a;if(l<=0)continue;let u=this.x(e),d=this.y(e);o.globalAlpha=c*.9,o.fillStyle=`rgba(8,24,24,.35)`,o.beginPath(),o.ellipse(u+l*.3,d+l*.2,l*.45,l*.16,.4,0,7),o.fill(),i?(o.fillStyle=`#eef0ea`,o.fillRect(u-l*.34,d-.7,l*.68,1.4),o.fillStyle=`#2b2620`,o.fillRect(u-.8,d-l*.12,1.6,l*.3)):(r===`splash`?(o.fillStyle=`#c8a878`,o.beginPath(),o.moveTo(u-l*.5,d),o.quadraticCurveTo(u-l*.1,d-l*.62,u+l*.55,d-l*.05)):(o.fillStyle=`#5a5440`,o.fillRect(u-l*.4,d-l*.12,l*.8,l*.14),o.fillStyle=`#e9e7da`,o.beginPath(),o.moveTo(u-l*.12,d-l*.1),o.quadraticCurveTo(u-l*.3,d-l*1.15,u+l*.3,d-l*1.2),o.quadraticCurveTo(u+l*.3,d-l*.5,u+l*.12,d-l*.1)),o.fill())}this.bugs=this.bugs.filter(e=>e.y<80&&e.t<e.life),o.globalAlpha=1}spray(){let e=this.c;for(let t of this.show.drops){let n=this.V.scale(t.y,t.up);if(n<=0||n>60)continue;let r=this.V.x(t.x,t.y,t.up),i=this.V.y(t.y,t.up),a=Math.max(.7,t.r*n);e.globalAlpha=T(1.4-t.t*1.1)*.95,e.fillStyle=`#f4f8f6`,e.beginPath(),e.ellipse(r,i,a*.8,a*(1+Math.min(.9,Math.abs(t.vu)*.08)),0,0,7),e.fill()}e.globalAlpha=1}marks(e){let t=this.c;if(e.phase!==`fight`)for(let n of this.show.seen()){if(n.f.down||n.f.caught||!e.known(n.f))continue;let r=this.V.x(n.x,n.y,n.up),i=this.y(n,n.up),a=w3(n.f.inches)*this.V.scale(n.y)*.66,o=(.62+.14*Math.sin(e.t*2+n.f.x))*n.a;t.lineWidth=4,t.strokeStyle=F(`spruce`,.22*o),this.oval(r,i,a),t.stroke(),t.lineWidth=1.5,t.strokeStyle=F(`foam`,o),this.oval(r,i,a),t.stroke()}}lanes(e){let t=this.c,n=this.V,r=e.phase,i=[],a=t.globalAlpha;if(r!==`fight`){for(let o of e.active){if(!e.known(o))continue;let s=o.lie,c=n.scale(s.laneY),l=n.x(s.laneX,s.laneY),u=n.y(s.laneY-6.5),d=n.y(s.laneY+.4),f=hv(o)*c,p=t.createLinearGradient(0,u,0,d);p.addColorStop(0,F(`sunlit`,0)),p.addColorStop(1,F(`sunlit`,.26)),t.globalAlpha=a,t.fillStyle=p,t.beginPath(),t.moveTo(l-f*.55,u),t.lineTo(l+f*.55,u),t.quadraticCurveTo(l+f*1.04,d-10,l+f*.74,d),t.quadraticCurveTo(l,d+6,l-f*.74,d),t.quadraticCurveTo(l-f*1.04,d-10,l-f*.55,u),t.fill(),t.lineWidth=2;for(let n=0;n<3;n++){let r=(e.t*.42+n/3)%1,i=E(u,d-4,r);t.strokeStyle=F(`foam`,Math.sin(r*Math.PI)*.75),t.beginPath(),t.moveTo(l-5,i-3.5),t.lineTo(l,i),t.lineTo(l+5,i-3.5),t.stroke()}let m=n.y(o.y)+w3(o.inches)*n.scale(o.y)*.57+20,h=i.every(e=>Math.abs(e[0]-l)>130||Math.abs(e[1]-m)>32);o.alarm>.3?i.push([l,m,`Nervous`,!0]):r===`idle`&&!e.lesson&&h&&i.push([l,m,o.old?o.old.name:px[s.why]??s.why,!1])}t.globalAlpha=a;for(let[e,t,n,r]of i)r?this.tag(n,e,t,F(`spot`,.92)):this.tag(n,e,t)}}targets(e){let t=e.phase,n=this.c,r=.5+.5*Math.sin(e.t*4),i=(e,t)=>{let i=this.x(e),a=this.y(e);n.fillStyle=F(`sunlit`,.24),this.oval(i,a,t),n.fill(),n.strokeStyle=F(`sunlit`),n.lineWidth=3,this.oval(i,a,t+r*5),n.stroke()};t!==`idle`&&t!==`wade`||e.onSpot||(i(Tv.stand,19),this.tag(`Stand here`,this.x(Tv.stand),this.y(Tv.stand)-40,F(`sunlit`),F(`spruce`))),(t===`idle`||t===`aim`)&&e.onSpot&&(i(Tv.land,15),t===`idle`&&this.tag(`Aim here`,this.x(Tv.land),this.y(Tv.land)-32,F(`sunlit`),F(`spruce`)))}trail(e,t,n=2.3,r=!1){let i=this.c,a=0;for(let o=1;o<e.length;o++){let s=this.x(e[o-1]),c=this.y(e[o-1]),l=this.x(e[o]),u=this.y(e[o]),d=Math.hypot(l-s,u-c);for(;a<=d;a+=9){let f=d?a/d:0,p=r?1-T((e[o].drag-.3)/.3):T((e[o].drag-t*.6)/(t*.6)),m=E(s,l,f),h=E(c,u,f);i.fillStyle=F(`spruce`,.5),i.beginPath(),i.arc(m,h+.8,n+1.2,0,7),i.fill(),i.fillStyle=mx(`#ffd977`,`#ff5533`,p),i.beginPath(),i.arc(m,h,n,0,7),i.fill()}a-=d}}aiming(e){let t=this.c,n=this.x(e.aim),r=this.y(e.aim);if(e.helped){let t=e.ghosted();t.at||this.trail(t.trail,e.active.length?.4:.6,2.3,d[e.run.tied].level===`swing`),e.lesson||this.tag(t.verdict,n,r-36,t.good?F(`sunlit`):t.bad?F(`spot`,.94):F(`spruce`,.88),t.good?F(`spruce`):F(`foam`)),t.at&&this.caught(e.me,t.at)}t.strokeStyle=F(`spruce`,.55),t.lineWidth=4.5,this.oval(n,r,13),t.stroke(),t.strokeStyle=F(`foam`),t.lineWidth=2.2,this.oval(n,r,13),t.stroke(),t.fillStyle=F(`foam`),t.beginPath(),t.arc(n,r,2.6,0,7),t.fill()}caught(e,t){let n=this.c,r=this.V.x(e.x,e.y,8),i=this.V.y(e.y,8),a=this.V.x(t.x,t.y,6),o=this.V.y(t.y,6);n.setLineDash([6,6]),n.lineWidth=2.4,n.strokeStyle=F(`spot`,.95),n.beginPath(),n.moveTo(r,i),n.lineTo(a,o),n.stroke(),n.setLineDash([]),n.lineWidth=4;for(let e of[-1,1])n.beginPath(),n.moveTo(a-8,o-8*e),n.lineTo(a+8,o+8*e),n.stroke()}timing(e){let t=this.c,n=this.V.x(e.me.x,e.me.y,6),r=this.V.y(e.me.y,6),i=e.bt-e.need,a=Math.abs(i)<.17;t.lineWidth=7,t.strokeStyle=F(`spruce`,.4),t.beginPath(),t.arc(n,r,34,0,7),t.stroke(),t.lineWidth=2,t.strokeStyle=F(`foam`,.75),t.beginPath(),t.arc(n,r,34,0,7),t.stroke(),t.lineWidth=a?5:2.5,t.strokeStyle=a?F(`sunlit`):F(`foam`,.7),t.beginPath(),t.arc(n,r,34+Math.max(0,-i)*95,0,7),t.stroke()}fly(e,t){let n=this.c,r=this.x(t),i=this.y(t),a=d[e.run.tied].sink>0,o=Math.max(15,this.V.scale(t.y)*1.9),s=n.createRadialGradient(r,i,0,r,i,o*.95);if(s.addColorStop(0,`rgba(255,250,230,.5)`),s.addColorStop(1,`rgba(255,250,230,0)`),n.fillStyle=s,n.fillRect(r-o,i-o,o*2,o*2),a&&e.take?.open)return;if(a){n.fillStyle=F(`spruce`,.35),n.beginPath(),n.ellipse(r+3,i+3,5.4,3.2,0,0,7),n.fill();let t=n.createRadialGradient(r-1.8,i-2.2,.4,r,i,5.6);t.addColorStop(0,`#ffd8c2`),t.addColorStop(.35,`#ff6b35`),t.addColorStop(1,`#a72c12`),n.fillStyle=t,n.beginPath(),n.arc(r,i,5.2,0,7),n.fill(),this.plumb(e,r,i);return}let c=n6(e.run.tied);c?(n.save(),n.translate(r,i-o*.12),e.me.x>t.x&&n.scale(-1,1),n.drawImage(c,-o*.75,-o*.5,o*1.5,o),n.restore()):(n.fillStyle=F(`foam`),n.beginPath(),n.arc(r,i,4,0,7),n.fill())}drifting(e){let t=this.c,n=e.line(),r=n.length,i=n[r-1];if(!r)return;let a=n[13],o=e.future,s=!!e.grab,c=this.x(i),l=this.y(i);if(e.why)return this.why(e,n);if(o&&!e.take&&!e.look&&(e.helped||s)&&(!e.lesson||e.shown)){let r=e.outlook();if((s||e.hint)&&this.currents(e,n,.95),s&&o.line.length){t.setLineDash([7,6]),t.lineWidth=5,t.strokeStyle=F(`spruce`,.45),this.path(o.line.slice(3)),t.stroke(),t.lineWidth=2.4,t.strokeStyle=r===!1?`#ff7a5c`:F(`foam`),this.path(o.line.slice(3)),t.stroke(),t.setLineDash([]);let n=o.line[13],i=this.x(n),a=this.y(n),s=r===!0||r===null&&o.clean>o.end-.3;t.fillStyle=F(s?`sunlit`:r===!1?`spot`:`foam`),t.beginPath(),t.arc(i,a,11,0,7),t.fill(),t.strokeStyle=F(`spruce`,.8),t.lineWidth=2,t.stroke(),this.trail(o.path,e.dragLimit),this.tag(s?`Clean. Let go`:r===!1?`Still drags`:`${Math.max(1,Math.round(o.clean))} s clean`,i,a-30,s?F(`sunlit`):F(`spruce`,.88),F(s?`spruce`:`foam`))}else this.trail(o.path,e.dragLimit,2,d[e.run.tied].level===`swing`),e.hint&&this.nudge(e,a,e.hint)}this.fly(e,i),e.take?.open&&(t.strokeStyle=F(`spot`),t.lineWidth=4,t.beginPath(),t.arc(c,l,24+Math.sin(e.t*24)*3,0,7),t.stroke(),t.font=Sa(`display`,34),this.outlined(`Tap now!`,T(c,74,this.V.w-74),l-42,F(`sunlit`),7))}nudge(e,t,n){let r=this.c,i=e.t*.62%1,a=i<.7?1-(1-i/.7)**3:1,o=i<.12?i/.12:i>.82?(1-i)/.18:1,s=this.x(t),c=this.y(t),l={x:t.x+n.x,y:t.y+n.y},u=this.x(l),d=this.y(l);r.strokeStyle=F(`spruce`,.6),r.lineWidth=9,this.arrow(s,c,u,d,13),r.strokeStyle=F(`sunlit`),r.lineWidth=4.5,this.arrow(s,c,u,d,13),r.globalAlpha=o;let f=E(s,u,a),p=E(c,d,a);r.fillStyle=F(`foam`,.35),r.beginPath(),r.arc(f,p,21,0,7),r.fill(),r.strokeStyle=F(`foam`),r.lineWidth=2.5,r.beginPath(),r.arc(f,p,14,0,7),r.stroke(),r.globalAlpha=1}currents(e,t,n){let r=this.c,i=t[t.length-1],a=e.rv,o=e=>({u:X(a.u,e.x,e.y),v:X(a.v,e.x,e.y)}),s=o(i),c=Math.hypot(s.u,s.v);r.globalAlpha=n;for(let e of[7,10,13,16,19,25]){let n=t[e],i=o(n),a=Math.hypot(i.u,i.v);if(a<.15)continue;let s=this.x(n)+(e===25?16:0),l=this.y(n)+7,u={x:n.x+i.u*1.15,y:n.y+i.v*1.15},d=this.x(u)+(e===25?16:0),f=this.y(u)+7,p=T((a-c-.25)/.9);r.strokeStyle=F(`spruce`,.5),r.lineWidth=5.5,this.arrow(s,l,d,f,6.5),r.strokeStyle=mx(F(`foam`),`#ff5533`,p),r.lineWidth=2.8,this.arrow(s,l,d,f,6.5)}r.globalAlpha=1}why(e,t){let n=t[t.length-1],r=e.rv,i=13,a=0;for(let e=6;e<22;e++){let n=Math.hypot(X(r.u,t[e].x,t[e].y),X(r.v,t[e].x,t[e].y));n>a&&(a=n,i=e)}this.trail(e.drift.trail,e.dragLimit),this.currents(e,t,1),this.fly(e,n);let o=this.x(t[i])>this.x(n);this.tag(`1. Fast water took your line`,this.x(t[i])+(o?30:-30),this.y(t[i])+52,F(`spot`,.95)),this.tag(`2. The line dragged your fly`,this.x(n),this.y(n)-34,F(`spot`,.95))}drained(e){let t=this.c,n=this.V,r=e.drain;t.strokeStyle=F(`halo`),t.lineWidth=1.5;for(let i=4;i<78;i+=4.4)for(let a=2;a<48;a+=3.6){let o=X(e.rv.u,a,i),s=X(e.rv.v,a,i);if(Math.hypot(o,s)<.12||X(e.rv.depth,a,i)<.3)continue;let c=(e.t*.5+a*.37)%1,l={x:a+o*c*.7,y:i+s*c*.7};t.globalAlpha=r*.6*Math.sin(c*Math.PI),t.beginPath(),t.moveTo(this.x(l),this.y(l)),t.lineTo(n.x(l.x+o*.75,l.y+s*.75),n.y(l.y+s*.75)),t.stroke()}t.globalAlpha=r;for(let t of e.paths)this.trail(t,.45,2);e.fish.forEach((r,i)=>{let a=n.x(r.lie.laneX,r.lie.laneY),o=n.scale(r.lie.laneY),s=n.y(r.lie.laneY-5);t.strokeStyle=F(`foam`,.9),t.lineWidth=1.5,t.setLineDash([5,5]),t.beginPath(),t.roundRect(a-hv(r)*o,s,hv(r)*2*o,n.y(r.lie.laneY)-s,6),t.stroke(),t.setLineDash([]),this.spot(a+(r.x<24?-1:1)*(hv(r)*o+18),n.y(r.lie.laneY-2),e.picked===i?18:14,String(i+1))}),t.globalAlpha=1}spot(e,t,n,r){let i=this.c;i.fillStyle=F(`halo`),i.beginPath(),i.arc(e,t,n,0,7),i.fill(),i.fillStyle=F(`spot`),i.beginPath(),i.arc(e,t,n*.72,0,7),i.fill(),i.fillStyle=F(`foam`),i.font=Sa(`text`,13,800),i.fillText(r,e,t+4.6)}get helping(){return yy.on}};(function(e=document.documentElement){let t=e.style,n=u.type;for(let[e,n]of Object.entries(u.colour))t.setProperty(`--${e}`,n);for(let e of[`display`,`text`])t.setProperty(`--${e}`,`"${n[e].family}", ${e===`display`?`Georgia, serif`:`system-ui, sans-serif`}`),t.setProperty(`--${e}-weight`,String(n[e].weight)),t.setProperty(`--${e}-style`,n[e].style),t.setProperty(`--${e}-track`,`${n[e].tracking}em`);t.setProperty(`--size`,`${n.size}px`);for(let[e,n]of Object.entries(u.shape))t.setProperty(`--r-${e}`,`${n}px`)})();var gx=m6(`#gl`),_x=m6(`#ink`),vx=Q.view,yx=1;function bx(){let e=f6.getBoundingClientRect();yx=Math.min(2,devicePixelRatio||1),vx.resize(e.width,e.height),_x.width=Math.round(e.width*yx),_x.height=Math.round(e.height*yx),Q.show?.resize(e.width,e.height,yx)}var xx=e=>{let t=_x.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};_x.addEventListener(`pointerdown`,e=>{e.isPrimary&&(iy(),_x.setPointerCapture(e.pointerId),Q.show.posing||(Q.scene?.pointerDown(...xx(e),e.pointerType===`touch`),_b()))}),_x.addEventListener(`pointermove`,e=>{e.isPrimary&&Q.scene?.pointerMove(...xx(e),e.pointerType===`touch`)});for(let e of[`pointerup`,`pointercancel`])_x.addEventListener(e,t=>{t.isPrimary&&Q.scene?.pointerUp(e===`pointercancel`)});var Sx=performance.now();function Cx(e){let t=(e-Sx)/1e3;Sx=e;let n=Q.scene;if(n){let r=n.phase;n.tick(t),Q.scene===n&&(n.phase===r?bb():_b()),function(e){let t=p6.querySelector(`.say`);t&&e>cb&&t.classList.add(`off`);let n=Q.fight;if(!n||!p6.querySelector(`.meter`))return;m6(`.meter u`).style.left=`${Math.min(99,n.tension*100)}%`,m6(`.tired u`).style.width=`${Math.max(0,n.stamina)*100}%`;let r=n.dir>0?`left`:`right`,i=m6(`.fight`),[a,o]=n.jump>0?[`It jumps! Let go`,`A tight line breaks when it falls back.`]:n.to?[n.side>.35?`It is turning. Keep leaning`:`It wants ${n.to.what}! Lean ${r}`,`Hold, and slide hard the other way.`]:n.run>0?[`It is running! Let go`,`Give it line. It is tiring.`]:[n.side>.4?`Good angle`:`Hold to pull. Lean ${r}`,`Keep the marker in the green. The lower bar is its strength.`];m6(`.fight span`).textContent!==a&&(m6(`.fight span`).textContent=a,m6(`.fight small`).textContent=o),i.classList.toggle(`hot`,n.jump>0||!!n.to&&n.side<=.35)}(e)}Q.awake&&(Q.show.frame(t),Q.photo&&e>Q.photo.at&&(Q.show.posing?function(){let e=gx.width,t=gx.height,n=Q.show.framed(),r=document.createElement(`canvas`);r.width=360,r.height=240;let i=e*.96,a=i*2/3;r.getContext(`2d`).drawImage(gx,(e-i)/2,Math.max(0,Math.min(t-a,n*t-a/2)),i,a,0,0,360,240),b6(Q.photo.key,r.toDataURL(`image/jpeg`,.82)),Q.photo=null}():Q.photo=null),Q.scene?Q.over.draw(Q.scene,yx):Q.over.clear(yx)),requestAnimationFrame(Cx)}(async function(){h6(`<div class="screen load">${i6(64)}<h1>${u.name}</h1><div class="bar"><i></i></div></div>`);let e=m6(`.load .bar i`);try{let[t]=await Promise.all([p0(t=>{e.style.width=`${Math.round(t*100)}%`}),l()]);bx(),Q.show=new E3(gx,t,vx),Q.over=new hx(_x.getContext(`2d`),vx,Q.show),bx(),addEventListener(`resize`,bx)}catch(e){console.error(e),h6(`<div class="screen load">${i6(64)}<h2>The river would not load</h2><p style="max-width:30ch">${`gpu`in navigator||document.createElement(`canvas`).getContext(`webgl2`)?`Check your connection, then try again.`:`This browser cannot draw it. An up-to-date Safari, Chrome or Firefox can.`}</p><button class="btn" id="again">Try again</button></div>`),$(`#again`,()=>location.reload());return}ex(),Sx=performance.now(),requestAnimationFrame(Cx)})();