/* ---------- static data: scale degrees, voicings, theory tables, presets, time/drum/instrument config ---------- */
const DEG=[
 {r:"I",off:0,f:"T",base:0},
 {r:"II",off:2,f:"S",base:2.3},
 {r:"III",off:4,f:"T",base:1.5},
 {r:"IV",off:5,f:"S",base:2},
 {r:"V",off:7,f:"D",base:3.2},
 {r:"VI",off:9,f:"T",base:1},
 {r:"VII",off:11,f:"D",base:3.6}
];
const V=(rn,cn,iv,t=0)=>({rn,cn,iv,t});
const VARS=[
 [V("","",[0,4,7]),V("maj7","maj7",[0,4,7,11],.2),V("add9","add9",[0,4,7,14],.1),V("6","6",[0,4,7,9]),V("sus2","sus2",[0,2,7],.3)],
 [V("m","m",[0,3,7]),V("m7","m7",[0,3,7,10],.1),V("m7(11)","m7(11)",[0,3,7,10,17],.2),V("m9","m9",[0,3,7,10,14],.2)],
 [V("m","m",[0,3,7]),V("m7","m7",[0,3,7,10],.1),V("7","7",[0,4,7,10],1),V("7(♯9)","7(♯9)",[0,4,7,10,15],1.1)],
 [V("","",[0,4,7]),V("maj7","maj7",[0,4,7,11],.2),V("add9","add9",[0,4,7,14],.1),V("maj7(9)","maj7(9)",[0,4,7,11,14],.3),V("sus2","sus2",[0,2,7],.3),V("6","6",[0,4,7,9])],
 [V("","",[0,4,7]),V("7","7",[0,4,7,10],.4),V("sus4","sus4",[0,5,7],.3),V("7sus4","7sus4",[0,5,7,10],.5),V("add11","add11",[0,4,7,17],.2)],
 [V("m","m",[0,3,7]),V("m7","m7",[0,3,7,10],.1),V("m7(11)","m7(11)",[0,3,7,10,17],.2),V("m9","m9",[0,3,7,10,14],.2)],
 [V("°","dim",[0,3,6]),V("m7♭5","m7♭5",[0,3,6,10],.1)]
];
const KEYS=["C","G","D","A","E","F","B♭","E♭","G♭"];
const FLAT_KEYS=["F","B♭","E♭","G♭"];
const KEYPC={C:0,G:7,D:2,A:9,E:4,F:5,"B♭":10,"E♭":3,"G♭":6};
const SH=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const FL=["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"];
const FAMNAME={T:"tonic",S:"subdominant",D:"dominant"};
const FAMS={T:[0,2,5],S:[1,3],D:[4,6]};

// Any-chord / chromatic explorer qualities. Keys match SHAPES in chords.js exactly, so every
// one of these already has a real, verified movable bar-chord diagram.
const QUALS=[
 {k:"",suf:"",name:"major",iv:[0,4,7]},
 {k:"m",suf:"m",name:"minor",iv:[0,3,7]},
 {k:"7",suf:"7",name:"dominant 7",iv:[0,4,7,10]},
 {k:"m7",suf:"m7",name:"minor 7",iv:[0,3,7,10]},
 {k:"maj7",suf:"maj7",name:"major 7",iv:[0,4,7,11]},
 {k:"6",suf:"6",name:"major 6",iv:[0,4,7,9]},
 {k:"add9",suf:"add9",name:"add9",iv:[0,4,7,14]},
 {k:"sus2",suf:"sus2",name:"sus2",iv:[0,2,7]},
 {k:"sus4",suf:"sus4",name:"sus4",iv:[0,5,7]},
 {k:"7sus4",suf:"7sus4",name:"7sus4",iv:[0,5,7,10]},
 {k:"maj7(9)",suf:"maj7(9)",name:"major 9",iv:[0,4,7,11,14]},
 {k:"m9",suf:"m9",name:"minor 9",iv:[0,3,7,10,14]},
 {k:"m7(11)",suf:"m7(11)",name:"minor 11",iv:[0,3,7,10,17]},
 {k:"m7♭5",suf:"m7♭5",name:"half-diminished",iv:[0,3,6,10]},
 {k:"dim",suf:"°",name:"diminished",iv:[0,3,6]},
 {k:"7(♯9)",suf:"7(♯9)",name:"7♯9",iv:[0,4,7,10,15]},
 {k:"add11",suf:"add11",name:"add11",iv:[0,4,7,17]}
];
function qualByKey(k){return QUALS.find(q=>q.k===k)}

const ITEXT={1:"Steps up to IIm — a gentle start of motion.",2:"Darkens slightly — an introspective colour.",3:"Home to warmth — bright and nostalgic.",4:"Sets up an instant pull back home.",5:"Same notes, darker mood — the most-used tonic swap.",6:"Tense passing colour that needs to resolve."};
const MOVES={
 1:{4:["tension","Pushes toward V — the classic pre-dominant launch."],3:["normal","Steps back to IV — brighter and more open."],6:["normal","Slides to VII° — keeps the dominant energy rising."],avoid:{0:"II → I skips the dominant, so it sounds abrupt — fine only as a stepwise descent (IV→III→II→I)."}},
 2:{5:["normal","Falls a fifth into VIm — natural, melancholic flow."],3:["normal","Lifts to IV — opens the ambiguity up into warmth."],1:["tension","Steps down to IIm — sets up a push toward V."],avoid:{0:"III → I sounds abrupt mid-phrase — use it only as a deliberate colour."}},
 3:{0:["resolution","Plagal landing — a warm, gentle resolution."],1:["normal","Same forward motion, darker and more introspective."],4:["tension","The J-rock launch ramp — IV rising to V builds maximum lift."],6:["normal","Climbs to VII° — a tense passing colour toward I."]},
 4:{0:["resolution","Dominant → tonic: the strongest pull home."],5:["normal","Deceptive move — the ear expects I and gets VIm. Bittersweet."],3:["tension","Backs off to IV — keeps tension without resolving."],2:["signature","The Royal Road move — V sidesteps to IIIm (I's darker sibling) instead of going home. The emotional heart of J-pop and J-rock."],avoid:{6:"V → VII° stacks two dominant chords — unresolved and awkward."}},
 5:{1:["normal","Down to IIm — circle-of-fifths flow heading for V."],3:["normal","VIm → IV: moody to warm, one of the most-used J-rock moves."],4:["tension","Climbs straight into tension."],avoid:{2:"VIm → IIIm sounds weak unless it's part of a descending line."}},
 6:{0:["resolution","Leading-tone chord resolving home — a sharper V → I."],4:["normal","Same function, smoother sound."],2:["normal","Eases the tension into the tonic family."],avoid:{3:"VII° → IV moves away from resolution and sounds ungrounded."}}
};
const TYPES={
 resolution:{c:"#4ade80",lbl:"resolution",dash:"",w:3,rank:0},
 signature:{c:"var(--sig)",lbl:"J-rock signature",dash:"",w:3,rank:1},
 tension:{c:"#fbbf24",lbl:"tension",dash:"6 4",w:2,rank:2},
 normal:{c:"var(--normal)",lbl:"normal",dash:"",w:1.6,rank:3},
 step:{c:"var(--step)",lbl:"stepwise",dash:"2 3",w:1.6,rank:4},
 hold:{c:"var(--hold)",lbl:"repeat",dash:"",w:1.4,rank:5},
 color:{c:"var(--colorMv)",lbl:"colour",dash:"2 4",w:1.2,rank:6},
 avoid:{c:"#fb3f6c",lbl:"use with care",dash:"1 4",w:1.2,rank:7},
 custom:{c:"var(--muted)",lbl:"custom chord",dash:"3 3",w:1.4,rank:8}
};
const SWAPT={"0>5":"Same landing, darker — the most-used tonic swap in J-rock.","0>2":"Adds introspection — works better as a passing chord than a landing.","5>0":"Removes the ambiguity and resolves — good for closing a section.","5>2":"Creates suspension — a link between tonic and subdominant territory.","2>5":"Natural pull — reinforces the minor direction.","2>0":"Brings the introspective colour back to stable — best at phrase ends.","3>1":"Same forward drive, darker and more introspective — great in pre-choruses.","1>3":"Brighter and more direct — more anthemic.","4>6":"Same tension, sharper and more angular — for dramatic transitions.","6>4":"Smoother resolution — use when VII° sounds too dissonant."};
const PRESETS=[
 {n:"Royal Road",p:[[3,0],[4,0],[2,0],[5,0]],d:"one of the most iconic Japanese progressions — emotional yet uplifting."},
 {n:"Royal Road (jazzy)",p:[[3,1],[2,2],[5,1],[5,1]],d:"the V-omitted Royal Road: III7 gives a stronger, jazzier pull into VIm."},
 {n:"Royal Road (III omitted)",p:[[3,1],[4,0],[5,1],[5,1]],d:"the III-omitted Royal Road — straight from V into a held VIm7."},
 {n:"Soft tension",p:[[2,0],[3,0],[4,0],[5,0]],d:"builds from III up to V, then resolves into VIm — great for intros and dynamic verses."},
 {n:"Rising pressure",p:[[1,0],[2,0],[3,0],[4,0]],d:"a stepwise climb with no true resolution — built for pre-choruses."},
 {n:"Turnaround",p:[[5,0],[1,0],[4,0],[0,0]],d:"follows the circle of fifths back home — bright and airy, Yorushika-style."},
 {n:"Seishun flow",p:[[3,0],[2,0],[5,0],[5,0]],d:"stable and flowing with a double landing on VIm — for verses and choruses."}
];

/* ---------- time signatures, drum styles, instruments ---------- */
const TIME_SIGS=[
 {label:"2/4",beats:2},{label:"3/4",beats:3},{label:"4/4",beats:4},{label:"5/4",beats:5},
 {label:"6/8",beats:6},{label:"7/8",beats:7},{label:"9/8",beats:9},{label:"12/8",beats:12}
];
const DRUM_STYLES=["none","pop","rock","ballad"];
const INSTRUMENTS=[{k:"guitar",label:"Guitar"},{k:"piano",label:"Piano"},{k:"pad",label:"Synth pad"}];

function buildDrumPattern(style,n){
  if(style==="none")return{kick:[],snare:[],hihat:[]};
  const half=n>=2?Math.floor(n/2):0;
  let kick=[0],snare=[half||Math.max(1,n-1)],hihat=[];
  const hhStep=style==="ballad"?1:.5;
  for(let b=0;b<n;b+=hhStep)hihat.push(b);
  if(style==="rock"&&n>=4)kick.push(Math.min(n-1,2));
  if(style==="pop"&&n>=4)kick.push(Math.max(0,n-1.5));
  if(style==="ballad"){hihat=hihat.filter((_,i)=>i%2===0)}
  return{kick,snare,hihat};
}

/* ---------- Song studies: chords from chord charts, split into the song's parts.
   Nothing here is invented: `checked` says where each song's chords came from and what was simplified.
   {d,v} = {degree,variant} as in PRESETS; {custom:true,root,q} = a chord outside the key (root is a
   pitch class, C=0); `len` = beats (default: one bar). Each part has an optional `note` on how it works. ---------- */
const C=(root,q,len)=>len==null?{custom:true,root,q}:{custom:true,root,q,len};
const D=(d,v,len)=>len==null?{d,v}:{d,v,len};
const SONGS=[
 {n:"MILABO",jp:"",artist:"ずっと真夜中でいいのに。 (ZUTOMAYO)",key:"G♭",bpm:128,
  d:"Key G♭ major (F♯ major spelled with sharps), 4/4, about 128 BPM (from ChordWiki and a MIDI transcription, not your chart), with a funky \"push\": many chords land an 8th note before the beat. Almost every phrase starts on IV (B) instead of home (G♭), which keeps the song floating, and the colour comes from 6, maj7 and m7 chords plus a crunchy III7(♯9).",
  checked:"From the chord chart you shared. Intro, main riff, chorus and interlude follow its bars; chords it pushes an 8th note early are placed on the beat. The verse comes from the lyric sheet, which has no bar lines, so its chords are in order but each is set to 2 beats — adjust by ear. No-chord (NC) breaks are left out.",
  parts:[
   {name:"Intro (piano riff)",bars:2,note:"IV6 – III7(♯9) – VIm7 – Vm7 – I, played twice. A version of the 丸サ進行 (\"Marunouchi Sadistic\" / \"Just the Two of Us\" progression). D♭m7 (Vm7) is borrowed from G♭ minor, so it shows as a custom chord.",
    p:[D(3,5,2),D(2,3,2),D(5,1,2),C(1,"m7",1),D(0,0,1)]},
   {name:"Main riff (whole band)",bars:4,note:"IV6 – V(add11) | VIm7 – IIIm, twice; the second time ends on III7(♯9), which pulls straight back to the start. A later pass ends on E♭m9 instead. The chart writes D♭(11), which in Japanese chord charts means D♭ with an added 11th — the app calls it D♭add11.",
    p:[D(3,5,2),D(4,4,2),D(5,1,2),D(2,0,2),D(3,5,2),D(4,4,2),D(5,1,2),D(2,3,2)]},
   {name:"Verse",note:"Mostly the 王道進行 (Royal Road) IVmaj7 – V – IIIm7 – VIm. Fm7 – B♭7 is a ii–V that leads into E♭m (VIm), and G♭7 (I7) pulls toward B (IV). The section ends IIm7 – IIIm7 | IV – V.",
    p:[D(3,1,2),D(4,0,2),D(2,1,2),D(5,0,2),C(5,"m7",2),D(2,2,2),D(5,0,2),C(6,"7",2),D(3,1,2),D(1,1,2),D(2,1,2),D(4,0,2),
       D(3,1,2),D(4,0,2),D(5,0,2),C(5,"m7",2),D(3,1,2),D(4,0,2),D(2,1,2),D(1,1,2),D(2,1,2),D(3,0,2),D(4,0,2)]},
   {name:"Chorus",bars:4,note:"IV6 – IIIm7 – IIm7 – Imaj7, one bar each: the bass walks down B – B♭ – A♭ – G♭ and only lands on home (I) at the very end.",
    p:[D(3,5),D(2,1),D(1,1),D(0,1)]},
   {name:"Interlude",bars:8,note:"IVmaj7 – V – VIm7 – I/III, then IIm7 – IIIm7 – IVmaj7 – V, one bar each: two climbing runs, the second walking back up to IV – V. The chart's G♭/B♭ (G♭ with B♭ in the bass) plays as plain G♭.",
    p:[D(3,1),D(4,0),D(5,1),D(0,0),D(1,1),D(2,1),D(3,1),D(4,0)]}
  ]},
 {n:"Seishun Complex",jp:"青春コンプレックス",artist:"結束バンド (Kessoku Band)",key:"F",bpm:190,
  d:"The ♭VIIm7 is borrowed, so it shows as a custom chord. The chart writes A7(♭13); the app plays a plain A7.",
  checked:"Checked against the published chart (key F, BPM 190).",
  parts:[{name:"Intro",note:"Imaj7 – ♭VIIm7 – IVmaj7 – III7 – VIm9 – VIm7 (Fmaj7 – E♭m7 – B♭maj7 – A7 – Dm9 – Dm7).",p:[D(0,1),C(3,"m7"),D(3,1),D(2,2),D(5,3),D(5,1)]}]},
 {n:"Guitar, Solitude, and a Blue Planet",jp:"ギターと孤独と蒼い惑星",artist:"結束バンド (Kessoku Band)",key:"A",bpm:193,
  d:"",
  checked:"Key (A, BPM 193) and chord set checked against the published chart. The exact order comes from an earlier U-FRET reading and was not re-checked.",
  parts:[{name:"Intro/Verse",note:"VIm – V – I – V – IV – V – VIm (F♯m – E – A – E – D – E – F♯m).",p:[D(5,0),D(4,0),D(0,0),D(4,0),D(3,0),D(4,0),D(5,0)]}]},
 {n:"Small Sea",jp:"小さな海",artist:"結束バンド (Kessoku Band)",key:"C",bpm:94,
  d:"The chart's G/B has B in the bass; the app plays a plain G.",
  checked:"Checked against the published chart (key C, BPM 94).",
  parts:[{name:"Verse opening",note:"I – V – IVadd9 – I (C – G/B – Fadd9 – C), repeating.",p:[D(0,0),D(4,0),D(3,2),D(0,0)]}]},
 {n:"A Rolling Stone, Morning Falls on You",jp:"転がる岩、君に朝が降る",artist:"結束バンド (Kessoku Band)",key:"D",
  d:"",
  checked:"Key checked against the published chart (cover in D). Chords come from an earlier U-FRET reading and were not re-checked.",
  parts:[{name:"Verse",note:"I – VIm – IV – I / I – VIm – IV – V (D – Bm – G – D / D – Bm – G – A).",p:[D(0,0),D(5,0),D(3,0),D(0,0),D(0,0),D(5,0),D(3,0),D(4,0)]}]},
 {n:"milky way",jp:"milky way",artist:"結束バンド (Kessoku Band)",key:"G",
  d:"",
  checked:"Not re-checked: comes from an earlier U-FRET reading; I could not find this chart again to confirm it.",
  parts:[{name:"Verse",note:"I – V – I – IIm7, then VIm – V – IVmaj7 – I.",p:[D(0,0),D(4,0),D(0,0),D(1,1),D(5,0),D(4,0),D(3,1),D(0,0)]}]},
 {n:"That Band",jp:"あのバンド",artist:"結束バンド (Kessoku Band)",key:"C",
  d:"",
  checked:"Not re-checked: comes from an earlier U-FRET reading; I could not find this chart again to confirm it.",
  parts:[{name:"Verse/Pre-chorus",note:"VIm7 – IVmaj7 – IIm7 – V, then VIm7 – IVmaj7 – IIIm7 into a borrowed ♭VII (B♭, custom chord).",p:[D(5,1),D(3,1),D(1,1),D(4,0),D(5,1),D(3,1),D(2,1),C(10,"")]}]}
];
SONGS.forEach(s=>{s.p=s.parts.flatMap(pt=>pt.p)});
