{
const $=s=>document.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NCS=[
{n:'의사소통능력',p:'커뮤니케이션',s:['문서이해능력','문서작성능력','경청능력','의사표현능력','기초외국어능력']},
{n:'수리능력',p:'데이터 분석력',s:['기초연산능력','기초통계능력','도표분석능력','도표작성능력']},
{n:'문제해결능력',p:'문제해결력',s:['사고력','문제처리능력']},
{n:'자기개발능력',p:'학습민첩성',s:['자아인식능력','자기관리능력','경력개발능력']},
{n:'자원관리능력',p:'일정·자원 관리',s:['시간관리능력','예산관리능력','물적자원관리능력','인적자원관리능력']},
{n:'대인관계능력',p:'협업·리더십',s:['팀워크능력','리더십능력','갈등관리능력','협상능력','고객서비스능력']},
{n:'정보능력',p:'디지털 활용',s:['컴퓨터활용능력','정보처리능력']},
{n:'기술능력',p:'기술 이해',s:['기술이해능력','기술선택능력','기술적용능력']},
{n:'조직이해능력',p:'비즈니스 이해도',s:['국제감각','조직체제이해능력','경영이해능력','업무이해능력']},
{n:'직업윤리',p:'책임감·윤리',s:['근로윤리','공동체윤리']}];
const BIZ=[
['의사소통능력 › 문서이해·문서작성','보고·문서화 역량, 핵심 정리력'],
['의사소통능력 › 경청·의사표현','커뮤니케이션, 설득력'],
['의사소통능력 › 기초외국어','외국어 커뮤니케이션, 글로벌 협업'],
['수리능력','데이터 분석력, 수치 기반 사고'],
['문제해결능력 › 문제처리·사고력','문제해결력, 데이터 기반 의사결정'],
['자기개발능력','학습민첩성, 성장 마인드'],
['자원관리능력 › 시간관리','일정 관리, 업무 효율화'],
['자원관리능력 › 예산·물적자원관리','비용 관리, 리소스 최적화'],
['자원관리능력 › 인적자원관리','인력 운영, 역할 배분'],
['대인관계능력 › 팀워크·갈등관리','협업, 이해관계자 관리'],
['대인관계능력 › 리더십','리더십, 팀 성과 관리'],
['대인관계능력 › 협상','협상력, 파트너십'],
['대인관계능력 › 고객서비스','고객 중심, 고객 경험 개선'],
['정보능력','디지털 활용 역량, 데이터·툴 활용'],
['기술능력','기술 이해도, 시스템 적용력'],
['조직이해능력 › 업무이해·경영이해','비즈니스 이해도'],
['조직이해능력 › 조직체제이해','조직 이해, 프로세스 이해'],
['조직이해능력 › 국제감각','글로벌 감각'],
['직업윤리 › 근로윤리','책임감, 성실성'],
['직업윤리 › 공동체윤리','컴플라이언스, 윤리 의식'],
['태도 › 적극성·주도성','오너십, 실행력'],
['태도 › 창의성','창의적 문제해결, 아이디어 실행력'],
['태도 › 성과지향','성과 중심, 목표 달성력'],
['태도 › 변화적응','변화 대응력, 유연성']];
const BIZT=`공공(NCS) → 사기업 표현 대응표: 사기업 문장에서는 왼쪽 NCS 용어 대신 오른쪽 표현을 쓴다. 카드의 사실과 맞는 표현만 고르고, 표의 말을 억지로 넣지 않는다.
${BIZ.map(([a,b])=>`- ${a} → ${b}`).join('\n')}`;
const AREAS=['매출·성장','비용·효율','고객','품질·리스크','조직·사람','혁신·개선'];
const FORMS=['시간','비용','건수','비율','규모','최초·순위'];
const ATT=['적극성','창의성','주도성','성과지향','변화적응'];
const FIT=['핵심가치·인재상','미션·비전','청렴·윤리'];
const CON=['단독','주도','참여'];
const est=a=>!!(a&&a.e)&&/\d/.test(a.t||'');
const TYPES=['공공','사기업','기타'],EMPS=['정규직','계약직','인턴','아르바이트','기타'];
const typeL=c=>c.orgType==='기타'?(c.orgEtc||'기타 경험'):(c.orgType||'');
const empL=c=>c.emp==='기타'?(c.empEtc||''):(c.emp||'');
const role=c=>[c.job,empL(c)].filter(Boolean).join(' · ');
const DEFQ=['1분 자기소개를 해 주세요','우리 기관(회사)에 지원한 이유는 무엇인가요','입사 후 이루고 싶은 목표는 무엇인가요','가장 큰 성과를 낸 경험을 말해 주세요','실패했던 경험과 극복 과정을 말해 주세요','갈등을 해결한 경험이 있나요','팀으로 협업해 목표를 이룬 경험을 말해 주세요','문제를 스스로 찾아 개선한 경험이 있나요','어려운 고객이나 민원인을 응대한 경험이 있나요','원칙과 효율 사이에서 고민한 경험이 있나요',
  /* 12/21 추가: 경험·경력으로 답할 수 있는 질문만 (블라인드 채용에 맞지 않는 질문, 지식만 묻는 질문, 기존과 겹치는 질문은 뺌) */
  '성격의 장점과 단점을 말해 주세요','10년 후 자신의 모습은 어떠합니까','우리 기관(회사)의 인재상에 대해 알고 있나요','본인을 채용해야 하는 이유 3가지를 말해 주세요','지원한 직무를 잘 수행하려면 어떤 자질이 필요한가요','다른 직무도 잘할 것 같은데 왜 이 직무를 선택했나요','지원한 직무에 부족한 역량은 무엇인가요','과도한 업무가 주어진다면 어떻게 하겠습니까','부정한 업무 지시를 받는다면 어떻게 하겠습니까','고객(민원인)이 선물을 준다면 어떻게 하겠습니까','입사 3개월 만에 상사 대신 중요한 프로젝트를 맡게 된다면 어떻게 하겠습니까','업무 방식이 본인과 반대인 상사를 만난다면 어떻게 하겠습니까','학창 시절 가장 기억에 남는 경험은 무엇인가요','기억에 남는 봉사활동이 있나요'];
const SAMPLES=[
{title:'민원 응대 매뉴얼 개편으로 처리 시간 단축',org:'OO공단',orgType:'공공',job:'행정',emp:'정규직',period:'2024.03 – 2024.12',
 situation:'같은 유형의 민원도 담당자마다 안내가 달라 재문의가 잦았다.',action:'자주 묻는 민원 40개 유형을 정리해 응대 매뉴얼과 답변 예시를 만들고, 팀 회의에서 공유했다.',result:'민원 1건당 평균 처리 시간이 줄고 재문의가 감소했다.',
 ach:[{a:'고객',f:'시간',t:'민원 1건당 평균 처리 시간 15분 → 9분',e:true},{a:'품질·리스크',f:'건수',t:'월 재문의 30건 → 12건',e:true}],con:'주도',
 comp:[{n:'의사소통능력',s:'문서작성능력',ev:'민원 40개 유형의 답변 예시를 문서로 정리'},{n:'문제해결능력',s:'문제처리능력',ev:'재문의 원인을 안내 편차로 짚고 표준화'},{n:'대인관계능력',s:'고객서비스능력',ev:'민원인 입장에서 안내 문구를 다시 씀'},{n:'조직이해능력',s:'업무이해능력',ev:'팀 공통 업무 흐름을 파악해 매뉴얼에 반영'}],
 att:['주도성','성과지향'],skills:'민원 응대, 행정 문서 작성',fit:[{k:'핵심가치·인재상',t:'고객 중심: 민원인이 한 번에 답을 듣게 함'}],
 pub:'민원 응대 매뉴얼을 표준화해 1건당 처리 시간을 약 40% 줄이며 고객서비스능력과 문서작성능력을 발휘했습니다.',
 pri:'고객 문의 대응 프로세스를 표준화해 처리 시간을 약 40% 단축하고 재문의를 절반 이하로 줄였습니다.',tip:'재문의 감소를 만족도나 비용(인력 시간)으로 바꿔 보면 연봉협상 보고서에서 더 강해져요.'},
{title:'엑셀 자동화로 월간 실적 보고 시간 절감',org:'OO유통',orgType:'사기업',job:'영업지원',emp:'계약직',period:'2025.01 – 2025.06',
 situation:'매달 지점별 실적을 손으로 옮겨 보고서를 만드느라 하루 가까이 걸렸다.',action:'원자료를 붙여 넣으면 표와 그래프가 만들어지는 엑셀 양식을 만들었다.',result:'보고서 작성 시간이 크게 줄고 입력 실수가 사라졌다.',
 ach:[{a:'비용·효율',f:'시간',t:'월간 보고서 작성 6시간 → 1시간',e:true},{a:'품질·리스크',f:'건수',t:'수기 입력 오류 0건 유지',e:false}],con:'단독',
 comp:[{n:'정보능력',s:'컴퓨터활용능력',ev:'함수와 피벗으로 자동 양식 제작'},{n:'수리능력',s:'도표작성능력',ev:'지점별 실적을 그래프로 시각화'},{n:'자원관리능력',s:'시간관리능력',ev:'반복 업무 시간을 줄여 다른 업무에 배분'}],
 att:['창의성','적극성'],skills:'엑셀 자동화, 실적 데이터 정리',fit:[],
 pub:'엑셀 자동화 양식을 만들어 월간 보고 시간을 약 6시간에서 1시간으로 줄이며 컴퓨터활용능력을 발휘했습니다.',
 pri:'보고 자동화로 월 5시간의 반복 업무를 없애고, 데이터 오류 없이 실적 리포트를 제공했습니다.',tip:'절약한 5시간에 무엇을 했는지 한 줄 더하면 성과지향이 또렷해져요.'},
{title:'인턴 기간 사내 행사 참가 신청 절차 정리',org:'OO공사',orgType:'공공',job:'교육 행사 지원',emp:'인턴',period:'2023.07 – 2023.08',
 situation:'사내 교육 행사 신청을 전화와 메일로 따로 받아 명단 관리가 어려웠다.',action:'온라인 신청서와 명단 정리표를 만들고 안내문을 작성했다.',result:'참가자 명단을 한 곳에서 관리하게 되었다.',
 ach:[{a:'조직·사람',f:'규모',t:'참가자 120명 신청 관리',e:true}],con:'참여',
 comp:[{n:'자원관리능력',s:'인적자원관리능력',ev:'참가자 명단과 일정을 한 표로 관리'},{n:'대인관계능력',s:'팀워크능력',ev:'담당 직원과 역할을 나눠 준비'}],
 att:['적극성'],skills:'행사 운영 지원',fit:[{k:'미션·비전',t:'구성원 역량 강화 교육 운영을 지원'}],
 pub:'행사 신청 절차를 온라인으로 정리해 참가자 약 120명의 명단 관리를 도우며 팀워크능력을 발휘했습니다.',
 pri:'행사 신청 프로세스를 온라인으로 전환해 120명 규모 행사의 운영 효율을 높였습니다.',tip:'정리 전후로 명단 확인에 걸린 시간을 떠올려 보면 시간 지표를 더할 수 있어요.'},
{title:'조별 과제에서 역할 갈등을 조율해 기한 안에 제출',org:'',orgType:'기타',orgEtc:'학교 수업·프로젝트',job:'',emp:'',period:'2024.09 – 2024.12',
 situation:'4명이 함께 하는 전공 조별 과제에서 자료 조사만 하고 정리를 미루는 사람이 생겨, 제출 2주 전까지 보고서 절반이 비어 있었다.',action:'조원마다 하고 싶은 일과 가능한 시간을 묻고, 남은 일을 표로 나눠 주 2회 짧게 진행 상황을 공유했다. 말없이 빠지던 조원과는 따로 이야기해 발표 자료를 맡겼다.',result:'기한 안에 보고서와 발표를 모두 냈고, 조원 모두가 자기 몫을 마쳤다.',
 ach:[{a:'조직·사람',f:'규모',t:'조원 4명 역할 재분배',e:false},{a:'품질·리스크',f:'시간',t:'제출 2주 전 절반 미완성 → 기한 안 제출',e:false}],con:'주도',
 heart:'처음엔 빠지는 조원이 원망스러웠는데, 따로 이야기해 보니 아르바이트 때문에 시간이 안 맞았던 거였다. 그 뒤로는 탓하기 전에 먼저 사정을 묻게 됐다.',
 comp:[{n:'대인관계능력',s:'갈등관리능력',ev:'빠지던 조원과 따로 이야기해 맡을 일을 함께 정함'},{n:'의사소통능력',s:'경청능력',ev:'조원마다 하고 싶은 일과 가능한 시간을 먼저 물음'},{n:'자원관리능력',s:'시간관리능력',ev:'남은 일을 표로 나눠 주 2회 진행 상황 공유'},{n:'직업윤리',s:'근로윤리',ev:'맡은 정리 작업을 기한까지 책임지고 마침'}],
 att:['주도성'],skills:'일정표 작성, 발표 자료 정리',fit:[],
 pub:'조원 4명의 역할을 다시 나누고 주 2회 진행 상황을 공유해, 절반이 비어 있던 보고서를 기한 안에 제출하며 갈등관리능력을 발휘했습니다.',
 pri:'멈춰 있던 팀 과제에서 역할을 다시 나누고 진행 상황을 공유하는 방식을 만들어, 기한 안에 결과물을 냈습니다.',tip:'일한 경험이 없어도 이런 경험이 카드가 돼요. 다시 나눈 뒤 하루에 쓴 시간처럼 기억나는 숫자를 하나 더하면 업적이 또렷해져요.'}];

let cards=[],qs=null,mode='public',store=null,useTab='val',live=false,storeKind='',me=null,myRole='user',saved=[],recF='all';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pName=n=>mode==='private'?(NCS.find(x=>x.n===n)?.p||n):n;
const setStatus=t=>{$('#status').textContent=t};

/* ---------- 저장 ---------- */
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){if(storeKind==='mem'||storeKind==='server')return;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){console.warn('저장 실패',k,e);if(!LS.warned){LS.warned=1;setTimeout(()=>toast('이 브라우저에 저장하지 못했어요. 저장 공간이 꽉 찼을 수 있어요. 중요한 글은 복사해 두세요.'),0)}}}};
function useLocal(msg){
  live=false;
  cards=LS.get('cc-cards',[]);qs=LS.get('cc-qs',null);essays=LS.get('cc-es',[]);kpis=LS.get('cc-kpi',[]);vals=LS.get('cc-val',[]);rss=LS.get('cc-rs',[]);quals=LS.get('cc-pf',[]);
  store={
    put:async c=>{const i=cards.findIndex(x=>x.id===c.id);i<0?cards.push(c):cards[i]=c;LS.set('cc-cards',cards);render()},
    del:async id=>{cards=cards.filter(x=>x.id!==id);LS.set('cc-cards',cards);render()},
    putQs:async l=>{qs=l;LS.set('cc-qs',l);renderUse()},
    putE:async e=>{essays=[e,...essays.filter(x=>x.id!==e.id)];LS.set('cc-es',essays);renderUse()},
    delE:async id=>{essays=essays.filter(x=>x.id!==id);LS.set('cc-es',essays);renderUse()},
    putK:async k=>{kpis=[k,...kpis.filter(x=>x.id!==k.id)];LS.set('cc-kpi',kpis);renderUse()},
    delK:async id=>{kpis=kpis.filter(x=>x.id!==id);LS.set('cc-kpi',kpis);renderUse()},
    putV:async v=>{vals=[v,...vals.filter(x=>x.id!==v.id)];LS.set('cc-val',vals);renderUse()},
    delV:async id=>{vals=vals.filter(x=>x.id!==id);LS.set('cc-val',vals);renderUse()},
    putR:async v=>{rss=[v,...rss.filter(x=>x.id!==v.id)];LS.set('cc-rs',rss);renderUse()},
    delR:async id=>{rss=rss.filter(x=>x.id!==id);LS.set('cc-rs',rss);renderUse()},
    putP:async l=>{quals=l;LS.set('cc-pf',l);renderQuals();renderUse()}
  };
  setStatus(msg||'');render();
}
async function connect(){
  const t=setTimeout(()=>setStatus('저장 공간 연결이 늦어지고 있어요. 잠시 후 다시 열어 주세요.'),10000);
  let db=null,user=null;
  try{if(window.claude&&window.claude.use){[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')])}}catch(e){console.warn('claude.ai 저장소 연결 실패',e)}
  if(!db||!user){clearTimeout(t);useLocal('지금은 이 브라우저에만 임시로 저장돼요. claude.ai에 로그인한 상태로 열면 계정에 저장됩니다.');return}
  try{
    const id=await user.id();
    const base='data/users/'+id+'/lists/';
    const prevQ=new Set();
    store={
      put:c=>db.doc(base+'cards/'+c.id).set(c),
      del:i=>db.doc(base+'cards/'+i).delete(),
      putQs:async l=>{
        for(const q of l){await db.doc(base+'questions/'+q.id).set(q)}
        for(const old of prevQ){if(!l.some(q=>q.id===old))await db.doc(base+'questions/'+old).delete()}
      },
      putE:e=>db.doc(base+'essays/'+e.id).set(e),
      delE:i=>db.doc(base+'essays/'+i).delete(),
      putK:k=>db.doc(base+'kpis/'+k.id).set(k),
      delK:i=>db.doc(base+'kpis/'+i).delete(),
      putV:v=>db.doc(base+'vals/'+v.id).set(v),
      delV:i=>db.doc(base+'vals/'+i).delete(),
      putR:v=>db.doc(base+'resumes/'+v.id).set(v),
      delR:i=>db.doc(base+'resumes/'+i).delete(),
      putP:l=>db.doc(base+'profile/quals').set({id:'quals',items:l})
    };
    db.collection(base+'profile').onSnapshot(s=>{const d=s.docs.find(x=>x.id==='quals'||(x.data()||{}).id==='quals');quals=d&&Array.isArray(d.data().items)?d.data().items:[];renderQuals();renderUse()},()=>{});
    db.collection(base+'resumes').onSnapshot(s=>{rss=s.docs.map(d=>({...d.data(),id:d.data().id||d.id})).sort((a,b)=>(b.at||0)-(a.at||0));renderUse()},()=>{});
    db.collection(base+'vals').onSnapshot(s=>{vals=s.docs.map(d=>({...d.data(),id:d.data().id||d.id})).sort((a,b)=>(b.at||0)-(a.at||0));renderUse()},()=>{});
    db.collection(base+'kpis').onSnapshot(s=>{kpis=s.docs.map(d=>({...d.data(),id:d.data().id||d.id})).sort((a,b)=>(b.at||0)-(a.at||0));renderUse()},()=>{});
    db.collection(base+'essays').onSnapshot(s=>{essays=s.docs.map(d=>({...d.data(),id:d.data().id||d.id})).sort((a,b)=>(b.at||0)-(a.at||0));renderUse()},()=>{});
    db.collection(base+'cards').onSnapshot(s=>{clearTimeout(t);live=true;cards=s.docs.map(d=>({...d.data(),id:d.data().id||d.id}));setStatus('');render()},
      ()=>{clearTimeout(t);useLocal('계정 저장소를 읽지 못해 이 브라우저에 임시로 저장해요.')});
    db.collection(base+'questions').onSnapshot(s=>{
      const l=s.docs.map(d=>({...d.data(),id:d.data().id||d.id})).sort((a,b)=>a.o-b.o);
      prevQ.clear();l.forEach(q=>prevQ.add(q.id));
      if(l.length)qs=l;else if(!(s.metadata&&s.metadata.fromCache))qs=null;
      renderUse()});
  }catch(e){clearTimeout(t);useLocal('계정 저장소에 연결하지 못해 이 브라우저에 임시로 저장해요.')}
}
async function save(c){try{c.updatedAt=Date.now();await store.put(c)}catch(e){setStatus('저장하지 못했어요. 잠시 후 다시 시도해 주세요.')}}

/* ---------- 가입·로그인과 '내 기록' (내 컴퓨터 테스트 서버에서만 켜져요: config의 auth) ----------
   로그인 없이 쓰기: 아무 데도 저장하지 않음(화면을 닫거나 새로고침하면 사라짐)
   로그인하고 쓰기: 서버의 내 기록 파일(data/records/)에 저장. 서버가 로그인한 사람의 파일만 열어 줌 */
/* ---------- 가입·로그인·기록 저장: Supabase (cc-public.js가 있으면) / 없으면 테스트 서버 ----------
   비밀번호는 Supabase가 되돌릴 수 없는 해시로 저장해요. 화면은 공개용 키만 쓰고, 남의 데이터는 Supabase 접근 규칙(RLS)이 막아요.
   아이디는 Supabase 안에서 '아이디@id.career-card.invalid' 모양의 가짜 메일 주소로 바꿔 써요(실제 메일은 받지 않아요). */
const SBC=window.CC_PUBLIC&&window.CC_PUBLIC.supabase&&window.CC_PUBLIC.supabase.url?window.CC_PUBLIC.supabase:null;
const AUTH=!!SBC||!!(window.CC_CONFIG&&window.CC_CONFIG.auth);
const SBK='cc_sb',SBMAIL=u=>u+'@id.career-card.invalid';
let sbS=null,sbRef=null;try{sbS=JSON.parse(localStorage.getItem(SBK)||'null')}catch(e){}
function sbSave(v){sbS=v;try{v?localStorage.setItem(SBK,JSON.stringify(v)):localStorage.removeItem(SBK)}catch(e){console.warn('로그인 정보 저장 실패',e)}}
const ccErr=(code,info)=>Object.assign(new Error(code),{code,info:info||{}});
function sbTake(j){
  const b=j.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'),p=JSON.parse(decodeURIComponent(escape(atob(b))));
  sbSave({access_token:j.access_token,refresh_token:j.refresh_token,expires_at:j.expires_at||p.exp,uid:p.sub});
}
async function sbFetch(path,opt={},auth=true){
  if(auth&&sbS&&Date.now()/1000>sbS.expires_at-60)await(sbRef=sbRef||sbRefresh().finally(()=>{sbRef=null}));
  const h={apikey:SBC.key,'Content-Type':'application/json',...(opt.headers||{})};
  if(auth&&sbS)h.Authorization='Bearer '+sbS.access_token;
  let r;try{r=await fetch(SBC.url+path,{...opt,headers:h})}catch(e){throw ccErr('server')}
  const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null}catch(e){}
  if(!r.ok){
    const m=String(j&&(j.message||j.msg||j.error_description||j.error)||''),c=String(j&&(j.error_code||j.code)||''),cc=(m.match(/cc:(\w+)/)||[])[1];
    throw ccErr(cc||(r.status===429?'rate':c==='user_already_exists'||/already registered/i.test(m)?'taken':c==='invalid_credentials'||/invalid login/i.test(m)?'wrong'
      :c==='weak_password'?'bad_password':r.status===401||c==='PGRST301'||c==='PGRST303'?'login_required':'server'),{status:r.status});
  }
  return j;
}
async function sbRefresh(){
  try{sbTake(await sbFetch('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:sbS.refresh_token})},false))}
  catch(e){sbSave(null);throw ccErr('login_required')}
}
const sbRpc=(fn,args)=>sbFetch('/rest/v1/rpc/'+fn,{method:'POST',body:JSON.stringify(args||{})});
const USER_RE=/^[a-z0-9]{4,20}$/;
const RSV_P=['admin','manager','operator','official','system','support','staff','master','moderator','careercard','unknown','anonymous'],
  RSV_X=['root','owner','sysop','help','service','guest','null','user','team','mod','adm','admn','adm1n','admln','gm'];
function reservedName(n){const b=n.replace(/[0134578]/g,c=>'oieastb'['0134578'.indexOf(c)]);return RSV_P.some(p=>n.includes(p)||b.includes(p))||RSV_X.includes(n)||RSV_X.includes(b)}
const BE={
  async auth(mode,u,pw){
    if(!SBC)return api('/auth/'+mode,{method:'POST',body:JSON.stringify({username:u,password:pw})});
    if(mode==='signup'){if(!USER_RE.test(u))throw ccErr('bad_username');if(reservedName(u))throw ccErr('reserved');if(pw.length<8)throw ccErr('bad_password')}
    const j=await sbFetch(mode==='signup'?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:SBMAIL(u),password:pw})},false);
    if(!j||!j.access_token)throw ccErr('server');
    sbTake(j);const me=await BE.me();if(!me.user)throw ccErr('server');return me;
  },
  async me(){
    if(!SBC)return api('/auth/me');
    if(!sbS)return{user:null};
    const r=await sbFetch('/rest/v1/profiles?select=username,role');return r&&r[0]?{user:r[0].username,role:r[0].role}:{user:null};
  },
  async logout(){if(!SBC)return api('/auth/logout',{method:'POST'});try{if(sbS)await sbFetch('/auth/v1/logout',{method:'POST'})}finally{sbSave(null)}},
  async records(){
    if(!SBC)return(await api('/api/records')).records;
    return(await sbFetch('/rest/v1/records?select=kind,rid,title,body')).map(x=>({kind:x.kind,id:x.rid,title:x.title,body:x.body}));
  },
  putRecord(kind,id,title,body){
    if(!SBC)return api('/api/records',{method:'PUT',body:JSON.stringify({kind,id,title,body})});
    if(!sbS)return Promise.reject(ccErr('login_required'));
    return sbFetch('/rest/v1/records?on_conflict=user_id,kind,rid',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},
      body:JSON.stringify({user_id:sbS.uid,kind,rid:String(id),title:String(title||'').slice(0,300),body,updated_at:new Date().toISOString()})});
  },
  delRecord(kind,id){
    if(!SBC)return api('/api/records?kind='+encodeURIComponent(kind)+'&id='+encodeURIComponent(id),{method:'DELETE'});
    return sbFetch('/rest/v1/records?kind=eq.'+encodeURIComponent(kind)+'&rid=eq.'+encodeURIComponent(id),{method:'DELETE',headers:{Prefer:'return=minimal'}});
  },
  async service(){
    if(!SBC)return api('/api/service');
    const o={};(await sbFetch('/rest/v1/service_data?select=section,items')).forEach(r=>{o[r.section]=r.items});return o;
  },
  event(result,why){
    if(!SBC)return fetch('/api/event',{method:'POST',headers:{'Content-Type':'application/json','X-CC':'1'},body:JSON.stringify({result,why})});
    return sbFetch('/rest/v1/rc_events',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({result,why})});
  },
  async admUsers(){return SBC?await sbRpc('admin_users'):(await api('/admin/users')).users},
  admStats(){return SBC?sbRpc('admin_stats'):api('/admin/stats')},
  async admLog(){return SBC?await sbFetch('/rest/v1/admin_log?select=at,admin,action,target&order=id.desc&limit=500'):(await api('/admin/log')).log},
  async admActivity(u){return SBC?{user:{username:u},activity:await sbRpc('admin_activity',{p_username:u})}:api('/admin/activity?user='+encodeURIComponent(u))},
  admSaveService(section,items,note){return SBC?sbRpc('admin_save_service',{p_section:section,p_items:items,p_note:note||''}):api('/admin/service',{method:'PUT',body:JSON.stringify({section,items,note})})},
  admDeleteUser(u){return SBC?sbRpc('admin_delete_user',{p_username:u}):api('/admin/delete-user',{method:'POST',body:JSON.stringify({username:u})})}
};
async function api(path,opt={}){
  const r=await fetch(path,{credentials:'same-origin',...opt,headers:{'Content-Type':'application/json','X-CC':'1'}});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(j.error||'server'),{code:j.error||'server',info:j});
  return j;
}
function makeStore(save,drop){
  const S=async(...a)=>{if(!save)return;try{await save(...a)}catch(e){setStatus(e.code==='login_required'?'로그인이 끝났어요. 다시 로그인해 주세요.':'서버에 저장하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.')}};
  const D=async(...a)=>{if(!drop)return;try{await drop(...a)}catch(e){setStatus('서버에서 지우지 못했어요. 잠시 후 다시 시도해 주세요.')}};
  const up=(arr,x)=>[x,...arr.filter(y=>y.id!==x.id)];
  const rr=()=>{renderUse();renderRecords()};
  return{
    put:async c=>{const i=cards.findIndex(x=>x.id===c.id);i<0?cards.push(c):cards[i]=c;render();renderRecords();await S('card',c.id,c.title||'경험 카드',c)},
    del:async id=>{cards=cards.filter(x=>x.id!==id);render();renderRecords();await D('card',id)},
    putQs:async l=>{const old=qs||[];qs=l;rr();for(const q of l)await S('interview',q.id,q.t||'면접 질문',q);for(const q of old)if(!l.some(x=>x.id===q.id))await D('interview',q.id)},
    putE:async e=>{essays=up(essays,e);rr();await S('essay',e.id,clip(e.q,40),e)},
    delE:async id=>{essays=essays.filter(x=>x.id!==id);rr();await D('essay',id)},
    putK:async k=>{kpis=up(kpis,k);rr();await S('report',k.id,k.per||'성과 보고서',k)},
    delK:async id=>{kpis=kpis.filter(x=>x.id!==id);rr();await D('report',id)},
    putV:async v=>{vals=up(vals,v);rr();await S('apply',v.id,[v.org,v.job].filter(Boolean).join(' · ')||'지원 준비',v)},
    delV:async id=>{vals=vals.filter(x=>x.id!==id);rr();await D('apply',id)},
    putR:async v=>{rss=up(rss,v);rr();await S('resume',v.id,'이력서',v)},
    delR:async id=>{rss=rss.filter(x=>x.id!==id);rr();await D('resume',id)},
    putP:async l=>{quals=l;renderQuals();rr();await S('quals','quals','자격·어학·교육',{items:l})},
    putS:async x=>{saved=up(saved,x);renderRc();renderRecords();await S('saved_q',x.id,x.q,x)},
    delS:async id=>{saved=saved.filter(x=>x.id!==id);renderRc();renderRecords();await D('saved_q',id)}
  };
}
function clearAll(){cards=[];qs=null;essays=[];kpis=[];vals=[];rss=[];quals=[];saved=[];esSel=null;vaSel=null;kpSel=null;useSel=null}
function useMem(){
  storeKind='mem';me=null;myRole='user';live=false;clearAll();store=makeStore();
  setStatus('로그인 없이 쓰는 중이에요. 기록은 어디에도 남지 않고, 새로고침하거나 창을 닫으면 사라져요.');
  renderWho();render();route();
}
async function useServer(user,role){
  const records=await BE.records();
  clearAll();const by=k=>records.filter(x=>x.kind===k).map(x=>x.body);const at=(a,b)=>(b.at||0)-(a.at||0);
  cards=by('card');essays=by('essay').sort(at);vals=by('apply').sort(at);kpis=by('report').sort(at);rss=by('resume').sort(at);saved=by('saved_q').sort(at);
  const iq=by('interview').sort((a,b)=>(a.o||0)-(b.o||0));qs=iq.length?iq:null;
  const qd=records.find(x=>x.kind==='quals');quals=qd&&Array.isArray(qd.body.items)?qd.body.items:[];
  store=makeStore(BE.putRecord,BE.delRecord);
  storeKind='server';me=user;myRole=role==='admin'?'admin':'user';live=true;setStatus('');closeGate();renderWho();render();route();
}
function renderWho(){
  const w=$('#who');if(!w)return;$('#navRec').hidden=storeKind!=='server';$('#navAdm').hidden=!(storeKind==='server'&&myRole==='admin');
  w.innerHTML=storeKind==='server'?`<span><b>${esc(me)}</b>님${myRole==='admin'?' (관리자)':''}</span><button type="button" class="btn sm" data-logout>로그아웃</button>`
    :storeKind==='mem'&&AUTH?`<button type="button" class="btn sm" data-gateopen>로그인하기</button>`:'';
}
let gateStep='choose',gateMode='login';
function gateInert(on){['header.top','main','#status'].forEach(q=>{const el=$(q);if(el)el.inert=on})}
function openGate(step){gateStep=step||'choose';$('#gate').hidden=false;gateInert(true);renderGate()}
function closeGate(){$('#gate').hidden=true;gateInert(false);$('#gateBox').innerHTML=''}
function renderGate(){
  const b=$('#gateBox');
  if(gateStep==='choose'){b.innerHTML=`<h2 id="gateT">어떻게 쓸까요?</h2><p>언제든 위쪽 메뉴에서 바꿀 수 있어요.</p>
    <div class="gatech"><button type="button" class="gopt" data-gate="guest"><img src="img/tap.png" alt=""><b>로그인 없이 쓰기</b><span>바로 시작해요. 기록은 남지 않고, 새로고침하면 사라져요.</span></button>
    <button type="button" class="gopt" data-gate="login"><img src="img/private.png" alt=""><b>로그인하고 쓰기</b><span>만든 카드와 결과가 '내 기록'에 남아 다시 보고 지울 수 있어요. 나만 볼 수 있어요.</span></button></div>`;
    setTimeout(()=>{const x=$('.gopt');x&&x.focus()},0);return}
  const su=gateMode==='signup';
  b.innerHTML=`<h2 id="gateT">${su?'가입하기':'로그인하기'}</h2><p>${su?'아이디와 비밀번호만 받아요. 이름·이메일은 받지 않아요.':'가입한 아이디와 비밀번호를 넣어 주세요.'}</p>
    <form class="gform" id="gateForm" novalidate>
      <label>아이디<input id="gId" autocomplete="username" maxlength="20" placeholder="영문 소문자·숫자 4~20자" required></label>
      <label>비밀번호<input id="gPw" type="password" autocomplete="${su?'new-password':'current-password'}" maxlength="200" placeholder="${su?'8자 이상':''}" required></label>
      <p class="err" id="gErr" role="alert"></p>
      <button class="btn" type="submit">${su?'가입하고 시작하기':'로그인'}</button>
      <div class="row"><button type="button" class="btn plain sm" data-gate="${su?'login':'signup'}">${su?'이미 가입했어요 · 로그인':'처음이에요 · 가입하기'}</button><button type="button" class="btn plain sm" data-gate="back">뒤로</button></div>
      <p class="note">로그인 없이 쓴 내용은 옮겨지지 않아요.</p>
    </form>`;
  setTimeout(()=>{const x=$('#gId');x&&x.focus()},0);
}
const GERR={bad_username:'아이디는 영문 소문자와 숫자로 4~20자예요.',bad_password:'비밀번호는 8자 이상이에요.',taken:'이미 쓰고 있는 아이디예요. 다른 아이디를 골라 주세요.',reserved:'관리자나 운영자로 오해할 수 있는 아이디(admin, manager, system 등)는 쓸 수 없어요. 다른 아이디를 골라 주세요.'};
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-admn]')){const s=e.target.form.querySelector('[name=s]'),k=NCS.find(v=>v.n===e.target.value);if(s&&k)s.innerHTML=k.s.map(v=>`<option>${v}</option>`).join('')}});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='gateForm')return;e.preventDefault();
  const id=$('#gId').value.trim().toLowerCase(),pw=$('#gPw').value,er=$('#gErr');er.textContent='';
  const btn=e.target.querySelector('[type=submit]');btn.disabled=true;
  try{const j=await BE.auth(gateMode,id,pw);await useServer(j.user,j.role)}
  catch(x){er.textContent=x.code==='wrong'?`아이디 또는 비밀번호가 맞지 않아요.${x.info&&x.info.left<3?` ${x.info.left}번 더 틀리면 1분 기다려야 해요.`:''}`
    :x.code==='locked'?`여러 번 틀려서 잠시 막아 두었어요. ${x.info.wait}초 뒤에 다시 시도해 주세요.`:x.code==='rate'?'시도가 너무 많아요. 잠시 뒤에 다시 해 주세요.':GERR[x.code]||'서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.';btn.disabled=false}
});
/* 내 기록: 지금 들고 있는 기록을 최근 순으로 모아 보여 주고, 열어 보고, 지운다 */
const RECK=[['all','전체'],['card','카드'],['essay','자소서'],['interview','면접'],['apply','지원 준비'],['report','보고서'],['saved_q','찜한 질문']];
function recItems(){
  const l=[];const t=v=>v||0;
  cards.forEach(c=>l.push({kind:'card',id:c.id,title:c.title||'경험 카드',at:t(c.updatedAt||c.createdAt)}));
  essays.forEach(e=>l.push({kind:'essay',id:e.id,title:clip(e.q,50),at:t(e.at)}));
  (qs||[]).filter(q=>q.prep).forEach(q=>l.push({kind:'interview',id:q.id,title:q.t,at:t(q.prep.at)}));
  vals.forEach(v=>l.push({kind:'apply',id:v.id,title:[v.org,v.job].filter(Boolean).join(' · ')||'지원 준비',at:t(v.at)}));
  kpis.forEach(k=>l.push({kind:'report',id:k.id,title:k.per?k.per+' 성과 보고서':'성과 보고서',at:t(k.at)}));
  saved.forEach(x=>l.push({kind:'saved_q',id:x.id,title:x.q,at:t(x.at)}));
  return l.sort((a,b)=>b.at-a.at);
}
const recWhen=t=>t?new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
function recDetail(x){
  const T=(l,v)=>v?`<p class="lbl">${l}</p><div class="txt">${esc(v)}</div>`:'';
  if(x.kind==='card'){const c=cards.find(y=>y.id===x.id)||{};return T('상황',c.situation||c.s)+T('행동',c.action||c.a)+T('결과',c.result||c.r)+`<div class="row"><button type="button" class="btn plain sm" data-open="${esc(x.id)}">카드 보기</button>`}
  if(x.kind==='essay'){const e=essays.find(y=>y.id===x.id);return T('문항',e.q)+T('자소서 초안',e.r&&e.r.answer)+`<div class="row"><button type="button" class="btn plain sm" data-recopen="essay:${esc(x.id)}">활용하기에서 열기</button>`}
  if(x.kind==='interview'){const q=qs.find(y=>y.id===x.id);return T('질문',q.t)+T('짧은 답변',q.prep&&q.prep.answer)+`<div class="row"><button type="button" class="btn plain sm" data-recopen="interview:${esc(x.id)}">활용하기에서 열기</button>`}
  if(x.kind==='apply'){const v=vals.find(y=>y.id===x.id);return T('붙여 넣은 공고·핵심가치',clip(v.txt,300))+`<div class="row"><button type="button" class="btn plain sm" data-recopen="apply:${esc(x.id)}">활용하기에서 열기</button>`}
  if(x.kind==='report'){const k=kpis.find(y=>y.id===x.id);return T('기간',k.per)+T('넣은 목표·성과',clip(k.goals,300))+`<div class="row"><button type="button" class="btn plain sm" data-recopen="report:${esc(x.id)}">활용하기에서 열기</button>`}
  const s=saved.find(y=>y.id===x.id);return T('찜한 질문',s.q)+T('고른 상황 · 활동',[s.sit,...(s.acts||[])].filter(Boolean).join(' · '))+`<div class="row"><a class="btn plain sm" href="#interview" data-rcopen>도우미에서 다시 보기</a>`;
}
function renderRecords(){
  const el=$('#recBody');if(!el)return;
  if(storeKind!=='server'){el.innerHTML='';return}
  const all=recItems(),l=all.filter(x=>recF==='all'||x.kind===recF),K=Object.fromEntries(RECK);
  el.innerHTML=`<div class="seg" role="group" aria-label="기록 종류" style="flex-wrap:wrap">${RECK.map(([k,n])=>`<button type="button" data-recf="${k}" aria-pressed="${recF===k}">${n}${k==='all'?` ${all.length}`:''}</button>`).join('')}</div>
    ${l.length?`<ul class="reclist">${l.map(x=>`<li><details><summary><span class="badge sm2">${K[x.kind]}</span><b>${esc(x.title)}</b><span class="when">${recWhen(x.at)}</span></summary>
      <div class="recbody">${recDetail(x)}<button type="button" class="btn plain sm" data-recdel="${x.kind}:${esc(x.id)}">지우기</button></div></div></details></li>`).join('')}</ul>`
      :`<div class="empty" style="margin-top:16px"><img class="emptyimg" src="img/empty-box.png" alt="" width="96" height="96"><div><h2>아직 남긴 기록이 없어요</h2><p>AI 인터뷰로 카드를 만들거나, 도우미에서 질문을 찜해 보세요.</p></div></div>`}`;
}
async function recDel(kind,id){
  if(!confirm('이 기록을 지울까요? 서버에서 지워져 되돌릴 수 없어요.'))return;
  if(kind==='card')await store.del(id);else if(kind==='essay')await store.delE(id);else if(kind==='apply')await store.delV(id);
  else if(kind==='report')await store.delK(id);else if(kind==='saved_q')await store.delS(id);
  else if(kind==='interview')await store.putQs(qs.map(q=>{if(q.id!==id)return q;const {prep,...rest}=q;return rest}));
  renderRecords();
}
function recOpen(kind,id){
  if(kind==='essay'){useTab='essay';esSel=id}else if(kind==='interview'){useTab='iv';useSel=id}else if(kind==='apply'){useTab='val';vaSel=id}else if(kind==='report'){useTab='kpi';kpSel=id}
  location.hash='#use';renderUse();
}

/* ---------- 관리자 (테스트 서버에서 관리자 계정으로 로그인했을 때만) ----------
   메뉴는 화면에서 숨기지만, 진짜 확인은 서버가 /admin/ 요청마다 다시 해요. 비밀번호와 기록 내용은 서버가 보내지 않아요 */
let admTab='users',admLoaded=false,adm={},admEdit=null,admSec='questions';
const KN={card:'카드',essay:'자소서',interview:'면접',apply:'지원 준비',report:'보고서',resume:'이력서',saved_q:'찜',quals:'자격'};
const dt=t=>{if(!t)return'—';const d=new Date(t);return isNaN(d)?String(t).slice(0,16):d.toLocaleString('sv-SE').slice(0,16)};   // 한국 시간으로
async function admLoad(){
  admLoaded=true;const el=$('#admBody');if(el&&!el.innerHTML)el.innerHTML='<p class="note">불러오는 중이에요…</p>';
  try{
    if(admTab==='users')adm.users=await BE.admUsers();
    if(admTab==='stats')adm.stats=await BE.admStats();
    if(admTab==='log')adm.log=await BE.admLog();
    adm.err='';
  }catch(e){adm.err=e.code==='admin_only'?'관리자만 볼 수 있어요. 서버가 관리자가 아니라고 답했어요.':'서버에서 불러오지 못했어요.'}
  renderAdmin();
}
function svcItems(sec){return sec==='questions'?RCQ.map(q=>({...q})):Object.entries(HELP).flatMap(([tab,l])=>l.map(([q,a,label,href,flag])=>({tab,q,a,label:label||'',href:href||'',flag:flag||''})))}
function applyService(svc){
  if(Array.isArray(svc.questions)&&svc.questions.length)RCQ.splice(0,RCQ.length,...svc.questions);
  if(Array.isArray(svc.help)&&svc.help.length){Object.keys(HELP).forEach(k=>HELP[k]=[]);svc.help.forEach(h=>{(HELP[h.tab]=HELP[h.tab]||[]).push([h.q,h.a,h.label||'',h.href||'',h.flag||''])});
    $$('.helpbtn,.helpbox').forEach(x=>x.remove());setupHelp()}
  if(typeof renderRc==='function')renderRc();
}
async function loadService(){try{applyService(await BE.service())}catch(e){console.warn('서비스 설정을 불러오지 못함',e)}}
const HT={home:'홈',interview:'AI 인터뷰',cards:'카드 보관함',use:'활용하기',records:'내 기록'};
function renderAdmin(){
  const el=$('#admBody');if(!el)return;
  const tabs=[['users','회원'],['stats','전체 통계'],['service','서비스 데이터'],['log','관리자 작업 기록']];
  let h=`<div class="seg" role="group" aria-label="관리자 메뉴" style="flex-wrap:wrap">${tabs.map(([k,n])=>`<button type="button" data-admtab="${k}" aria-pressed="${admTab===k}">${n}</button>`).join('')}</div>`;
  if(adm.err)h+=`<p class="status" style="margin-top:12px">${esc(adm.err)}</p>`;
  if(admTab==='users'&&adm.users){
    h+=`<p class="note2">기록은 종류별 개수와 날짜만 보여요. 비밀번호와 기록 내용은 관리자에게도 보내지 않아요.</p><div class="tw"><table><thead><tr><th>아이디</th><th>구분</th><th>가입</th><th>마지막 로그인</th><th>기록</th><th></th></tr></thead><tbody>
      ${adm.users.map(u=>`<tr><td><b>${esc(u.username)}</b>${u.locked?' <span class="badge sm2 wb">잠김</span>':''}</td><td>${u.role==='admin'?'관리자':'일반'}</td><td>${dt(u.created_at)}</td><td>${dt(u.last_login)}</td>
        <td>${u.total} <span class="note">${Object.entries(u.counts||{}).map(([k,n])=>`${KN[k]||k} ${n}`).join(' · ')}</span></td>
        <td><div class="row" style="gap:4px"><button type="button" class="btn plain sm" data-admact="${esc(u.username)}">이용 기록</button>${u.locked?`<button type="button" class="btn plain sm" data-admunlock="${esc(u.username)}">잠금 풀기</button>`:''}${u.role!=='admin'?`<button type="button" class="btn plain sm" data-admdel="${esc(u.username)}">계정 지우기</button>`:''}</div></td></tr>`).join('')}</tbody></table></div>`;
    if(adm.act){const a=adm.act;h+=`<div class="ed"><div class="row spread"><b>${esc(a.user.username)}님의 이용 기록</b><button type="button" class="btn plain sm" data-admactclose>닫기</button></div>
      <p class="note2">종류와 날짜만 보여요. 무엇을 썼는지는 본인만 볼 수 있어요.</p>
      ${a.activity.length?`<div class="tw"><table><thead><tr><th>종류</th><th>처음 만든 때</th><th>마지막으로 고친 때</th></tr></thead><tbody>${a.activity.map(x=>`<tr><td>${KN[x.kind]||x.kind}</td><td>${dt(x.created_at)}</td><td>${dt(x.updated_at)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">아직 기록이 없어요.</p>'}</div>`}
  }
  if(admTab==='stats'&&adm.stats){const t=adm.stats,ev=t.events&&t.events.rc||{},evs=Object.entries(ev).sort((a,b)=>b[1]-a[1]);
    const RW={done:'AI가 고름',rule:'규칙 추천으로 바뀜'},WH={timeout:'답이 늦음',empty:'고를 질문 없음',noagent:'테스트 AI 연결 안 됨',server:'서버 연결 실패',noprompt:'지시 파일 없음',error:'기타'};
    h+=`<div class="kpis"><div><b>${t.users}</b><span>가입자 (관리자 ${t.admins})</span></div><div><b>${t.active}</b><span>기록을 남긴 회원</span></div><div><b>${t.kinds.card||0}</b><span>경험 카드</span></div><div><b>${t.kinds.saved_q||0}</b><span>찜한 질문</span></div></div>
    <div class="grid2" style="gap:16px">
      <div class="panel"><h3>종류별 기록 수</h3><ul class="plain">${Object.entries(t.kinds).map(([k,n])=>`<li>${KN[k]||k} <b>${n}</b></li>`).join('')||'<li class="note">아직 없어요</li>'}</ul></div>
      <div class="panel"><h3>날짜별 가입</h3><ul class="plain">${t.signups.map(([d,n])=>`<li>${d} <b>${n}명</b></li>`).join('')||'<li class="note">아직 없어요</li>'}</ul></div>
      <div class="panel"><h3>많이 찜한 질문</h3><ol>${t.top_saved.map(([id,n])=>{const q=RCQ.find(x=>x.id===id);return `<li>${esc(q?q.q:id)} <b>${n}</b></li>`}).join('')||'<li class="note">아직 없어요</li>'}</ol></div>
      <div class="panel"><h3>찜할 때 고른 활동</h3><ol>${t.top_acts.map(([a,n])=>`<li>${esc(a)} <b>${n}</b></li>`).join('')||'<li class="note">아직 없어요</li>'}</ol></div>
      <div class="panel"><h3>AI 추천 결과</h3><ul class="plain">${evs.map(([k,n])=>{const [r,w]=k.split(':');return `<li>${RW[r]||r}${w?` · ${WH[w]||w}`:''} <b>${n}</b></li>`}).join('')||'<li class="note">아직 없어요</li>'}</ul></div>
    </div><p class="note2">모두 합친 숫자예요. 누가 무엇을 찜했는지는 보이지 않아요.</p>`}
  if(admTab==='service'){
    const items=svcItems(admSec);
    h+=`<div class="row" style="margin-top:12px;gap:8px"><div class="seg" role="group" aria-label="서비스 데이터 종류"><button type="button" data-admsec="questions" aria-pressed="${admSec==='questions'}">경험 떠올리기 질문 ${RCQ.length}</button><button type="button" data-admsec="help" aria-pressed="${admSec==='help'}">화면별 도움말 ${items.length&&admSec==='help'?items.length:svcItems('help').length}</button></div>
      <button type="button" class="btn sm" data-admnew>+ 새로 추가</button></div><p class="note2">추가·수정·삭제는 한 번 더 확인한 뒤 서버에 저장돼요. 고치기 전 판은 서버에 남아요.</p>`;
    if(admEdit)h+=admEditHTML();
    h+=admSec==='questions'?`<div class="tw"><table><thead><tr><th>ID</th><th>상황 · 활동</th><th>역량</th><th>질문</th><th></th></tr></thead><tbody>${items.map((q,i)=>`<tr><td>${esc(q.id)}</td><td>${esc(q.sit.join(', '))}<br><span class="note">${esc(q.act)}</span></td><td>${esc(q.n)}${q.chk?'<br><span class="badge sm2 rcchk">확인 필요</span>':''}</td><td>${esc(q.q)}</td>
      <td><div class="row" style="gap:4px"><button type="button" class="btn plain sm" data-admedit="${i}">고치기</button><button type="button" class="btn plain sm" data-admrm="${i}">삭제</button></div></td></tr>`).join('')}</tbody></table></div>`
      :`<div class="tw"><table><thead><tr><th>화면</th><th>질문</th><th>답</th><th></th></tr></thead><tbody>${items.map((x,i)=>`<tr><td>${HT[x.tab]}</td><td><b>${esc(x.q)}</b></td><td>${esc(clip(x.a,80))}</td>
      <td><div class="row" style="gap:4px"><button type="button" class="btn plain sm" data-admedit="${i}">고치기</button><button type="button" class="btn plain sm" data-admrm="${i}">삭제</button></div></td></tr>`).join('')}</tbody></table></div>`;
  }
  if(admTab==='log'&&adm.log)h+=adm.log.length?`<div class="tw" style="margin-top:12px"><table><thead><tr><th>때</th><th>관리자</th><th>한 일</th><th>대상</th></tr></thead><tbody>${adm.log.map(x=>`<tr><td>${dt(x.at)}</td><td>${esc(x.admin)}</td><td>${esc(x.action)}</td><td>${esc(x.target)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note" style="margin-top:12px">아직 기록이 없어요.</p>';
  el.innerHTML=h;
}
const ALLACT=()=>[...new Set(Object.values(RCA).flat())];
function admEditHTML(){
  const x=admEdit.item,nw=admEdit.i<0;
  if(admSec==='questions'){const subs=(NCS.find(v=>v.n===x.n)||NCS[0]).s;
    return `<form class="ed" id="admForm"><b>${nw?'새 질문 추가':'질문 고치기 · '+esc(x.id)}</b>
      <div class="row">${['학생·첫 취업','재직 중','경력 있는 구직'].map(v=>`<label><input type="checkbox" name="sit" value="${v}"${x.sit.includes(v)?' checked':''}>${v}</label>`).join('')}</div>
      <div class="f2"><label>활동<select name="act">${ALLACT().map(v=>`<option${v===x.act?' selected':''}>${esc(v)}</option>`).join('')}</select></label>
      <label>역량<select name="n" data-admn>${NCS.map(v=>`<option${v.n===x.n?' selected':''}>${v.n}</option>`).join('')}</select></label></div>
      <label>세부 요소<select name="s">${subs.map(v=>`<option${v===x.s?' selected':''}>${v}</option>`).join('')}</select></label>
      <label>질문<textarea name="q" rows="2" required>${esc(x.q)}</textarea></label>
      <label>예 (괄호 안 작은 글씨)<input name="ex" value="${esc(x.ex||'')}"></label>
      <label>떠올릴 단서<textarea name="hint" rows="2">${esc(x.hint||'')}</textarea></label>
      <label>태그 (쉼표로 나눠요)<input name="tags" value="${esc((x.tags||[]).join(', '))}"></label>
      <div class="row"><label><input type="checkbox" name="num"${x.num?' checked':''}>숫자를 떠올리게 하는 질문</label><label><input type="checkbox" name="start"${x.start?' checked':''}>처음 쓰는 사람도 쉬운 질문</label></div>
      <label>확인 필요 (비우면 표시를 떼요)<input name="chk" value="${esc(x.chk||'')}"></label>
      <div class="row"><button class="btn" type="submit">저장하기</button><button type="button" class="btn plain" data-admcancel>취소</button></div></form>`}
  return `<form class="ed" id="admForm"><b>${nw?'새 도움말 추가':'도움말 고치기'}</b>
    <label>화면<select name="tab">${Object.entries(HT).map(([k,n])=>`<option value="${k}"${k===x.tab?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>질문<input name="q" value="${esc(x.q)}" required></label><label>답<textarea name="a" rows="3" required>${esc(x.a)}</textarea></label>
    <div class="f2"><label>이어 주는 링크 글자 (선택)<input name="label" value="${esc(x.label)}"></label>
    <label>이어 줄 곳<select name="href">${[['','없음'],['#interview','AI 인터뷰'],['#cards','카드 보관함'],['#use','활용하기'],['#home','홈']].map(([v,n])=>`<option value="${v}"${v===x.href?' selected':''}>${n}</option>`).join('')}</select></label></div>
    <div class="row"><label><input type="checkbox" name="flag"${x.flag==='rcopen'?' checked':''}>경험 떠올리기 도우미를 펼쳐서 보여 주기</label></div>
    <div class="row"><button class="btn" type="submit">저장하기</button><button type="button" class="btn plain" data-admcancel>취소</button></div></form>`;
}
const QL={sit:'상황',act:'활동',n:'역량',s:'세부 요소',q:'질문',ex:'예',hint:'떠올릴 단서',tags:'태그',num:'숫자 질문',start:'처음용',chk:'확인 필요',tab:'화면',a:'답',label:'링크 글자',href:'이어 줄 곳',flag:'도우미 펼치기'};
const showV=v=>Array.isArray(v)?v.join(', '):v===true?'예':v===false?'아니요':(v||'(비어 있음)');
async function admSave(items,note){
  try{await BE.admSaveService(admSec,items,note);admEdit=null;await loadService();setStatus('');renderAdmin();return true}
  catch(e){alert(e.code==='admin_only'?'관리자만 고칠 수 있어요.':e.code==='bad_item'?'빠진 칸이 있어요. 상황·활동·역량·질문(도움말은 질문·답)을 채워 주세요.':e.code==='dup_id'?'같은 ID가 이미 있어요.':'저장하지 못했어요.');return false}
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='admForm')return;e.preventDefault();
  const f=new FormData(e.target),old=admEdit.item;let x;
  if(admSec==='questions')x={...old,sit:f.getAll('sit'),act:f.get('act'),n:f.get('n'),s:f.get('s'),q:f.get('q').trim(),ex:f.get('ex').trim(),hint:f.get('hint').trim(),
    tags:f.get('tags').split(',').map(t=>t.trim()).filter(Boolean),num:f.get('num')==='on',start:f.get('start')==='on',chk:f.get('chk').trim()};
  else x={tab:f.get('tab'),q:f.get('q').trim(),a:f.get('a').trim(),label:f.get('label').trim(),href:f.get('href'),flag:f.get('flag')==='on'?'rcopen':''};
  if(admSec==='questions'?(!x.sit.length||!x.q):(!x.q||!x.a)){alert(admSec==='questions'?'상황을 하나 이상 고르고 질문을 적어 주세요.':'질문과 답을 적어 주세요.');return}
  const ch=Object.keys(x).filter(k=>k!=='id'&&JSON.stringify(x[k])!==JSON.stringify(old[k]));
  if(admEdit.i>=0&&!ch.length){alert('바뀐 내용이 없어요.');return}
  const sum=admEdit.i<0?`새로 추가할까요?\n\n${admSec==='questions'?x.q:x.q}`:`이렇게 고칠까요?\n\n${ch.map(k=>`· ${QL[k]||k}: ${clip(showV(old[k]),40)} → ${clip(showV(x[k]),40)}`).join('\n')}`;
  if(!confirm(sum+'\n\n저장하면 바로 사용자 화면에 반영돼요.'))return;
  const items=svcItems(admSec);if(admEdit.i<0)items.push(x);else items[admEdit.i]=x;
  admSave(items,(admEdit.i<0?'추가: ':'수정: ')+clip(admSec==='questions'?(x.id+' '+x.q):x.q,60));
});
function admNewQ(){const n=Math.max(0,...RCQ.map(q=>+((q.id.match(/\d+/)||[0])[0])))+1;return{id:'rq'+String(n).padStart(2,'0'),sit:['학생·첫 취업'],act:RCA['학생·첫 취업'][0],n:NCS[0].n,s:NCS[0].s[0],q:'',ex:'',hint:'',tags:[],num:false,start:false,chk:''}}

/* ---------- 계산 ---------- */
const compCount=()=>NCS.map(x=>({n:x.n,c:cards.filter(k=>(k.comp||[]).some(v=>v.n===x.n)).length}));
const orgs=()=>[...new Set(cards.map(c=>c.org).filter(Boolean))];

/* ---------- 홈 ---------- */
/* 홈 맨 위 '다음 할 일': 지금 상황에서 가장 먼저 할 일 하나만 크게 */
function nextStep(){
  const prepN=qlist().filter(q=>q.prep).length,nh=cards.filter(c=>!(c.heart||'').trim()),zero=NCS.filter(n=>!cards.some(c=>(c.comp||[]).some(x=>x.n===n.n)));
  if(!prepN&&!essays.length)return{k:'iv',t:'면접 질문 하나 준비해 보기',w:`카드 ${cards.length}장이 있어요. 자주 나오는 질문에 어떤 카드를 꺼낼지 바로 볼 수 있어요.`,b:'면접 준비하러 가기',go:'iv'};
  if(nh.length)return{k:'heart',t:`「그때 마음 · 배운 점」 한 줄 채우기`,w:`'${clip(nh[0].title,26)}' 카드에 그때 든 생각을 한 줄 적으면 답변이 내 이야기가 돼요.${nh.length>1?` (빈 카드 ${nh.length}장)`:''}`,b:'이 카드 채우기',fill:nh[0].id};
  if(!essays.length)return{k:'es',t:'자소서 문항 하나 분석해 보기',w:'지원할 곳의 문항을 넣으면 맞는 카드와 초안을 보여 드려요.',b:'자소서로 가기',go:'essay'};
  if(zero.length)return{k:'zero',t:`빈 역량 '${zero[0].n}' 채우기`,w:`이 역량을 묻는 질문에 꺼낼 카드가 아직 없어요.${zero.length>1?` (빈 역량 ${zero.length}개)`:''}`,b:'AI 인터뷰로 카드 만들기',href:'#interview'};
  if(prepN)return{k:'flash',t:'면접 직전 보기로 훑어보기',w:`준비한 질문 ${prepN}개를 한 장씩 넘겨 보며 답을 떠올려 보세요.`,b:'면접 직전 보기',flash:1};
  return{k:'iv',t:'면접 질문 더 준비하기',w:'질문을 더 준비해 두면 면접 직전에 훑어보기 좋아요.',b:'면접 준비하러 가기',go:'iv'};
}
function nextHTML(){const n=nextStep();
  const btn=n.fill?`<button class="btn" data-heartfill="${esc(n.fill)}">${n.b}</button>`:n.href?`<a class="btn" href="${n.href}">${n.b}</a>`:n.flash?`<button class="btn" data-homeflash>${n.b}</button>`:`<button class="btn" data-homego="${n.go}">${n.b}</button>`;
  return `<div class="panel nextstep"><p class="ns-lab">다음 할 일</p><h2>${esc(n.t)}</h2><p class="sub">${esc(n.w)}</p>${btn}</div>`}
function renderHome(){
  const b=$('#homeBody');
  {const nb=$('#v-home .head [data-new]');if(nb)nb.classList.toggle('ghost',!!cards.length)}
  if(!cards.length){
    b.innerHTML=`<div class="empty"><div><h2>말하듯 적으면, 경험 카드가 완성돼요</h2>
      <p>있었던 일을 편하게 적으면 AI가 몇 가지 묻고 세 단계로 정리해요. 한 번 만든 카드는 지원할 때마다 꺼내 써요.</p>
      <div class="row"><a class="btn" href="#interview">AI 인터뷰로 시작하기</a>
      <button class="btn ghost" id="seed">시연용 예시 카드 4장 넣기</button></div>
      <p class="note" style="margin-top:12px">예시 카드는 언제든 보관함에서 지울 수 있어요.</p></div>
      <div class="stack3" aria-hidden="true"><div></div><div></div><div><div class="ln" style="width:70%;height:14px"></div><div class="ln nv"></div><div class="ln"></div><div class="ln" style="width:60%"></div><div class="row" style="margin-top:16px"><span class="chip">문제해결능력</span><span class="chip">의사소통능력</span></div></div></div>${t3HTML(false)}</div>${stepsHTML()}
      <section class="feat" aria-labelledby="featH"><div class="feat-head"><span class="feat-tag">새 기능</span><h2 id="featH">무엇을 쓸지 모르겠다면, 경험 떠올리기 도우미</h2><p>버튼 몇 번만 누르면 AI가 먼저 떠올려 볼 질문을 골라 줘요.</p></div>
      <details class="featmore" data-deskopen><summary>화면으로 미리 보기</summary><div class="feat-flow">
        <figure><figcaption><img src="img/tap.png" alt="" width="32" height="32">1. 해 본 활동을 고르고</figcaption><div class="shotbox"><img src="img/shot-input.jpg" alt="입력 화면: 내 상황, 해 본 활동, 보여 주고 싶은 역량을 버튼으로 고른 모습" loading="lazy"></div></figure>
        <div class="feat-arrow" aria-hidden="true">→</div>
        <figure><figcaption><img src="img/ai-list.png" alt="" width="32" height="32">2. AI가 고른 질문으로 시작해요</figcaption><div class="shotbox tall"><img src="img/shot-result.jpg" alt="결과 화면: AI가 고른 질문 1·2번과 추천 이유, 꿀팁" loading="lazy"></div></figure>
      </div></details>
      <div class="row spread feat-foot"><span class="feat-mini"><img src="img/copy-done.png" alt="" width="32" height="32">카드로 만든 자소서·면접 답변은 「결과 복사하기」로 지원서에 바로 붙여 넣어요.</span><a class="btn" href="#interview" data-rcopen>도우미 써 보기</a></div></section>`;
    $('#seed').onclick=seed;deskOpen();return;
  }
  const cc=compCount(),max=Math.max(1,...cc.map(x=>x.c)),zero=cc.filter(x=>!x.c);
  const achN=cards.reduce((s,c)=>s+(c.ach||[]).length,0);
  const recent=[...cards].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)).slice(0,3);
  b.innerHTML=nextHTML()+`<div class="stats">
    <div><b>${cards.length}</b><span>경험 카드</span></div>
    <div><b>${achN}</b><span>업적 지표</span></div>
    <div><b>${10-zero.length}<small style="font-size:.5em;color:var(--mut)"> / 10</small></b><span>채운 NCS 역량</span></div>
    <div><b>${orgs().length}</b><span>경력</span></div></div>
  <div class="grid2">
    <div class="panel"><h2>역량 지도</h2><p class="sub">NCS 직업기초능력별로 꺼내 쓸 카드가 몇 장인지 보여 줘요.</p>
      <div class="bars">${cc.map(x=>`<div class="bar ${x.c?'':'zero'}"><span class="nm">${esc(x.n)}</span><div class="tr"><div class="fl" style="width:${x.c/max*100}%"></div></div><span class="ct">${x.c?x.c:`<a class="fill" href="#interview" data-rcopen data-rcfill="${esc(x.n)}">채우기</a>`}</span></div>`).join('')}</div></div>
    <div>${zero.length?`<div class="warnbox"><img class="wimg" src="img/card-doc.png" alt=""><h3>빈 역량 ${zero.length}개</h3><p>${zero.map(x=>esc(x.n)).join(', ')}을(를) 물으면 꺼낼 카드가 없어요.</p><a class="btn" data-rcopen href="#interview">AI 인터뷰로 채우러 가기</a></div>`:''}
      ${(()=>{const nh=cards.filter(c=>!(c.heart||'').trim());return nh.length&&nextStep().k!=='heart'?`<div class="panel heartnudge"><h2 style="font-size:18px">「그때 마음 · 배운 점」이 빈 카드 ${nh.length}장</h2><p class="sub" style="margin:4px 0 12px">왜 그 일을 붙잡았는지, 그때 어떤 마음이었는지 한 줄만 내 말로 적어 두면 면접 답변과 자소서가 내 이야기가 돼요. AI는 여기 없는 마음을 지어내지 않아요.</p><div class="row" style="gap:8px;flex-wrap:wrap">${nh.slice(0,3).map(c=>`<button class="btn plain sm" data-heartfill="${esc(c.id)}">${esc(clip(c.title,18))} 채우기</button>`).join('')}</div></div>`:''})()}
      <div class="panel"><div class="row spread"><h2>최근 카드</h2><a class="tap" href="#cards" style="color:var(--navy);font-weight:700">보관함 →</a></div>
      <div style="display:grid;gap:12px;margin-top:12px">${recent.map(c=>`<button class="card" data-open="${esc(c.id)}" style="min-height:0"><h3>${esc(c.title)}</h3><span class="meta">${esc([c.org||typeL(c),role(c)].filter(Boolean).join(' · '))}</span></button>`).join('')}</div></div></div>
  </div>${stepsHTML()}`;
}
function toast(t,ic){const e=$('#toast');if(!e)return;e.innerHTML=(ic?`<img src="img/${ic}.png" alt="">`:'')+`<span>${esc(t)}</span>`;e.style.display='flex';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',ic?3200:2200)}
function stepsHTML(){return `<section aria-labelledby="stepH" style="margin-top:32px"><h2 id="stepH">이렇게 써요</h2><div class="steps3">
  <div class="panel"><div class="sth"><img src="img/step-recall.png" alt=""><b>1</b></div><h3>떠올리기</h3><p class="sub" style="margin:0">AI 인터뷰에서 있었던 일을 편하게 적으면, AI가 몇 가지 물어 숫자와 내 역할을 찾아요.</p></div>
  <div class="panel"><div class="sth"><img src="img/step-stack.png" alt=""><b>2</b></div><h3>쌓기</h3><p class="sub" style="margin:0">한 경험이 업적·역량·조직적합도 세 칸의 카드로 정리돼 보관함에 쌓여요.</p></div>
  <div class="panel"><div class="sth"><img src="img/step-use.png" alt=""><b>3</b></div><h3>꺼내 쓰기</h3><p class="sub" style="margin:0">면접 질문이나 자소서 문항을 넣으면 맞는 카드를 골라 답변과 초안으로 꺼내 써요.</p></div></div></section>`}
async function seed(){
  for(const s of SAMPLES){await save({...s,id:uid(),sample:true,createdAt:Date.now()})}
}

/* ---------- 카드 보관함 ---------- */
function fillFilters(){
  const opt=(id,label,list)=>{const el=$(id),v=el.value;el.innerHTML=`<option value="">${label}</option>`+list.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');el.value=list.includes(v)?v:''};
  opt('#fcomp','역량 전체',NCS.map(x=>x.n));opt('#farea','성과 영역 전체',AREAS);opt('#fcon','기여도 전체',CON);opt('#forg','경력 전체',orgs());
}
function tile(c){
  const comp=c.comp||[],top=comp.slice(0,3),more=comp.length-3,a=(c.ach||[])[0];
  return `<button class="card" data-open="${esc(c.id)}">
    <div class="row spread"><span class="meta">${esc([c.org,typeL(c)].filter(Boolean).join(' · '))}</span>${c.con?`<span class="badge">${esc(c.con)}</span>`:''}</div>
    <h3>${esc(c.title)}</h3>
    ${c.memo?`<span class="memo">${esc(c.memo)}</span>`:''}
    ${a?`<div class="metric">${esc(a.t)}${est(a)?' <span class="estb">추정</span>':''}</div>`:''}
    <div class="chips">${top.map(v=>`<span class="chip k-comp">${esc(pName(v.n))}</span>`).join('')}${more>0?`<span class="chip">+${more} 더보기</span>`:''}</div>
    ${c.sample?'<span class="note">시연용 예시 카드</span>':''}</button>`;
}
function renderCards(){
  fillFilters();
  const q=$('#fq').value.trim().toLowerCase(),fc=$('#fcomp').value,fa=$('#farea').value,fn=$('#fcon').value,fo=$('#forg').value;
  const list=cards.filter(c=>(!q||JSON.stringify([c.title,c.memo,c.org,c.orgEtc,c.job,c.empEtc,c.situation,c.action,c.result,c.story]).toLowerCase().includes(q))
    &&(!fc||(c.comp||[]).some(v=>v.n===fc))&&(!fa||(c.ach||[]).some(v=>v.a===fa))&&(!fn||c.con===fn)&&(!fo||c.org===fo))
    .sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
  $('#cardsSub').textContent=cards.length?`전체 ${cards.length}장 중 ${list.length}장`:'아직 카드가 없어요';
  {const nf=[fc,fa,fn,fo].filter(Boolean).length;$('#fcnt').textContent=nf?` · ${nf}개 적용 중`:''}deskOpen();
  $('#cardsBody').innerHTML=list.length?`<div class="cards">${list.map(tile).join('')}</div>`
    :`<div class="panel" style="text-align:center;padding:40px">${cards.length?'':'<img class="emptyimg" src="img/empty-box.png" alt="" width="96" height="96">'}<h2>${cards.length?'조건에 맞는 카드가 없어요':'보관함이 비어 있어요'}</h2><p class="sub" style="margin:8px 0 16px">${cards.length?'필터를 바꿔 보세요.':'새 카드를 만들거나 홈에서 예시 카드를 넣어 보세요.'}</p>${cards.length?'':'<button class="btn" data-new>새 카드 만들기</button>'}</div>`;
}

/* ---------- 카드 상세 ---------- */
const dlg=$('#dlg');
function openCard(id){
  const c=cards.find(x=>x.id===id);if(!c)return;
  const comp=c.comp||[];
  dlg.innerHTML=`<div class="dh"><div><h2>${esc(c.title)}</h2><span class="meta">${esc([c.org,typeL(c),role(c),c.period].filter(Boolean).join(' · '))}</span>${c.memo?`<span class="memo" style="margin-top:8px">${esc(c.memo)}</span>`:''}</div>
    <button class="icon" data-close aria-label="닫기">✕</button></div>
  <div class="db">
    <div class="row spread"><div class="seg" role="group" aria-label="표현 방식"><button data-dm="public" aria-pressed="${mode==='public'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>공공 표현</button><button data-dm="private" aria-pressed="${mode==='private'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-2v18M12 8h7v13M7.5 8h1M7.5 12h1M7.5 16h1M15 12h1M15 16h1M3 21h18"/></svg>사기업 표현</button></div>${c.con?`<span class="badge">기여도 ${esc(c.con)}</span>`:''}</div>
    <p class="quote">${esc(mode==='private'?(c.pri||c.pub):(c.pub||c.pri))||'<span class="note">대표 문장이 아직 없어요</span>'}</p>
    <div class="tiers">
      <div class="tier k-ach"><h3>업적</h3><ul>${(c.ach||[]).map(a=>`<li><b>${esc(a.t)}</b>${est(a)?' <span class="estb">추정</span>':''}<span class="ev">${esc(a.a)} · ${esc(a.f)}${est(a)?' · 답변에서는 숫자 앞에 \'약\'을 붙여요':''}</span></li>`).join('')||'<li class="note">아직 없어요</li>'}</ul></div>
      <div class="tier k-comp"><h3>역량</h3><ul>${comp.map((v,i)=>`<li${i>2?' class="more" hidden':''}><b>${esc(pName(v.n))}</b> › ${esc(v.s)}<span class="ev">${esc(v.ev)}</span></li>`).join('')||'<li class="note">아직 없어요</li>'}</ul>
        ${comp.length>3?`<button class="btn plain" data-more style="margin-top:12px">관점 ${comp.length-3}개 더보기</button>`:''}
        ${(c.att||[]).length?`<div class="chips" style="margin-top:12px">${c.att.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`:''}
        ${c.skills?`<p class="ev" style="margin-top:12px">직무수행능력: ${esc(c.skills)}</p>`:''}</div>
      <div class="tier k-fit"><h3>조직적합도</h3><ul>${(c.fit||[]).map(f=>`<li><b>${esc(f.k)}</b><span class="ev">${esc(f.t)}</span></li>`).join('')||'<li class="note">아직 없어요</li>'}</ul></div>
    </div>
    ${c.situation||c.action||c.result?`<div class="f4 f3"><div><label>상황</label>${esc(c.situation)}</div><div><label>행동</label>${esc(c.action)}</div><div><label>결과</label>${esc(c.result)}</div></div>`:''}
    ${c.heart?`<div class="heart"><label>그때 마음 · 배운 점</label><p class="hv">${esc(c.heart)}</p></div>`:''}
    ${c.story||(c.qa||[]).some(x=>x&&x.a)?`<details class="storybox"><summary>처음 적은 이야기 · 인터뷰 답변 <span class="note">활용하기에서 함께 참고해요</span></summary>
      ${c.story?`<p style="white-space:pre-wrap;margin:8px 0 0">${esc(c.story)}</p>`:''}
      ${(c.qa||[]).filter(x=>x&&x.a).length?`<ul class="plain" style="margin-top:8px">${c.qa.filter(x=>x&&x.a).map(x=>`<li><b>${esc(x.q)}</b><span class="ev">${esc(x.a)}</span></li>`).join('')}</ul>`:''}</details>`:''}
    ${rfBox(c.id)}
    ${c.tip?`<div class="tip"><b>보완 팁</b> ${esc(c.tip)}</div>`:''}
  </div>
  <div class="df" id="dfoot"><button class="btn plain sm dtext" data-del="${esc(c.id)}">카드 삭제</button><button class="btn plain" data-core="${esc(c.id)}">이 카드로 면접 준비</button><button class="btn" data-edit="${esc(c.id)}">수정</button></div>`;
  dlg.scrollTop=0;if(!dlg.open)dlg.showModal();
}

/* ---------- 카드 입력 폼 ---------- */
const sel=(list,v,ph)=>`<select>${ph?`<option value="">${ph}</option>`:''}${list.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select>`;
/* 성과 숫자 계산기: 사용자가 아는 값으로만 계산하고, 문장은 계산 결과의 숫자만 써서 다듬는다 */
const CK=[
  {k:'time',l:'시간 단축',f:'시간',a:'비용·효율',dir:-1,u:['분','시간','일'],w:['단축','증가'],m:'절약'},
  {k:'cost',l:'비용 절감',f:'비용',a:'비용·효율',dir:-1,u:['원','만원'],w:['절감','증가'],m:'절감'},
  {k:'err',l:'오류·민원·불량 감소',f:'비율',a:'품질·리스크',dir:-1,u:['건','회','%'],w:['감소','증가'],m:'감소'},
  {k:'cnt',l:'건수·실적 증가',f:'건수',a:'매출·성장',dir:1,u:['건','명','회','개','원','만원'],w:['증가','감소'],m:'증가'},
  {k:'sat',l:'만족도·점수 향상',f:'비율',a:'고객',dir:1,u:['점','%'],w:['향상','하락'],m:''},
  {k:'size',l:'규모 (사람·예산·건수)',f:'규모',a:'조직·사람',dir:0,u:['명','건','원','만원','개','곳','회'],w:[],m:''}];
/* 계산 기준값 (chk: 확인 필요) */
const CKB=[
{k:"workdays",v:20,l:"한 달 근무일 기본값 (하루 기준 환산에 사용, 화면에서 고칠 수 있음)",chk:"확인 필요: 실제 근무일은 달마다 달라요. 평일만 세면 한 달 평균 약 21.7일(365일 × 5/7 ÷ 12)이고, 공휴일을 빼면 연도마다 20일 안팎이에요. 20일을 기본값으로 둘지 확인이 필요해요"},
{k:"weeks",v:4,l:"한 달 주 수 (일주일 기준 환산에 사용)",chk:"확인 필요: 실제 한 달은 평균 약 4.35주(365일 ÷ 7 ÷ 12)예요. 4주로 계산하면 조금 적게 나와요. 보수적으로 4주를 쓸지, 4.3주로 바꿀지 확인이 필요해요"}];
const ckb=k=>CKB.find(x=>x.k===k).v;
const ckNum=v=>{const n=parseFloat(String(v||'').replace(/,/g,''));return isFinite(n)?n:null};
const ckF=n=>(Math.round(n*10)/10).toLocaleString('ko-KR');
function ckFields(t){
  const us=t.u.map(u=>`<option>${u}</option>`).join('');
  if(!t.dir)return `<div class="ckg"><label>값<input id="ckB" inputmode="decimal" placeholder="예: 120"></label><label>단위<select id="ckU">${us}</select></label><label class="wide">무엇의 규모인가요<input id="ckObj" placeholder="예: 행사 참가자, 관리한 예산"></label></div>`;
  return `<div class="ckg"><label>전<input id="ckB" inputmode="decimal" placeholder="예: 15"></label><label>후<input id="ckA" inputmode="decimal" placeholder="예: 9"></label><label>단위<select id="ckU">${us}</select></label></div>
    <p class="note" style="margin:8px 0 4px">얼마나 자주 있었나요? <span>(선택) 적으면 한 달·전체 기간으로 환산해요</span></p>
    <div class="ckg"><label>횟수<input id="ckN" inputmode="decimal" placeholder="예: 20"></label><label>기준<select id="ckP"><option value="d">하루에</option><option value="w">일주일에</option><option value="m">한 달에</option></select></label><label>한 달 근무일<input id="ckD" inputmode="decimal" value="${ckb('workdays')}"></label><label>기간(개월)<input id="ckM" inputmode="decimal" placeholder="예: 6"></label></div>`;
}
function ckCalc(){
  const t=CK.find(x=>x.k===$('#ckType').value)||CK[0],what=$('#ckWhat').value.trim(),u=$('#ckU').value,est=$('#ckEst').checked;
  const b=ckNum($('#ckB').value);
  if(!t.dir){if(b==null)return null;const obj=$('#ckObj').value.trim();
    return{t,est,metric:`${obj||what||'규모'} ${ckF(b)}${u}`,lines:[`규모: ${obj||what||'규모'} ${ckF(b)}${u}`]}}
  const a=ckNum($('#ckA').value);if(b==null||a==null)return null;
  const diff=a-b,ad=Math.abs(diff),good=t.dir*diff>0,word=diff===0?'변화 없음':t.w[good?0:1],pctU=u==='%';
  const lines=[`변화: ${ckF(b)}${u} → ${ckF(a)}${u} (${ckF(ad)}${pctU?'%p':u} ${word})`];
  let rate='';
  if(b>0&&diff!==0){const pct=ad/b*100;lines.push(`변화율: ${ckF(ad)} ÷ ${ckF(b)} × 100 = ${ckF(pct)}%`);rate=pctU?`${ckF(ad)}%p ${word}`:`${ckF(pct)}% ${word}`}
  else if(diff!==0)rate=`${ckF(ad)}${u} ${word}`;
  let metric=`${what||t.l} ${ckF(b)}${u} → ${ckF(a)}${u}${rate?` (${rate})`:''}`;
  const n=ckNum($('#ckN')&&$('#ckN').value),per=$('#ckP')&&$('#ckP').value,dd=ckNum($('#ckD')&&$('#ckD').value)||ckb('workdays'),mo=ckNum($('#ckM')&&$('#ckM').value);
  if(n&&diff!==0&&!['%','점'].includes(u)){
    const wk=ckb('weeks'),mult=per==='d'?dd:per==='w'?wk:1,month=ad*n*mult,hr=x=>u==='분'&&x>=60?` = ${ckF(x/60)}시간`:'';
    lines.push(`한 달 기준: ${ckF(ad)}${u} × ${ckF(n)}번${per==='d'?` × ${ckF(dd)}일`:per==='w'?` × ${wk}주`:''} = ${ckF(month)}${u}${hr(month)}`);
    const mw=t.m?(good?t.m:t.w[1]):word,show=x=>u==='분'&&x>=60?`${ckF(x/60)}시간`:`${ckF(x)}${u}`;
    metric+=`, 한 달 ${show(month)} ${mw}`;
    if(mo){const tot=month*mo;lines.push(`${ckF(mo)}개월 동안: ${ckF(month)}${u} × ${ckF(mo)}개월 = ${ckF(tot)}${u}${hr(tot)}`);metric+=` (${ckF(mo)}개월 ${show(tot)})`}
    if(per==='w')lines.push(`한 달은 ${wk}주로 계산했어요.`);
  }
  return{t,est,metric,lines};
}
function ckRender(){
  const o=$('#ckOut');if(!o)return;const r=ckCalc();
  o.innerHTML=!r?'<p class="note">값을 넣으면 바로 계산해 드려요.</p>':`<div class="ckres"><b>계산 과정</b><ul>${r.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>
    <b>업적에 넣을 문장</b><p class="calc" style="margin:4px 0 8px">${esc(r.metric)}${r.est?' <span class="estb">추정</span>':''}</p>
    <div class="row"><button type="button" class="btn" data-ckadd>업적에 넣기</button><button type="button" class="btn ghost" data-ckai>자소서·면접 문장 만들기</button><span class="note" id="ckMsg" role="status"></span></div><div id="ckAi"></div></div>`;
}
function ckOpen(){
  const b=$('#calcBox');if(!b)return;
  if(!b.hidden){b.hidden=true;return}
  b.hidden=false;
  b.innerHTML=`<div class="row spread"><b>성과 숫자 계산기</b><button type="button" class="icon" data-calcx aria-label="계산기 닫기">✕</button></div>
    <p class="note" style="margin:2px 0 12px">기억나는 값만 넣으면 변화율과 한 달·전체 기간 환산을 계산해요. 넣은 값으로만 계산하고 숫자를 지어내지 않아요.</p>
    <div class="ckg"><label class="wide">무엇이 달라졌나요<input id="ckWhat" placeholder="예: 민원 1건 처리 시간"></label><label class="wide">지표 종류<select id="ckType">${CK.map(x=>`<option value="${x.k}">${x.l}</option>`).join('')}</select></label></div>
    <div id="ckFields">${ckFields(CK[0])}</div>
    <label class="est" style="margin-top:8px"><input type="checkbox" id="ckEst"> 기억에 기대어 대략 적은 값이에요 (추정으로 표시하고 문장에는 '약'을 붙여요)</label>
    <div id="ckOut"></div>`;
  b.oninput=b.onchange=e=>{if(e.target.id==='ckType'){$('#ckFields').innerHTML=ckFields(CK.find(x=>x.k===e.target.value))}ckRender()};
  b.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.preventDefault()};
  ckRender();$('#ckWhat').focus();
}
function ckPrompt(r){
  const v=id=>($('#'+id)?.value||'').trim();
  return `너는 채용 서류와 성과 보고서 문장을 다듬는 커리어 코치다. 아래 [계산 결과]를 써서 쓰임이 다른 문장 세 가지를 만든다.

규칙
1. [계산 결과]에 있는 숫자만 쓴다. 새 숫자를 만들거나, 숫자를 바꾸거나, 다시 계산하지 않는다. 계산 과정(×, ÷)은 쓰지 않는다. 숫자는 결과에 적힌 모양 그대로 쓴다.
2. ${r.est?'사용자가 대략 적은 값이므로 숫자 바로 앞에 "약"을 붙인다.':'숫자 앞에 "약"을 붙이지 않는다.'}
3. es는 자소서용 한두 문장이다. '~습니다'체, 행동 → 결과 순서. iv는 면접에서 말하듯 한두 문장이다. '~습니다'체로 짧게. rep는 성과 보고서용 한 줄이다. 명사형으로 끝낸다(예: "…로 처리 시간 40% 단축").
4. [한 일]에 없는 행동이나 사실을 지어내지 않는다. 행동이 비어 있으면 결과 중심으로 쓴다.
5. 표현 방식: ${mode==='public'?'공공기관이다. 업무 효율, 국민·고객 만족 같은 공공 성과 용어로 쓴다.':'사기업이다. 비용, 효율, 고객, 매출 같은 비즈니스 용어로 쓴다.'}
6. 다른 사람의 실명과 내부 기밀은 'OO'로 바꾼다. '최초', '획기적', '전사적' 같은 강조 표현은 쓰지 않는다.

[한 일]
제목: ${v('f-title')||'(없음)'}
상황: ${v('f-sit')||'(없음)'}
행동: ${v('f-act')||'(없음)'}

[계산 결과]
${r.metric}
${r.lines.join('\n')}

아래 JSON 하나만 답한다.
{"es":"","iv":"","rep":""}`;
}
/* 문장 속 숫자가 계산 결과에 없는 숫자면 그 문장은 쓰지 않는다 */
const ckNums=t=>(String(t).match(/\d[\d,]*(?:\.\d+)?/g)||[]).map(x=>x.replace(/,/g,''));
function cleanCk(o,r){
  o=o&&typeof o==='object'?o:{};const ok=new Set(ckNums(r.metric+' '+r.lines.join(' ')));let drop=0;
  const out={};for(const k of ['es','iv','rep']){const t=typeof o[k]==='string'?o[k].trim():'';if(t&&ckNums(t).every(n=>ok.has(n)))out[k]=t;else{out[k]='';if(t)drop++}}
  return{...out,drop};
}
async function ckAi(btn){
  const r=ckCalc(),box=$('#ckAi');if(!r||!box)return;
  btn.disabled=true;box.innerHTML='<p class="note">문장을 만들고 있어요…</p>';
  try{const o=cleanCk(await aiJSON(ckPrompt(r)),r);
    const blk=(h,t)=>t?`<div class="ckline"><span class="note">${h}</span><div class="ans">${esc(t)}</div><button type="button" class="btn plain sm" data-copy>복사하기</button></div>`:'';
    box.innerHTML=(blk('자소서',o.es)+blk('면접',o.iv)+blk('성과 보고서',o.rep))||'<p class="note">문장을 만들지 못했어요. 다시 시도해 주세요.</p>';
    if(o.drop)box.insertAdjacentHTML('beforeend',`<p class="note">계산 결과에 없는 숫자가 들어간 문장 ${o.drop}개는 뺐어요.</p>`);
  }catch(e){box.innerHTML=`<p class="note">${esc(aiErr(e))}</p>`}
  btn.disabled=false;
}
const achRow=(a={})=>`<div class="r" data-row="ach">${sel(AREAS,a.a)}${sel(FORMS,a.f)}<input type="text" placeholder="예: 처리 시간 15분 → 9분" value="${esc(a.t)}" aria-label="지표 내용"><label class="est"><input type="checkbox"${est(a)?' checked':''}>추정</label><button type="button" class="icon" data-rm aria-label="줄 삭제">✕</button></div>`;
const compRow=(v={})=>{const n=v.n||NCS[0].n,subs=NCS.find(x=>x.n===n).s;return `<div class="r c3" data-row="comp">${sel(NCS.map(x=>x.n),n)}${sel(subs,v.s)}<input type="text" placeholder="근거 한 줄" value="${esc(v.ev)}" aria-label="근거"><button type="button" class="icon" data-rm aria-label="줄 삭제">✕</button></div>`};
const fitRow=(f={})=>`<div class="r c2" data-row="fit">${sel(FIT,f.k)}<input type="text" placeholder="예: 고객 중심 가치와 연결되는 행동" value="${esc(f.t)}" aria-label="연결 내용"><button type="button" class="icon" data-rm aria-label="줄 삭제">✕</button></div>`;
function openForm(c={}){
  const isNew=!c.id;
  dlg.innerHTML=`<form id="cf"><div class="dh"><h2>${isNew?'새 경험 카드':'카드 수정'}</h2><button type="button" class="icon" data-close aria-label="닫기">✕</button></div>
  <div class="db">
    <div><label for="f-title">경험 제목</label><input id="f-title" required value="${esc(c.title)}" placeholder="예: 민원 응대 매뉴얼 개편으로 처리 시간 단축"></div>
    <div><label for="f-memo">메모 <span class="note">(선택, 나만 보는 기록)</span></label><input id="f-memo" value="${esc(c.memo)}" placeholder="언제, 어디서 한 경험인지. 예: 2024년 OO공단 민원팀 / 대학 2학년 사진동아리"></div>
    <div class="f4 f5">
      <div><label for="f-org">회사·기관·단체 <span class="note">(선택)</span></label><input id="f-org" value="${esc(c.org)}" placeholder="OO공단, OO동아리"></div>
      <div><label for="f-type">구분 <span class="note">(선택)</span></label>${sel(TYPES,c.orgType,'선택').replace('<select>','<select id="f-type">')}<input id="f-type-etc" class="etc" value="${esc(c.orgEtc)}" placeholder="예: 대외활동, 동아리, 학교 프로젝트" aria-label="기타 구분 직접 입력"${c.orgType==='기타'?'':' hidden'}></div>
      <div><label for="f-job">직무·역할 <span class="note">(선택)</span></label><input id="f-job" value="${esc(c.job)}" placeholder="행정, 행사 기획 담당"></div>
      <div><label for="f-emp">고용 형태 <span class="note">(선택)</span></label>${sel(EMPS,c.emp,'선택').replace('<select>','<select id="f-emp">')}<input id="f-emp-etc" class="etc" value="${esc(c.empEtc)}" placeholder="예: 프리랜서, 해당 없음" aria-label="기타 고용 형태 직접 입력"${c.emp==='기타'?'':' hidden'}></div>
      <div><label for="f-period">기간 <span class="note">(선택)</span></label><input id="f-period" value="${esc(c.period)}" placeholder="2024.03 – 2024.12"></div>
    </div>
    ${c._moved?'<p class="msg sys" style="margin:0">인터뷰 칸에 적은 글을 옮겨 왔어요. 문장 순서와 「결국·덕분에」 같은 말을 보고 상황·행동·결과에 나눠 넣었으니, 맞지 않는 곳만 고쳐 주세요. 원래 글은 아래 「처음 적은 이야기」에 그대로 있어요.</p>':''}
    <div class="f4 f3">
      <div><label for="f-sit">상황</label><textarea id="f-sit">${esc(c.situation)}</textarea></div>
      <div><label for="f-act">행동</label><textarea id="f-act">${esc(c.action)}</textarea></div>
      <div><label for="f-res">결과</label><textarea id="f-res">${esc(c.result)}</textarea></div>
    </div>
    <div><label for="f-heart">그때 마음 · 배운 점 <span class="note">(선택, 내 말로)</span></label><textarea id="f-heart" placeholder="예: 처음엔 막막했지만, 한 명씩 이야기해 보니 다들 사정이 있었다. 그 뒤로는 먼저 묻는 습관이 생겼다.">${esc(c.heart||'')}</textarea><p class="note" style="margin:4px 0 0">면접 답변과 자소서에 진짜 내 이야기로 들어가요. AI는 여기 없는 마음을 지어내지 않아요.</p></div>
    
    <details class="storybox"${c._moved?' open':''}><summary>처음 적은 이야기 <span class="note">(선택) 정리된 칸에 없는 자세한 과정·대안 비교·숫자를 적어 두면 지원 준비·자소서·면접에서 함께 써요</span></summary>
      <textarea id="f-story" style="min-height:120px;margin-top:8px" placeholder="경험을 생각나는 대로 자세히 적어 두세요.">${esc(c.story)}</textarea></details>
    <div class="fillbar"><span class="note" id="fillMsg" role="status">상황·행동·결과만 적으면 AI가 업적, 역량, 조직적합도, 대표 문장, 보완 팁을 채워 줘요. 저장하기 전에 확인하고 고칠 수 있어요.</span><span class="row"><button type="button" class="btn plain sm" id="fillUndo" hidden>채우기 전으로</button><button type="button" class="btn ghost" id="fillGo">AI로 나머지 채우기</button></span></div>
    <fieldset><legend>업적</legend><p class="note" style="margin:0">성과 영역 · 지표 형태 · 내용. 정확하지 않은 숫자는 '추정'에 표시하면 자소서·면접 답변에서 숫자 앞에 '약'을 붙여 줘요.</p>
      <div class="dyn" id="d-ach">${(c.ach&&c.ach.length?c.ach:[{}]).map(achRow).join('')}</div>
      <div class="row spread"><span class="row"><button type="button" class="btn plain" data-add="ach">업적 추가</button><button type="button" class="btn plain" data-calc>숫자 계산기</button></span>
        <div class="row" role="radiogroup" aria-label="기여도"><span class="note">기여도</span>${CON.map(x=>`<label class="est"><input type="radio" name="con" value="${x}"${(c.con||'주도')===x?' checked':''}>${x}</label>`).join('')}</div></div>
      <div id="calcBox" class="calc2" hidden></div>
    </fieldset>
    <fieldset><legend>역량</legend><p class="note" style="margin:0">한 경험에 여러 역량 관점을 담을 수 있어요. 카드에는 위의 3개가 먼저 보여요.</p>
      <div class="dyn" id="d-comp">${(c.comp&&c.comp.length?c.comp:[{}]).map(compRow).join('')}</div>
      <button type="button" class="btn plain" data-add="comp" style="justify-self:start">역량 관점 추가</button>
      <div><label>태도 역량</label><div class="chips" id="f-att">${ATT.map(x=>`<button type="button" class="chip${(c.att||[]).includes(x)?' on':''}" aria-pressed="${(c.att||[]).includes(x)}" style="min-height:36px">${x}</button>`).join('')}</div></div>
      <div><label for="f-skills">직무수행능력</label><input id="f-skills" value="${esc(c.skills)}" placeholder="예: 민원 응대, 행정 문서 작성"></div>
    </fieldset>
    <fieldset><legend>조직적합도</legend>
      <div class="dyn" id="d-fit">${(c.fit||[]).map(fitRow).join('')}</div>
      <button type="button" class="btn plain" data-add="fit" style="justify-self:start">조직적합도 추가</button>
    </fieldset>
    <div class="f2">
      <div><label for="f-pub">공공 표현 대표 문장</label><textarea id="f-pub" placeholder="NCS 표현으로 한 문장">${esc(c.pub)}</textarea></div>
      <div><label for="f-pri">사기업 표현 대표 문장</label><textarea id="f-pri" placeholder="비즈니스 성과 표현으로 한 문장">${esc(c.pri)}</textarea></div>
    </div>
    <div><label for="f-tip">보완 팁</label><input id="f-tip" value="${esc(c.tip)}" placeholder="더 강해질 부분 메모"></div>
  </div>
  <div class="df" id="ffoot">${c.rfPrev?`<button type="button" class="btn plain" data-rfundo="${esc(c.id)}" style="margin-right:auto">AI 정리 전으로 되돌리기</button>`:''}<button type="button" class="btn plain" data-close>취소</button><button class="btn">${isNew?'카드 저장':'수정 저장'}</button></div></form>`;
  dlg.scrollTop=0;if(!dlg.open)dlg.showModal();
  const f=$('#cf');
  [['f-type','f-type-etc'],['f-emp','f-emp-etc']].forEach(([a,b])=>{const x=$('#'+a),y=$('#'+b);x.onchange=()=>{y.hidden=x.value!=='기타';if(!y.hidden)y.focus()}});
  const v=id=>$('#'+id).value.trim();
  const rows=k=>$$(`[data-row="${k}"]`,f);
  const collect=()=>({...c,id:c.id||uid(),createdAt:c.createdAt||Date.now(),
      title:v('f-title'),org:v('f-org'),orgType:$('#f-type').value,orgEtc:$('#f-type').value==='기타'?v('f-type-etc'):'',job:v('f-job'),emp:$('#f-emp').value,empEtc:$('#f-emp').value==='기타'?v('f-emp-etc'):'',period:v('f-period'),
      situation:v('f-sit'),action:v('f-act'),result:v('f-res'),heart:v('f-heart'),
      ach:rows('ach').map(r=>{const s=$$('select',r),i=$$('input',r);return{a:s[0].value,f:s[1].value,t:i[0].value.trim(),e:i[1].checked&&/\d/.test(i[0].value)}}).filter(a=>a.t),
      con:(f.querySelector('[name=con]:checked')||{}).value||'',
      comp:rows('comp').map(r=>{const s=$$('select',r);return{n:s[0].value,s:s[1].value,ev:r.querySelector('input').value.trim()}}),
      att:$$('#f-att .on',f).map(b=>b.textContent),skills:v('f-skills'),
      fit:rows('fit').map(r=>({k:r.querySelector('select').value,t:r.querySelector('input').value.trim()})).filter(x=>x.t),
      pub:v('f-pub'),pri:v('f-pri'),tip:v('f-tip'),memo:v('f-memo'),story:$('#f-story').value.trim()});
  const sarKey=o=>[o.situation,o.action,o.result].join('|~|');
  let filledAt=null,undo=null;
  const apply=d=>{
    $('#d-ach').innerHTML=(d.ach&&d.ach.length?d.ach:[{}]).map(achRow).join('');
    const rc=f.querySelector(`[name=con][value="${d.con||'주도'}"]`);if(rc)rc.checked=true;
    $('#d-comp').innerHTML=(d.comp&&d.comp.length?d.comp:[{}]).map(compRow).join('');
    $$('#f-att .chip',f).forEach(b=>{const on=(d.att||[]).includes(b.textContent);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    $('#d-fit').innerHTML=(d.fit||[]).map(fitRow).join('');
    $('#f-skills').value=d.skills||'';$('#f-pub').value=d.pub||'';$('#f-pri').value=d.pri||'';$('#f-tip').value=d.tip||'';
  };
  const fillGo=$('#fillGo'),fillMsg=$('#fillMsg'),fillUndo=$('#fillUndo');
  fillGo.onclick=async()=>{
    const cur=collect();
    if((cur.situation+cur.action+cur.result).replace(/\s/g,'').length<10){fillMsg.textContent='상황·행동·결과를 조금 더 적어 주세요. 적힌 내용으로만 채워요.';$('#f-sit').focus();return}
    fillGo.disabled=true;fillUndo.hidden=true;fillMsg.textContent='AI가 적힌 상황·행동·결과로 나머지 칸을 채우고 있어요…';
    const S=await getAI();
    if(!S){fillGo.disabled=false;fillMsg.textContent='이 화면에서는 AI를 쓸 수 없어요. claude.ai에 로그인한 상태로 열어 주세요.';return}
    try{
      const p=rfPrompt({...cur,comp:cur.comp.filter(x=>x.ev),title:cur.title||'(제목 없음)'},true);let r;
      try{r=await S.json(p,{cache:false})}
      catch(e){if(e&&e.code)throw e;const t=(await S(p,{cache:false})).text;r=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}
      const n=clean(r);
      undo={};DER.forEach(k=>undo[k]=cur[k]);
      if(!n.con)n.con=cur.con;
      apply(n);filledAt=sarKey(cur);
      fillMsg.textContent='채웠어요. 아래 칸을 확인하고 필요하면 고친 뒤 저장해 주세요.';fillUndo.hidden=false;
      $('#d-ach').scrollIntoView({behavior:'smooth',block:'center'});
    }catch(e){
      fillMsg.textContent=e&&e.code==='not_granted'?'AI 사용이 허용되지 않았어요. 직접 입력해 주세요.'
        :e&&e.code==='rate_limited'?'AI 사용량이 잠시 많아요. 1~2분 뒤에 다시 눌러 주세요.':'채우지 못했어요. 다시 눌러 주세요.';
    }
    fillGo.disabled=false;
  };
  fillUndo.onclick=()=>{if(!undo)return;apply(undo);undo=null;filledAt=null;fillUndo.hidden=true;fillMsg.textContent='채우기 전 내용으로 되돌렸어요.'};
  f.onsubmit=async e=>{
    e.preventDefault();
    const out=collect();
    const fromIv=!!out._iv;delete out._iv;
    const sarChanged=!isNew&&!fromIv&&sarKey(out)!==filledAt&&['situation','action','result'].some(k=>(c[k]||'').trim()!==out[k]);
    await save(out);
    if(fromIv){iv=ivNew();renderIv()}
    if(sarChanged)refreshCard(out.id);else openCard(out.id);
  };
}

/* ---------- 수정 후 다시 정리 ---------- */
const DER=['ach','con','comp','att','skills','fit','pub','pri','tip'];
let rf={id:null,state:'',prev:null,err:''};
function rfBox(id){
  if(rf.id!==id||!rf.state)return '';
  if(rf.state==='busy')return `<div class="rf">바뀐 상황·행동·결과에 맞게 AI가 업적, 역량, 조직적합도, 대표 문장, 보완 팁을 다시 정리하고 있어요…</div>`;
  if(rf.state==='done')return `<div class="pop-bg"><div class="pop" role="alertdialog" aria-labelledby="popT"><h3 id="popT">카드를 다시 정리했어요</h3><p>바뀐 상황·행동·결과에 맞게 업적, 역량, 조직적합도, 대표 문장, 보완 팁을 새로 정리했어요. 제목과 경력 정보, 메모는 그대로예요.</p><p class="note">마음에 들지 않으면 '수정'에서 정리 전으로 되돌릴 수 있어요.</p><div class="row" style="justify-content:flex-end"><button class="btn" data-rfok autofocus>확인</button></div></div></div>`;
  return `<div class="rf">${esc(rf.err)} 수정한 내용은 저장됐어요.<div class="row" style="margin-top:8px"><button class="btn plain" data-rfretry>다시 정리하기</button><button class="btn plain" data-rfok>닫기</button></div></div>`;
}
const rfShow=id=>{if(dlg.open&&dlg.querySelector(`[data-edit="${id}"]`))openCard(id)};
function rfPrompt(c,fill){
  const qa=(c.qa||[]).filter(x=>x&&x.a).map(x=>`Q: ${x.q}\nA: ${x.a}`).join('\n\n');
  return `너는 HR 평가 기준을 잘 아는 커리어 코치다. ${fill?'사용자가 직접 입력 화면에 경험의 제목과 상황·행동·결과를 적었다. 적힌 내용을 바탕으로 카드의 나머지 부분(업적, 기여도, 역량, 태도, 직무수행능력, 조직적합도, 대표 문장, 보완 팁)을 채운다. [이전 카드]는 사용자가 지금 화면에 이미 적어 둔 내용이다. 비어 있는 칸은 새로 채우고, 이미 적은 칸은 상황·행동·결과와 맞으면 살린다.':'사용자가 경험 카드의 상황·행동·결과를 직접 고쳤다. 고친 상황·행동·결과에 맞게 카드의 나머지 부분을 다시 정리한다.'}

규칙
1. 가장 최신의 사실은 [고친 상황·행동·결과]다. 이전 카드 내용이나 인터뷰 답변과 다르면 고친 내용을 따른다. 인터뷰 답변은 고친 내용과 어긋나지 않는 사실만 참고한다.
2. 사용자가 말한 사실만 쓴다. 숫자, 기관명, 기간, 결과를 지어내지 않는다. 이전 카드의 항목이 고친 내용과 여전히 맞으면 그대로 살리고, 맞지 않게 된 항목은 고치거나 뺀다.
3. 업적(ach)의 숫자는 사용자가 말한 값만 쓴다. 대략 말한 값이면 e를 true로 하고, t에는 "약"을 쓰지 않는다. "절반 이상", "두 배", "대부분"처럼 사용자가 말한 표현은 그대로 쓰고 e는 false. 기간·횟수를 나타내는 숫자(예: "1분기 만에")만 있고 성과 숫자가 추정치가 아니면 e는 false. t에 숫자가 없으면 e는 false. 업적은 최대 3개.
4. a, f, con, n, s, att, k는 아래 목록에 있는 값만 글자 그대로 쓴다.
5. 역량 관점은 근거가 강한 순서로 최대 5개, ev에는 근거가 된 사용자의 행동을 한 줄로 쓴다.
6. 혼자 한 일과 함께 한 일이 섞여 있으면 사용자의 기여가 더 큰 쪽을 골라 con에 반영하고, 둘을 뭉뚱그리지 않는다. 말하지 않은 기여는 지어내지 않는다.
7. 규정·법·절차를 지킨 행동(준법)은 직업윤리 › 공동체윤리로 분류한다. 근로윤리는 근면·정직·성실에 쓴다.
8. pub은 공공기관 지원용 NCS 표현, pri는 사기업 지원용 비즈니스 성과 표현(아래 대응표를 따른다)으로 각각 한 문장. e가 true인 숫자는 문장에서 그 숫자 바로 앞에 '약'을 붙인다.
9. tip은 점수나 등급 없이 3단 지표 기준으로 쓴다. 업적(숫자로 보이는 성과), 역량(그 성과를 낸 근거 행동), 조직적합도(핵심가치·미션·청렴과의 연결) 중 가장 비어 있거나 약한 층 하나를 골라, 그 층을 채울 구체적인 제안을 한다. 문장 앞에 층 이름을 붙인다(예: "[조직적합도] …"). 기여 범위가 애매하거나 아쉬운 점이 있으면 그것을 먼저 쓴다. 최대 2문장, 해요체.
10. 블라인드 채용 기준: 출신 학교·전공명, 가족 관계, 나이·생년, 성별, 출신 지역, 사진·신체 정보는 pub, pri, tip에 넣지 않는다. 동료·고객 등 다른 사람의 실명과 연락처, 회사 내부 기밀·고객 정보는 어느 칸에도 그대로 쓰지 않고 'OO'로 바꾼다(사용자 본인의 회사·기관명은 org 칸에 쓸 수 있다).
11. 과장 금지: 사용자가 말하지 않은 '최초', '유일', '획기적', '전사적', '혁신을 이끌었다', '크게', '완벽하게' 같은 강조 표현을 붙이지 않는다. 성과의 크기는 사용자가 말한 숫자와 사실로만 보여 준다.
12. 앞뒤가 맞지 않는 사실: 고친 상황·행동·결과와 이전 카드의 업적, 인터뷰 답변 사이에 숫자나 사실이 서로 다르면(예: 결과는 '6일→4일', 업적은 '5일 단축') 한쪽을 골라 조용히 맞추지 않는다. 확실한 쪽만 쓰고, tip의 맨 앞에 '[확인 필요] 결과에는 6일→4일, 업적에는 5일 단축으로 적혀 있어요. 어느 쪽이 맞는지 확인해 주세요.'처럼 알려 준다.

목록
${LISTS}

${BIZT}

[고친 상황·행동·결과]
상황: ${c.situation||'(비어 있음)'}
행동: ${c.action||'(비어 있음)'}
결과: ${c.result||'(비어 있음)'}

[이전 카드]
${cardBrief(c,{noQa:true})}
- 공공 표현: ${c.pub||''}
- 사기업 표현: ${c.pri||''}
- 보완 팁: ${c.tip||''}

[인터뷰 때의 질문과 답변]
${qa||'(없음)'}

아래 JSON 하나만 답한다.
{"ach":[{"a":"","f":"","t":"","e":false}],"con":"","comp":[{"n":"","s":"","ev":""}],"att":[],"skills":"","fit":[{"k":"","t":""}],"pub":"","pri":"","tip":""}`;
}
async function refreshCard(id){
  const c=cards.find(x=>x.id===id);if(!c)return;
  rf={id,state:'busy',prev:null,err:''};openCard(id);
  const S=await getAI();
  if(!S){rf.state='err';rf.err='이 화면에서는 AI를 쓸 수 없어 카드를 다시 정리하지 못했어요.';rfShow(id);return}
  try{
    const p=rfPrompt(c);let r;
    try{r=await S.json(p,{cache:false})}
    catch(e){if(e&&e.code)throw e;const t=(await S(p,{cache:false})).text;r=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}
    const n=clean(r),cur=cards.find(x=>x.id===id)||c,prev={};
    DER.forEach(k=>prev[k]=cur[k]);
    const out={...cur,rfPrev:prev};DER.forEach(k=>out[k]=n[k]);
    if(!out.con)out.con=cur.con||'';
    await save(out);
    rf={id,state:'done',prev:null,err:''};
  }catch(e){
    rf.state='err';rf.err=e&&e.code==='not_granted'?'AI 사용이 허용되지 않아 카드를 다시 정리하지 못했어요.'
      :e&&e.code==='rate_limited'?'AI 사용량이 잠시 많아요. 1~2분 뒤에 다시 정리해 주세요.':'카드를 다시 정리하지 못했어요.';
  }
  rfShow(id);
}

/* ---------- AI 인터뷰 ---------- */
const MAXR=3;
const ivNew=()=>({story:'',rounds:[],card:null,qs:[],log:[],done:false,busy:false,err:''});
let iv=ivNew(),aiP=null;
/* 처음 연결을 한 번만 시도하고, 동시에 부른 요청도 같은 결과를 기다린다 */
const hasAI=()=>!!(window.claude&&window.claude.use);
function getAI(){
  if(!aiP)aiP=(async()=>{try{return window.claude&&window.claude.use?await window.claude.use('sample'):null}catch(e){return null}})();
  return aiP;
}
const LISTS=`성과 영역(a): ${AREAS.join(', ')}
지표 형태(f): ${FORMS.join(', ')}
기여도(con): ${CON.join(', ')}
NCS 직업기초능력(n)과 세부 요소(s):
${NCS.map(x=>`- ${x.n}: ${x.s.join(', ')}`).join('\n')}
태도 역량(att): ${ATT.join(', ')}
조직적합도 종류(k): ${FIT.join(', ')}`;
function ivPrompt(){
  const qa=iv.rounds.flat().map(x=>`Q: ${x.q}\nA: ${x.a||'(건너뜀)'}`).join('\n\n');
  const left=MAXR-iv.rounds.length;
  return `너는 HR 평가 기준을 잘 아는 커리어 코치다. 사용자가 자유롭게 적은 경험에서 인사이트를 찾아 '경험 카드'로 정리하고, 카드를 더 강하게 만들 질문을 한다.

규칙
1. 사용자가 말한 사실만 쓴다. 숫자, 기관명, 기간, 결과를 지어내지 않는다. 모르는 칸은 빈 문자열로 둔다.
2. 업적(ach)의 숫자는 사용자가 말한 값만 쓴다. "한 30분쯤"처럼 대략 말한 값이면 e를 true로 한다(예: "한 30분쯤" → t에는 "30분"으로 쓰고 e는 true). t에는 "약"을 쓰지 않는다. e는 숫자 자체가 추정치일 때만 true다. "절반 이상", "두 배", "대부분"처럼 사용자가 말한 표현은 그대로 쓰고 e는 false로 한다. 기간·횟수를 나타내는 숫자(예: "1분기 만에")만 있고 성과 숫자가 추정치가 아니면 e는 false. t에 숫자가 없으면 e는 false로 한다. 숫자가 없으면 t에 결과를 짧게 쓰고, 그 숫자를 끌어낼 질문을 한다. 업적은 최대 3개.
3. a, f, con, n, s, att, k는 아래 목록에 있는 값만 글자 그대로 쓴다.
4. 한 경험에서 드러나는 역량 관점을 근거가 강한 순서로 최대 5개 찾고, ev에는 근거가 된 사용자의 행동을 한 줄로 쓴다.
5. situation, action, result는 각각 1~2문장으로 정리한다.
6. 질문(questions)은 카드의 빈칸이나 약한 부분을 채우기 위한 것이다. 우선순위: 전후 비교 숫자 → 빈도·시간·규모 → 본인 역할과 기여 범위 → 시작한 이유와 어려움을 넘은 방법 → 그때 든 마음이나 이 경험으로 달라진 점(예: '그 일을 하면서 가장 기억에 남는 순간이나 마음이 있었나요?') → 조직의 핵심가치·미션과의 연결. heart가 비어 있고 남은 질문이 있으면 마음이나 배운 점을 묻는 질문을 한 번은 넣는다. 한 질문에는 한 가지만 묻고, 답하기 쉽게 예를 들어 준다. 한 번에 최대 3개. 이미 답했거나 건너뛴 질문은 다시 묻지 않는다. 회사·기관명, 구분, 직무, 고용 형태, 기간은 사용자가 직접 입력하는 선택 칸이므로 묻지 않고, 말하지 않았으면 비워 둔다. 친근한 해요체로 쓴다.
7. 카드가 충분히 강하거나 남은 질문 횟수가 0이면 questions를 빈 배열로 하고 done을 true로 한다.
8. pub은 공공기관 지원용 NCS 표현, pri는 사기업 지원용 비즈니스 성과 표현(아래 대응표를 따른다)으로 각각 한 문장. 사용자가 말한 사실만 쓴다. e가 true인 숫자는 문장에서 그 숫자 바로 앞에 '약'을 붙인다.
9. tip은 점수나 등급 없이 3단 지표 기준으로 쓴다. 업적(숫자로 보이는 성과), 역량(그 성과를 낸 근거 행동), 조직적합도(핵심가치·미션·청렴과의 연결) 중 가장 비어 있거나 약한 층 하나를 골라, 그 층을 채울 구체적인 제안을 한다. 문장 앞에 층 이름을 붙인다(예: "[조직적합도] 숫자와 근거는 충분해요. 고객 중심 가치와 연결되는 한 줄이 있으면 지원동기에도 쓸 수 있어요."). 기여 범위를 정리하면서 애매하거나 아쉬운 점이 있으면 그것을 먼저 쓴다. 최대 2문장, 해요체.
10. orgType은 회사·기관에서 한 경험이면 기관명으로 분명할 때만 "공공" 또는 "사기업"으로 쓴다. 동아리, 대외활동, 학교 수업·프로젝트, 봉사, 공모전처럼 회사·기관 밖의 경험이면 "기타"로 하고 orgEtc에 그 종류를 짧게 쓴다(예: "대외활동"). 분명하지 않으면 "". job에는 직무나 맡은 역할만 쓴다. emp는 고용 형태로, 사용자가 말했을 때만 정규직, 계약직, 인턴, 아르바이트, 기타 중 하나를 쓴다. 목록에 없으면 "기타"로 하고 empEtc에 쓴다(예: "프리랜서"). 고용 관계가 없는 활동이면 emp는 "".
11. understood는 경험을 어떻게 이해했고 어떤 역량 방향이 보이는지 1~2문장, 해요체.
12. 혼자 한 일과 다른 사람과 함께 한 일이 섞여 있으면, 사용자의 기여가 더 큰 쪽을 골라 action과 con에 반영한다. 사용자가 혼자 한 부분은 사용자가 한 일로 분명히 쓰고, 함께 한 부분과 하나로 뭉뚱그리지 않는다. 말하지 않은 기여는 지어내지 않는다. 이렇게 정리하면서 애매하거나 아쉬운 점(예: 누가 어디까지 했는지 불분명함)은 tip으로 알려 준다.
13. 규정·법·절차를 지킨 행동(준법)은 직업윤리 › 공동체윤리로 분류한다. 근로윤리는 근면·정직·성실에 쓴다.
14. 블라인드 채용 기준: 출신 학교·전공명, 가족 관계, 나이·생년, 성별, 출신 지역, 사진·신체 정보는 pub, pri, tip에 넣지 않는다. 동료·고객 등 다른 사람의 실명과 연락처, 회사 내부 기밀·고객 정보는 어느 칸에도 그대로 쓰지 않고 'OO'로 바꾼다(사용자 본인의 회사·기관명은 org 칸에 쓸 수 있다).
15. 과장 금지: 사용자가 말하지 않은 '최초', '유일', '획기적', '전사적', '혁신을 이끌었다', '크게', '완벽하게' 같은 강조 표현을 붙이지 않는다. 성과의 크기는 사용자가 말한 숫자와 사실로만 보여 준다.
16. heart는 사용자가 직접 말한 계기, 그때의 마음, 고민, 배운 점, 달라진 점을 1~2문장으로 모은 것이다. 사용자의 표현을 최대한 그대로 쓰고('~했다'체), 말하지 않은 감정이나 교훈은 지어내지 않는다. 없으면 "".
17. 앞뒤가 맞지 않는 사실: 상황·행동·결과, 업적, 인터뷰 답변 사이에 숫자나 사실이 서로 다르면(예: 결과는 '6일→4일', 업적은 '5일 단축') 한쪽을 골라 조용히 맞추지 않는다. 확실한 쪽만 쓰고, tip의 맨 앞에 '[확인 필요] 결과에는 6일→4일, 업적에는 5일 단축으로 적혀 있어요. 어느 쪽이 맞는지 확인해 주세요.'처럼 알려 준다.

목록
${LISTS}

${BIZT}

[사용자가 적은 경험]
${iv.story}

[지금까지의 추가 질문과 답변]
${qa||'(없음)'}

남은 질문 횟수: ${left}

아래 JSON 하나만 답한다.
{"understood":"","card":{"title":"","org":"","orgType":"","orgEtc":"","job":"","emp":"","empEtc":"","period":"","situation":"","action":"","result":"","heart":"","ach":[{"a":"","f":"","t":"","e":false}],"con":"","comp":[{"n":"","s":"","ev":""}],"att":[],"skills":"","fit":[{"k":"","t":""}],"pub":"","pri":"","tip":""},"questions":[{"q":"","why":""}],"done":false}`;
}
function clean(c){
  c=c&&typeof c==='object'?c:{};
  const s=v=>typeof v==='string'?v.trim():'',inL=(v,l)=>l.includes(v)?v:'',arr=v=>Array.isArray(v)?v:[];
  return{title:s(c.title),org:s(c.org),orgType:inL(c.orgType,TYPES),orgEtc:c.orgType==='기타'?s(c.orgEtc):'',job:s(c.job),emp:c.emp==='기타'&&!s(c.empEtc)?'':inL(c.emp,EMPS),empEtc:c.emp==='기타'?s(c.empEtc):'',period:s(c.period),
    situation:s(c.situation),action:s(c.action),result:s(c.result),heart:s(c.heart),
    ach:arr(c.ach).map(a=>({a:inL(a&&a.a,AREAS)||AREAS[5],f:inL(a&&a.f,FORMS)||FORMS[2],t:s(a&&a.t),e:!!(a&&a.e)&&/\d/.test(s(a&&a.t))})).filter(a=>a.t).slice(0,3),
    con:inL(c.con,CON),
    comp:arr(c.comp).map(v=>{const n=NCS.find(x=>x.n===(v&&v.n));return n?{n:n.n,s:n.s.includes(v.s)?v.s:n.s[0],ev:s(v.ev)}:null}).filter(Boolean).slice(0,5),
    att:arr(c.att).filter(x=>ATT.includes(x)),skills:s(c.skills),
    fit:arr(c.fit).map(f=>({k:inL(f&&f.k,FIT),t:s(f&&f.t)})).filter(f=>f.k&&f.t),
    pub:s(c.pub),pri:s(c.pri),tip:s(c.tip)};
}
async function ivAsk(){
  iv.busy=true;iv.err='';renderIv();
  const S=await getAI();
  if(!S){iv.busy=false;iv.err='이 화면에서는 AI를 쓸 수 없어요. claude.ai에 로그인한 상태로 열어 주세요. 지금은 직접 입력으로 카드를 만들 수 있어요.';renderIv();return}
  try{
    const p=ivPrompt();let r;
    try{r=await S.json(p,{cache:false})}
    catch(e){if(e&&e.code)throw e;const t=(await S(p,{cache:false})).text;r=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}
    iv.card=clean(r&&r.card);
    iv.qs=(r&&Array.isArray(r.questions)?r.questions:[]).map(q=>({q:String((q&&q.q)||'').trim(),why:String((q&&q.why)||'').trim()})).filter(q=>q.q).slice(0,3);
    if(iv.rounds.length>=MAXR)iv.qs=[];
    iv.done=!iv.qs.length;
    iv.log.push({ai:true,t:String((r&&r.understood)||'경험을 정리했어요.'),qs:iv.qs,done:iv.done});
  }catch(e){
    iv.err=e&&e.code==='not_granted'?'AI 사용이 허용되지 않았어요. 직접 입력으로 카드를 만들 수 있어요.'
      :e&&e.code==='rate_limited'?'AI 사용량이 잠시 많아요. 1~2분 뒤에 다시 시도해 주세요.':'분석하지 못했어요. 다시 시도해 주세요.';
  }
  iv.busy=false;renderIv();
}
/* 인터뷰 칸에 적은 글을 직접 입력 양식으로 옮긴다. 사용자가 쓴 문장만 나눠 넣고, 새 내용은 만들지 않는다 */
/* 결과 복사하기: 화면의 설명·팁·버튼은 빼고, 지원서에 붙여 넣을 글(.ans)만 모은다. 글이 여러 개면 제목을 붙인다 */
function copyText(out){
  const tidy=x=>x.replace(/\r/g,'').split('\n').map(l=>l.replace(/[ \t]+$/,'')).join('\n').replace(/\n{3,}/g,'\n\n').trim();
  const bl=$$('.ans',out).map(a=>{const h=a.parentElement.querySelector('h3')||a.parentElement.querySelector('.note');return {h:h&&h!==a?h.textContent.trim():'',t:tidy(a.textContent)}}).filter(x=>x.t);
  return bl.length===1?bl[0].t:bl.map(x=>(x.h?`[${x.h}]\n`:'')+x.t).join('\n\n');
}
function addCopyAll(){
  const out=$('#useBody .out');if(!out||useBusy||$('.copyall',out))return;
  const as=$$('.ans',out).filter(a=>a.textContent.trim());if(!as.length)return;
  let top=as[0];while(top.parentElement&&top.parentElement!==out&&top.parentElement.parentElement!==out)top=top.parentElement;
  const n=copyText(out).length;
  const bar=document.createElement('div');bar.className='copyall';
  bar.innerHTML=`<button type="button" class="btn" data-copyall>결과 복사하기</button><span class="note">설명과 팁은 빼고 지원서에 쓸 글${as.length>1?` ${as.length}개`:''}만 모아 복사해요 · ${n}자</span>`;
  (top.parentElement===out?out:top.parentElement).insertBefore(bar,top);
}
new MutationObserver(()=>addCopyAll()).observe($('#useBody'),{childList:true,subtree:true});
/* 화면별 도움말: 탭 제목 아래 「이럴 땐?」 버튼 → 자주 막히는 질문 3~4개. 답은 미리 쓴 글이라 AI 없이도 보이고, 틀린 정보를 만들지 않는다 */
const HELP={
  home:[['무엇부터 하면 돼요?','「AI 인터뷰로 시작하기」를 눌러 경험 하나를 편하게 적어 보세요. 먼저 둘러보고 싶다면 「시연용 예시 카드 4장 넣기」로 완성된 카드를 볼 수 있어요.'],
    ['업적·역량·조직적합도는 뭐예요?','카드 한 장에 담기는 세 칸이에요. 업적은 숫자로 남는 성과, 역량은 어떤 능력을 보여 주는지, 조직적합도는 회사의 가치와 내가 맞는지예요.'],
    ['휴대폰에서도 똑같이 쓸 수 있어요?','네. 휴대폰에서는 메뉴가 화면 아래로 내려가고 기능은 똑같아요. 로그인하고 쓰면 PC에서 만든 카드를 휴대폰에서도 볼 수 있어요.'],
    ['카드는 어디에 저장돼요?',(window.claude&&window.claude.use)?'claude.ai에 로그인한 상태로 열면 내 claude.ai 계정에 저장돼서, 다시 열어도 그대로 있어요.':'로그인하고 쓰면 서버에 저장돼서 다른 기기에서도 「내 기록」으로 다시 볼 수 있어요. 로그인 없이 쓰면 어디에도 남지 않고, 새로고침하면 사라져요.']],
  interview:[['무엇을 써야 할지 모르겠어요','「경험 떠올리기 도우미」에서 내 상황과 해 본 활동만 고르면, 먼저 떠올려 볼 질문을 골라 드려요.','도우미 열기','#interview','rcopen'],
    ['숫자가 정확히 기억나지 않아요','"한 30분쯤"처럼 대략 적어도 괜찮아요. 카드에는 \'추정\'으로 표시되고, 자소서·면접 문장에서는 숫자 앞에 \'약\'을 붙여요.'],
    ['경험이 적어요. 이 경험 써도 될까요?','정해진 정답 경험은 없어요. 시험 준비, 혼자 세운 목표, 생활 속 작은 일도 무엇을 했고 어떻게 됐는지 말할 수 있으면 카드가 돼요. 회사·사람 이름처럼 알려지면 곤란한 내용만 빼 주세요.','도우미에서 골라 보기','#interview','rcopen'],
    ['AI 질문에 답하기 어려워요','모르는 질문은 비워 두면 건너뛰어요. 언제든 「이대로 카드 만들기」로 마칠 수 있어요.'],
    ['AI를 쓸 수 없다고 나와요','claude.ai에 로그인한 상태로 열면 쓸 수 있어요. 그 전에는 「직접 입력으로 만들기」를 누르면 적은 글을 카드 칸으로 옮겨 드려요.']],
  cards:[['카드를 고치고 싶어요','카드를 열어 수정하면 돼요. 상황·행동·결과를 바꾸면 AI가 업적·역량·조직적합도를 다시 정리해 줘요.'],
    ['공공 표현과 사기업 표현은 뭐가 달라요?','같은 경험을 공공기관에는 NCS 표현(예: 문제해결능력 › 문제처리)으로, 사기업에는 비즈니스 표현(예: 문제해결력)으로 보여 줘요. 위쪽 버튼으로 바꿔 볼 수 있어요.'],
    ['기여도는 뭐예요?','그 경험에서 내가 맡은 몫이에요(주도·참여 등). 적어 두면 면접에서 "본인 역할이 뭐였나요?"라는 질문에 바로 답할 수 있어요.'],
    ['빈 역량이 뭐예요?','카드가 한 장도 없는 역량이에요. 면접에서 그 역량을 물으면 꺼낼 카드가 없으니, 도우미에서 그 역량을 골라 질문을 받아 보세요.','도우미 열기','#interview','rcopen']],
  use:[['지원 준비는 꼭 해야 해요?','아니요, 선택이에요. 지원할 곳이 정해졌다면 지원 준비에 공고와 핵심가치를 넣어 두세요. 면접 준비·자소서 위의 「목표 지원처」로 그 곳을 고르면, 같은 질문이라도 그 곳에 맞는 카드와 답변으로 준비돼요. 정해지지 않았다면 「목표 없이」로 내 카드만으로 준비하면 돼요.'],
    ['카드가 없어도 쓸 수 있어요?','맞는 경험을 골라 드리려면 카드가 한 장 이상 있어야 해요. 「AI 인터뷰」에서 먼저 카드를 만들어 주세요.','AI 인터뷰로 가기','#interview',''],
    ['결과를 지원서에 붙여 넣으려면?','결과 위의 「결과 복사하기」를 누르면 설명과 팁은 빼고 지원서에 쓸 글만 복사돼요. 공백 포함·제외 글자 수도 알려 드려요.'],
    ['자소서에 글자 수 제한이 있어요','자소서 탭의 \'글자 수 제한\' 칸에 숫자를 넣으면 그 길이에 맞춰 초안을 쓰고, 초안 옆에 글자 수를 함께 보여 줘요.'],
    ['공공기관과 사기업 중 무엇을 골라요?','지원하는 곳에 맞춰 고르세요. 같은 카드라도 고른 곳에 맞는 표현으로 바꿔 써요.'],
    ['AI 추천과 규칙 추천은 뭐가 달라요?','AI 추천은 AI가 질문을 읽고 카드를 골라 답변 초안까지 써 줘요. AI를 쓸 수 없거나 답하지 못하면, 질문의 낱말과 카드의 역량을 맞춰 고르는 규칙 추천을 보여 드려요. 규칙 추천은 글을 지어내지 않고 카드 내용만 보여 줘요.'],
    ['같은 카드가 여러 질문에 나와요','면접 준비의 「질문-카드 연결표」에서 겹치는 카드를 확인하고, 「2순위 카드로 바꾸기」로 질문마다 다른 경험을 보여 주세요.']],
  records:[['내 기록은 누가 볼 수 있어요?','로그인한 나만 볼 수 있어요. 다른 사람은 내 기록을 읽거나 고칠 수 없고, 관리자도 종류별 개수와 날짜만 봐요.'],
    ['지우면 되돌릴 수 있어요?','지운 기록은 되돌릴 수 없어요. 지우기 전에 한 번 더 물어봐요.'],
    ['로그인 없이 쓴 내용도 옮겨져요?','아니요. 로그인 없이 쓴 내용은 어디에도 남지 않아서 옮길 수 없어요.']]};
function setupHelp(){
  for(const k of Object.keys(HELP)){
    const sec=document.getElementById('v-'+k),head=sec&&sec.querySelector('.head');if(!head||head.querySelector('.helpbtn'))continue;
    const b=document.createElement('button');b.type='button';b.className='helpbtn';b.dataset.help=k;b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','help-'+k);
    b.innerHTML='<i aria-hidden="true">?</i>이럴 땐?';head.firstElementChild.appendChild(b);
    const box=document.createElement('div');box.className='helpbox';box.id='help-'+k;box.hidden=true;box.setAttribute('role','region');box.setAttribute('aria-label','도움말');
    box.innerHTML=`<div class="row"><h2>이럴 땐 이렇게 해 보세요</h2><button type="button" class="btn plain sm" data-helpclose="${k}">닫기</button></div>`
      +HELP[k].map(([q,a,l,h,x])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p>${l?`<a href="${h}"${x?` data-${x}`:''}>${esc(l)} →</a>`:''}</details>`).join('');
    head.after(box);
  }
}
setupHelp();
function ivToForm(){
  const raw=(iv.story||$('#ivStory')?.value||'').trim(),memo=(iv.memo||$('#ivMemo')?.value||'').trim();
  const body=raw.replace(/^\[떠올린 질문\].*$/gm,'').trim();
  if(!body)return memo?{memo}:{};
  const ss=(body.match(/[^.!?。\n]+[.!?。]?/g)||[]).map(x=>x.trim()).filter(Boolean);
  const c={memo,story:body,_moved:true};
  /* 첫 문장이 '…해서, …했어요'처럼 상황과 행동을 함께 담으면 쉼표에서 나눠요 */
  if(ss.length<=2){const m=ss[0].match(/^(.{6,}?(?:어서|아서|해서|였어서|는데|었는데|았는데|였는데|지만|라서|이라서|니까)),\s*(.{6,})$/);if(m)ss.splice(0,1,m[1],m[2])}
  /* 끝 문장이 결과를 말하면(결국·그 결과·덕분에·줄었어요·끝냈어요 등) 결과 칸으로 보내요 */
  const RES=/^(결국|그 결과|결과적으로|덕분에|그 덕분에|마침내|최종적으로|그 뒤로|그 후로|이후)|줄었|늘었|올랐|높아졌|낮아졌|빨라졌|달성|완료|끝냈|마쳤|받았|선정|수상|합격|해결됐|해결되었|칭찬/;
  let k=ss.length;while(k>1&&RES.test(ss[k-1]))k--;
  if(k===ss.length&&ss.length>=3)k=ss.length-1;
  /* '그래서·그때·제가'처럼 행동이 시작되는 문장 앞까지는 상황으로 둬요 */
  let a=1;const ACT=/^(그래서|그러자|그때|이에|그래서 저는|저는|제가|직접|먼저)/;for(let i=1;i<k;i++){if(ACT.test(ss[i])){a=i;break}}
  if(a>=k)a=Math.min(1,k);
  if(ss.length>=2){c.situation=ss.slice(0,a).join(' ');c.action=ss.slice(a,k).join(' ');c.result=ss.slice(k).join(' ')}
  return c;
}
function ivStart(){
  const t=$('#ivStory').value.trim();
  if(t.replace(/^\[떠올린 질문\].*$/gm,'').trim().length<10){$('#ivStory').focus();return}
  iv.memo=($('#ivMemo')?.value||'').trim();
  iv.story=t;iv.log.push({me:true,t});ivAsk();
}
function ivSend(){
  const ans=iv.qs.map((q,i)=>({q:q.q,a:($('#iva'+i)?.value||'').trim()}));
  iv.rounds.push(ans);
  iv.log.push({me:true,t:ans.map(x=>`${x.q}\n→ ${x.a||'건너뛰었어요'}`).join('\n\n')});
  iv.qs=[];ivAsk();
}
/* 경험 떠올리기 도우미: 상황·해 본 활동·보여 주고 싶은 역량을 고르면 기억을 꺼내는 맞춤 질문을 만든다 */
const RCS=['학생·첫 취업','재직 중','경력 있는 구직'];
const RCWORK=['일상 업무','문제 해결·업무 개선','고객·민원 응대','부서 간 협업·조율','새 업무·제도 도입','보고서·기획','예산·비용 관리','실수·위기 대응','후배 교육·인수인계'];
const RCA={'학생·첫 취업':['수업 팀 과제','아르바이트','동아리·학회','봉사활동','공모전·프로젝트','인턴·현장실습','자격증·시험 준비','학생회·행사 운영','혼자 세운 목표','생활 속 문제 해결'],
  '재직 중':RCWORK,'경력 있는 구직':[...RCWORK,'쉬는 동안 한 일']};
/* 기본 질문 데이터: 상황(sit)·활동(act)·역량(n, s)·태그로 골라 바로 보여 준다. chk가 있는 항목은 사실·기준 확인이 필요하다
   (문서: docs/경험 떠올리기 질문 데이터.md) */
const RCQ=[
{id:"rq01",sit:["학생·첫 취업"],act:"수업 팀 과제",n:"대인관계능력",s:"갈등관리능력",q:"팀원과 의견이 달라 과제 방향이 흔들린 적이 있나요?",ex:"주제를 두고 의견이 갈렸을 때 기준을 정해 합의한 일 등",hint:"누구와 어떤 점이 달랐는지, 내가 꺼낸 말이나 제안이 무엇이었는지 떠올려 보세요.",tags:["갈등", "협업", "합의", "면접 단골"],num:false,start:true,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq02",sit:["학생·첫 취업"],act:"수업 팀 과제",n:"자원관리능력",s:"시간관리능력",q:"마감이 빠듯해 일정을 다시 짠 적이 있나요?",ex:"역할을 나누고 중간 점검 날짜를 정한 일 등",hint:"마감까지 며칠 남았는지, 몇 명이 무엇을 맡았는지 숫자로 떠올려 보세요.",tags:["일정", "마감", "역할 분담"],num:true,start:true},
{id:"rq03",sit:["학생·첫 취업"],act:"수업 팀 과제",n:"의사소통능력",s:"의사표현능력",q:"발표를 맡아 내용을 쉽게 전달하려고 바꾼 점이 있나요?",ex:"어려운 용어를 예시로 바꾼 일 등",hint:"바꾸기 전과 후에 청중의 반응이나 평가가 어떻게 달랐는지 떠올려 보세요.",tags:["발표", "전달"],num:false,start:true},
{id:"rq04",sit:["학생·첫 취업"],act:"아르바이트",n:"대인관계능력",s:"고객서비스능력",q:"손님의 불만을 직접 해결한 적이 있나요?",ex:"환불 대신 대안을 제안해 손님이 만족한 일 등",hint:"손님이 무엇 때문에 불편했는지, 내가 한 말과 행동, 손님의 마지막 반응을 떠올려 보세요.",tags:["고객", "불만", "응대", "면접 단골"],num:false,start:true,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq05",sit:["학생·첫 취업"],act:"아르바이트",n:"문제해결능력",s:"문제처리능력",q:"일하면서 비효율적이라고 느껴 방식을 바꿔 본 적이 있나요?",ex:"재고 정리 순서를 바꿔 마감 시간을 줄인 일 등",hint:"바꾸기 전과 후에 걸린 시간이나 실수 횟수를 떠올려 보세요.",tags:["개선", "효율"],num:true,start:true},
{id:"rq06",sit:["학생·첫 취업"],act:"아르바이트",n:"직업윤리",s:"근로윤리",q:"아무도 보지 않아도 원칙을 지킨 일이 있나요?",ex:"정산 금액이 맞지 않을 때 끝까지 확인한 일 등",hint:"그때 쉽게 넘어갈 수 있었던 방법과, 그래도 원칙을 지킨 이유를 떠올려 보세요.",tags:["원칙", "성실", "정직"],num:false,start:true},
{id:"rq07",sit:["학생·첫 취업"],act:"동아리·학회",n:"대인관계능력",s:"리더십능력",q:"모임을 이끌거나 참여를 늘리려고 시도한 일이 있나요?",ex:"출석이 줄어 활동 방식을 바꾼 일 등",hint:"시도하기 전과 후의 참여 인원이 몇 명이었는지 떠올려 보세요.",tags:["리더십", "참여", "운영"],num:true,start:false},
{id:"rq08",sit:["학생·첫 취업"],act:"동아리·학회",n:"자원관리능력",s:"예산관리능력",q:"적은 예산으로 행사나 활동을 꾸려 본 적이 있나요?",ex:"회비 안에서 항목별로 비용을 나눠 쓴 일 등",hint:"전체 예산이 얼마였고, 어디서 얼마를 아꼈는지 떠올려 보세요.",tags:["예산", "행사"],num:true,start:false},
{id:"rq09",sit:["학생·첫 취업"],act:"봉사활동",n:"직업윤리",s:"공동체윤리",q:"다른 사람을 위해 처음 맡은 일보다 더 해 본 적이 있나요?",ex:"정해진 시간이 끝난 뒤에도 남아 마무리를 도운 일 등",hint:"왜 더 하기로 했는지, 그 덕분에 무엇이 달라졌는지 떠올려 보세요.",tags:["봉사", "책임감", "공동체"],num:false,start:true},
{id:"rq10",sit:["학생·첫 취업"],act:"봉사활동",n:"의사소통능력",s:"경청능력",q:"도움받는 분의 이야기를 듣고 방식을 바꾼 적이 있나요?",ex:"어르신께 설명하는 방식을 바꾼 일 등",hint:"그분이 어떤 말을 했고, 그 말을 듣고 내가 무엇을 바꿨는지 떠올려 보세요.",tags:["경청", "배려"],num:false,start:true},
{id:"rq11",sit:["학생·첫 취업"],act:"공모전·프로젝트",n:"문제해결능력",s:"사고력",q:"여러 아이디어 중 하나를 고른 기준이 있었나요?",ex:"대안 두세 개를 장단점으로 비교해 고른 일 등",hint:"비교한 대안이 몇 개였고, 어떤 기준으로 골랐는지 떠올려 보세요.",tags:["아이디어", "대안 비교", "판단"],num:false,start:false},
{id:"rq12",sit:["학생·첫 취업"],act:"공모전·프로젝트",n:"정보능력",s:"정보처리능력",q:"자료를 찾고 정리해 근거로 쓴 적이 있나요?",ex:"설문이나 통계를 모아 표로 정리한 일 등",hint:"자료를 몇 개 모았는지, 그 자료로 무엇을 증명했는지 떠올려 보세요.",tags:["자료 조사", "근거"],num:true,start:false},
{id:"rq13",sit:["학생·첫 취업"],act:"공모전·프로젝트",n:"정보능력",s:"컴퓨터활용능력",q:"새 프로그램을 배워 결과물에 써 본 적이 있나요?",ex:"디자인 도구나 엑셀 함수를 익혀 쓴 일 등",hint:"배우는 데 걸린 기간과, 그 덕분에 줄어든 작업 시간을 떠올려 보세요.",tags:["도구", "학습"],num:true,start:false},
{id:"rq14",sit:["학생·첫 취업"],act:"인턴·현장실습",n:"조직이해능력",s:"업무이해능력",q:"맡은 일이 조직 안에서 어떤 의미인지 파악하려고 한 적이 있나요?",ex:"업무 흐름을 그려 보고 담당자에게 질문한 일 등",hint:"내 일 앞뒤로 어떤 사람이 무슨 일을 했는지 떠올려 보세요.",tags:["조직 이해", "업무 흐름"],num:false,start:false},
{id:"rq15",sit:["학생·첫 취업"],act:"인턴·현장실습",n:"의사소통능력",s:"문서작성능력",q:"보고서나 문서를 만들고 피드백을 받아 고친 적이 있나요?",ex:"담당자 의견을 듣고 핵심만 한 장으로 줄인 일 등",hint:"어떤 피드백을 받았고, 고친 뒤 무엇이 나아졌는지 떠올려 보세요.",tags:["문서", "피드백"],num:false,start:false},
{id:"rq16",sit:["학생·첫 취업"],act:"자격증·시험 준비",n:"자기개발능력",s:"자기관리능력",q:"공부 계획을 세우고 지키려고 쓴 방법이 있나요?",ex:"하루 공부량을 정하고 기록한 일 등",hint:"몇 주 동안, 하루 몇 시간씩 했는지, 계획을 얼마나 지켰는지 떠올려 보세요.",tags:["계획", "꾸준함", "시험"],num:true,start:true},
{id:"rq17",sit:["학생·첫 취업"],act:"자격증·시험 준비",n:"자기개발능력",s:"자아인식능력",q:"성적이 오르지 않아 공부 방법을 바꾼 적이 있나요?",ex:"오답 노트로 약한 단원을 찾은 일 등",hint:"바꾸기 전과 후의 점수나 정답률을 떠올려 보세요.",tags:["실패", "개선", "시험", "면접 단골"],num:true,start:true,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq18",sit:["학생·첫 취업"],act:"학생회·행사 운영",n:"자원관리능력",s:"인적자원관리능력",q:"사람들에게 역할을 나눠 맡긴 적이 있나요?",ex:"각자 잘하는 일을 보고 담당을 정한 일 등",hint:"몇 명에게 어떤 기준으로 역할을 나눴는지 떠올려 보세요.",tags:["역할 분담", "운영"],num:true,start:false},
{id:"rq19",sit:["학생·첫 취업"],act:"학생회·행사 운영",n:"대인관계능력",s:"협상능력",q:"다른 단체나 담당 부서와 조율해 본 적이 있나요?",ex:"장소나 예산을 두고 협의한 일 등",hint:"서로 원하는 것이 무엇이었고, 어떻게 합의했는지 떠올려 보세요.",tags:["협상", "조율"],num:false,start:false},
{id:"rq20",sit:["학생·첫 취업"],act:"혼자 세운 목표",n:"자기개발능력",s:"경력개발능력",q:"진로를 위해 스스로 찾아서 해 본 일이 있나요?",ex:"직무 강의를 듣고 작은 결과물을 만들어 본 일 등",hint:"무엇을 계기로 시작했고, 얼마 동안 무엇을 했는지 떠올려 보세요.",tags:["진로", "자기주도"],num:false,start:true},
{id:"rq21",sit:["학생·첫 취업"],act:"혼자 세운 목표",n:"자기개발능력",s:"자기관리능력",q:"꾸준히 지켜 온 습관이나 목표가 있나요?",ex:"매일 운동하기, 독서 기록 등",hint:"얼마나 오래, 몇 번이나 지켰는지 숫자로 떠올려 보세요.",tags:["습관", "꾸준함"],num:true,start:true},
{id:"rq22",sit:["학생·첫 취업"],act:"생활 속 문제 해결",n:"문제해결능력",s:"문제처리능력",q:"주변의 불편을 직접 나서서 해결한 적이 있나요?",ex:"모임 공지 방식을 바꿔 연락 누락을 줄인 일 등",hint:"누가 어떤 불편을 겪었고, 해결한 뒤 무엇이 달라졌는지 떠올려 보세요.",tags:["문제 해결", "주도"],num:false,start:true},
{id:"rq23",sit:["학생·첫 취업"],act:"생활 속 문제 해결",n:"자원관리능력",s:"예산관리능력",q:"정해진 돈으로 계획을 세워 꾸린 적이 있나요?",ex:"여행이나 모임 비용을 나눠 관리한 일 등",hint:"전체 금액과 몇 명이 함께했는지, 남거나 모자란 돈을 어떻게 처리했는지 떠올려 보세요.",tags:["예산", "계획"],num:true,start:true},
{id:"rq24",sit:["재직 중", "경력 있는 구직"],act:"일상 업무",n:"직업윤리",s:"근로윤리",q:"반복 업무에서 실수를 줄이려고 나만의 방법을 쓴 적이 있나요?",ex:"체크리스트를 만들어 확인한 일 등",hint:"쓰기 전과 후의 실수나 재작업 횟수를 떠올려 보세요.",tags:["성실", "실수 방지"],num:true,start:true,chk:"확인 필요: 성실하게 일한 경험을 직업윤리(근로윤리)로 볼지, 자기개발능력(자기관리능력)으로 볼지 기준 확인이 필요해요"},
{id:"rq25",sit:["재직 중", "경력 있는 구직"],act:"일상 업무",n:"수리능력",s:"기초통계능력",q:"업무 결과를 숫자로 모아 정리해 본 적이 있나요?",ex:"처리 건수나 걸린 시간을 월별로 모은 일 등",hint:"어떤 숫자를 몇 달 동안 모았고, 그 숫자로 무엇을 알게 됐는지 떠올려 보세요.",tags:["숫자", "기록"],num:true,start:true},
{id:"rq26",sit:["재직 중", "경력 있는 구직"],act:"문제 해결·업무 개선",n:"문제해결능력",s:"문제처리능력",q:"같은 문제가 반복돼 원인을 찾아 고친 적이 있나요?",ex:"재문의가 많아 안내문을 바꾼 일 등",hint:"문제가 얼마나 자주 생겼고, 고친 뒤 얼마나 줄었는지 떠올려 보세요.",tags:["개선", "원인 분석"],num:true,start:false},
{id:"rq27",sit:["재직 중", "경력 있는 구직"],act:"문제 해결·업무 개선",n:"정보능력",s:"컴퓨터활용능력",q:"엑셀이나 프로그램으로 손으로 하던 일을 줄인 적이 있나요?",ex:"수작업 집계를 함수나 서식으로 바꾼 일 등",hint:"바꾸기 전과 후에 한 번 하는 데 걸린 시간을 떠올려 보세요.",tags:["자동화", "도구"],num:true,start:false},
{id:"rq28",sit:["재직 중", "경력 있는 구직"],act:"고객·민원 응대",n:"대인관계능력",s:"고객서비스능력",q:"까다로운 민원을 끝까지 해결한 적이 있나요?",ex:"규정 안에서 대안을 찾아 안내한 일 등",hint:"고객이 처음에 요구한 것, 내가 제시한 대안, 마지막 반응을 떠올려 보세요.",tags:["고객", "민원", "면접 단골"],num:false,start:false,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq29",sit:["재직 중", "경력 있는 구직"],act:"고객·민원 응대",n:"의사소통능력",s:"경청능력",q:"고객의 말에서 진짜 원하는 것을 찾아낸 적이 있나요?",ex:"겉으로 한 요청과 다른 진짜 불편을 찾아 해결한 일 등",hint:"고객이 한 말과, 내가 다시 물어서 알게 된 내용을 떠올려 보세요.",tags:["경청", "고객"],num:false,start:false},
{id:"rq30",sit:["재직 중", "경력 있는 구직"],act:"부서 간 협업·조율",n:"대인관계능력",s:"갈등관리능력",q:"다른 부서와 입장이 달라 조율한 적이 있나요?",ex:"일정이나 기준을 두고 양쪽이 받아들일 안을 만든 일 등",hint:"두 쪽이 각각 원한 것과, 내가 제안한 절충안을 떠올려 보세요.",tags:["갈등", "협업", "조율", "면접 단골"],num:false,start:false,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq31",sit:["재직 중", "경력 있는 구직"],act:"부서 간 협업·조율",n:"조직이해능력",s:"조직체제이해능력",q:"결재나 협조를 누구에게 받아야 하는지 파악해 일을 빨리 끝낸 적이 있나요?",ex:"담당 부서와 결재 순서를 미리 확인한 일 등",hint:"원래 걸리던 기간과 줄어든 기간을 떠올려 보세요.",tags:["조직 이해", "절차"],num:true,start:false},
{id:"rq32",sit:["재직 중", "경력 있는 구직"],act:"새 업무·제도 도입",n:"기술능력",s:"기술선택능력",q:"새 시스템이나 도구를 고르거나 도입하는 데 참여한 적이 있나요?",ex:"여러 업무 도구를 비교해 추천한 일 등",hint:"비교한 도구가 몇 개였고, 어떤 기준으로 골랐는지 떠올려 보세요.",tags:["도입", "비교"],num:false,start:false,chk:"확인 필요: 업무용 소프트웨어를 고른 경험을 기술능력(기술선택능력)으로 볼지, 정보능력으로 볼지 기준 확인이 필요해요"},
{id:"rq33",sit:["재직 중", "경력 있는 구직"],act:"새 업무·제도 도입",n:"자기개발능력",s:"경력개발능력",q:"처음 맡은 업무를 빠르게 익히려고 쓴 방법이 있나요?",ex:"업무 매뉴얼을 직접 정리하며 익힌 일 등",hint:"익히는 데 걸린 기간과, 혼자 처리하게 된 시점을 떠올려 보세요.",tags:["학습", "적응"],num:true,start:true},
{id:"rq34",sit:["재직 중", "경력 있는 구직"],act:"보고서·기획",n:"의사소통능력",s:"문서작성능력",q:"보고서를 짧게 줄이거나 읽기 쉽게 바꾼 적이 있나요?",ex:"핵심만 한 장으로 정리한 일 등",hint:"몇 장을 몇 장으로 줄였는지, 받은 사람의 반응을 떠올려 보세요.",tags:["문서", "보고"],num:true,start:false},
{id:"rq35",sit:["재직 중", "경력 있는 구직"],act:"보고서·기획",n:"수리능력",s:"도표작성능력",q:"숫자 자료를 표나 그래프로 만들어 설명한 적이 있나요?",ex:"월별 실적을 그래프로 만들어 보고한 일 등",hint:"어떤 숫자를 어떤 모양으로 보여 줬고, 그 자료로 무엇이 결정됐는지 떠올려 보세요.",tags:["도표", "보고"],num:true,start:false},
{id:"rq36",sit:["재직 중", "경력 있는 구직"],act:"예산·비용 관리",n:"자원관리능력",s:"예산관리능력",q:"비용을 아끼거나 예산 안에서 일을 끝낸 적이 있나요?",ex:"견적을 비교해 구매 비용을 줄인 일 등",hint:"원래 예상 비용과 실제로 쓴 비용을 떠올려 보세요.",tags:["예산", "절감"],num:true,start:false},
{id:"rq37",sit:["재직 중", "경력 있는 구직"],act:"예산·비용 관리",n:"조직이해능력",s:"경영이해능력",q:"내 업무가 조직의 비용이나 수익에 주는 영향을 따져 본 적이 있나요?",ex:"처리 시간을 인건비로 바꿔 계산해 본 일 등",hint:"한 건, 한 달 기준으로 얼마의 차이가 나는지 떠올려 보세요.",tags:["비용", "성과 환산"],num:true,start:false},
{id:"rq38",sit:["재직 중", "경력 있는 구직"],act:"실수·위기 대응",n:"문제해결능력",s:"사고력",q:"실수를 발견하고 피해를 줄이려고 빠르게 움직인 적이 있나요?",ex:"발송 오류를 바로 알리고 정정한 일 등",hint:"발견하고 대응하기까지 걸린 시간과, 막은 피해의 크기를 떠올려 보세요.",tags:["위기", "실패", "대응", "면접 단골"],num:true,start:false,chk:"확인 필요: 면접에서 자주 묻는 유형이라는 근거(기관 기출, 채용 자료)를 아직 확인하지 않았어요"},
{id:"rq39",sit:["재직 중", "경력 있는 구직"],act:"실수·위기 대응",n:"직업윤리",s:"근로윤리",q:"내 실수를 숨기지 않고 먼저 알린 적이 있나요?",ex:"잘못 처리한 건을 상사에게 먼저 보고하고 바로잡은 일 등",hint:"알리기까지 고민한 점과, 알린 뒤 어떻게 수습했는지 떠올려 보세요.",tags:["정직", "책임감"],num:false,start:false},
{id:"rq40",sit:["재직 중", "경력 있는 구직"],act:"후배 교육·인수인계",n:"대인관계능력",s:"팀워크능력",q:"후배나 새 동료가 일을 빨리 익히도록 도운 적이 있나요?",ex:"인수인계 문서를 만들어 전달한 일 등",hint:"도운 사람이 몇 명이었고, 혼자 일하게 되기까지 걸린 기간을 떠올려 보세요.",tags:["교육", "인수인계", "협업"],num:true,start:false,chk:"확인 필요: 후배를 가르친 경험은 리더십능력(코칭)으로도 볼 수 있어, 어느 세부 요소로 연결할지 기준 확인이 필요해요"},
{id:"rq41",sit:["경력 있는 구직"],act:"쉬는 동안 한 일",n:"자기개발능력",s:"경력개발능력",q:"쉬는 동안 다음 일을 위해 준비한 것이 있나요?",ex:"교육을 수료하거나 직무 공부를 한 일 등",hint:"무엇을 몇 달 동안 했고, 그 결과로 무엇을 할 수 있게 됐는지 떠올려 보세요.",tags:["공백기", "준비"],num:true,start:true},
{id:"rq42",sit:["경력 있는 구직"],act:"쉬는 동안 한 일",n:"자기개발능력",s:"자아인식능력",q:"지난 일을 돌아보며 나의 강점과 약점을 정리해 본 적이 있나요?",ex:"이전 업무 성과를 다시 정리하며 강점을 찾은 일 등",hint:"정리하면서 새로 알게 된 점과, 앞으로 바꾸려는 점을 떠올려 보세요.",tags:["공백기", "자기 이해"],num:false,start:true},
{id:"rq43",sit:["학생·첫 취업"],act:"수업 팀 과제",n:"수리능력",s:"도표작성능력",q:"조사한 숫자를 표나 그래프로 정리해 발표에 쓴 적이 있나요?",ex:"설문 결과를 그래프로 바꿔 보여 준 일 등",hint:"어떤 숫자를 몇 개 모았고, 그래프로 보여 주니 무엇이 더 분명해졌는지 떠올려 보세요.",tags:["도표", "발표", "자료"],num:true,start:true},
{id:"rq44",sit:["학생·첫 취업"],act:"아르바이트",n:"수리능력",s:"기초연산능력",q:"매출이나 재고, 정산 숫자에서 틀린 곳을 찾거나 줄인 적이 있나요?",ex:"마감 정산 차액의 원인을 찾은 일 등",hint:"얼마가 맞지 않았고, 확인 방법을 바꾼 뒤 틀리는 일이 얼마나 줄었는지 떠올려 보세요.",tags:["정산", "계산", "꼼꼼함"],num:true,start:true},
{id:"rq45",sit:["학생·첫 취업"],act:"공모전·프로젝트",n:"수리능력",s:"기초통계능력",q:"설문이나 자료에서 평균, 비율을 구해 주장의 근거로 쓴 적이 있나요?",ex:"응답자 비율로 문제의 크기를 보여 준 일 등",hint:"몇 명에게 물었고, 어떤 비율이 나왔으며, 그 숫자로 무엇을 설득했는지 떠올려 보세요.",tags:["통계", "근거", "설문"],num:true,start:false},
{id:"rq46",sit:["학생·첫 취업"],act:"인턴·현장실습",n:"기술능력",s:"기술이해능력",q:"처음 보는 장비나 시스템의 사용법을 익혀 업무에 써 본 적이 있나요?",ex:"현장 장비 설명서를 읽고 직접 다뤄 본 일 등",hint:"익히는 데 걸린 기간과, 혼자 다루게 된 뒤 맡게 된 일을 떠올려 보세요.",tags:["장비", "시스템", "학습"],num:true,start:false},
{id:"rq47",sit:["학생·첫 취업"],act:"공모전·프로젝트",n:"기술능력",s:"기술적용능력",q:"배운 기술이나 도구를 과제에 맞게 바꿔 적용해 본 적이 있나요?",ex:"코딩, 3D 프린터, 영상 편집 기술을 과제에 맞춰 쓴 일 등",hint:"어떤 기술을 무엇에 맞게 바꿨고, 그 덕분에 결과물이 어떻게 달라졌는지 떠올려 보세요.",tags:["기술 적용", "도구"],num:false,start:false,chk:"확인 필요: 코딩·영상 편집 같은 컴퓨터 작업을 기술능력(기술적용능력)으로 볼지, 정보능력(컴퓨터활용능력)으로 볼지 기준 확인이 필요해요"},
{id:"rq48",sit:["학생·첫 취업"],act:"생활 속 문제 해결",n:"기술능력",s:"기술선택능력",q:"고장 나거나 불편한 물건을 해결할 방법을 비교해 골라 본 적이 있나요?",ex:"수리, 교체, 대체품 중에서 비용과 시간을 따져 고른 일 등",hint:"비교한 방법이 몇 가지였고, 비용이나 시간이 얼마나 차이 났는지 떠올려 보세요.",tags:["비교", "선택", "비용"],num:true,start:true}];
/* 고르는 규칙: 고른 상황·활동에 맞는 질문 중, 보여 주고 싶은 역량 > 카드가 없는 역량 > (카드가 없을 때) 처음 쓰는 사람용 > 숫자를 끌어내는 질문 순으로 활동마다 2개 */
function rcPick(){
  const zero=new Set(cards.length?compCount().filter(x=>!x.c).map(x=>x.n):[]);
  const sc=q=>(rcComps.includes(q.n)?4:0)+(zero.has(q.n)?2:0)+(!cards.length&&q.start?1:0)+(q.num?0.5:0);
  return rcActs.flatMap(a=>RCQ.filter(q=>q.act===a&&q.sit.includes(rcSit)).sort((x,y)=>sc(y)-sc(x)).slice(0,2));
}
/* ---- 경험 떠올리기 · AI 추천 ----
   설정: config.js (window.CC_CONFIG.ai) / 고정 지시: prompts/system-prompt.md
   요청: {task, version, situation, activities, wantComps, emptyComps, existingCards, max, candidates:[{id,act,comp,q,tags,num,start}]}
   답:   {picks:[{id, reason}], message}  — candidates 안의 id만 인정하고, 못 받으면 규칙 추천을 보여 준다 */
const CFG=(()=>{const c=(window.CC_CONFIG&&window.CC_CONFIG.ai)||{};
  const ep=typeof c.endpoint==='string'?c.endpoint.trim():'';
  return{mode:c.mode==='claude'?'claude':c.mode==='local'&&ep?'local':'none',endpoint:ep,path:c.systemPromptPath||'prompts/system-prompt.md',max:Math.min(5,Math.max(1,Math.round(+c.maxPicks)||3)),timeout:Math.max(3000,+c.timeoutMs||20000)}})();
/* 'local': 내 컴퓨터의 테스트 서버(tools/ai-test-server.py)로 요청을 보내고, 하위 에이전트가 시스템 프롬프트를 지시로 받아 답한다 */
async function rcLocal(req){
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),CFG.timeout);
  try{
    const res=await fetch(CFG.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({request:req}),signal:ac.signal});
    if(res.status===503)throw Object.assign(new Error('no agent'),{code:'noagent'});
    if(res.status===504)throw Object.assign(new Error('timeout'),{code:'timeout'});
    if(!res.ok)throw Object.assign(new Error('server'),{code:'server'});
    return await res.json();
  }catch(e){if(e&&e.name==='AbortError')throw Object.assign(new Error('timeout'),{code:'timeout'});if(e&&e.code)throw e;throw Object.assign(new Error('server'),{code:'server'})}
  finally{clearTimeout(tm)}
}
let rcAi={key:'',state:'idle',picks:[],msg:'',why:''},rcSysText=null;
const rcKey=()=>JSON.stringify([rcSit,rcActs,rcComps,cards.length]);
const rcCands=()=>RCQ.filter(q=>q.sit.includes(rcSit)&&rcActs.includes(q.act));
/* 규칙 추천의 이유 (커리어 카드 코치 말투). used에 이미 쓴 근거는 건너뛰어 같은 문장이 반복되지 않게 한다 */
function rcWhy(q,used){
  const zero=new Set(cards.length?compCount().filter(x=>!x.c).map(x=>x.n):[]),u=used||new Set(),c=pName(q.n);
  const opts=[
    rcComps.includes(q.n)&&['want',`고른 ${rcJo(c,'이','가')} 바로 드러나는 장면이에요`],
    zero.has(q.n)&&!q.chk&&['zero',`아직 비어 있는 '${c}' 칸을 채울 수 있어요`],
    !cards.length&&q.start&&['start','준비 없이 꺼내기 좋은 이야기예요'],
    q.num&&['num','숫자가 남아 있으면 업적 칸이 바로 채워져요'],
    ['act',`'${q.act}'에서 먼저 꺼내 보기 좋은 이야기예요`],
    !q.chk&&['comp',`'${c}'을(를) 보여 줄 카드 재료가 돼요`]].filter(Boolean);
  const o=opts.find(x=>x[0]==='want'||x[0]==='zero'||!u.has(x[0]))||opts[0];u.add(o[0]);if(used&&used.kinds)used.kinds.push(o[0]);return o[1];
}
/* 사용자 유형별: 이유 둘째 문장(먼저 말할 것)과 꿀팁. 같은 문장이 반복되지 않게 순서대로 쓴다 */
const RCTYPE={
  '학생·첫 취업':{say:[['','작은 경험도 자소서와 면접에 쓸 첫 카드가 돼요.'],['s','처음이라도 한 가지만 떠올리면 충분히 시작할 수 있어요.'],['','짧게 시작해도 나중에 다듬어 쓸 수 있어요.']],
    tip:[['','기억나는 만큼만 한 줄로 먼저 적어 보세요.'],['n','정확한 숫자가 없으면 \'약\'을 붙여 적어도 괜찮아요.'],['x','잘 쓰려고 하기보다 그때 한 말을 그대로 옮겨 보세요.'],['','누가 시켜서인지 스스로인지 한 마디만 덧붙여 보세요.']]},
  '재직 중':{say:[['','이런 장면이 있었다면 연봉협상 보고서에 그대로 옮길 수 있어요.'],['','바꾼 부분이 있었다면 내 기여를 또렷하게 보여 줄 수 있어요.'],['','성과 정리 때 다시 찾지 않아도 되는 카드가 돼요.']],
    tip:[['','팀의 결과와 내 몫을 나눠 적어 보세요.'],['n','바꾸기 전 방식을 한 줄 먼저 적으면 비교가 쉬워져요.'],['','누가 시켰는지, 스스로 했는지도 함께 적어 두세요.']]},
  '경력 있는 구직':{say:[['','새 회사에서도 이어서 보여 줄 수 있어요.'],['','직무가 바뀌어도 옮겨 갈 수 있는 경험이에요.'],['','그런 장면이 있었다면 경력 면접의 답으로 쓸 수 있어요.']],
    tip:[['','이전 회사 사정보다 새 직무와 이어지는 부분을 적어 보세요.'],['','회사 안에서만 쓰던 말은 누구나 아는 말로 바꿔 적어 보세요.'],['','지원할 직무에서 같은 일을 한다면 어떻게 할지도 덧붙여 보세요.']]}};
/* 아직 안 쓴 것 중 질문 값에 맞는 첫 문장 */
const rcPickLine=(list,q,used)=>{const ok=([f])=>!f||(f==='s'&&q.start)||(f==='n'&&q.num)||(f==='x'&&!q.num);
  const hit=list.find(x=>ok(x)&&!used.has(x[1]))||list.find(ok)||list[0];used.add(hit[1]);return hit[1];};
const rcJo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+(c>=0&&c<11172&&c%28?a:b)};
function rcTitle(q,kind){if(q.chk)return kind==='start'?'처음 꺼내기 쉬운 장면 카드':kind==='num'?'업적 칸을 채울 장면 카드':`${q.act} 장면 카드`;const c=pName(q.n);
  return kind==='want'?`${rcJo(c,'을','를')} 담을 카드`:kind==='zero'?`비어 있는 ${c} 칸을 채울 카드`:kind==='start'?`처음 꺼내기 쉬운 ${c} 카드`:kind==='num'?`업적 칸을 채울 ${c} 카드`:`${q.act} 장면 카드`;}
const RCUSE={'학생·첫 취업':'자소서와 면접','재직 중':'성과 정리와 연봉협상 보고서','경력 있는 구직':'이직 자소서와 경력 면접'};
/* 고른 역량 중 후보에 질문이 없는 역량과, 그 역량 질문이 있는 (아직 안 고른) 활동 */
function rcAlts(){
  const miss=rcComps.filter(n=>!rcCands().some(q=>q.n===n));
  return{miss,alts:miss.length?RCA[rcSit].filter(a=>!rcActs.includes(a)).map(a=>({act:a,comps:miss.filter(n=>RCQ.some(q=>q.act===a&&q.sit.includes(rcSit)&&q.n===n))})).filter(x=>x.comps.length):[]};
}
/* 규칙 추천: 점수(보여 줄 역량 4, 빈 역량 2, 처음용 1, 숫자 0.5)가 높은 순으로, 활동과 역량이 겹치지 않게 먼저 고른다 */
/* 고른 역량을 묻는 질문이 후보에 없으면 알려 주고, 그 역량 질문이 있는 활동을 권한다 (시스템 프롬프트 2장과 같은 규칙) */
function rcMissMsg(){
  const{miss,alts}=rcAlts();if(!miss.length)return `한 장만 쌓아 두면 ${RCUSE[rcSit]||'자소서와 면접'}에 꺼내 쓸 수 있어요. 1번부터 시작해 볼까요?`;
  const alt=alts.map(x=>x.act).slice(0,2);
  const mm=miss.map(n=>pName(n)),altT=alt.map(a=>`'${a}'`),use=RCUSE[rcSit]||'자소서와 면접';
  return `고른 ${rcJo(mm.join(', '),'을','를')} 묻는 질문은 이 활동에 없어요.${alt.length?` ${alt.slice(0,-1).map(a=>`'${a}'`).concat(rcJo(`'${alt.at(-1)}`,"'을","'를")).join('이나 ').replace(/'이나 /,"'나 ")} 함께 골라 보세요. ${use}에 쓸 카드는 지금 1번부터 시작해도 좋아요.`:` 지금 상황의 기본 질문에는 아직 이 역량 질문이 없어서, 아래 「AI에게 맞춤 질문 더 받기」로 물어보면 좋아요.`}`;
}
function rcRuleRec(){
  const zero=new Set(cards.length?compCount().filter(x=>!x.c).map(x=>x.n):[]);
  const sc=q=>(rcComps.includes(q.n)?4:0)+(zero.has(q.n)?2:0)+(!cards.length&&q.start?1:0)+(q.num?0.5:0)-(q.chk?0.3:0);
  const all=rcCands().sort((a,b)=>sc(b)-sc(a)),out=[],used=new Set();
  const uc=new Set();
  for(const q of all){if(out.length>=CFG.max)break;if(!used.has(q.act)&&!uc.has(q.n)){out.push(q);used.add(q.act);uc.add(q.n)}}
  for(const q of all){if(out.length>=CFG.max)break;if(!out.includes(q)&&!uc.has(q.n)){out.push(q);uc.add(q.n)}}
  for(const q of all){if(out.length>=CFG.max)break;if(!out.includes(q))out.push(q)}
  return rcRuleText(out);
}
function rcRuleText(out){
  const wu=new Set();wu.kinds=[];const T=RCTYPE[rcSit]||RCTYPE['학생·첫 취업'],us=new Set(),ut=new Set();
  return out.map((q,i)=>{const w=rcWhy(q,wu),k=wu.kinds[i];
    const why=w.replace(/요$/,'요.'),say=rcPickLine(T.say,q,us);
    /* 이유 두 문장: 고른 역량이면 그 역량을 먼저, 아니면 사용자 유형별로 먼저 말할 것을 첫 문장에 (시스템 프롬프트 5장과 같은 규칙) */
    return{id:q.id,title:rcTitle(q,k),reason:k==='want'?`${why} ${say}`:`${say} ${why}`,tip:rcPickLine(T.tip,q,ut)}});
}
function rcReq(){
  return{task:'recall_recommend',version:1,situation:rcSit,activities:[...rcActs],wantComps:[...rcComps],
    emptyComps:cards.length?compCount().filter(x=>!x.c).map(x=>x.n):[],existingCards:cards.map(c=>c.title),max:CFG.max,altActivities:rcAlts().alts.slice(0,2),
    candidates:rcCands().map(q=>({id:q.id,act:q.act,comp:`${q.n} › ${q.s}`,q:q.q,tags:q.tags.filter(t=>t!=='면접 단골'),num:q.num,start:q.start,fields:q.num?['업적','역량']:['역량'],chk:!!q.chk}))};
}
/* AI 답 점검 (시스템 프롬프트 4장 규칙을 코드로 한 번 더): 과장·단정, 일어난 결과 단정, fields에 없는 칸,
   세부 역량 이름, 확인 필요 질문의 역량·면접 주장, start가 아닌데 '처음·부담 없이'. 어기면 그 추천만 규칙 문장으로 바꾼다 */
const RC_HYPE=/어느 회사에 가도|어디서나 통하|무조건|반드시|틀림없이|확실히|중심 재료|최고의|완벽한|압도적/;
const RC_DONE=/(아낀|높인|줄인|늘린|끌어올린|개선한|해결한|이뤄 낸|이뤄낸|만들어 낸)\s*(성과|기여|결과|실적)/;
function rcBad(x,c){
  const t=`${x.title} ${x.reason} ${x.tip}`,why=[],main=new Set(RCQ.map(q=>q.n)),q=RCQ.find(v=>v.id===x.id);
  if(RC_HYPE.test(t))why.push('hype');
  if(RC_DONE.test(t.replace(/[^.?!]*(다면|라면|였다면)[^.?!]*/g,'')))why.push('done');
  if(/조직적합도/.test(t)&&!c.fields.includes('조직적합도'))why.push('field');
  if(/업적/.test(t)&&!c.fields.includes('업적'))why.push('field');
  if(RCQ.some(v=>v.s&&!main.has(v.s)&&/능력$/.test(v.s)&&t.includes(v.s)))why.push('sub');
  if(c.chk&&q&&(t.includes(q.n)||/면접/.test(t)))why.push('chk');
  if(!c.start&&/처음 쓰기 쉬|부담 없이/.test(t))why.push('start');
  return why;
}
function rcGuard(picks,req){
  const byId=new Map(req.candidates.map(c=>[c.id,c]));let fixed=0;
  const bad=picks.map(x=>rcBad(x,byId.get(x.id)));
  if(bad.some(b=>b.length)){
    const rule=rcRuleText(picks.map(x=>RCQ.find(q=>q.id===x.id)));
    picks=picks.map((x,i)=>bad[i].length?(fixed++,{...rule[i],id:x.id}):x);
  }
  return{picks,fixed,bad:bad.flat()};
}
function cleanRcAi(r,req){
  r=r&&typeof r==='object'?r:{};const ok=new Set(req.candidates.map(c=>c.id)),seen=new Set();
  const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
  const picks=(Array.isArray(r.picks)?r.picks:[]).map(x=>({id:str(x&&x.id,20),title:str(x&&x.title,40).replace(/[.。]$/,''),reason:str(x&&x.reason,160),tip:str(x&&x.tip,90).replace(/^\s*(꿀팁|팁)\s*[:：]\s*/,'')}))
    .filter(x=>ok.has(x.id)&&!seen.has(x.id)&&seen.add(x.id)).slice(0,req.max)
    .map(x=>({id:x.id,title:x.title,reason:x.reason||rcWhy(RCQ.find(q=>q.id===x.id)),tip:x.tip}));
  let msg=typeof r.message==='string'?r.message.trim().slice(0,200):'';
  if(RC_HYPE.test(msg)||RC_DONE.test(msg))msg='';
  const g=rcGuard(picks,req);
  return{picks:g.picks,message:msg,fixed:g.fixed,bad:g.bad};
}
async function rcSys(){
  if(rcSysText)return rcSysText;
  const res=await fetch(CFG.path,{cache:'no-store'}).catch(()=>null);
  if(!res||!res.ok)throw Object.assign(new Error('no prompt'),{code:'noprompt'});
  const t=(await res.text()).replace(/<!--[\s\S]*?-->/g,'').trim();if(!t)throw Object.assign(new Error('no prompt'),{code:'noprompt'});
  return rcSysText=t;
}
let rcTick=null,rcFailCode='';
function rcOff(){return CFG.mode==='none'||(CFG.mode==='claude'&&!hasAI())}
async function rcAiGo(){
  if(rcAi.state==='busy'||!rcActs.length)return;
  const key=rcKey();rcAi={key,state:'busy',picks:[],msg:'',why:'',t0:Date.now()};renderRc();
  LT.rc=Date.now();
  try{
    if(CFG.mode==='none')throw Object.assign(new Error('off'),{code:'off'});
    const req=rcReq();
    const r=CFG.mode==='local'?await rcLocal(req):await Promise.race([aiJSON(`${await rcSys()}

[요청]
${JSON.stringify(req)}`),new Promise((_,no)=>setTimeout(()=>no(Object.assign(new Error('timeout'),{code:'timeout'})),CFG.timeout))]);
    const v=cleanRcAi(r,req);if(!v.picks.length)throw Object.assign(new Error('empty'),{code:'empty'});
    rcAi={key,state:'done',picks:v.picks,msg:v.message||rcMissMsg(),why:'',fixed:v.fixed};
  }catch(e){
    const c=e&&e.code;rcFailCode=c||'error';
    rcAi={key,state:'rule',picks:rcRuleRec(),msg:rcMissMsg(),why:c==='off'?'AI 추천은 지금 연결 안 함 상태라 규칙으로 고른 추천을 보여 드려요.'
      :c==='noprompt'?'AI 지시 파일을 불러오지 못해 규칙으로 고른 추천을 보여 드려요.':c==='timeout'?'AI 답이 늦어 규칙으로 고른 추천을 보여 드려요.'
      :c==='empty'?'AI가 고를 질문을 찾지 못해 규칙으로 고른 추천을 보여 드려요.'
      :c==='noagent'?'테스트 AI(하위 에이전트)가 아직 연결되지 않아 규칙으로 고른 추천을 보여 드려요.':c==='server'?'테스트 서버에 연결하지 못해 규칙으로 고른 추천을 보여 드려요.':'AI가 답하지 못해 규칙으로 고른 추천을 보여 드려요.'};
  }
  clearInterval(rcTick);
  if(AUTH&&CFG.mode!=='none')BE.event(rcAi.state,rcAi.state==='rule'?(rcFailCode||'error'):'').catch(()=>{});
  if(rcKey()===key)renderRc();
}
/* 로딩 화면: 카드 더미를 돋보기로 훑는 그림 + 지금 하는 일 단계 + 걸린 시간 */
const LOADS={rc:['고른 상황과 활동을 살펴보고 있어요','질문 카드를 펼쳐 보고 있어요','나에게 맞는 질문을 고르고 있어요','추천 이유를 짧게 다듬고 있어요'],
  iv:['적은 이야기를 읽고 있어요','숫자로 남은 성과를 찾고 있어요','어떤 능력이 드러나는지 보고 있어요','업적·역량·조직적합도 칸에 나눠 담고 있어요'],
  use:['카드 보관함을 펼치고 있어요','질문에 맞는 카드를 고르고 있어요','카드에 적힌 숫자만 확인하고 있어요','바로 붙여 넣을 문장으로 다듬고 있어요']};
const LT={};
const loadHTML=(k,note)=>{if(!LT[k])LT[k]=Date.now();const n=Math.min(LOADS[k].length-1,Math.floor((Date.now()-LT[k])/4000));
  return `<div class="ccload" role="status" aria-live="polite" data-load="${k}"><div class="ccdeck" aria-hidden="true"><img src="img/load-cards.png" alt="" width="72" height="72"></div>
  <div><b class="ccstep">${LOADS[k][n]}</b><div class="ccdots" aria-hidden="true">${LOADS[k].map((_,i)=>`<span class="${i<=n?'on':''}"></span>`).join('')}</div>
  <p class="note">${note||'숫자는 카드에 적힌 것만 써요.'} <b class="ccsec">${Math.round((Date.now()-LT[k])/1000)}초</b></p></div></div>`};
setInterval(()=>{for(const k of Object.keys(LOADS)){const el=document.querySelector(`.ccload[data-load="${k}"]`);
  if(!el){delete LT[k];continue}
  if(!LT[k])LT[k]=Date.now();
  const sec=(Date.now()-LT[k])/1000,n=Math.min(LOADS[k].length-1,Math.floor(sec/4));
  el.querySelector('.ccsec').textContent=Math.round(sec)+'초';el.querySelector('.ccstep').textContent=LOADS[k][n];
  el.querySelectorAll('.ccdots span').forEach((d,i)=>d.classList.toggle('on',i<=n))}},1000);
/* 3단계 카드 설명: 아이콘은 img/ 폴더(Gemini로 만든 한 장을 세 칸으로 나눔), 이름과 설명은 글자로 */
const T3=[['ach','업적','숫자로 남는 성과','예: 처리 시간 15분 → 9분'],['comp','역량','어떤 능력을 보여 주는지','예: 의사소통능력, 문제해결능력'],['fit','조직적합도','회사의 가치와 내가 맞는지','예: 기관의 핵심가치·인재상']];
const t3HTML=sm=>`<ul class="t3${sm?' sm':''}" aria-label="경험 카드의 세 단계">${T3.map(([k,n,d,e])=>`<li class="k-${k}"><img src="img/tier-${k}.png" alt="" width="48" height="48"><div><b>${n}</b><span>${d}${sm?'':`<br>${e}`}</span></div></li>`).join('')}</ul>`;
function rcAiHTML(){
  if(!rcActs.length||!rcCands().length)return '';
  const key=rcKey();
  if(rcAi.key!==key)rcAi=rcOff()?{key,state:'rule',picks:rcRuleRec(),msg:rcMissMsg(),why:CFG.mode==='none'?'AI 추천은 지금 연결 안 함 상태라 규칙으로 고른 추천을 보여 드려요.':'claude.ai에서 열면 AI가 골라 드려요. 지금은 규칙으로 고른 추천이에요.'}:{key,state:'idle',picks:[],msg:'',why:''};
  const a=rcAi,li=(x,i)=>{const q=RCQ.find(v=>v.id===x.id);if(!q)return '';const k='b'+q.id;
    return `<li><div class="row spread"><b class="rctitle"><span class="rcno" aria-label="${i+1}번">${i+1}</span>${esc(x.title||q.q)}</b><span class="row" style="gap:4px">${q.chk?`<span class="badge sm2 rcchk" title="${esc(q.chk)}">확인 필요</span>`:''}<span class="badge mid sm2">${esc(pName(q.n))}</span></span></div>${x.title?`<span class="rcqq">질문 · ${esc(q.q)}</span>`:''}<span class="ev">${esc(x.reason)}</span>${x.tip?`<span class="rctip"><b>꿀팁</b> ${esc(x.tip)}</span>`:''}<span class="rchint"><b>떠올릴 단서</b> ${esc(q.hint)}</span><div class="row" style="gap:8px"><button type="button" class="btn plain sm" data-rcuse="${k}">${rcUsed.has(k)?'아래 칸에 넣었어요':'이 질문으로 쓰기'}</button>${storeKind==='server'||storeKind==='mem'?(()=>{const on=saved.some(v=>v.id===q.id);return `<button type="button" class="btn plain sm rcsave" data-rcsave="${q.id}" aria-pressed="${on}">${on?'★ 찜함':'☆ 나중에 볼래요(찜)'}</button>`})():''}</div></li>`};
  const tag=a.state==='done'?'<span class="badge sm2">AI가 골랐어요</span>':a.state==='rule'?'<span class="badge mid sm2">규칙 추천</span>':'';
  const btn=!rcOff()?`<button type="button" class="btn ghost sm" data-rcai${a.state==='busy'?' disabled':''}>${a.state==='busy'?'추천을 고르는 중…':a.state==='idle'?'AI 추천 받기':'다시 추천 받기'}</button>`:'';
  return `<div class="rcai" aria-live="polite"><div class="row spread"><h3>AI 추천 · 먼저 떠올려 볼 질문</h3><span class="row">${tag}${btn}</span></div>
    ${a.state==='idle'?`<p class="note" style="margin:4px 0 0">버튼을 누르면 AI가 아래 질문 데이터 중에서 지금 나에게 맞는 질문을 ${CFG.max}개 골라 드려요.</p>`:''}
    ${a.state==='busy'?loadHTML('rc',CFG.mode==='local'?'내 컴퓨터의 테스트 AI가 답하고 있어요. 보통 10~40초 걸려요.':'보통 10~30초 걸려요.')+'<div class="skel"><i></i><i></i><i></i></div>':''}
    ${a.why?`<p class="note" style="margin:4px 0 8px">${esc(a.why)}</p>`:''}${a.fixed?`<p class="note" style="margin:4px 0 8px">AI 추천 중 ${a.fixed}개는 과장·단정 표현이 있어 규칙 문장으로 바꿨어요.</p>`:''}${a.msg?`<p style="margin:4px 0 8px">${esc(a.msg)}</p>`:''}${a.state==='done'||a.state==='rule'?(()=>{const al=rcAlts().alts.slice(0,2);return al.length?`<div class="row rcalt" style="margin:0 0 8px">${al.map(x=>`<button type="button" class="btn ghost sm" data-rcact="${esc(x.act)}">+ '${esc(x.act)}' 함께 고르기</button>`).join('')}</div>`:''})():''}
    ${a.picks.length?`${t3HTML(true)}<ul class="rcq">${a.picks.map(li).join('')}</ul>`:''}</div>`;
}
const rcSaved=LS.get('cc-rc',{});
let rcSit=RCS.includes(rcSaved.sit)?rcSaved.sit:RCS[0],rcActs=Array.isArray(rcSaved.acts)?rcSaved.acts:[],rcComps=Array.isArray(rcSaved.comps)?rcSaved.comps:[],
  rcRes=rcSaved.res||null,rcBusy=false,rcErr='',rcOpen=false,rcUsed=new Set();
const rcKeep=()=>LS.set('cc-rc',{sit:rcSit,acts:rcActs,comps:rcComps,res:rcRes});
function rcPrompt(){
  const zero=compCount().filter(x=>!x.c).map(x=>x.n);
  return `너는 공공기관(NCS)과 사기업 채용을 잘 아는 커리어 코치다. 사용자는 자소서·면접에 쓸 경험이 잘 떠오르지 않는다. 사용자가 고른 활동마다, 기억 속의 구체적인 한 장면을 꺼내게 하는 질문을 만든다.

규칙
1. 고른 활동마다 질문 3개, 전체 최대 15개. act에는 고른 활동 이름을 글자 그대로 쓴다.
2. 질문은 과거의 구체적인 한 장면을 묻는다(무엇이 문제였고, 내가 무엇을 했고, 어떻게 됐는지). "~한 적이 있나요?"처럼 해요체로 쓰고, 괄호 안에 짧은 예를 하나 든다. 예: "팀원과 의견이 달라 일정이 늦어질 뻔한 적이 있나요? (발표 자료 역할 분담을 다시 정한 일 등)"
3. 한 질문에는 한 가지만 묻는다. 사용자가 그런 경험을 했다고 단정하지 않는다.
4. n은 그 질문이 끌어내려는 NCS 직업기초능력 이름을 아래 목록에서 글자 그대로 쓴다. [보여 주고 싶은 역량]이 있으면 그 역량을 먼저 겨냥하고, 없으면 [카드가 없는 역량]을 먼저 겨냥한다. 같은 활동 안의 질문 3개는 서로 다른 역량을 겨냥한다.
5. hint는 답을 적을 때 떠올리면 좋은 단서 한 줄이다(예: "그때 몇 명이 함께했는지, 전과 후에 무엇이 달라졌는지 떠올려 보세요"). 숫자를 떠올리게 하되 숫자를 지어내 주지 않는다.
6. 자격증·시험 준비처럼 '경험이 아니다'라고 느끼기 쉬운 활동도 계획을 세우고 지킨 과정, 방법을 바꾼 경험, 어려움을 넘긴 경험으로 쓸 수 있게 묻는다.
7. [이미 있는 카드]와 같은 경험을 다시 묻지 않는다. [이미 보여 준 기본 질문]과 같은 내용도 다시 묻지 않고, 다른 장면을 묻는다.
8. 출신 학교, 전공, 가족, 나이, 성별, 출신 지역을 묻거나 드러내게 하지 않는다.
9. tip은 경험을 떠올리는 요령 한 가지, 해요체 2문장 이내.

NCS 직업기초능력
${NCS.map(x=>`- ${x.n}`).join('\n')}

[내 상황]
${rcSit}

[고른 활동]
${rcActs.join(', ')}

[보여 주고 싶은 역량]
${rcComps.length?rcComps.join(', '):'(고르지 않음)'}

[카드가 없는 역량]
${zero.length?zero.join(', '):'(없음)'}

[이미 있는 카드]
${cards.length?cards.map(c=>'- '+c.title).join('\n'):'(없음)'}

[이미 보여 준 기본 질문]
${rcPick().map(q=>'- '+q.q).join('\n')||'(없음)'}

아래 JSON 하나만 답한다.
{"qs":[{"act":"","q":"","n":"","hint":""}],"tip":""}`;
}
function cleanRc(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',per={},seen=new Set();
  const qs=(Array.isArray(r.qs)?r.qs:[]).map(x=>({act:s(x&&x.act),q:s(x&&x.q),n:NCS.some(k=>k.n===s(x&&x.n))?s(x.n):'',hint:s(x&&x.hint)}))
    .filter(x=>x.q&&rcActs.includes(x.act)&&!seen.has(x.q)&&seen.add(x.q)&&(per[x.act]=(per[x.act]||0)+1)<=3).slice(0,15);
  return{qs,tip:s(r.tip),acts:[...rcActs],at:Date.now()};
}
async function rcGo(){
  if(rcBusy||!rcActs.length)return;
  rcBusy=true;rcErr='';rcOpen=true;renderRc();
  try{const r=cleanRc(await aiJSON(rcPrompt()));if(!r.qs.length)throw new Error('empty');rcRes=r;rcUsed=new Set();rcKeep()}
  catch(e){rcErr=e&&e.message==='empty'?'질문을 만들지 못했어요. 활동을 바꾸거나 다시 시도해 주세요.':aiErr(e)}
  rcBusy=false;renderRc();
}
function recallHTML(){
  const zero=new Set(compCount().filter(x=>!x.c).map(x=>x.n));
  const tg=(attr,v,on,extra='')=>`<button type="button" class="tg" data-${attr}="${esc(v)}" aria-pressed="${on}">${esc(extra||v)}</button>`;
  const res=rcRes&&rcRes.qs.length&&rcRes.acts.some(a=>rcActs.includes(a))?rcRes:null,base0=rcPick(),aiH=base0.length?rcAiHTML():'',picked=new Set(rcAi.state==='done'||rcAi.state==='rule'?rcAi.picks.map(p=>p.id):[]),base=base0.filter(q=>!picked.has(q.id)),cut=base0.length-base.length;
  const item=(key,q,ex)=>`<li><div class="row spread"><b>${esc(q.q)}${ex?` <span class="note">(${esc(ex)})</span>`:''}</b>${q.n?`<span class="badge mid sm2">${esc(pName(q.n))}</span>`:''}</div>${q.hint?`<span class="ev">${esc(q.hint)}</span>`:''}<button type="button" class="btn plain sm" data-rcuse="${key}">${rcUsed.has(key)?'아래 칸에 넣었어요':'이 질문으로 쓰기'}</button></li>`;
  return `<div class="panel rc"><details id="rcDet"${rcOpen?' open':''}><summary><b>무엇을 써야 할지 모르겠다면? 경험 떠올리기 도우미</b> <span class="note">해 본 활동을 고르면 기억을 꺼내는 맞춤 질문을 드려요</span></summary>
    <div class="rcform">
      <span class="note">내 상황</span><div class="tgs" role="group" aria-label="내 상황">${RCS.map(x=>tg('rcsit',x,x===rcSit)).join('')}</div>
      <span class="note">해 본 활동 <span>(여러 개 골라도 돼요)</span></span><div class="tgs" role="group" aria-label="해 본 활동">${RCA[rcSit].map(x=>tg('rcact',x,rcActs.includes(x))).join('')}</div>
      ${rcSit==='학생·첫 취업'?'<p class="note" style="margin:2px 0 8px">경험이 적다고 느껴져도 괜찮아요. 시험 준비, 혼자 세운 목표, 생활 속 작은 일도 무엇을 했고 어떻게 됐는지 말할 수 있으면 카드가 돼요.</p>':''}
      <span class="note">보여 주고 싶은 역량 <span>(선택) 고르지 않으면 카드가 없는 역량부터 물어요</span></span><div class="tgs" role="group" aria-label="보여 주고 싶은 역량">${NCS.map(x=>tg('rcn',x.n,rcComps.includes(x.n),pName(x.n)+(cards.length&&zero.has(x.n)?' · 빈 역량':''))).join('')}</div>
      ${rcActs.length?'':'<p class="note" style="margin:8px 0 0">활동을 하나 이상 고르면 바로 질문을 보여 드려요.</p>'}
    </div>
    ${base0.length?`<div class="rcres">${aiH}${base.length?`<h3 style="margin-top:16px">활동별 기본 질문 ${base.length}개${cut?` <span class="note">(위 추천에 나온 ${cut}개는 뺐어요)</span>`:''}</h3>`:''}<p class="note" style="margin:0 0 8px">떠오르는 장면이 있으면 「이 질문으로 쓰기」를 누르고 아래 칸에 이어서 적어 주세요. 기억나지 않는 질문은 넘어가도 돼요.</p>
      ${rcActs.filter(a=>base.some(q=>q.act===a)).map(a=>`<h4>${esc(a)}</h4><ul class="rcq">${base.filter(q=>q.act===a).map(q=>item('b'+q.id,q,q.ex)).join('')}</ul>`).join('')}
      <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-rcgo${!rcBusy?'':' disabled'}>${rcBusy?'질문을 만들고 있어요…':'AI에게 맞춤 질문 더 받기'}</button><span class="note" role="status">${rcErr?esc(rcErr):'내 카드와 빈 역량을 보고, 위 질문과 다른 장면을 물어봐요.'}</span></div></div>`:''}
    ${res?`<div class="rcres"><h3>AI 맞춤 질문 ${res.qs.length}개</h3>
      ${res.acts.filter(a=>res.qs.some(q=>q.act===a)).map(a=>`<h4>${esc(a)}</h4><ul class="rcq">${res.qs.map((q,i)=>q.act!==a?'':item('a'+i,q,'')).join('')}</ul>`).join('')}
      ${res.tip?`<div class="tip"><b>떠올리는 요령</b> ${esc(res.tip)}</div>`:''}</div>`:''}
  </details></div>`;
}
function renderRc(){
  const b=$('#rcBox');if(!b)return;
  b.innerHTML=!iv.story&&!iv.busy?recallHTML():'';
  const d=$('#rcDet');if(d)d.ontoggle=()=>{rcOpen=d.open};
}
function renderIv(){
  const na=$('#ivNoAI');if(na)na.innerHTML=hasAI()?'':`<div class="noai"><b>이 주소에서는 AI 대신 내가 직접 정리해요.</b> 경험을 편하게 적고 「직접 입력으로 만들기」를 누르면 상황·행동·결과 칸으로 나눠 옮겨 드려요. AI가 묻고 정리해 주는 인터뷰는 claude.ai 판에서 쓸 수 있어요.</div>`;
  const m=$('#msgs');
  m.innerHTML=`<div class="airow"><img src="img/coach.png" alt="AI 코치"><div class="msg">어떤 경험을 카드로 만들까요? 언제, 어디서, 무엇을 했고 어떻게 됐는지 생각나는 대로 편하게 적어 주세요. 숫자가 기억나지 않아도 괜찮아요. 제가 질문으로 함께 찾아볼게요.</div></div>`
    +iv.log.map(x=>x.me?`<div class="msg me"></div>`:`<div class="airow"><img src="img/coach.png" alt="AI 코치"><div class="msg"><p class="mt"></p>${x.qs&&x.qs.length?`<p class="mq">카드를 더 강하게 만들기 위해 몇 가지 여쭤볼게요.</p>`:x.done?`<p class="mq">카드 초안이 완성됐어요. 오른쪽 미리보기를 확인하고 저장해 주세요.</p>`:''}</div></div>`).join('')
    +(iv.busy?loadHTML('iv','사용자가 말한 사실만 카드에 담아요. 보통 10~30초 걸려요.'):'')
    +(iv.err?`<div class="msg sys">${esc(iv.err)}<div class="row" style="margin-top:12px">${iv.story?'<button class="btn" data-ivretry>다시 시도</button>':''}<button class="btn${iv.story&&!hasAI()?'':' plain'}" data-ivform>직접 입력으로 만들기 (적은 글 옮기기)</button></div></div>`:'');
  const bubbles=$$('.msg',m).slice(1);
  iv.log.forEach((x,i)=>{const b=bubbles[i];if(x.me)b.textContent=x.t;else b.querySelector('.mt').textContent=x.t});
  m.scrollTop=m.scrollHeight;
  const box=$('#ivIn');
  if(iv.busy){box.innerHTML='';}
  else if(!iv.story){box.innerHTML=`<div><label for="ivMemo">메모 <span class="note">(선택, 나만 보는 기록)</span></label><input id="ivMemo" placeholder="언제, 어디서 한 경험인지 적어 두세요. 예: 2024년 OO공단 민원팀 / 대학 2학년 사진동아리"></div><label for="ivStory">내 경험</label><textarea id="ivStory" rows="6" placeholder="예: 공단에서 민원 업무를 하면서 같은 질문에도 직원마다 안내가 달라 재문의가 많았어요. 그래서 자주 묻는 질문을 모아 응대 매뉴얼을 만들고 팀에 공유했어요. 그 뒤로 민원 처리가 빨라졌어요."></textarea>
    ${hasAI()?`<div class="row spread"><button class="btn plain" data-ivform>직접 입력으로 만들기</button><button class="btn" data-ivgo>분석하기</button></div>`
      :`<button class="btn" data-ivform style="width:100%">직접 입력으로 만들기 (적은 글을 칸으로 옮기기)</button>`}`;}
  else if(iv.qs.length){box.innerHTML=`<p class="note" style="margin:0">모르는 질문은 비워 두면 건너뛰어요. (질문 ${iv.rounds.length+1} / ${MAXR}회차)</p>`
    +iv.qs.map((q,i)=>`<div><label for="iva${i}"></label><textarea id="iva${i}" rows="2"></textarea><span class="note"></span></div>`).join('')
    +`<div class="row spread"><button class="btn plain" data-ivfinish>이대로 카드 만들기</button><button class="btn" data-ivsend>답변 보내기</button></div>`;
    iv.qs.forEach((q,i)=>{const w=$(`label[for="iva${i}"]`).parentElement;w.querySelector('label').textContent=q.q;w.querySelector('.note').textContent=q.why?'이 질문으로 채우려는 것: '+q.why:''});}
  else if(iv.card){box.innerHTML=`<div class="row spread"><button class="btn plain" id="ivAgain" data-ivreset>새 인터뷰</button><button class="btn" data-ivsave>검토하고 저장하기</button></div>`;}
  else box.innerHTML='';
  renderPv();renderRc();
}
function renderPv(){
  const c=iv.card;
  const items=[['경험 요약 (상황 · 행동 · 결과)',!!(c&&c.situation&&c.action&&c.result)],['업적 지표 (숫자가 있는 성과)',!!(c&&c.ach.some(a=>/\d/.test(a.t)))],['기여도 (단독 · 주도 · 참여)',!!(c&&c.con)],['역량 관점 (NCS 능력 › 세부 요소 + 근거)',!!(c&&c.comp.length)],['조직적합도 (핵심가치 · 미션 · 청렴)',!!(c&&c.fit.length)]];
  const n=items.filter(x=>x[1]).length;
  $('#pvTitle').textContent=c&&c.title?c.title:iv.busy?'분석 중이에요':iv.err?'아직 분석하지 못했어요 · 직접 입력으로 만들 수 있어요':'아직 시작 전이에요';
  $('#pvBar').style.width=n/items.length*100+'%';
  $('#pvCheck').innerHTML=items.map(x=>`<li class="${x[1]?'ok':''}">${esc(x[0])}</li>`).join('');
  $('#pvBody').innerHTML=!c?'':`<div class="pv">
    ${c.ach.length?`<h3 class="k-ach">업적</h3><ul>${c.ach.map(a=>`<li><b>${esc(a.t)}</b>${est(a)?' <span class="estb">추정</span>':''} <span class="ev">${esc(a.a)} · ${esc(a.f)}</span></li>`).join('')}</ul>`:''}
    ${c.comp.length?`<h3 class="k-comp">역량</h3><div class="chips">${c.comp.slice(0,3).map(v=>`<span class="chip k-comp">${esc(v.n)} › ${esc(v.s)}</span>`).join('')}${c.comp.length>3?`<span class="chip">+${c.comp.length-3}</span>`:''}</div>`:''}
    ${c.situation?`<h3>상황 · 행동 · 결과</h3><p>${esc(c.situation)}</p><p>${esc(c.action)}</p><p>${esc(c.result)}</p>`:''}
    ${c.heart?`<h3>그때 마음 · 배운 점</h3><p class="hv">${esc(c.heart)}</p>`:''}
    ${c.tip?`<div class="tip"><b>보완 팁</b> ${esc(c.tip)}</div>`:''}</div>`;
}
$('#ivReset').onclick=()=>{if(iv.busy)return;iv=ivNew();renderIv()};

/* ---------- 활용하기 ---------- */
const USE={
};
let coreId=null;
let useSel=null,useBusy=false,useErr='',esSel=null,esQ='',esLim='',essays=[],kpis=[],kpSel=null,kpIn='',kpPer='',vals=[],vaSel=null,vaIn='',vaOrg='',vaJob='',vaView='val',rss=[],rsSel=null,rsIn='',rsOrg='',rsJob='',pracQ={},pracA={},pracView={},esMode='new',esMy='',quals=[],qOpen=false,qMore=false,qEdit=null;
const DV=2;
function qlist(){if(!(qs&&qs.length))return DEFQ.map((t,i)=>({id:'q'+i,t,o:i}));if(qs.some(q=>q.dv>=DV))return qs;
  const add=DEFQ.map((t,i)=>({id:'q'+i,t})).filter((d,i)=>i>=10&&!qs.some(q=>q.id===d.id||q.t.trim()===d.t));return[...qs,...add]}
async function saveQs(l){try{await store.putQs(l.map((q,i)=>({...q,o:i,dv:DV})))}catch(e){setStatus('질문 목록을 저장하지 못했어요.')}}

/* 질문 분석 엔진: 질문 → 의도·요구 역량 → 카드 추천(근거) → 답변 → 꼬리질문 */
async function aiJSON(p){
  const S=await getAI();
  if(!S){const e=new Error('no ai');e.code='no_ai';throw e}
  try{return await S.json(p,{cache:false})}
  catch(e){if(e&&e.code)throw e;const t=(await S(p,{cache:false})).text;return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}
}
const aiErr=e=>e&&e.code==='no_ai'?'이 화면에서는 AI를 쓸 수 없어요. claude.ai에 로그인한 상태로 열어 주세요.'
  :e&&e.code==='not_granted'?'AI 사용이 허용되지 않았어요.'
  :e&&e.code==='rate_limited'?'AI 사용량이 잠시 많아요. 1~2분 뒤에 다시 시도해 주세요.':'분석하지 못했어요. 다시 시도해 주세요.';
const clip=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n)+'…':t};
const ORIG=`카드의 '원문 이야기'와 '인터뷰 답변'은 사용자가 직접 쓴 말이다. 정리된 칸에 없는 자세한 사실(과정, 대안 비교, 숫자)이 있으면 써도 된다. 원문과 정리된 칸(상황·행동·결과·업적)이 다르면 정리된 칸을 따른다. 사용자가 나중에 고친 내용이기 때문이다. 중요한 차이는 [확인 필요]로 알린다.`;
function cardBrief(c,o={}){
  const j=(a,f)=>(a||[]).map(f).filter(Boolean).join('; ');
  const qa=o.noQa?[]:(c.qa||[]).filter(x=>x&&x.a&&String(x.a).trim());
  return `[id:${c.id}] ${c.title}
- 경력: ${[c.org,typeL(c),role(c),c.period].filter(Boolean).join(' / ')}
- 상황: ${c.situation||''} / 행동: ${c.action||''} / 결과: ${c.result||''}
- 업적: ${j(c.ach,a=>a.t+(est(a)?' (추정치)':''))} (기여도: ${c.con||'-'})
- 역량: ${j(c.comp,v=>`${v.n}›${v.s}: ${v.ev}`)}
- 태도: ${(c.att||[]).join(', ')} / 직무수행능력: ${c.skills||''}
- 조직적합도: ${j(c.fit,f=>`${f.k}: ${f.t}`)}${c.heart?`
- 그때 마음·배운 점(사용자의 말): ${clip(c.heart,300)}`:''}${c.story?`
- 원문 이야기: ${clip(c.story,700)}`:''}${qa.length?`
- 인터뷰 답변: ${qa.slice(0,6).map(x=>`${clip(x.q,50)} → ${clip(x.a,160)}`).join(' / ')}`:''}`;
}
/* 경험과 직무를 잇는 한 줄(설문 주관식에서 가장 많았던 불편): 지원 준비에 적은 직무를 가져와 추천 카드마다 bridge 한 문장 */
/* 목표 지원처: 지원 준비에 넣은 곳 하나를 골라 두면, 면접·자소서 추천이 그 곳의 핵심가치·공고 요구에 맞춰져요 */
let tgtId=LS.get('cc-tgt','auto');
function tgt(){if(tgtId==='none'||!vals.length)return null;return vals.find(x=>x.id===tgtId)||[...vals].sort((a,b)=>(b.at||0)-(a.at||0))[0]}
const tgtName=v=>v?([v.org,v.job].filter(Boolean).join(' · ')||clip(String(v.txt||'').split('\n')[0],24)):'';
function curJob(){const v=tgt();return v&&v.job?String(v.job).trim().slice(0,40):''}
function tgtBlock(){const v=tgt();if(!v)return '';const r=v.r||{},rq=v.rq||{};
  const vs=(r.values||[]).map(x=>`- ${x.v}${x.d?': '+x.d:''}`).join('\n'),qs2=(rq.reqs||[]).map(x=>`- ${x.r}${x.n?` (${x.n}${x.s?'›'+x.s:''})`:''}`).join('\n'),ln=(r.links||[]).map(l=>`- [id:${l.id}] ${l.v}: ${l.t}`).join('\n');
  return `[목표 지원처] ${v.org||'(이름 안 적음)'}${v.job?` / 직무: ${v.job}`:''}
${vs?`핵심가치·인재상:\n${vs}\n`:''}${qs2?`공고 요구사항:\n${qs2}\n`:''}${ln?`지원 준비에서 이어 둔 카드${v.rule?' (낱말로만 찾은 연결이라 참고만 한다)':''}:\n${ln}\n`:''}붙여 넣은 공고·기관 소개(일부): ${clip(v.txt,1500)}

`}
const tgtRule=()=>tgt()?`
14. 목표 지원처가 있다([목표 지원처]). intent에는 질문이 묻는 것과 함께, 이 지원처가 핵심가치·공고 요구 중 무엇을 보려 할지 한 문장을 덧붙인다. comps는 질문이 묻는 역량을 먼저 두고, 공고 요구와 겹치는 역량을 우선한다. picks는 그 지원처의 핵심가치나 공고 요구를 보여 주는 카드를 우선하고, why 첫 줄에 어떤 가치·요구와 이어지는지 쓴다("[목표] 핵심가치 '고객 중심' → …"). answer의 마지막 한두 문장은 그 지원처의 가치나 직무에서 어떻게 기여할지로 맺는다. 붙여 넣은 글에 없는 기관 정보(사업, 실적, 순위)는 쓰지 않는다. follow 가운데 하나는 그 지원처의 가치나 직무와 이어지는 꼬리질문으로 한다.`:'';
function tgtHTML(){const v=tgt();
  if(!vals.length)return `<p class="note tgtrow">목표 지원처 없음 · <button class="btn plain sm" data-u="val">지원 준비</button>에 회사를 넣으면 그 곳에 맞춰 골라요.</p>`;
  return `<div class="row tgtrow"><label for="tgtSel" class="note" style="margin:0">목표 지원처</label><select id="tgtSel" data-tgt aria-label="목표 지원처"><option value="none"${v?'':' selected'}>목표 없이 (내 카드만으로)</option>${[...vals].sort((a,b)=>(b.at||0)-(a.at||0)).map(x=>`<option value="${esc(x.id)}"${v&&v.id===x.id?' selected':''}>${esc(tgtName(x))}</option>`).join('')}</select></div>${v&&v.mode?`<p class="note" style="margin:4px 0 0">이 곳은 ${v.mode==='public'?'공공기관 (NCS)':'사기업'}으로 분석했어요. 목표를 고르면 표현도 그에 맞춰져요.</p>`:''}`}
/* 목표 지원처를 고르면, 그 곳을 분석할 때 고른 공공기관/사기업으로 맞춰요 */
function tgtMode(){const v=tgt();if(v&&(v.mode==='public'||v.mode==='private')&&v.mode!==mode){setMode(v.mode);toast(`'${tgtName(v)}'에 맞춰 ${v.mode==='public'?'공공기관 (NCS)':'사기업'} 표현으로 바꿨어요`)}}
const sameTgt=x=>((x&&x.r&&x.r.tgt&&x.r.tgt.id)||'')===((tgt()||{}).id||'');
const tgtRef=()=>{const v=tgt();return v?{id:v.id,name:tgtName(v)}:null};
function tgtNote(r){const v=tgt(),a=r.tgt&&r.tgt.id||'',b=v?v.id:'';
  return (r.tgt?`<span class="rtag tg">목표: ${esc(r.tgt.name)}</span>`:'')+(a!==b?`<p class="note" style="margin:8px 0 0">${r.tgt?'지금 고른 목표와 다른 기준으로 준비한 결과예요.':'목표 지원처 없이 준비한 결과예요.'} 다시 준비하면 ${v?`'${esc(tgtName(v))}'에 맞춰`:'내 카드만으로'} 준비해요.</p>`:'')}
function matchPrompt(q,kind,lim,used){
  const job=curJob();
  const ans=kind==='essay'
    ?`answer는 첫 번째 추천 카드로 쓴 자소서 초안이다. 첫 줄은 [소제목] 한 줄, 그다음 줄부터 본문. 공백 포함 ${lim||600}자 이내. '~습니다'체. 어필할 역량(결론) → 상황과 그 일을 붙잡은 이유 → 본인의 행동(고민한 점 포함) → 결과(숫자)와 그 결과가 누구에게 어떤 의미였는지 → 배운 점과 입사 후 기여 순서. 카드의 '그때 마음·배운 점', '원문 이야기', '인터뷰 답변'에 사용자가 직접 말한 계기, 고민, 느낀 점, 배운 점이 있으면 그 말을 최대한 살려 1~2문장으로 넣는다. 그런 말이 없으면 감정을 지어내지 말고, 그 자리에 '[그때 든 생각이나 마음을 한 줄 적어 주세요]'를 한 번만 넣는다.`
    :`answer는 첫 번째 추천 카드로 말하는 짧은 면접 답변이다. 서론, 본론, 결론 세 덩어리로 3~4문장, 공백 포함 150~250자(말하면 30~40초). 세 덩어리는 줄바꿈으로 나눈다. 서론: 질문에 대한 답(결론)을 한 문장으로 먼저 말한다. 본론: 상황 → 본인의 행동 → 결과(숫자)를 1~2문장으로 압축한다. 그 일을 붙잡은 이유나 그때 마음은 카드의 '그때 마음·배운 점', '원문 이야기', '인터뷰 답변'에 사용자가 직접 말한 것이 있을 때만 짧은 한 구절로 녹인다. 결론: 배운 점이나 입사 후 기여를 한 문장으로 맺는다. 배경 설명, 같은 말 되풀이, 수식어는 뺀다. 나머지 자세한 내용은 꼬리질문에서 말하도록 follow에 남긴다. 질문이 '1분 자기소개'처럼 길이를 정해 주면 그 길이에 맞춘다. '~습니다'체, 소리 내어 말하기 쉬운 짧은 문장.`;
  return `너는 공공기관(NCS)과 사기업 채용 평가 기준을 잘 아는 커리어 코치다. 지원자가 쌓아 둔 경험 카드 중에서 질문에 가장 잘 맞는 경험을 골라 ${kind==='essay'?'자소서':'면접'} 준비를 돕는다.

규칙
1. 카드에 적힌 사실만 쓴다. 숫자, 기관명, 기간, 결과를 지어내지 않는다. 업적에 (추정치)라고 표시된 숫자는 답변에서 그 숫자 바로 앞에 '약'을 붙여 자연스럽게 쓴다(예: '처리 시간을 약 40% 줄였습니다'). '절반 이상'처럼 이미 대략적인 표현은 그대로 쓴다.
2. intent는 질문이 확인하려는 것을 1~2문장으로 쓴다.
3. comps는 질문이 묻는 NCS 직업기초능력(n)과 세부 요소(s) 최대 3개. why에 그렇게 본 이유를 한 줄로 쓴다. n과 s는 아래 목록의 값만 글자 그대로 쓴다. 규정·법·절차 준수(준법)는 직업윤리 › 공동체윤리, 근면·정직·성실은 근로윤리이다.
4. picks는 카드 목록의 id만 쓴다. 잘 맞는 순서로 최대 3장. n과 s는 그 카드에서 어필할 역량 관점이다. level은 "잘 맞음" 또는 "보완 필요". why에는 매칭 근거 2~3개를 "질문의 요구 → 카드의 사실" 형태의 짧은 문장으로 쓴다.
   bridge는 이 카드의 경험이 ${job?`지원 직무 '${job}'`:'질문이 묻는 역량'}과 이어지는 점 한 문장이다. 해요체, 40~70자, "카드의 행동이나 결과 → ${job?'그 직무':'그 역량'}에서 쓰일 곳" 형태로 쓴다. ${job?'직무에서 하는 일을 지어내지 말고, 직무 이름과 질문·카드에 있는 말로만 쓴다.':'직무를 짐작해 쓰지 않는다.'} 억지로 끼워 맞추지 않는다. 이어지는 점이 약하면 level을 "보완 필요"로 두고, bridge에 어떤 사실이 더 있으면 이어지는지 쓴다.
5. 질문에 맞는 카드가 하나도 없으면 picks는 빈 배열, answer는 빈 문자열로 하고, gap에 어떤 경험이 필요한지와 떠올려 볼 질문 하나를 해요체로 쓴다. 맞는 카드가 있으면 gap은 빈 문자열.
6. ${ans}
7. follow는 면접관이 이어서 물을 꼬리질문 2~3개. tip에는 답할 때 카드의 어떤 사실을 쓰면 되는지 한 줄.
8. 표현 방식: ${mode==='public'?'공공기관 지원이다. NCS 역량 용어로 쓴다.':('사기업 지원이다. 답변과 근거는 NCS 용어 대신 비즈니스 성과 용어(매출, 효율, 고객 등)로 쓴다. comps와 picks의 n, s는 그래도 목록 값으로 쓴다.'+'\n'+BIZT)}
9. 점수나 등급을 매기지 않는다. tip은 면접관, 채용 담당자, 인재개발(HRD) 담당자가 이 답변을 볼 때의 시각으로 보완하면 좋을 점 한 가지를 쓴다. 예: 면접관이 이어서 파고들 지점과 그 대비, 채용 담당자가 직무 적합성과 재현 가능성(입사 후에도 같은 성과를 낼 수 있는지)을 판단할 근거, 인재개발 담당자가 보는 성장 가능성(배운 점, 다음에 다르게 할 점, 넓혀 갈 역량). 어떤 시각인지 문장 앞에 밝힌다(예: "[채용 담당자] …"). 2문장 이내, 해요체.
10. 블라인드 채용 기준: 출신 학교·전공명, 가족 관계, 나이·생년, 성별, 출신 지역, 사진·신체 정보는 answer와 follow에 넣지 않는다. 카드에 그런 정보가 있어도 '대학 시절', '학교 프로젝트'처럼 드러나지 않게 바꾼다. 동료·고객 등 다른 사람의 실명과 연락처, 회사 내부 기밀·고객 정보는 'OO'로 바꾼다.
11. 과장 금지: 사용자가 말하지 않은 '최초', '유일', '획기적', '전사적', '혁신을 이끌었다', '크게', '완벽하게' 같은 강조 표현을 붙이지 않는다. 성과의 크기는 카드에 적힌 숫자와 사실로만 보여 준다.
12. 앞뒤가 맞지 않는 사실: 한 카드 안에서 상황·행동·결과와 업적의 숫자나 사실이 서로 다르면 한쪽을 골라 조용히 쓰지 않는다. answer에는 확실한 사실만 쓰고, tip의 맨 앞에 '[확인 필요] …어느 쪽이 맞는지 카드에서 확인해 주세요.'처럼 알려 준다. 이때는 9번의 시각 팁보다 이것을 먼저 쓴다.${used&&used.length?`
13. 다른 자소서 문항에서 이미 1순위로 쓴 카드 id: ${used.join(', ')}. 비슷하게 잘 맞는 다른 카드가 있으면 그 카드를 1순위로 둔다.`:''}${tgtRule()}
15. 사람이 말하듯 쓴다. '열정', '최선을 다해', '소중한 경험', '~을 통해 ~을 배웠습니다', '뜻깊은' 같은 뻔한 문구를 쓰지 않는다. 문장 길이를 섞고, 숫자만 늘어놓지 말고 그 숫자가 사람에게 어떤 변화였는지(예: '민원인이 같은 걸 다시 묻지 않아도 됐습니다')를 카드의 사실 안에서 한 번 짚는다. 사용자가 말하지 않은 감정, 다짐, 감동적인 일화는 지어내지 않는다. 사용자가 쓴 솔직한 표현(예: '처음엔 막막했다')은 다듬되 지우지 않는다.

NCS 목록
${NCS.map(x=>`- ${x.n}: ${x.s.join(', ')}`).join('\n')}

[질문]
${q}

${tgtBlock()}${qualBlock()}[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"intent":"","comps":[{"n":"","s":"","why":""}],"picks":[{"id":"","n":"","s":"","level":"","why":[""],"bridge":""}],"answer":"","follow":[{"q":"","tip":""}],"gap":"","tip":""}`;
}
function cleanMatch(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const vw=(n,x)=>{const k=NCS.find(y=>y.n===n);return k?{n:k.n,s:k.s.includes(x)?x:''}:null};
  const seen=new Set();
  const picks=arr(r.picks).map(p=>{
    const id=s(p&&p.id).replace(/^\[?id:/,'').replace(/\]$/,'');
    if(!cards.some(c=>c.id===id)||seen.has(id))return null;seen.add(id);
    return{id,...(vw(p.n,p.s)||{n:'',s:''}),level:p.level==='보완 필요'?'보완 필요':'잘 맞음',why:arr(p.why).map(s).filter(Boolean).slice(0,3),bridge:s(p.bridge).slice(0,140)};
  }).filter(Boolean).slice(0,3);
  return{intent:s(r.intent),
    comps:arr(r.comps).map(v=>{const k=vw(v&&v.n,v&&v.s);return k?{...k,why:s(v.why)}:null}).filter(Boolean).slice(0,3),
    picks,answer:picks.length?s(r.answer):'',
    follow:arr(r.follow).map(f=>({q:s(f&&f.q),tip:s(f&&f.tip)})).filter(f=>f.q).slice(0,3),
    gap:s(r.gap),tip:s(r.tip),job:curJob(),tgt:tgtRef()};
}
/* 자소서 문항: 괄호 속 조건(…을 포함하여 작성)은 '꼭 넣을 것'으로 따로 보여 줘요 */
function qSplit(q){
  const must=[];let main=q;
  main=main.replace(/[(（]([^()（）]{2,80})[)）]/g,(m,t)=>{
    if(/^\s*\d+\s*자[^가-힣]*(이내|내외|이하)?\s*$/.test(t))return '';
    if(/포함|작성|기술|서술|중심으로/.test(t)||/[,·、]/.test(t)){
      const body=t.replace(/(을|를)?\s*(반드시\s*)?(포함하여|포함해|포함한|중심으로)?\s*(작성|기술|서술)(하십시오|해\s*주십시오|해\s*주세요|하여\s*주십시오)?\.?\s*$/,'').replace(/\s*(중심으로|위주로)$/,'').replace(/(을|를)?\s*포함(하여|해|한)?$/,'').replace(/(을|를)\s*$/,'');
      const it=body.split(/\s*[,·、]\s*|\s+및\s+/).map(x=>x.replace(/^(본인의?\s*)?/,m2=>m2).trim()).filter(x=>x&&x.length<=20);
      if(it.length){must.push(...it);return ''}
    }
    return m});
  return{main:main.replace(/\s{2,}/g,' ').trim(),must:[...new Set(must)].slice(0,6)};
}
/* 자소서 초안을 그 자리에서 고쳐 쓰기: 글자 수와 '꼭 넣을 것'을 쓰는 동안 확인해요(점수 아님) */
const esNo=x=>essays.filter(y=>(y.born||y.at||0)<=(x.born||x.at||0)).length;
function mustHit(item,txt){const ws=(item.match(/[가-힣A-Za-z0-9]{2,}/g)||[]).map(w=>w.length>=3?w.replace(/(의|과|와|을|를|이|가|은|는)$/,''):w).filter(w=>w.length>=2&&!/^(본인|자신|구체|내용)/.test(w));return ws.length?ws.some(w=>txt.includes(w)):false}
function esMustHTML(q,txt){const m=qSplit(q||'').must;if(!m.length)return'';return `꼭 넣을 것 ${m.map(it=>{const ok=mustHit(it,txt||'');return `<span class="${ok?'on':''}">${ok?'✓ ':''}${esc(it)}</span>`}).join('')}<span class="note">낱말로만 확인해요</span>`}
function esCntHTML(t,lim){const n=t.length,m=t.replace(/\s/g,'').length,over=lim&&n>lim;return `<span${over?' style="color:var(--warn);font-weight:700"':''}>공백 포함 ${n}자 · 공백 제외 ${m}자${lim?` / 제한 ${lim}자 · ${over?`${n-lim}자 넘어요`:`${lim-n}자 남아요`}`:''}</span>`}
function esDraftHTML(r,x,lim){
  const v=x.mine!=null?x.mine:(r.answer||''),changed=x.mine!=null&&x.mine!==(r.answer||'');
  return `<div class="esdraft"><div class="row spread"><h3>자소서 초안 <span class="note">여기서 바로 고쳐 써요</span></h3><span class="note" id="esCnt">${esCntHTML(v,lim)}</span></div>
    <textarea class="ans" id="esDraft" data-esid="${esc(x.id)}" rows="10" placeholder="${r.answer?'':'위의 답변 뼈대를 보고 직접 써 보세요. 쓰는 동안 글자 수와 꼭 넣을 것을 확인해 드려요.'}">${esc(v)}</textarea>
    <p class="qmust" id="esMust">${esMustHTML(x.q,v)}</p>
    <div class="row" style="margin-top:8px;gap:8px"><button class="btn plain sm" data-copy>복사하기</button>${changed&&r.answer?`<button class="btn plain sm" data-esreset="${esc(x.id)}">AI 초안 다시 불러오기</button>`:''}<span class="note" id="esSaved">${x.mine!=null?'고친 글이 저장돼 있어요':''}</span></div></div>`;
}
function qHead(cur){
  const {main,must}=qSplit(cur.q||'');
  return `<p class="qlab">${cur.ed?'<span class="badge mid sm2">첨삭</span> ':''}자소서 문항${cur.lim?` · ${esc(String(cur.lim))}자 이내`:''}</p><h2 class="qt qbody">${esc(main||cur.q)}</h2>${must.length?`<p class="qmust">꼭 넣을 것 ${must.map(x=>`<span>${esc(x)}</span>`).join('')}</p>`:''}`;
}
function resHTML(r,kind,lim,x){
  const len=r.answer.length,over=lim&&len>lim,c0=r.rule&&r.picks[0]&&cards.find(x=>x.id===r.picks[0].id);
  return `<div class="res">
    ${tgtNote(r)}
    <p style="margin:0">${r.rule?`<span class="rtag">규칙 추천</span><span class="note">카드에 적힌 내용만 보여 드려요.</span></p><details class="more"><summary>자세히</summary><p class="note">${r.why?esc(r.why)+' ':''}AI 대신 질문의 낱말과 카드의 역량을 맞춰 골랐어요. 글은 지어내지 않아요.</p></details><p style="margin:0;display:none">`:`<span class="rtag">AI 추천</span><span class="note">카드에 적힌 사실만 썼어요. 내기 전에 한 번 더 확인해 주세요.</span>`}</p>
    ${kind==='essay'&&x?esDraftHTML(r,x,lim):''}    ${r.answer&&!(kind==='essay'&&x)?`<div><div class="row spread"><h3>${kind==='essay'?'자소서 초안':'짧은 답변 <span class="note">서론 · 본론 · 결론</span>'}</h3><span class="note"${over?' style="color:var(--warn);font-weight:700"':''}>${kind==='essay'?'':`약 ${secs(r.answer)}초 · `}공백 포함 ${len}자 · 공백 제외 ${r.answer.replace(/\s/g,'').length}자${lim?` / 제한 ${lim}자 · ${over?`${len-lim}자 넘어요`:`${lim-len}자 남아요`}`:''}</span></div>
      <div class="ans">${esc(r.answer)}</div><button class="btn plain sm" data-copy style="margin-top:8px">복사하기</button></div>`:''}
    ${c0?`<div><h3>답변 뼈대 <span class="note">(1순위 카드 그대로)</span></h3><ol class="fol"><li><b>상황</b><span class="ev">${esc(c0.situation||'—')}</span></li><li><b>행동</b><span class="ev">${esc(c0.action||'—')}</span></li><li><b>결과</b><span class="ev">${esc(c0.result||'—')}</span></li><li><b>마음 · 배운 점</b><span class="ev${c0.heart?' hv':''}">${esc(c0.heart||'카드에 아직 없어요. 그때 든 생각을 한 줄 덧붙이면 답이 내 이야기가 돼요.')}</span></li></ol></div>`:''}
    ${r.intent?`<div><h3>질문 의도</h3><p>${esc(r.intent)}</p></div>`:''}
    ${r.comps.length?`<div><h3>요구 역량</h3><ul class="plain">${r.comps.map(v=>`<li><b>${esc(pName(v.n))}</b>${v.s?' › '+esc(v.s):''}<span class="ev">${esc(v.why)}</span></li>`).join('')}</ul></div>`:''}
    <div><h3>추천 카드</h3>${r.picks.map((p,i)=>{const c=cards.find(x=>x.id===p.id);return c?`<div class="pick">
        <div class="row spread"><b>${i+1}. ${esc(c.title)}</b><span class="badge${p.level==='보완 필요'?' wb':' ok'}">${esc(p.level)}</span></div>
        <span class="meta">${esc([c.org||typeL(c),role(c)].filter(Boolean).join(' · '))}${p.n?` · 어필할 관점: ${esc(pName(p.n))}${p.s?' › '+esc(p.s):''}`:''}</span>
        ${p.bridge?`<p class="bridge"><b>${r.job?esc(r.job)+' 직무와':'질문과'} 잇는 한 줄</b>${esc(p.bridge)}</p>`:''}
        ${p.why.length?`<ul class="why">${p.why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}
        <button class="btn plain sm" data-open="${esc(c.id)}">카드 보기</button></div>`:`<p class="note">추천했던 카드가 보관함에 없어요. 다시 준비해 주세요.</p>`}).join('')||'<p class="note">이 질문에 맞는 카드를 찾지 못했어요.</p>'}</div>
    ${r.gap?`<div class="warnbox" style="margin:0"><h3>채우면 좋은 경험</h3><p>${esc(r.gap)}</p><a class="btn" href="#interview">AI 인터뷰로 카드 만들기</a></div>`:''}
    ${r.follow.length?`<div><h3>예상 꼬리질문</h3><ol class="fol">${r.follow.map(f=>`<li><b>${esc(f.q)}</b>${f.tip?`<span class="ev">${esc(f.tip)}</span>`:''}</li>`).join('')}</ol></div>`:''}
    ${r.tip?`<div class="tip"><b>보완 팁</b> ${esc(r.tip)}</div>`:''}
  </div>`;
}
/* 규칙 추천: AI를 쓸 수 없거나 답하지 못하면, 질문의 낱말과 카드의 역량을 맞춰 골라요. 글은 지어내지 않고 카드에 적힌 내용만 보여요 */
const RKW=[['의사소통능력',/소통|설명|전달|발표|보고|문서|글|경청|설득|말하기/],['문제해결능력',/문제|해결|개선|어려|위기|실패|원인|극복/],['대인관계능력',/협업|협력|팀|갈등|동료|리더|고객|민원|배려|함께/],
 ['자원관리능력',/일정|시간|예산|자원|우선순위|마감|효율|관리/],['직업윤리',/윤리|원칙|규정|정직|책임|성실|약속|준법|공정/],['자기개발능력',/성장|배우|학습|노력|강점|약점|자기개발|자기 개발/],
 ['수리능력',/숫자|데이터|분석|통계|계산|수치/],['정보능력',/정보|컴퓨터|엑셀|디지털|도구|프로그램/],['조직이해능력',/조직|회사|기관|문화|인재상|비전|업무 이해/],['기술능력',/기술(?![해하])|장비|설비|기계|안전/]].filter(([n])=>NCS.some(x=>x.n===n));
/* 기본 면접 질문 10개는 묻는 역량을 미리 정해 두어, 낱말로 짐작하지 않아요 */
const QCOMP={'우리 기관(회사)에 지원한 이유는 무엇인가요':[['조직이해능력','업무이해능력']],'입사 후 이루고 싶은 목표는 무엇인가요':[['자기개발능력','경력개발능력'],['조직이해능력','업무이해능력']],
 '가장 큰 성과를 낸 경험을 말해 주세요':[['문제해결능력','문제처리능력'],['자원관리능력','']],'실패했던 경험과 극복 과정을 말해 주세요':[['문제해결능력','문제처리능력'],['자기개발능력','자기관리능력']],
 '갈등을 해결한 경험이 있나요':[['대인관계능력','갈등관리능력'],['의사소통능력','경청능력']],'팀으로 협업해 목표를 이룬 경험을 말해 주세요':[['대인관계능력','팀워크능력'],['의사소통능력','의사표현능력']],
 '문제를 스스로 찾아 개선한 경험이 있나요':[['문제해결능력','사고력'],['문제해결능력','문제처리능력']],'어려운 고객이나 민원인을 응대한 경험이 있나요':[['대인관계능력','고객서비스능력'],['의사소통능력','경청능력']],
 '원칙과 효율 사이에서 고민한 경험이 있나요':[['직업윤리','공동체윤리'],['자원관리능력','시간관리능력']],
 '성격의 장점과 단점을 말해 주세요':[['자기개발능력', '자아인식능력'], ['자기개발능력', '자기관리능력']],
 '10년 후 자신의 모습은 어떠합니까':[['자기개발능력', '경력개발능력'], ['조직이해능력', '업무이해능력']],
 '우리 기관(회사)의 인재상에 대해 알고 있나요':[['조직이해능력', '경영이해능력'], ['직업윤리', '공동체윤리']],
 '지원한 직무를 잘 수행하려면 어떤 자질이 필요한가요':[['조직이해능력', '업무이해능력'], ['자기개발능력', '자아인식능력']],
 '다른 직무도 잘할 것 같은데 왜 이 직무를 선택했나요':[['자기개발능력', '경력개발능력'], ['조직이해능력', '업무이해능력']],
 '지원한 직무에 부족한 역량은 무엇인가요':[['자기개발능력', '자아인식능력'], ['자기개발능력', '자기관리능력']],
 '과도한 업무가 주어진다면 어떻게 하겠습니까':[['자원관리능력', '시간관리능력'], ['문제해결능력', '문제처리능력']],
 '부정한 업무 지시를 받는다면 어떻게 하겠습니까':[['직업윤리', '공동체윤리'], ['의사소통능력', '의사표현능력']],
 '고객(민원인)이 선물을 준다면 어떻게 하겠습니까':[['직업윤리', '공동체윤리'], ['대인관계능력', '고객서비스능력']],
 '입사 3개월 만에 상사 대신 중요한 프로젝트를 맡게 된다면 어떻게 하겠습니까':[['대인관계능력', '리더십능력'], ['자원관리능력', '시간관리능력']],
 '업무 방식이 본인과 반대인 상사를 만난다면 어떻게 하겠습니까':[['대인관계능력', '팀워크능력'], ['의사소통능력', '경청능력']],
 '기억에 남는 봉사활동이 있나요':[['직업윤리', '공동체윤리'], ['대인관계능력', '팀워크능력']]};
function ruleMatch(q,why,used=[],kind='iv'){
  const T=tgt(),tN=T?[...new Set(((T.rq&&T.rq.reqs)||[]).map(x=>x.n).filter(Boolean))]:[],tC={};
  if(T){((T.r&&T.r.links)||[]).forEach(l=>{tC[l.id]=tC[l.id]||`[목표] 핵심가치 '${l.v}' → ${l.t}`});((T.rq&&T.rq.reqs)||[]).forEach(x=>(x.cards||[]).forEach(c=>{tC[c.id]=tC[c.id]||`[목표] 공고 요구 '${clip(x.r,30)}'와 이어져요`}))}
  const fixed=QCOMP[q.trim()],hit=fixed?[]:RKW.filter(([,re])=>re.test(q)).slice(0,3),want=fixed?[...new Set(fixed.map(x=>x[0]))]:hit.map(([n])=>n),wantS=fixed?fixed.map(x=>x[1]).filter(Boolean):[];
  const sc=c=>{const cs=(c.comp||[]).map(x=>x.n);return want.reduce((a,n)=>a+(cs.includes(n)?3:0),0)+(c.comp||[]).filter(x=>wantS.includes(x.s)).length+((c.ach||[]).length?1:0)+((c.ach||[]).some(a=>/\d/.test(a.t||''))?0.5:0)-(used.includes(c.id)?1.5:0)+(tC[c.id]?2:0)+((c.comp||[]).some(x=>tN.includes(x.n))?1:0)+(/학창|학교|동아리|봉사|과제/.test(q)&&c.orgType==='기타'?2:0)};
  const ranked=cards.map(c=>({c,s:sc(c),m:want.filter(n=>(c.comp||[]).some(x=>x.n===n))})).sort((a,b)=>b.s-a.s).filter(x=>want.length?x.m.length:x.s>0).slice(0,2);
  const picks=ranked.map(({c,m})=>{const k=(c.comp||[]).find(x=>wantS.includes(x.s))||(c.comp||[]).find(x=>x.n===m[0])||(c.comp||[])[0]||{};
    return{id:c.id,n:k.n||'',s:k.s||'',level:m.length?'잘 맞음':'보완 필요',bridge:'',why:(tC[c.id]?[tC[c.id]]:[]).concat(m.length?m.map(n=>{const e=(c.comp||[]).find(x=>x.n===n);return `질문의 ${pName(n)} → ${e&&e.ev?e.ev:'카드에 이 역량이 있어요'}`}).slice(0,2):['질문에서 찾은 역량 낱말이 없어, 업적이 적힌 카드를 먼저 골랐어요'])}});
  return{rule:true,why:why||'',intent:(fixed?`자주 나오는 질문이라 묻는 역량을 미리 정해 두었어요. ${want.map(pName).join(', ')}을(를) 확인하려는 질문이에요.`:want.length?`질문에 있는 낱말로 보면 ${want.map(pName).join(', ')}을(를) 확인하려는 질문으로 보여요.`:'')+(T?` 목표 지원처 '${tgtName(T)}'${tN.length?`의 공고는 ${tN.map(pName).join(', ')}을(를) 요구하고, `:'에 '}이어지는 카드를 먼저 골랐어요.`:''),
    comps:fixed?fixed.map(([n,x])=>({n,s:x,why:'이 질문에서 보통 확인하는 역량이에요'})):hit.map(([n,re])=>({n,s:'',why:`질문에 '${(q.match(re)||[''])[0]}' 같은 말이 있어요`})),picks,answer:'',follow:[],
    gap:want.length&&!picks.length?`${want.map(pName).join(', ')}을(를) 보여 줄 카드가 아직 없어요. AI 인터뷰에서 그런 경험을 떠올려 카드로 만들어 보세요.`:'',
    tip:picks.length?(kind==='essay'?'첫 줄에 [소제목]을 달고, 어필할 역량 → 1순위 카드의 상황 → 행동 → 결과(숫자) → 배운 점과 입사 후 기여 순서로 써 보세요.':'서론에서 답을 한 문장으로 먼저 말하고, 본론에서 1순위 카드의 상황 → 행동 → 결과를 1~2문장으로, 결론에서 배운 점이나 기여를 한 문장으로 맺어 보세요. 30~40초면 충분해요.')+(T?` 마지막에 '${tgtName(T)}'의 가치나 직무에서 어떻게 기여할지 한 문장을 덧붙이세요.`:'')+' AI를 쓸 수 있을 때 「다시 준비하기」를 누르면 짧은 답변 초안과 꼬리질문도 준비해 드려요.':'',job:curJob(),tgt:tgtRef()};
}
async function prepQ(){
  const cur=qlist().find(q=>q.id===useSel);if(!cur||useBusy)return;
  useBusy=true;useErr='';renderUse();
  const pin=pinOf(cur),all=cards,only=()=>{if(pin)cards=all.filter(c=>c.id===pin)};
  let p;only();try{p=matchPrompt(cur.t,'iv')+(pin?'\n\n추가 규칙: 이 카드는 사용자가 이 질문에 쓰겠다고 직접 고른 카드다. 질문과 덜 맞더라도 picks에는 이 카드 하나만 넣고 level은 맞는 정도대로 쓴다. answer는 이 카드의 사실로만 쓰고, 질문과 이어지는 점을 bridge와 tip에 적는다.':'')}finally{cards=all}
  let r;try{r=cleanMatch(await aiJSON(p))}catch(e){only();try{r=ruleMatch(cur.t,aiErr(e),qlist().filter(x=>x.id!==cur.id).map(top1).filter(Boolean))}finally{cards=all}}
  if(pin)r=pinFix(r,pin,cur.t);
  r.mode=mode;r.at=Date.now();
  try{await saveQs(qlist().map(q=>q.id===cur.id?{...q,prep:r}:q))}catch(e){useErr='결과를 저장하지 못했어요. 다시 시도해 주세요.'}
  useBusy=false;renderUse();toOut();
}
async function esGo(){
  const q=($('#esQ').value||'').trim();esQ=q;esLim=$('#esLim').value;
  if(q.length<5){$('#esQ').focus();return}
  if(useBusy)return;
  useBusy=true;useErr='';renderUse();
  try{
    const lim=Math.max(0,parseInt(esLim,10)||0);
    const used=[...new Set(essays.filter(sameTgt).map(x=>x.r&&x.r.picks[0]&&x.r.picks[0].id).filter(Boolean))];
    let r;try{r=cleanMatch(await aiJSON(matchPrompt(q,'essay',lim,used)))}catch(e2){r=ruleMatch(q,aiErr(e2),used,'essay')}
    const e={id:uid(),q,lim,r,mode,at:Date.now(),born:Date.now()};
    await store.putE(e);esSel=e.id;esQ='';esLim='';
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();toOut();
}
/* 자소서 첨삭: 내가 쓴 자소서 → 문항 의도·카드 사실과 비교 → 문장별 첨삭과 고친 글 */
const EST=[['sub','소제목'],['con','어필할 역량 먼저'],['sit','상황'],['act','본인의 행동'],['res','결과 (숫자)'],['fut','입사 후 기여']];
const EDK=['사실 확인','문항 의도','숫자','본인 역할','과장','블라인드','문장'];
function edPrompt(q,lim,my){
  return `너는 공공기관(NCS)과 사기업 서류 심사 경험이 많은 자기소개서 첨삭 전문가다. 지원자가 직접 쓴 자기소개서를 문항 의도와 지원자의 경험 카드에 비추어 첨삭한다.

규칙
1. 점수나 등급을 매기지 않는다. 잘한 점부터 말한다.
2. intent는 문항이 확인하려는 것 한 문장이다. fit은 글이 문항 의도에 맞는 정도로 "잘 맞음", "일부 벗어남", "벗어남" 중 하나이고, fitWhy에 이유를 해요체 한 문장으로 쓴다.
3. ids는 이 글이 쓰고 있는 경험과 같은 카드 id다(최대 2개). 맞는 카드가 없으면 빈 배열.
4. good은 잘한 점 1~2개, 해요체.
5. st는 구조 점검이다. sub(첫 줄에 [소제목]이 있음), con(어필할 역량이나 결론을 먼저 말함), sit(상황), act(본인이 한 행동), res(결과, 숫자가 있으면 더 좋음), fut(입사 후 기여)를 각각 true 또는 false로 쓴다.
6. fix는 문장별 첨삭 최대 6개다. p에는 고칠 문장이나 구절을 원문에서 글자 그대로 옮긴다(띄어쓰기와 문장부호까지 같게). k는 ${EDK.join(', ')} 중 하나다. why는 고치면 좋은 이유, how는 고치는 방법을 각각 해요체 한 문장으로 쓰고, re에는 고친 문장을 쓴다. 우선순위: 카드와 다른 사실(사실 확인) → 문항 의도에서 벗어남 → 빠지거나 흐린 숫자 → '저희가'처럼 본인 역할이 흐림 → 과장 표현 → 출신 학교·전공명·가족·나이·성별·출신 지역 같은 블라인드 정보 → 길고 어색한 문장.
7. miss는 관련 카드에는 있는데 글에서 빠진 사실(특히 숫자) 최대 3개다. id는 카드 id, t는 빠진 사실 한 줄.
8. revised는 첨삭을 모두 반영해 고친 전체 글이다. 지원자의 문체와 표현을 최대한 살리고, 첫 줄은 [소제목]. '~습니다'체. ${lim?`공백 포함 ${lim}자 이내.`:'원문과 비슷한 길이.'} 원문과 카드에 있는 사실만 쓴다. 원문에 없지만 관련 카드에 있는 숫자는 넣어도 된다. 카드에 (추정치)로 표시된 숫자는 그 숫자 바로 앞에 '약'을 붙인다. 블라인드 정보는 '대학 시절', '학교 프로젝트'처럼 드러나지 않게 바꾼다.
9. tip은 서류 심사 담당자 시각에서 이 글의 인상을 바꿀 한 가지다. 문장 앞에 "[서류 심사 담당자]"를 붙이고 2문장 이내, 해요체.
10. 원문과 카드에 없는 숫자, 기간, 결과를 지어내지 않는다. 사용자가 말하지 않은 '최초', '획기적', '전사적' 같은 강조 표현을 새로 넣지 않는다. 다른 사람의 실명과 내부 기밀은 'OO'로 바꾼다.
11. 원문의 내용이 카드의 사실과 다르면 한쪽을 골라 고치지 않는다. 그 문장을 k "사실 확인"으로 fix에 넣고 why를 "[확인 필요]"로 시작해 어느 쪽이 맞는지 확인하게 한다. revised에서는 그 부분을 원문대로 둔다.
12. 표현 방식: ${mode==='public'?'공공기관 지원이다. NCS 역량 용어로 쓴다.':('사기업 지원이다. 매출, 효율, 고객 같은 비즈니스 성과 용어로 쓴다.'+'\n'+BIZT)}

[자소서 문항]
${q}
${lim?`(글자 수 제한: 공백 포함 ${lim}자)`:''}

[지원자가 쓴 자기소개서]
${my}

${tgtBlock()?tgtBlock()+'목표 지원처가 있으면 글이 그 지원처의 핵심가치·공고 요구와 이어지는지도 보고, 이어지지 않으면 fix(문항 의도)나 tip으로 알린다. 붙여 넣은 글에 없는 기관 정보는 쓰지 않는다.\n\n':''}${qualBlock(' 글에 적힌 자격이 목록에 있는 것과 다르면 fix에 사실 확인으로 알린다.')}
[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"intent":"","fit":"","fitWhy":"","ids":[],"good":[""],"st":{"sub":false,"con":false,"sit":false,"act":false,"res":false,"fut":false},"fix":[{"p":"","k":"","why":"","how":"","re":""}],"miss":[{"id":"","t":""}],"revised":"","tip":""}`;
}
function cleanEd(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const cid=v=>{const id=s(v).replace(/^\[?id:/,'').replace(/\]$/,'');return cards.some(c=>c.id===id)?id:''};
  const st={};EST.forEach(([k])=>st[k]=!!(r.st&&r.st[k]===true));
  return{intent:s(r.intent),fit:['잘 맞음','일부 벗어남','벗어남'].includes(s(r.fit))?s(r.fit):'',fitWhy:s(r.fitWhy),
    ids:[...new Set(arr(r.ids).map(cid).filter(Boolean))].slice(0,2),good:arr(r.good).map(s).filter(Boolean).slice(0,2),st,
    fix:arr(r.fix).map(f=>({p:s(f&&f.p),k:EDK.includes(s(f&&f.k))?s(f.k):'문장',why:s(f&&f.why),how:s(f&&f.how),re:s(f&&f.re)})).filter(f=>f.why||f.re).slice(0,6),
    miss:arr(r.miss).map(m=>({id:cid(m&&m.id),t:s(m&&m.t)})).filter(m=>m.id&&m.t).slice(0,3),revised:s(r.revised),tip:s(r.tip)};
}
function markText(t,fix){
  const hits=[];fix.forEach((f,i)=>{if(!f.p)return;const at=t.indexOf(f.p);if(at>=0)hits.push({at,end:at+f.p.length,i})});
  hits.sort((a,b)=>a.at-b.at);let out='',pos=0;
  hits.forEach(h=>{if(h.at<pos)return;out+=esc(t.slice(pos,h.at))+`<mark title="첨삭 ${h.i+1}">${esc(t.slice(h.at,h.end))}<sup>${h.i+1}</sup></mark>`;pos=h.end});
  return out+esc(t.slice(pos));
}
function edHTML(e){
  const r=e.ed,n=e.my.length,lim=e.lim,rn=r.revised.length;
  return `<div class="res">
    ${r.intent?`<div><h3>문항 의도</h3><p>${esc(r.intent)}</p>${r.fit?`<p style="margin-top:8px"><span class="badge${r.fit==='잘 맞음'?' ok':r.fit==='벗어남'?' wb':' mid'}">${esc(r.fit)}</span> ${esc(r.fitWhy)}</p>`:''}</div>`:''}
    <div><h3>글 구조</h3><ul class="stl">${EST.map(([k,l])=>`<li class="${r.st[k]?'ok':''}">${r.st[k]?'✓':'—'} ${esc(l)}</li>`).join('')}</ul>
      <p class="note" style="margin-top:8px">내 글 ${n}자${lim?` / ${lim}자`:''}${lim&&n>lim?` · <b style="color:var(--warn)">${n-lim}자 넘어요</b>`:''}</p></div>
    ${r.good.length?`<div><h3>잘한 점</h3><ul class="plain">${r.good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>`:''}
    ${r.fix.length?`<div><h3>문장별 첨삭 ${r.fix.length}개</h3><div class="ans edsrc">${markText(e.my,r.fix)}</div>
      <ol class="fol" style="margin-top:12px">${r.fix.map(f=>`<li><span class="badge sm2${f.k==='사실 확인'||f.k==='블라인드'?' wb':' mid'}">${esc(f.k)}</span>${f.p?`<q class="qp">${esc(f.p)}</q>`:''}<b>${esc(f.why)}</b>${f.how?`<span class="ev">→ ${esc(f.how)}</span>`:''}${f.re?`<span class="edre">${esc(f.re)}</span>`:''}</li>`).join('')}</ol></div>`:''}
    ${r.miss.length?`<div><h3>카드에 있는데 빠진 사실</h3><ul class="plain">${r.miss.map(m=>{const c=cards.find(k=>k.id===m.id);return `<li><b>${esc(m.t)}</b><span class="ev">${c?esc(c.title):''}</span></li>`}).join('')}</ul></div>`:''}
    ${r.revised?`<div><div class="row spread"><h3>첨삭을 반영한 글</h3><span class="note"${lim&&rn>lim?' style="color:var(--warn);font-weight:700"':''}>${rn}자${lim?` / ${lim}자`:''}</span></div><div class="ans">${esc(r.revised)}</div><button class="btn plain sm" data-copy style="margin-top:8px">복사하기</button></div>`:''}
    ${r.ids.length?`<div class="row">${r.ids.map(id=>{const c=cards.find(k=>k.id===id);return c?`<button class="btn plain sm" data-open="${esc(id)}">관련 카드: ${esc(c.title)}</button>`:''}).join('')}</div>`:''}
    ${r.tip?`<div class="tip"><b>보완 팁</b> ${esc(r.tip)}</div>`:''}
  </div>`;
}
/* 자소서 다시 분석하기: 같은 문항을 지금 카드·목표 지원처로 새로 분석해 그 자리에 바꿔 넣어요 */
const staleNote=at=>at&&cards.some(c=>(c.updatedAt||c.createdAt||0)>at)?'<p class="note" style="margin:12px 0 0">이 결과를 만든 뒤에 새로 만들거나 고친 카드가 있어요. 다시 하면 최신 카드로 반영돼요.</p>':'';
async function esRedo(id){
  const x=essays.find(e=>e.id===id);if(!x||useBusy)return;
  useBusy=true;useErr='';renderUse();
  try{let n;
    if(x.ed){n={...x,ed:cleanEd(await aiJSON(edPrompt(x.q,x.lim,x.my||''))),mode,at:Date.now()}}
    else{const used=[...new Set(essays.filter(e=>e.id!==id&&sameTgt(e)).map(e=>e.r&&e.r.picks[0]&&e.r.picks[0].id).filter(Boolean))];
      let r;try{r=cleanMatch(await aiJSON(matchPrompt(x.q,'essay',x.lim,used)))}catch(e2){r=ruleMatch(x.q,aiErr(e2),used,'essay')}
      n={...x,r,mode,at:Date.now()}}
    await store.putE(n);esSel=n.id;toast('지금 카드와 목표로 다시 분석했어요');
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();toOut();
}
async function edGo(){
  const q=($('#esQ').value||'').trim(),my=($('#esMy').value||'').trim();esQ=q;esLim=$('#esLim').value;esMy=my;
  if(q.length<5){$('#esQ').focus();return}
  if(my.length<50){$('#esMy').focus();$('#esMyLen').textContent='첨삭하려면 50자 이상 붙여 넣어 주세요.';return}
  if(useBusy)return;
  useBusy=true;useErr='';renderUse();
  try{
    const lim=Math.max(0,parseInt(esLim,10)||0);
    const ed=cleanEd(await aiJSON(edPrompt(q,lim,my)));
    const e={id:uid(),q,lim,my,ed,mode,at:Date.now()};
    await store.putE(e);esSel=e.id;esQ='';esLim='';esMy='';
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();toOut();
}

/* 면접 답변 연습: 내 말로 답변 → 카드와 비교한 피드백 → 꼬리질문으로 이어서 연습 */
const ST=[['con','서론 · 답 먼저'],['sit','본론 · 상황'],['act','본론 · 본인의 행동'],['res','본론 · 결과 (숫자)'],['lrn','결론 · 배운 점 · 기여']];
const secs=t=>Math.round(t.replace(/\s/g,'').length/5);
function pracPrompt(q,main,a,prep){
  const picks=prep&&prep.picks?prep.picks.map(x=>(cards.find(c=>c.id===x.id)||{}).title).filter(Boolean):[];
  return `너는 공공기관(NCS)과 사기업 면접관 경험이 많은 면접 코치다. 지원자가 면접 질문에 자기 말로 답한 내용을 보고, 지원자의 경험 카드와 비교해 피드백한다.

규칙
1. 점수나 등급을 매기지 않는다. 잘한 점부터 말한다.
2. good은 잘한 점 1~2개다. 답변의 구체적인 부분을 짚어 해요체로 쓴다.
3. st는 답변 구조 점검이다. con(결론을 먼저 말함), sit(상황을 말함), act(본인이 한 행동을 말함), res(결과를 말함, 숫자가 있으면 더 좋음), lrn(배운 점이나 입사 후 기여를 말함)을 각각 true 또는 false로 쓴다.
4. fix는 고칠 점 최대 4개다. p에는 답변에서 해당 부분을 짧게 그대로 옮기고(빠진 내용이 문제면 ""), why에는 고치면 좋은 이유, how에는 어떻게 바꾸면 좋은지를 각각 해요체 한 문장으로 쓴다. 우선순위: 카드와 다른 사실 → 질문 의도에서 벗어남 → 빠진 결과·숫자 → 본인 역할이 흐림(예: '저희가'만 쓰고 본인이 한 일이 안 보임) → 과장 표현 → 너무 긴 설명 → 출신 학교·가족·나이·성별·출신 지역 같은 블라인드 정보.
5. miss는 답변과 관련된 카드에는 있는데 답변에서 빠진 사실(특히 숫자) 최대 3개다. id는 카드 목록의 id, t는 빠진 사실 한 줄.
6. better는 지원자의 말투와 표현을 최대한 살려 다듬은 답변이다. 서론(답 한 문장) → 본론(상황·행동·결과 1~2문장) → 결론(배운 점이나 기여 한 문장), 줄바꿈으로 나눈 3~4문장, 공백 포함 150~250자. '~습니다'체, 소리 내어 말하기 쉬운 짧은 문장. 질문이 '1분 자기소개'처럼 길이를 정해 주면 그 길이에 맞춘다. 답변과 카드에 있는 사실만 쓴다. 지원자가 말하지 않았지만 관련 카드에 있는 숫자는 넣어도 된다. 카드에 (추정치)로 표시된 숫자는 그 숫자 바로 앞에 '약'을 붙인다.
7. fol은 이 답변을 들은 면접관이 바로 이어서 물을 꼬리질문 하나(q)와, 답할 때 쓰면 좋은 카드의 사실(hint, 해요체 한 문장)이다.
8. tip은 면접관 시각에서 이 답변의 인상을 바꿀 한 가지다. 문장 앞에 "[면접관]"을 붙이고 2문장 이내, 해요체.
9. 답변과 카드에 없는 숫자, 기간, 결과를 지어내지 않는다. 사용자가 말하지 않은 '최초', '획기적', '전사적' 같은 강조 표현은 쓰지 않는다. 다른 사람의 실명과 내부 기밀은 'OO'로 바꾼다.
10. 답변이 250자를 넘게 길면(1분 자기소개처럼 길이를 정한 질문은 빼고) fix 하나에 줄일 곳을 짚는다(예: 배경 설명, 되풀이, 꼬리질문에서 말해도 될 자세한 과정). 답변이 질문과 관계없거나 너무 짧으면 good은 빈 배열로 두고, fix에 무엇을 말하면 좋을지 쓴다.
11. 답변의 내용이 카드의 사실과 다르면 한쪽을 골라 맞추지 않는다. fix 맨 앞에 "[확인 필요]"로 시작하는 why를 써서 어느 쪽이 맞는지 확인하게 한다.
12. 표현 방식: ${mode==='public'?'공공기관 면접이다. NCS 역량 용어로 쓴다.':('사기업 면접이다. 매출, 효율, 고객 같은 비즈니스 성과 용어로 쓴다.'+'\n'+BIZT)}

[면접 질문]
${q}${main&&main!==q?`\n(앞 질문 "${main}"에 이어서 나온 꼬리질문이다)`:''}

[이 질문에 추천된 카드]
${picks.join(', ')||'(없음)'}

[지원자의 답변]
${a}

${qualBlock()}[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"good":[""],"st":{"con":false,"sit":false,"act":false,"res":false,"lrn":false},"fix":[{"p":"","why":"","how":""}],"miss":[{"id":"","t":""}],"better":"","fol":{"q":"","hint":""},"tip":""}`;
}
function cleanPrac(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const st={};ST.forEach(([k])=>st[k]=!!(r.st&&r.st[k]===true));
  return{good:arr(r.good).map(s).filter(Boolean).slice(0,2),st,
    fix:arr(r.fix).map(f=>({p:s(f&&f.p),why:s(f&&f.why),how:s(f&&f.how)})).filter(f=>f.why||f.how).slice(0,4),
    miss:arr(r.miss).map(m=>({id:s(m&&m.id).replace(/^\[?id:/,'').replace(/\]$/,''),t:s(m&&m.t)})).filter(m=>m.t&&cards.some(c=>c.id===m.id)).slice(0,3),
    better:s(r.better),fol:{q:s(r.fol&&r.fol.q),hint:s(r.fol&&r.fol.hint)},tip:s(r.tip)};
}
function fbHTML(x){
  const f=x.fb,n=x.a.length;
  return `<div class="res">
    <div class="row spread"><h3>${esc(x.q)}</h3><span class="note">${new Date(x.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</span></div>
    <details><summary class="note">내가 한 답변 보기 (${n}자 · 약 ${secs(x.a)}초)</summary><div class="ans" style="margin-top:8px">${esc(x.a)}</div></details>
    <div><h3>답변 구조</h3><ul class="stl">${ST.map(([k,l])=>`<li class="${f.st[k]?'ok':''}">${f.st[k]?'✓':'—'} ${esc(l)}</li>`).join('')}</ul></div>
    ${f.good.length?`<div><h3>잘한 점</h3><ul class="plain">${f.good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>`:''}
    ${f.fix.length?`<div><h3>고치면 좋은 점</h3><ol class="fol">${f.fix.map(v=>`<li>${v.p?`<q class="qp">${esc(v.p)}</q>`:''}<b>${esc(v.why)}</b>${v.how?`<span class="ev">→ ${esc(v.how)}</span>`:''}</li>`).join('')}</ol></div>`:''}
    ${f.miss.length?`<div><h3>카드에 있는데 빠진 사실</h3><ul class="plain">${f.miss.map(m=>{const c=cards.find(k=>k.id===m.id);return `<li><b>${esc(m.t)}</b><span class="ev">${c?esc(c.title):''}</span></li>`}).join('')}</ul></div>`:''}
    ${f.better?`<div><div class="row spread"><h3>내 말투로 다듬은 답변</h3><span class="note">${f.better.length}자 · 약 ${secs(f.better)}초</span></div><div class="ans">${esc(f.better)}</div><button class="btn plain sm" data-copy style="margin-top:8px">복사하기</button></div>`:''}
    ${f.fol.q?`<div class="pick"><b>이어서 나올 꼬리질문</b><span>${esc(f.fol.q)}</span>${f.fol.hint?`<span class="ev">${esc(f.fol.hint)}</span>`:''}<button class="btn ghost sm" data-pracfol="${esc(f.fol.q)}" style="justify-self:start">이 꼬리질문에 답해 보기</button></div>`:''}
    ${f.tip?`<div class="tip"><b>보완 팁</b> ${esc(f.tip)}</div>`:''}
  </div>`;
}
function pracHTML(cur){
  const pq=pracQ[cur.id]||cur.t,l=cur.prac||[],vi=pracView[cur.id]||0,sel=l[vi],a=pracA[cur.id]||'';
  return `<div class="prac"><h3 style="font-size:18px">내 말로 답변 연습</h3>
    <p class="note" style="margin:2px 0 8px">AI 답변을 외우기보다 내 말로 답해 보세요. 카드와 비교해 빠진 숫자, 순서, 길이를 짚어 드려요. 점수는 매기지 않아요.</p>
    ${pq!==cur.t?`<div class="row spread" style="margin-bottom:8px"><b>꼬리질문: ${esc(pq)}</b><button class="btn plain sm" data-pracmain>원래 질문으로</button></div>`:''}
    <textarea id="pracA" style="min-height:130px" placeholder="소리 내어 말하듯 적어 보세요. 말한 내용을 받아 적어 붙여 넣어도 돼요.">${esc(a)}</textarea>
    <div class="row spread" style="margin-top:8px"><span class="note" id="pracLen">${a.length}자 · 약 ${secs(a)}초 (서론·본론·결론 150~250자, 30~40초쯤)</span><button class="btn" data-pracgo${useBusy?' disabled':''}>피드백 받기</button></div>
    ${sel?fbHTML(sel):''}
    ${l.length>1?`<h3 style="font-size:15px;margin-top:16px">연습 기록 ${l.length}회</h3><ul class="eslist">${l.map((x,i)=>`<li class="${i===vi?'sel':''}"><button data-pracview="${i}" aria-pressed="${i===vi}">${esc(x.q===cur.t?'본 질문':'꼬리질문: '+x.q)} · ${esc(x.a.slice(0,24))}${x.a.length>24?'…':''}</button></li>`).join('')}</ul>`:''}
  </div>`;
}
async function pracGo(){
  const cur=qlist().find(q=>q.id===useSel);if(!cur||useBusy)return;
  const a=(pracA[cur.id]||'').trim();
  if(a.length<20){const t=$('#pracA');if(t){t.focus();$('#pracLen').textContent='조금 더 길게 답해 주세요. 20자 이상이면 피드백할 수 있어요.'}return}
  const q=pracQ[cur.id]||cur.t;
  useBusy=true;useErr='';renderUse();
  try{
    const fb=cleanPrac(await aiJSON(pracPrompt(q,cur.t,a,cur.prep)));
    const e={q,a,fb,at:Date.now()};
    pracA[cur.id]='';pracView[cur.id]=0;
    await saveQs(qlist().map(x=>x.id===cur.id?{...x,prac:[e,...(x.prac||[])].slice(0,10)}:x));
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();
  const fb=$('.prac .res');if(fb)fb.scrollIntoView({behavior:'smooth',block:'start'});
}

/* 내 자격·어학·교육: 카드와 따로 한 번 적어 두고 지원 준비에서 공고의 자격·우대 요구와 맞춰 본다 */
const QK=['자격증','어학','교육·수료','기타'];
const qualLine=q=>[q.name,q.grade].filter(Boolean).join(' ')+(q.date?` (${q.date})`:'');
const qualsText=()=>quals.length?quals.map(q=>`- ${q.k}: ${qualLine(q)}`).join('\n'):'(적어 둔 자격·어학·교육이 없음)';
function qualsHTML(){
  return `<details class="qbox"${qOpen?' open':''}><summary><b>내 공통 정보 · 자격·어학·교육</b> <span class="note">(선택) ${quals.length?quals.length+'개 적어 둠 · 한 번 적으면 지원 준비의 공고 대조에 늘 쓰여요':'한 번만 적어 두면 지원 준비의 공고 대조에 늘 쓰여요. 비워 둬도 괜찮아요'}</span></summary>
    ${quals.length?`<ul class="qlist2">${quals.map((q,i)=>`<li><span class="badge mid sm2">${esc(q.k)}</span> ${esc(qualLine(q))}<button class="icon" data-qrm="${i}" aria-label="${esc(q.name)} 지우기">✕</button></li>`).join('')}</ul>`:''}
    <form id="qform" class="qform"><select id="qk" aria-label="종류">${QK.map(k=>`<option>${k}</option>`).join('')}</select><input id="qn" placeholder="이름 (예: 컴퓨터활용능력 1급, TOEIC)" aria-label="이름"><input id="qg" placeholder="점수·등급 (선택)" aria-label="점수나 등급"><input id="qd" placeholder="취득 시기 (선택, 예: 2024.06)" aria-label="취득 시기"><button class="btn plain sm">추가</button></form>
    <p class="note" style="margin:8px 0 0">적어 두면 지원 준비 탭에서 공고의 자격·우대 요구와 맞춰 봐요. 자소서·면접에는 그 화면에서 '자격도 반영하기'를 켰을 때만 넘겨요. 적지 않으면 자격 요구는 '직접 확인'으로만 표시해요. 블라인드 채용을 위해 학교 이름과 학위는 받지 않아요.</p></details>`;
}

/* 자소서·면접에는 사용자가 켰을 때만 자격을 넘긴다 (서류 적부 평가에서 주로 보는 정보라서) */
let useQ=LS.get('cc-useq',false);
const qualBlock=(extra='')=>useQ&&quals.length?`[보유 자격·어학·교육]
${qualsText()}
보유 자격·어학·교육은 사용자가 원할 때만 적는 선택 정보다. 질문이나 문항, 직무와 관련 있을 때만 쓰고(예: 자기소개에서 직무 관련 자격 한 줄), 목록에 없는 자격은 언급하지 않는다. 목록이 비어 있어도 자격이 없다는 뜻이 아니다.${extra}

`:'';
const useQHTML=()=>quals.length?`<label class="qtoggle"><input type="checkbox" data-useqc${useQ?' checked':''}> 내 자격·어학·교육도 반영하기 <span class="note">(선택) 자격은 주로 서류 평가에서 보니, 쓰고 싶을 때만 켜세요</span></label>`:'';
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-tgt]')){tgtId=e.target.value;LS.set('cc-tgt',tgtId);renderUse();tgtMode()}});
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-useqc]')){useQ=e.target.checked;LS.set('cc-useq',useQ);document.querySelectorAll('[data-useqc]').forEach(x=>{x.checked=useQ})}});
function renderQuals(){
  const box=$('#qualsBox');if(!box)return;
  box.innerHTML=qualsHTML();
  box.querySelector('.qbox').ontoggle=e=>{qOpen=e.target.open};
  $('#qform').onsubmit=e=>{e.preventDefault();const name=$('#qn').value.trim();if(!name){$('#qn').focus();return}qOpen=true;
    store.putP([...quals,{k:$('#qk').value,name,grade:$('#qg').value.trim(),date:$('#qd').value.trim()}]).then(()=>{const n=$('#qn');if(n)n.focus()}).catch(()=>setStatus('저장하지 못했어요.'))};
}

/* 지원 준비 › 공고 대조: 채용 공고 → 요구사항 → 카드 매칭(근거) → 채우면 좋은 경험 */
const RKIND=['직업기초능력','직무수행능력','자격·우대'],RST=['충족','일부 충족','근거 없음'];
function rsPrompt(txt,org,job){
  return `너는 공공기관(NCS)과 사기업 서류 심사 기준을 잘 아는 커리어 코치다. 사용자가 붙여 넣은 채용 공고에서 요구사항을 뽑고, 사용자의 경험 카드와 맞춰 보며 어떤 요구를 어떤 경험으로 보여 줄 수 있는지, 무엇이 부족한지 알려 준다.

규칙
1. reqs는 공고에서 뽑은 요구사항(직무 내용, 자격 요건, 우대 사항, 직무기술서)이다. 붙여 넣은 글에 미션·핵심가치·인재상만 있고 요구사항이 없으면 reqs는 빈 배열, gap과 tip은 ""로 둔다. 핵심가치·인재상은 요구사항으로 뽑지 않는다. 공고에 적힌 내용만, 중요한 순서로 최대 8개. r은 요구사항을 짧게 쓴다(예: "민원 응대 및 고객 소통"). kind는 ${RKIND.join(', ')} 중 하나다. 직업기초능력이면 n과 s에 아래 NCS 목록의 값을 글자 그대로 쓰고, 아니면 n과 s는 "".
2. 요구사항마다 cards에 그 요구를 보여 주는 카드 id와 근거를 관련이 큰 순서로 최대 2개 쓴다. why는 "공고의 요구 → 카드의 사실" 한 문장이다. st는 ${RST.join(', ')} 중 하나다. 카드의 사실이 요구를 분명히 보여 주면 충족, 일부만 보여 주면 일부 충족, 맞는 카드가 없으면 근거 없음(cards는 빈 배열).
3. 자격증, 어학, 교육 이수, 학위, 경력 연수 같은 요구사항은 kind를 자격·우대로 한다. 자격증·어학·교육 요구는 [보유 자격·어학·교육] 목록과 비교한다. 목록에 같은 것이 있으면 qual에 목록의 이름을 글자 그대로 쓰고 st는 충족이다. 비슷하지만 기준에 못 미치면(예: 2급 보유, 1급 요구 / 점수 미달) qual에 그 이름을 쓰고 st는 일부 충족, why에 차이를 쓴다. 목록에도 카드에도 없으면 qual은 "", st는 근거 없음으로 두되 부족한 점으로 다루지 않는다. 자격 목록은 사용자가 원할 때만 적는 선택 사항이라, 적지 않았다고 자격이 없다는 뜻이 아니다. 목록에 없는 자격을 있다고 지어내지 않는다. 학위·학교 요구는 블라인드 원칙에 따라 판단하지 않고 st를 근거 없음, why에 "학력은 지원서 기본 정보란에 직접 적어 주세요"라고 쓴다.
4. gap은 근거 없음인 요구사항 중 중요한 것(자격·우대는 빼고)과, 그 요구를 보여 줄 경험을 떠올리게 하는 질문 한 개를 해요체로 쓴다. 없으면 "".
5. tip은 서류 심사 담당자 시각에서 이 공고에 맞춰 경험을 더 잘 보여 줄 방법 한 가지, 문장 앞에 "[서류 심사 담당자]", 2문장 이내, 해요체.
6. 표현 방식: ${mode==='public'?'공공기관이다. NCS 직업기초능력·직무수행능력 용어와 공공 성과(국민·고객 만족, 업무 효율, 청렴)로 쓴다.':('사기업이다. NCS 용어 대신 매출, 비용, 효율, 고객 같은 비즈니스 성과 용어로 쓴다. reqs의 n, s는 그래도 목록 값으로 쓴다.'+'\n'+BIZT)}
7. 카드에 적힌 사실만 쓴다. 숫자, 기간, 결과를 지어내지 않는다. 카드에 (추정치)로 표시된 숫자는 그 숫자 바로 앞에 '약'을 붙인다. 출신 학교, 가족, 나이, 성별, 출신 지역은 쓰지 않는다. 다른 사람의 실명과 내부 기밀은 'OO'로 바꾼다. 사용자가 말하지 않은 '최초', '획기적', '전사적' 같은 강조 표현은 쓰지 않는다.
8. 카드 안의 사실이 서로 맞지 않으면 한쪽을 골라 쓰지 않고 tip 맨 앞에 "[확인 필요] …"로 알린다.

NCS 목록
${NCS.map(x=>`- ${x.n}: ${x.s.join(', ')}`).join('\n')}

[지원하는 곳]
${org||'(입력 안 함)'}${job?` / 직무: ${job}`:''}

[붙여 넣은 채용 공고·기관 소개]
${txt}

[보유 자격·어학·교육]
${qualsText()}

[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"reqs":[{"r":"","kind":"","n":"","s":"","st":"","qual":"","why":"","cards":[{"id":"","why":""}]}],"gap":"","tip":""}`;
}
function cleanRs(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const cid=v=>{const id=s(v).replace(/^\[?id:/,'').replace(/\]$/,'');return cards.some(c=>c.id===id)?id:''};
  const reqs=arr(r.reqs).map(q=>{const k=RKIND.includes(s(q&&q.kind))?s(q.kind):'직무수행능력',nc=NCS.find(x=>x.n===s(q&&q.n)),seen=new Set();
    const cs=arr(q&&q.cards).map(c=>{const id=cid(c&&c.id);if(!id||seen.has(id))return null;seen.add(id);return{id,why:s(c.why)}}).filter(Boolean).slice(0,2);
    const qn=s(q&&q.qual),ql=qn&&quals.find(x=>x.name===qn||qualLine(x)===qn||qn.includes(x.name))?qn:'';
    let st=RST.includes(s(q&&q.st))?s(q.st):'근거 없음';if(!cs.length&&!ql)st=k==='자격·우대'?'직접 확인':'근거 없음';else if(st==='근거 없음')st='일부 충족';
    return{r:s(q&&q.r),kind:k,n:nc?nc.n:'',s:nc&&nc.s.includes(s(q.s))?s(q.s):'',st,qual:ql,why:s(q&&q.why),cards:cs}}).filter(q=>q.r).slice(0,8);
  return{reqs,gap:reqs.length?s(r.gap):'',tip:reqs.length?s(r.tip):''};
}
function reqHTML(r){
  const cl=id=>cards.find(c=>c.id===id);
  if(!r||!r.reqs.length)return '<p class="note" style="margin-top:12px">붙여 넣은 글에서 공고 요구사항을 찾지 못했어요. 직무 내용, 자격 요건, 우대 사항을 함께 붙여 넣으면 내 카드와 대조해 드려요.</p>';
  const cnt=[...RST,'직접 확인'].map(st=>[st,r.reqs.filter(q=>q.st===st).length]).filter(v=>v[1]);
  return `<div class="res">
    <div><h3>공고 요구사항과 내 카드</h3>${cnt.length?`<div class="chips" style="margin:0 0 8px">${cnt.map(([st,n])=>`<span class="chip">${esc(st)} ${n}</span>`).join('')}</div>`:''}
    ${r.reqs.map((q,i)=>`<div class="pick kp"><div class="row spread"><b>${i+1}. ${esc(q.r)}</b><span class="badge${q.st==='근거 없음'?' wb':q.st==='일부 충족'||q.st==='직접 확인'?' mid':''}">${esc(q.st)}</span></div>
      <span class="meta">${esc(q.kind)}${q.n?` · ${esc(pName(q.n))}${q.s?' › '+esc(q.s):''}`:''}</span>
      ${q.qual?`<p class="calc" style="margin:0">보유 자격: <b>${esc(q.qual)}</b>${q.why?` · ${esc(q.why)}`:''}</p>`:q.kind==='자격·우대'&&q.why?`<p class="note" style="margin:0">${esc(q.why)}</p>`:''}
      ${q.cards.length?`<ul class="kcards">${q.cards.map(c=>{const k=cl(c.id);return k?`<li><span>${esc(k.title)}</span>${c.why?`<span class="ev">${esc(c.why)}</span>`:''}<button class="btn plain sm" data-open="${esc(k.id)}">카드 보기</button></li>`:''}).join('')}</ul>`:q.qual?'':`<p class="note">${q.kind==='자격·우대'?'갖고 있는지 앱에서는 알 수 없어요. 해당하면 지원서 자격란에 직접 적어 주세요. 원하면 카드 보관함의 \'내 공통 정보\'에 적어 두고 맞춰 볼 수도 있어요.':'이 요구를 보여 줄 카드가 아직 없어요.'}</p>`}</div>`).join('')}</div>
    ${r.gap?`<div class="warnbox" style="margin:0"><h3>채우면 좋은 경험</h3><p>${esc(r.gap)}</p><a class="btn" href="#interview">AI 인터뷰로 카드 만들기</a></div>`:''}
    ${r.tip?`<div class="tip"><b>보완 팁</b> ${esc(r.tip)}</div>`:''}
  </div>`;
}

/* 핵심가치 연결: 기관 미션·핵심가치·인재상 → 카드별 연결 문장 → 지원동기 초안 */
function valPrompt(txt,org){
  return `너는 공공기관(NCS)과 사기업 채용에서 조직적합도를 평가하는 기준을 잘 아는 커리어 코치다. 사용자가 붙여 넣은 기관·회사의 미션, 핵심가치, 인재상에 사용자의 경험 카드를 연결하고, 그 근거로 지원동기 초안을 쓴다.

규칙
1. values는 붙여 넣은 글에서 뽑은 핵심가치·인재상·미션 항목이다. 글에 채용 공고(자격 요건, 직무 내용)가 섞여 있어도 핵심가치·인재상·미션만 뽑는다. 그런 항목이 없으면 values, links, missing은 빈 배열, motive와 tip은 ""로 둔다. 글에 있는 이름 그대로 최대 6개. d에는 그 가치가 요구하는 행동을 한 줄로 쓴다. k는 ${FIT.join(', ')} 중 하나다.
2. links는 카드와 가치를 잇는 것이다. 카드에 적힌 사실(행동·결과)이 그 가치가 요구하는 행동을 분명히 보여 줄 때만 연결한다. 억지로 연결하지 않는다. 한 카드는 가장 잘 맞는 가치 최대 2개까지, 전체 최대 10개. id는 카드 목록의 id만 쓴다. v는 values의 이름 그대로 쓴다.
3. t는 카드에 넣을 연결 문장 한 줄이다. "가치가 요구하는 행동 → 카드의 사실" 흐름으로, 카드에 있는 사실만 쓴다(예: "고객의 불편을 끝까지 해결하려 한 점: 통역 지원 기관을 직접 찾아 민원을 처리함"). 해요체가 아닌 명사형 또는 '~함'으로 끝낸다.
4. level은 "잘 맞음" 또는 "보완 필요"다. 사실은 맞지만 근거가 한 줄뿐이거나 결과가 약하면 "보완 필요"로 하고 add에 무엇을 덧붙이면 좋을지 해요체 한 문장을 쓴다. 잘 맞으면 add는 "".
5. missing은 연결되는 카드가 없는 가치와, 그 가치를 보여 줄 경험을 떠올리게 하는 질문 한 개(해요체, 예를 들어 준다)다.
6. motive는 지원동기 초안이다. 공백 포함 500자 이내, '~습니다'체. 기관의 가치 → 그 가치와 닮은 나의 경험(카드 사실, 숫자) → 입사 후 그 가치로 기여할 방향 순서로 쓴다. 기관을 알게 된 계기나 개인적인 관심 이유는 지어내지 않고, 그 자리에 "[이 기관에 관심을 갖게 된 계기를 직접 적어 주세요]"를 그대로 넣는다. 붙여 넣은 글에 없는 기관 정보(사업, 실적, 순위)는 쓰지 않는다. 연결되는 카드가 없으면 "".
7. tip은 채용 담당자 시각에서 조직적합도를 더 잘 보여 줄 방법 한 가지, 문장 앞에 "[채용 담당자]", 2문장 이내, 해요체.
8. 표현 방식: ${mode==='public'?'공공기관이다. 공공성, 국민·고객, 청렴 같은 공공 용어로 쓴다.':('사기업이다. 고객, 성과, 성장 같은 비즈니스 용어로 쓴다.'+'\n'+BIZT)}
9. 카드에 적힌 사실만 쓴다. 숫자, 기간, 결과를 지어내지 않는다. (추정치) 숫자는 그 숫자 바로 앞에 '약'을 붙인다. 출신 학교, 가족, 나이, 성별, 출신 지역은 쓰지 않는다. 다른 사람의 실명과 내부 기밀은 'OO'로 바꾼다. 사용자가 말하지 않은 '최초', '획기적', '전사적' 같은 강조 표현은 쓰지 않는다.
10. 카드 안의 사실이 서로 맞지 않으면 한쪽을 골라 쓰지 않고 tip 맨 앞에 "[확인 필요] …"로 알린다.

[기관·회사 이름]
${org||'(입력 안 함)'}

[붙여 넣은 채용 공고·기관 소개]
${txt}

[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"values":[{"v":"","d":"","k":""}],"links":[{"id":"","v":"","t":"","level":"","add":""}],"missing":[{"v":"","q":""}],"motive":"","tip":""}`;
}
function cleanVal(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const values=arr(r.values).map(v=>({v:s(v&&v.v),d:s(v&&v.d),k:FIT.includes(s(v&&v.k))?s(v.k):FIT[0]})).filter(v=>v.v).slice(0,6);
  const vn=new Set(values.map(v=>v.v)),seen=new Set();
  const links=arr(r.links).map(l=>{const id=s(l&&l.id).replace(/^\[?id:/,'').replace(/\]$/,''),v=s(l&&l.v),key=id+'|'+v;
    if(!cards.some(c=>c.id===id)||!vn.has(v)||seen.has(key)||!s(l.t))return null;seen.add(key);
    return{id,v,t:s(l.t),level:l.level==='보완 필요'?'보완 필요':'잘 맞음',add:s(l.add)}}).filter(Boolean).slice(0,10);
  const linked=new Set(links.map(l=>l.v));
  const missing=arr(r.missing).map(m=>({v:s(m&&m.v),q:s(m&&m.q)})).filter(m=>m.v&&!linked.has(m.v)).slice(0,6);
  return{values,links,missing,motive:links.length?s(r.motive):'',tip:s(r.tip)};
}
const fitText=(org,l)=>`${org?org+' ':''}'${l.v}': ${l.t}`;
const inCard=(c,org,l)=>(c.fit||[]).some(f=>f.t===fitText(org,l));
function valHTML(x){
  const r=x.r,cl=id=>cards.find(c=>c.id===id);
  const byV=r.values.map(v=>({...v,ls:r.links.filter(l=>l.v===v.v)}));
  const canAdd=r.links.filter(l=>{const c=cl(l.id);return c&&!inCard(c,x.org,l)}).length;
  return `<div class="res">
    <div><h3>뽑아낸 핵심가치·인재상</h3><p class="note" style="margin:0 0 8px">${x.rule?'카드에 그 가치와 같은 뜻의 낱말이 있을 때만 이었어요. 카드에 넣기 전에 한 번 더 확인해 주세요.':'카드에 적힌 사실이 그 가치를 분명히 보여 줄 때만 연결했어요.'}</p>
    ${byV.map(v=>`<div class="pick kp"><div class="row spread"><b>${esc(v.v)}</b><span class="badge mid sm2">${esc(v.k)}</span></div>${v.d?`<span class="meta">${esc(v.d)}</span>`:''}
      ${v.ls.length?`<ul class="kcards">${v.ls.map(l=>{const c=cl(l.id);if(!c)return '';const i=r.links.indexOf(l),done=inCard(c,x.org,l);return `<li><div class="row spread"><span>${esc(c.title)}</span><span class="badge sm2${l.level==='보완 필요'?' wb':' ok'}">${esc(l.level)}</span></div><span class="ev">${esc(l.t)}</span>${l.add?`<span class="kgap">${esc(l.add)}</span>`:''}<div class="row"><button class="btn plain sm" data-open="${esc(c.id)}">카드 보기</button>${x.rule?'':`<button class="btn plain sm" data-vadd="${i}"${done?' disabled':''}>${done?'카드에 넣었어요':'카드 조직적합도에 넣기'}</button>`}</div></li>`}).join('')}</ul>`
        :`<p class="kgap">이 가치와 연결되는 카드가 아직 없어요.${(r.missing.find(m=>m.v===v.v)||{}).q?' '+esc(r.missing.find(m=>m.v===v.v).q):''}</p>`}</div>`).join('')||'<p class="note">붙여 넣은 글에서 핵심가치·인재상을 찾지 못했어요. 기관 홈페이지의 미션·핵심가치·인재상을 함께 붙여 넣으면 연결 문장과 지원동기 초안도 만들어 드려요.</p>'}
    ${canAdd>1&&!x.rule?`<button class="btn" data-vaddall>연결 ${canAdd}개 모두 카드에 넣기</button>`:''}</div>
    ${r.motive?`<div><div class="row spread"><h3>지원동기 초안</h3><span class="note">${r.motive.length}자</span></div><div class="ans">${esc(r.motive)}</div><p class="note" style="margin:8px 0 0">[ ] 안은 직접 채워 주세요. AI는 관심 계기를 지어내지 않아요.</p><button class="btn plain sm" data-copy style="margin-top:8px">복사하기</button></div>`:''}
    ${r.missing.length?`<div class="warnbox" style="margin:0"><h3>카드가 없는 가치 ${r.missing.length}개</h3><p>${r.missing.map(m=>esc(m.v)).join(', ')}을(를) 보여 줄 경험을 AI 인터뷰로 카드로 만들어 보세요.</p><a class="btn" href="#interview">AI 인터뷰로 카드 만들기</a></div>`:''}
    ${r.tip?`<div class="tip"><b>보완 팁</b> ${esc(r.tip)}</div>`:''}
  </div>`;
}
/* 규칙 분석: AI를 쓸 수 없을 때, 붙여 넣은 글에서 핵심가치 이름과 요구 문장을 낱말로 찾아요. 글은 지어내지 않아요 */
function ruleVa(txt){
  const cardTxt=c=>[c.title,c.situation,c.action,c.result,(c.att||[]).join(' '),(c.fit||[]).map(f=>f.t).join(' '),(c.comp||[]).map(x=>x.n+' '+x.s+' '+(x.ev||'')).join(' ')].join(' ');
  const values=[],seenV=new Set();
  String(txt).replace(/(핵심\s*가치|인재상|미션|비전)\s*[\]】:：)\-]?\s*([^\n]+)/g,(m0,k,line)=>{line.replace(/^[\s:：\]]+/,'').split(/[,，·\/|]|\s및\s/).map(x=>x.replace(/[\[\]()'"“”]/g,'').trim()).filter(x=>x.length>=2&&x.length<=24).forEach(x=>{if(!seenV.has(x)&&values.length<6){seenV.add(x);values.push({v:x,d:'',k:/미션|비전/.test(k)?'미션·비전':/청렴|윤리/.test(x)?'청렴·윤리':'핵심가치·인재상'})}});return m0});
  const SYN=[[/고객|민원|국민/,['고객','민원','응대']],[/협력|협업|화합|함께|팀/,['협력','협업','팀워크','함께','조율']],[/소통|공감/,['소통','의사소통','경청','공유']],[/청렴|윤리|정직|공정|원칙/,['청렴','윤리','원칙','규정','공정']],
    [/혁신|개선|창의|변화/,['혁신','개선','자동화','표준화','새로']],[/전문|성장|도전|학습/,['전문','성장','배우','도전','자기개발']],[/책임|신뢰|성실/,['책임','신뢰','성실','기한','약속']],[/안전/,['안전']]];
  const links=[];values.forEach(v=>{const ws=[v.v.replace(/\s/g,'').slice(0,4),...SYN.filter(([re])=>re.test(v.v)).flatMap(([,w])=>w)].filter(w=>w.length>=2);
    cards.map(c=>({c,w:ws.find(w=>cardTxt(c).replace(/\s/g,'').includes(w))})).filter(x=>x.w).slice(0,2).forEach(({c,w})=>links.length<10&&links.push({id:c.id,v:v.v,t:`카드에 '${w}' 관련 내용이 있어요`,level:'보완 필요',add:'AI를 쓸 수 있을 때 다시 분석하면 연결 문장을 다듬어 드려요.'}))});
  const linked=new Set(links.map(l=>l.v));
  const segs=String(txt).split(/\n|•|;|\s\/\s/).filter(x=>!/핵심\s*가치|인재상|미션|비전/.test(x)).map(x=>x.replace(/^\s*\[[^\]]*\]\s*/,'').replace(/^[-*\d.)\s]+/,'').trim()).filter(x=>x.length>=4&&x.length<=90);
  const reqs=[];segs.forEach(sg=>{if(reqs.length>=8)return;const hit=RKW.find(([,re])=>re.test(sg)),ql=/자격|우대|면허|어학|토익|자격증|기사/.test(sg);if(!hit&&!ql&&!/요건|업무|담당|직무|필수/.test(sg))return;
    const n=hit?hit[0]:'',kind=ql?'자격·우대':n?'직업기초능력':'직무수행능력';
    const cs=n?cards.filter(c=>(c.comp||[]).some(x=>x.n===n)).slice(0,2).map(c=>{const e=(c.comp||[]).find(x=>x.n===n);return{id:c.id,why:e&&e.ev?e.ev:''}}):[];
    const q=ql?quals.find(x=>x.name&&sg.includes(x.name)):null;
    reqs.push({r:sg,kind,n,s:'',st:cs.length||q?'일부 충족':ql?'직접 확인':'근거 없음',qual:q?q.name:'',why:'',cards:cs})});
  return{r:{values,links,missing:values.filter(v=>!linked.has(v.v)).map(v=>({v:v.v,q:''})),motive:'',tip:''},rq:{reqs,gap:'',tip:''}};
}
async function vaGo(){
  const t=($('#vaIn').value||'').trim();vaIn=t;vaOrg=($('#vaOrg').value||'').trim();vaJob=($('#vaJob').value||'').trim();
  if(t.length<4){$('#vaIn').focus();return}
  if(useBusy)return;
  useBusy=true;useErr='';renderUse();
  try{
    const [a,b]=await Promise.allSettled([aiJSON(valPrompt(t,vaOrg)),aiJSON(rsPrompt(t,vaOrg,vaJob))]);
    if(a.status==='rejected'&&b.status==='rejected'){const R=ruleVa(t);const v={id:uid(),org:vaOrg,job:vaJob,txt:t,r:R.r,rq:R.rq,rule:aiErr(a.reason),mode,at:Date.now()};
      await store.putV(v);vaSel=v.id;tgtId=v.id;LS.set('cc-tgt',tgtId);vaView=!R.r.values.length&&R.rq.reqs.length?'req':'val';vaIn='';vaOrg='';vaJob='';useBusy=false;renderUse();toOut();return}
    const r=a.status==='fulfilled'?cleanVal(a.value):{values:[],links:[],missing:[],motive:'',tip:'',fail:true};
    const rq=b.status==='fulfilled'?cleanRs(b.value):{reqs:[],gap:'',tip:'',fail:true};
    const v={id:uid(),org:vaOrg,job:vaJob,txt:t,r,rq,mode,at:Date.now()};
    await store.putV(v);vaSel=v.id;tgtId=v.id;LS.set('cc-tgt',tgtId);vaView=!r.values.length&&rq.reqs.length?'req':'val';vaIn='';vaOrg='';vaJob='';
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();toOut();
}
async function vaAdd(idx){
  const x=vals.find(v=>v.id===vaSel);if(!x)return;
  const ls=idx==null?x.r.links:[x.r.links[idx]];
  const by={};
  for(const l of ls){const c=cards.find(k=>k.id===l.id);if(!c||inCard(by[c.id]||c,x.org,l))continue;
    const base=by[c.id]||c,k=(x.r.values.find(v=>v.v===l.v)||{}).k||FIT[0];
    by[c.id]={...base,fit:[...(base.fit||[]),{k,t:fitText(x.org,l)}]}}
  for(const c of Object.values(by))await save(c);
  renderUse();
}

/* KPI 성과 분석: 조직 KPI·목표 → 맞는 카드 → 달성 여부·본인 기여 → 평가 면담 보고서 */
const KST=['초과 달성','달성','부분 달성','미달','판단 어려움'],KCON=['직접 달성','주도적 기여','일부 기여','간접 기여'];
function kpiPrompt(goals,per){
  return `너는 인사평가와 성과관리(KPI·OKR)를 잘 아는 HR 전문가다. 사용자가 입력한 조직·팀의 KPI나 목표에 사용자의 경험 카드를 연결하고, 목표를 얼마나 달성했는지와 사용자 본인이 얼마나 기여했는지 분석해, 평가 면담과 연봉협상에 쓸 근거를 정리한다.

규칙
1. 입력과 카드에 적힌 사실만 쓴다. 숫자, 실적, 기간, 결과를 지어내지 않는다. 카드에 (추정치)로 표시된 숫자는 그 숫자 바로 앞에 '약'을 붙인다.
2. kpis는 입력한 KPI·목표를 하나씩 나눈 것이다. 입력 순서대로 최대 8개. name은 KPI 이름, target은 목표 값(없으면 ""), actual은 실적이다. 실적은 입력에 적혀 있거나 같은 지표의 숫자가 카드에 있을 때만 쓰고, src에 "입력" 또는 "카드"로 출처를 밝힌다. 없으면 actual과 src는 "".
3. status는 ${KST.join(', ')} 중 하나다. 숫자 목표는 목표와 실적이 같은 기준의 숫자로 모두 있을 때만 판단하고, 아니면 "판단 어려움"이다. 정성 목표(예: '부서 간 협업 강화')는 카드의 사실이 목표 내용을 분명히 충족하면 "달성", 일부만 충족하면 "부분 달성", 근거가 부족하면 "판단 어려움"이다.
4. calc는 판단 근거 한 줄이다. 숫자로 판단했으면 계산을 보여 준다(예: "목표 8분, 실적 7분 → 목표보다 1분 더 단축"). 시간·오류·비용처럼 줄이는 것이 목표인 지표는 줄어든 정도로 비교한다. 판단할 수 없으면 어떤 숫자가 있으면 판단할 수 있는지 쓴다.
5. cards는 이 KPI에 연결되는 카드 id만, 관련이 큰 순서로 최대 3장이다. con은 사용자 본인의 기여 정도로 ${KCON.join(', ')} 중 하나다. 직접 달성은 본인이 단독·주도로 KPI 숫자를 직접 움직인 경우, 주도적 기여는 주도했지만 다른 사람·요인과 함께 만든 성과, 일부 기여는 참여해 성과의 일부를 맡은 경우, 간접 기여는 KPI를 받쳐 주는 기반·과정을 만든 경우다. 카드의 기여도(단독·주도·참여)와 행동을 근거로 고르고, 말하지 않은 기여를 키우지 않는다. why는 "KPI의 요구 → 카드의 사실" 형태의 한 문장이다. 평가 기간이 있고 카드의 기간이 그 밖이거나 알 수 없으면 why 끝에 "(기간 확인 필요)"를 붙인다. 연결되는 카드가 없으면 빈 배열.
6. gap은 이 KPI에 대해 부족한 근거나 평가 면담 전에 챙길 자료를 한 문장, 해요체로 쓴다. 충분하면 "".
7. extra는 어떤 KPI에도 연결되지 않았지만 성과로 내세울 만한 카드 id와 이유다. 최대 3개.
8. summary는 KPI 전체 대비 성과를 2~3문장, 해요체로 쓴다. 점수나 등급을 매기지 않는다.
9. report는 평가 면담·연봉협상에서 바로 쓸 한 장짜리 성과 보고서다. 평가 기간 → KPI별 목표·실적·본인 기여(숫자) → KPI 밖 추가 성과 → 앞으로의 기여 계획 순서로 쓴다. 줄바꿈과 '-'로 구분한 일반 텍스트, '~습니다'체, 900자 이내. "판단 어려움"인 KPI는 실적을 지어내지 않고 기여한 사실만 쓴다. 기여 계획은 카드의 사실에서 이어지는 방향으로만 쓰고 약속할 숫자를 만들지 않는다.
10. 표현 방식: ${mode==='public'?'공공기관이다. 국민·고객 만족, 업무 효율, 공공성, 청렴 같은 공공 성과 용어로 쓴다.':('사기업이다. 매출, 비용 절감, 효율, 고객 같은 비즈니스 성과 용어로 쓴다.'+'\n'+BIZT)}
11. tip은 인사 평가자나 조직장의 시각에서 보고서를 보완하면 좋을 점 한 가지다. 문장 앞에 "[인사 평가자]" 또는 "[조직장]"을 붙이고 2문장 이내, 해요체.
12. 동료·고객 등 다른 사람의 실명과 연락처, 회사 내부 기밀·고객 정보는 'OO'로 바꾼다. 사용자가 말하지 않은 '최초', '유일', '획기적', '전사적' 같은 강조 표현은 쓰지 않는다.
13. 카드 안의 사실이 서로 맞지 않으면 한쪽을 골라 쓰지 않는다. 확실한 사실만 쓰고 tip 맨 앞에 "[확인 필요] …어느 쪽이 맞는지 카드에서 확인해 주세요."처럼 알린다.

[평가 기간]
${per||'(입력 안 함)'}

[조직·팀의 KPI와 목표]
${goals}

[경험 카드 ${cards.length}장]
${ORIG}

${cards.map(cardBrief).join('\n\n')}

아래 JSON 하나만 답한다.
{"summary":"","kpis":[{"name":"","target":"","actual":"","src":"","status":"","calc":"","cards":[{"id":"","con":"","why":""}],"gap":""}],"extra":[{"id":"","why":""}],"report":"","tip":""}`;
}
function cleanKpi(r){
  r=r&&typeof r==='object'?r:{};
  const s=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v:[];
  const cid=v=>{const id=s(v).replace(/^\[?id:/,'').replace(/\]$/,'');return cards.some(c=>c.id===id)?id:''};
  const kp=arr(r.kpis).map(k=>{const seen=new Set();return{name:s(k&&k.name),target:s(k&&k.target),actual:s(k&&k.actual),src:['입력','카드'].includes(s(k&&k.src))&&s(k&&k.actual)?s(k.src):'',
    status:KST.includes(s(k&&k.status))?s(k.status):'판단 어려움',calc:s(k&&k.calc),
    cards:arr(k&&k.cards).map(c=>{const id=cid(c&&c.id);if(!id||seen.has(id))return null;seen.add(id);return{id,con:KCON.includes(s(c.con))?s(c.con):'간접 기여',why:s(c.why)}}).filter(Boolean).slice(0,3),
    gap:s(k&&k.gap)}}).filter(k=>k.name).slice(0,8);
  const inK=new Set(kp.flatMap(k=>k.cards.map(c=>c.id)));
  const ex=arr(r.extra).map(x=>({id:cid(x&&x.id),why:s(x&&x.why)})).filter(x=>x.id&&!inK.has(x.id)).slice(0,3);
  return{summary:s(r.summary),kpis:kp,extra:ex,report:s(r.report),tip:s(r.tip)};
}
/* 규칙 추천(KPI): AI를 쓸 수 없으면 KPI 글의 낱말과 카드 내용을 맞춰 이어 줘요. 달성 여부는 판단하지 않고, 보고서도 카드에 적힌 내용만 모아요 */
function ruleKpi(g,why){
  const lines=g.split(/\n/).map(x=>x.replace(/^\s*([-*•·]|\d+[.)])\s*/,'').trim()).filter(x=>x.length>=2).slice(0,8);
  const STOP=/^(목표|달성|성과|관련|이상|이하|개선|향상|증가|감소|강화|관리|운영|업무|대비|기준|연간|분기|월간|올해|하기|만들기|줄이기|늘리기|시간|비용|건수|비율|단축|준수|유지|확대|절감|신규)$/;
  const toks=t=>[...new Set((t.match(/[가-힣A-Za-z0-9]{2,}/g)||[]).map(w=>w.replace(/(을|를|이|가|은|는|의|에|로|으로|과|와|하기|기)$/,'')).filter(w=>w.length>=2&&!STOP.test(w)))];
  const txt=c=>[c.title,c.situation,c.action,c.result,(c.ach||[]).map(a=>a.t).join(' ')].join(' ');
  const conOf=c=>({'단독':'직접 달성','주도':'주도적 기여','참여':'일부 기여'})[c.con]||'간접 기여';
  const numA=c=>(c.ach||[]).find(a=>/\d/.test(a.t||''));
  const used=new Set();
  const kpis=lines.map(l=>{
    const tm=l.match(/목표\s*[:：]?\s*([^)\]，,]+)/),target=tm?tm[1].trim():'';
    const name=l.replace(/[(\[][^)\]]*[)\]]/g,'').replace(/목표\s*[:：]?.*$/,'').trim()||l;
    const ws=toks(name);
    const rk=cards.map(c=>{const t=txt(c);const m=ws.filter(w=>t.includes(w)||(w.length>=3&&t.includes(w.slice(0,2))));return{c,m}}).filter(x=>x.m.length).sort((a,b)=>b.m.length-a.m.length).slice(0,2);
    rk.forEach(x=>used.add(x.c.id));
    const a=target?rk.map(x=>numA(x.c)).find(Boolean):null;
    return{name,target,actual:a?a.t:'',src:a?'카드':'',status:'판단 어려움',
      calc:a?'규칙 추천은 달성 여부를 계산하지 않아요. 카드의 숫자와 목표를 나란히 놓고 직접 비교해 주세요.':'',
      cards:rk.map(({c,m})=>({id:c.id,con:conOf(c),why:`KPI의 '${m.slice(0,2).join("', '")}'이(가) 카드에 있어요${numA(c)?` · 업적: ${numA(c).t}`:''}${c.con?` · 기여도: ${c.con}`:''}`})),
      gap:!rk.length?'이 KPI와 이어지는 경험을 AI 인터뷰나 직접 입력으로 카드에 남겨 두세요.':!a?'목표 대비 실적 숫자를 카드 업적 칸에 적어 두면 비교할 수 있어요.':''}});
  const extra=cards.filter(c=>!used.has(c.id)&&numA(c)).slice(0,3).map(c=>({id:c.id,why:`업적: ${numA(c).t}`}));
  const hit=kpis.filter(k=>k.cards.length).length;
  const report=kpis.filter(k=>k.cards.length).map(k=>{const c=cards.find(x=>x.id===k.cards[0].id);return `■ ${k.name}${k.target?` (목표 ${k.target})`:''}\n- ${c.title}${c.result?`: ${c.result}`:''}${numA(c)?`\n- 업적: ${numA(c).t}`:''}`}).join('\n\n');
  return{rule:true,why:why||'',summary:`KPI ${kpis.length}개 중 ${hit}개에 이어지는 카드를 찾았어요. 달성 여부는 '판단 어려움'으로 두었으니, 목표와 실적 숫자를 직접 비교해 주세요.`,
    kpis,extra,report:report?report+'\n\n(카드에 적힌 내용만 모았어요. 숫자와 문장을 확인하고 다듬어 쓰세요.)':'',
    tip:'claude.ai에서 열면 AI가 목표와 실적을 계산해 달성 여부와 기여 정도를 근거와 함께 알려 주고, 보고서 문장도 다듬어 드려요.'};
}
const stB=st=>`<span class="badge${st==='미달'||st==='판단 어려움'?' wb':st==='부분 달성'?' mid':' ok'}">${esc(st)}</span>`;
function kpiHTML(r){
  const cnt=KST.map(st=>[st,r.kpis.filter(k=>k.status===st).length]).filter(x=>x[1]);
  const cl=id=>cards.find(x=>x.id===id);
  return `<div class="res">
    ${r.rule?`<p style="margin:0"><span class="rtag">규칙 추천</span><span class="note">카드에 적힌 내용만 보여 드려요.</span></p><details class="more"><summary>자세히</summary><p class="note">${r.why?esc(r.why)+' ':''}AI 대신 KPI의 낱말과 카드 내용을 맞춰 이었어요. 글은 지어내지 않아요.</p></details>`:''}
    ${r.summary?`<div><h3>한눈에 보기</h3><p>${esc(r.summary)}</p>${cnt.length?`<div class="chips" style="margin-top:8px">${cnt.map(([st,n])=>`<span class="chip">${esc(st)} ${n}</span>`).join('')}</div>`:''}</div>`:''}
    <div><h3>KPI별 달성 여부와 내 기여</h3>${r.kpis.map((k,i)=>`<div class="pick kp">
      <div class="row spread"><b>${i+1}. ${esc(k.name)}</b>${stB(k.status)}</div>
      <span class="meta">목표 ${esc(k.target||'적지 않음')} · 실적 ${esc(k.actual||'확인 필요')}${k.src?` (${esc(k.src)}에서)`:''}</span>
      ${k.calc?`<p class="calc">${esc(k.calc)}</p>`:''}
      ${k.cards.length?`<ul class="kcards">${k.cards.map(c=>{const x=cl(c.id);return x?`<li><div class="row spread"><span>${esc(x.title)}</span><span class="badge sm2">${esc(c.con)}</span></div>${c.why?`<span class="ev">${esc(c.why)}</span>`:''}<button class="btn plain sm" data-open="${esc(x.id)}">카드 보기</button></li>`:''}).join('')}</ul>`:'<p class="note">이 KPI에 연결되는 카드가 아직 없어요.</p>'}
      ${k.gap?`<p class="kgap">챙길 자료: ${esc(k.gap)}</p>`:''}</div>`).join('')||'<p class="note">KPI를 읽지 못했어요. 한 줄에 하나씩 적어 다시 시도해 주세요.</p>'}</div>
    ${r.extra.length?`<div><h3>KPI 밖 추가 성과</h3><ul class="plain">${r.extra.map(x=>{const c=cl(x.id);return c?`<li><b>${esc(c.title)}</b><span class="ev">${esc(x.why)}</span></li>`:''}).join('')}</ul></div>`:''}
    ${r.report?`<div><div class="row spread"><h3>평가 면담·연봉협상 보고서</h3><span class="note">${r.report.length}자</span></div><div class="ans">${esc(r.report)}</div><button class="btn plain sm" data-copy style="margin-top:8px">복사하기</button></div>`:''}
    ${r.tip?`<div class="tip"><b>보완 팁</b> ${esc(r.tip)}</div>`:''}
  </div>`;
}
async function kpGo(){
  const g=($('#kpIn').value||'').trim();kpIn=g;kpPer=($('#kpPer').value||'').trim();
  if(g.length<4){$('#kpIn').focus();return}
  if(useBusy)return;
  useBusy=true;useErr='';renderUse();
  try{
    let r;try{r=cleanKpi(await aiJSON(kpiPrompt(g,kpPer)))}catch(e2){r=ruleKpi(g,aiErr(e2))}
    const k={id:uid(),goals:g,per:kpPer,r,mode,at:Date.now()};
    await store.putK(k);kpSel=k.id;kpIn='';kpPer='';
  }catch(err){useErr=aiErr(err)}
  useBusy=false;renderUse();toOut();
}
const toOut=()=>{if(matchMedia('(max-width:860px)').matches)($('#useBody .out .qt')||$('#useBody .out'))?.scrollIntoView({block:'start'})};
const top1=q=>q.prep&&q.prep.picks&&q.prep.picks[0]&&q.prep.picks[0].id;
function ctHTML(l){const rows=l.filter(top1);if(!rows.length)return'';const cnt={};rows.forEach(q=>cnt[top1(q)]=(cnt[top1(q)]||0)+1);
  return `<div style="margin-top:16px"><button class="btn" data-flash style="width:100%;margin-bottom:12px">면접 직전 보기 · 준비한 질문 ${rows.length}개 넘겨 보기</button><h3 style="font-size:15px">질문-카드 연결표</h3><p class="note" style="margin:4px 0 0">준비한 질문마다 1순위로 꺼낼 카드예요. 같은 카드가 겹치면 표시해요.</p>
  <div class="tw"><table class="ctab"><thead><tr><th>질문</th><th>1순위 카드</th></tr></thead><tbody>${rows.map(q=>{const c=cards.find(x=>x.id===top1(q));return `<tr><td>${esc(clip(q.t,34))}</td><td>${c?esc(c.title):'<span class="note">보관함에 없음</span>'}${cnt[top1(q)]>1?' <span class="badge wb">겹침</span>':''}</td></tr>`}).join('')}</tbody></table></div></div>`}
/* 면접 직전 보기: 준비한 질문을 한 장씩 크게 넘겨 봐요(대기실에서 휴대폰으로) */
let flI=0;
function flashOpen(){
  const l=qlist().filter(q=>q.prep);if(!l.length)return;
  let dl=$('#flash');if(!dl){dl=document.createElement('dialog');dl.id='flash';dl.className='flash';dl.setAttribute('aria-label','면접 직전 보기');document.body.appendChild(dl);
    dl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){flI++;flashDraw()}if(e.key==='ArrowLeft'){flI--;flashDraw()}});
    dl.addEventListener('click',e=>{const b=e.target.closest('[data-fl]');if(!b)return;if(b.dataset.fl==='x'){dl.close();return}flI+=+b.dataset.fl;flashDraw()});
    let sx=null;dl.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});dl.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60){flI+=dx<0?1:-1;flashDraw()}sx=null});}
  flI=Math.max(0,l.findIndex(q=>q.id===useSel));flashDraw();if(!dl.open)dl.showModal();
}
function flashDraw(){
  const dl=$('#flash'),l=qlist().filter(q=>q.prep);if(!dl||!l.length)return;flI=(flI+l.length)%l.length;
  const q=l[flI],r=q.prep,c0=r.picks&&r.picks[0]&&cards.find(x=>x.id===r.picks[0].id);
  const body=r.answer?`<div class="fl-ans">${esc(r.answer)}</div>`:c0?`<ol class="fl-sk"><li><b>상황</b>${esc(c0.situation||'—')}</li><li><b>행동</b>${esc(c0.action||'—')}</li><li><b>결과</b>${esc(c0.result||'—')}</li>${c0.heart?`<li><b>마음</b><span class="hv">${esc(c0.heart)}</span></li>`:''}</ol>`:'<p class="note">꺼낼 카드가 없어요. 준비를 다시 해 주세요.</p>';
  dl.innerHTML=`<div class="fl-top"><span>${flI+1} / ${l.length}</span><button class="btn plain sm" data-fl="x">닫기</button></div>
    <div class="fl-main"><p class="fl-lab">질문</p><h2 class="fl-q">${esc(q.t)}</h2>
    ${c0?`<p class="fl-card">꺼낼 카드 · ${esc(c0.title)}</p>`:''}${body}
    ${r.follow&&r.follow.length?`<p class="fl-lab" style="margin-top:16px">예상 꼬리질문</p><ul class="fl-fol">${r.follow.slice(0,3).map(f=>`<li>${esc(f.q)}</li>`).join('')}</ul>`:''}</div>
    <div class="fl-nav"><button class="btn ghost" data-fl="-1">← 이전</button><button class="btn" data-fl="1">다음 →</button></div>`;
  dl.querySelector('.fl-main').scrollTop=0;
}
function qWant(t){const f=QCOMP[(t||'').trim()];return f?[...new Set(f.map(x=>x[0]))]:RKW.filter(([,re])=>re.test(t||'')).slice(0,3).map(([n])=>n)}
function pinOf(q){const ok=id=>id&&cards.some(c=>c.id===id);return ok(q&&q.pin)?q.pin:ok(coreId)?coreId:''}
function coreHTML(l){const c=coreId&&cards.find(x=>x.id===coreId);if(!c)return'';const cs=(c.comp||[]).map(x=>x.n);
  const fit=l.map(q=>({q,m:qWant(q.t).filter(n=>cs.includes(n))})).filter(x=>x.m.length).slice(0,5);
  return `<div class="corebox"><div class="row spread"><span><b>핵심 카드</b> ${esc(c.title)}</span><button class="btn plain sm" data-coreoff>핵심 카드 풀기</button></div>
    <p class="note">질문을 준비하면 이 카드 하나로 답변을 만들어요. 모든 카드를 다 대비하기 어려울 때, 가장 자신 있는 경험부터 다듬어 보세요.</p>
    ${fit.length?`<p class="note" style="margin-top:8px"><b>이 카드로 답하기 좋은 질문</b> (카드의 역량을 묻는 질문)</p><ul class="corefit">${fit.map(({q,m})=>`<li><button class="btn plain sm" data-qsel="${esc(q.id)}">${esc(clip(q.t,30))}</button><span class="note">${esc(m.map(pName).join(', '))}</span></li>`).join('')}</ul>`
      :`<p class="note" style="margin-top:8px">목록에서 이 카드의 역량을 묻는 질문을 찾지 못했어요. 그래도 어느 질문이든 이 카드로 준비할 수 있어요.</p>`}</div>`}
function pinHTML(cur){if(cards.length<2)return'';const pid=cur.pin&&cards.some(c=>c.id===cur.pin)?cur.pin:'';
  return `<label class="pinsel"><span class="note">이 질문에 꺼낼 카드</span><select data-qpin="${esc(cur.id)}"><option value="">${coreId&&cards.some(c=>c.id===coreId)?'핵심 카드 따르기':'앱이 질문에 맞게 고르기'}</option>${cards.map(c=>`<option value="${esc(c.id)}"${c.id===pid?' selected':''}>${esc(clip(c.title,28))}</option>`).join('')}</select></label>`}
function pinFix(r,id,t){const c=cards.find(x=>x.id===id);if(!c)return r;
  const hit=(r.picks||[]).find(p=>p.id===id);
  if(hit){r.picks=[hit]}else{const m=qWant(t).filter(n=>(c.comp||[]).some(x=>x.n===n)),k=(c.comp||[]).find(x=>x.n===m[0])||(c.comp||[])[0]||{};
    r.picks=[{id,n:k.n||'',s:k.s||'',level:m.length?'잘 맞음':'보완 필요',bridge:'',why:[m.length?`질문의 ${pName(m[0])} → ${k.ev||'카드에 이 역량이 있어요'}`:'직접 고른 카드예요. 질문이 묻는 역량과 바로 겹치지 않으니, 카드의 결과를 질문에 이어 말해 보세요.']}];
    r.answer='';r.follow=[]}
  r.gap='';r.pinned=id;return r}
function dupHTML(l,cur){const id=top1(cur);if(!id)return'';const o=l.filter(q=>q.id!==cur.id&&top1(q)===id),c=cards.find(x=>x.id===id);if(!o.length||!c)return'';
  return `<div class="tip" style="margin-top:16px"><b>중복 알림</b> '${esc(c.title)}' 카드를 다른 질문(${o.map(q=>`'${esc(clip(q.t,24))}'`).join(', ')})에도 1순위로 꺼내요. 질문마다 다른 경험을 보여 주면 더 좋아요.${cur.prep.picks[1]?`<div style="margin-top:8px"><button class="btn plain sm" data-qswap="${esc(cur.id)}">2순위 카드로 바꾸기</button></div>`:''}</div>`}
function renderUse(){
  $$('#useTabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.u===useTab));
  const b=$('#useBody');
  const seg=`<div class="row"><span class="note">지원하는 곳</span><div class="seg" role="group" aria-label="지원하는 곳"><button data-mode="public" aria-pressed="${mode==='public'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>공공기관 (NCS)</button><button data-mode="private" aria-pressed="${mode==='private'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-2v18M12 8h7v13M7.5 8h1M7.5 12h1M7.5 16h1M15 12h1M15 16h1M3 21h18"/></svg>사기업</button></div></div>`;
  const noCards=cards.length?'':`<div class="warnbox" style="margin:16px 0 0"><img class="emptyimg" src="img/card-doc.png" alt="" width="72" height="72" style="float:right;margin:0 0 8px 12px;width:72px;height:72px"><h3>꺼내 쓸 카드가 없어요</h3><p>카드를 먼저 만들면 질문에 맞는 경험을 골라 드려요.</p><a class="btn" href="#interview">AI 인터뷰로 카드 만들기</a></div>`;
  const state=(useBusy?loadHTML('use','카드에 적힌 숫자와 사실만 써요. 보통 20~40초 걸려요.'):'')+(useErr?`<div class="tip" style="margin-top:16px">${esc(useErr)}</div>`:'');
  if(useTab==='iv'){
    const l=qlist();
    if(!l.some(q=>q.id===useSel))useSel=l[0]&&l[0].id;
    const cur=l.find(q=>q.id===useSel);
    const done=l.filter(q=>q.prep).length;
    b.innerHTML=`<div class="use"><div class="panel"><h2>나의 대표 면접 질문</h2><p class="sub">질문을 고르면 답변 준비 화면이 열려요. 준비한 질문 ${done} / ${l.length}</p>
      <ol class="qlist">${l.map((q,i)=>`<li class="${q.id===useSel?'sel':''}"${qMore||i<6||q.prep||q.id===useSel?'':' hidden'}><button class="n" data-qsel="${esc(q.id)}" aria-label="${i+1}번 질문 고르기" aria-pressed="${q.id===useSel}">${q.prep?'✓':i+1}</button>${qEdit===q.id?`<input value="${esc(q.t)}" data-q="${esc(q.id)}" aria-label="질문 ${i+1} 고치기"><button class="icon" data-qdel="${esc(q.id)}" aria-label="질문 삭제">✕</button>`:`<button type="button" class="qtx" data-qsel="${esc(q.id)}">${esc(q.t)}</button><button type="button" class="icon qed" data-qedit="${esc(q.id)}" aria-label="질문 ${i+1} 고치기"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`}</li>`).join('')}</ol>
      ${(()=>{const hid=l.filter((q,i)=>!(i<6||q.prep||q.id===useSel)).length;return qMore?`<button type="button" class="btn plain sm" data-qmore style="margin:2px 0 12px">질문 목록 접기 ▴</button>`:hid?`<button type="button" class="btn plain sm" data-qmore style="margin:2px 0 12px">질문 ${hid}개 더 보기 ▾</button>`:''})()}
      <form class="row" id="qadd" style="flex-wrap:nowrap"><input id="qnew" placeholder="질문 추가" aria-label="새 질문"><button class="btn">추가</button></form>
      ${ctHTML(l)}
      <p class="note" style="margin-top:12px">${qs?'내 목록으로 저장돼 있어요.':'기본 질문이에요. 고치거나 준비하면 내 목록으로 저장돼요.'} 질문을 고치면 그 질문의 준비 결과는 지워져요.</p>${useQHTML()}</div>
      <div class="out">${seg}${tgtHTML()}${coreHTML(l)}${cur?`<h2 class="qt">${esc(cur.t)}</h2>`:''}${noCards}${state}${cur&&cur.prep&&!useBusy?dupHTML(l,cur):''}
      ${cur&&!useBusy&&cards.length?pinHTML(cur):''}${cur&&!useBusy&&cur.prep&&cur.prep.pinned&&cards.find(c=>c.id===cur.prep.pinned)?`<p class="note" style="margin-top:8px">이 답변은 '${esc(cards.find(c=>c.id===cur.prep.pinned).title)}' 카드 하나로 준비했어요.</p>`:''}
      ${cur&&!useBusy?(cur.prep?resHTML(cur.prep,'iv')+staleNote(cur.prep.at)+`<button class="btn ghost" data-qprep style="margin-top:16px"${cards.length?'':' disabled'}>다시 준비하기</button>`
        :`<p class="sub" style="margin-top:8px">질문의 의도를 분석하고, 꺼낼 카드와 매칭 근거, 서론·본론·결론으로 짧게 줄인 답변, 예상 꼬리질문을 준비해요.</p><button class="btn" data-qprep${cards.length?'':' disabled'}>이 질문 준비하기</button>`):''}
      ${cur&&cards.length?pracHTML(cur):''}</div></div>`;
    const pa=$('#pracA');if(pa&&cur)pa.oninput=e=>{pracA[cur.id]=e.target.value;$('#pracLen').textContent=`${e.target.value.length}자 · 약 ${secs(e.target.value)}초 (서론·본론·결론 150~250자, 30~40초쯤)`};
    $$('[data-qpin]',b).forEach(s=>s.onchange=async()=>{const v=s.value;try{await saveQs(qlist().map(q=>{if(q.id!==s.dataset.qpin)return q;const{pin,...rest}=q;return v?{...rest,pin:v}:rest}))}catch(e){return}if(cards.length)prepQ()});
    $('#qadd').onsubmit=e=>{e.preventDefault();const t=$('#qnew').value.trim();if(!t)return;const id=uid();useSel=id;saveQs([...qlist(),{id,t}])};
    $$('[data-q]',b).forEach(i=>{
      i.onchange=()=>{const t=i.value.trim();if(!t)return;qEdit=null;saveQs(qlist().map(q=>{if(q.id!==i.dataset.q||q.t===t)return q;const{prep,prac,...rest}=q;delete pracQ[q.id];return{...rest,t}}))};
      i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();i.onchange();if(qEdit){qEdit=null;renderUse()}}if(e.key==='Escape'){e.preventDefault();qEdit=null;renderUse()}};
      i.onblur=e=>{if(e.relatedTarget&&e.relatedTarget.dataset&&e.relatedTarget.dataset.qdel)return;setTimeout(()=>{if(qEdit===i.dataset.q){qEdit=null;renderUse()}},120)};
    });
    return;
  }
  if(useTab==='essay'){
    const cur=essays.find(x=>x.id===esSel);
    let dup='';
    if(cur&&cur.r&&cur.r.picks[0]){const top=cur.r.picks[0].id,g=(cur.r.tgt&&cur.r.tgt.id)||'',gn=cur.r.tgt&&cur.r.tgt.name,o=essays.filter(x=>x.id!==cur.id&&x.r&&x.r.picks[0]&&x.r.picks[0].id===top&&((x.r.tgt&&x.r.tgt.id)||'')===g);
      const c=cards.find(x=>x.id===top);
      if(o.length&&c)dup=`<div class="tip" style="margin-top:16px"><b>중복 알림</b> 1순위 카드 '${esc(c.title)}'을(를) 다른 문항(${o.map(x=>`'${esc(x.q.slice(0,24))}${x.q.length>24?'…':''}'`).join(', ')})에도 1순위로 추천했어요. ${gn?`같은 '${esc(gn)}' 지원서 안에서는`:'한 지원서 안에서는'} 문항마다 다른 경험을 보여 주는 게 좋아요. 2순위 카드를 써 보세요.</div>`}
    b.innerHTML=`<div class="use"><div class="panel">
      <div class="seg seg2" role="group" aria-label="자소서 도움 방식" style="margin-bottom:12px"><button data-esmode="new" aria-pressed="${esMode==='new'}">AI 초안 받기</button><button data-esmode="edit" aria-pressed="${esMode==='edit'}">내 글 첨삭</button></div>
      <label for="esQ">자소서 문항</label><textarea id="esQ" style="min-height:140px" placeholder="예: 공동의 목표를 위해 다른 사람과 협력했던 경험과 그 과정에서 본인의 역할을 기술해 주십시오.">${esc(esQ)}</textarea>
      ${esMode==='edit'?`<label for="esMy" style="margin-top:12px">내가 쓴 자소서</label><textarea id="esMy" style="min-height:200px" placeholder="이 문항에 쓴 자기소개서를 그대로 붙여 넣으세요.">${esc(esMy)}</textarea><span class="note" id="esMyLen">${esMy.length}자</span>`:''}
      <div class="esrow"><input id="esLim" type="number" min="100" step="50" inputmode="numeric" placeholder="글자 수 제한 (선택, 예: 700)" aria-label="글자 수 제한" value="${esc(esLim)}">${esMode==='edit'?`<button class="btn" data-edgo${!useBusy?'':' disabled'}>첨삭받기</button>`:`<button class="btn" data-esgo${cards.length&&!useBusy?'':' disabled'}>문항 분석하기</button>`}</div>
      ${useQHTML()}
      <p class="note">${esMode==='edit'?'문항 의도와 내 카드의 사실에 비추어 문장별로 첨삭하고, 내 문체를 살려 고친 글을 드려요. 카드와 다른 사실, 빠진 숫자, 블라인드 정보도 짚어요.':'문항이 묻는 역량을 분석하고, 맞는 카드와 근거, 자소서 초안을 만들어요.'}</p>
      ${essays.length?`<h3 style="font-size:15px;margin-top:16px">분석한 문항 ${essays.length}개</h3><ul class="eslist">${essays.map(x=>`<li class="${x.id===esSel?'sel':''}"><button data-essel="${esc(x.id)}" aria-pressed="${x.id===esSel}"><span class="eqm">문항 ${esNo(x)}${x.lim?` · ${esc(String(x.lim))}자`:''}${x.ed?' · 첨삭':''}</span><span class="eqt">${esc(x.q)}</span></button><button class="icon" data-esdel="${esc(x.id)}" aria-label="이 문항 삭제">✕</button></li>`).join('')}</ul>`:''}
    </div>
    <div class="out">${seg}${tgtHTML()}${noCards}${state}
      ${cur&&!useBusy?qHead(cur)+`${dup}${cur.ed?edHTML(cur):resHTML(cur.r,'essay',cur.lim,cur)}${staleNote(cur.at)}
        <div class="row" style="margin-top:16px;gap:12px;align-items:center"><button class="btn ghost" data-esredo="${esc(cur.id)}"${cards.length||cur.ed?'':' disabled'}>${cur.ed?'다시 첨삭받기':'다시 분석하기'}</button><span class="note">카드를 고쳤거나 목표 지원처를 바꿨다면 눌러 주세요. 같은 문항을 지금 상태로 새로 ${cur.ed?'첨삭':'분석'}해요.</span></div>`
        :!useBusy?`<h2 style="font-size:20px;margin-top:16px">결과로 보여 드릴 것</h2><ol><li>문항이 묻는 역량과 의도를 분석해요</li><li>어필할 역량 관점과 카드를 추천하고, 왜 그 카드인지 근거를 보여 줘요</li><li>추천 카드로 글자 수에 맞춘 자소서 초안을 써요</li><li>같은 카드를 여러 문항에 쓰면 중복 알림과 다른 카드를 제안해요</li></ol><p class="sample">지금 보관함에 꺼내 쓸 카드 ${cards.length}장이 있어요.</p>`:''}</div></div>`;
    $('#esQ').oninput=e=>{esQ=e.target.value};
    const dr=$('#esDraft');if(dr){const ex=essays.find(e=>e.id===dr.dataset.esid);
      dr.oninput=()=>{$('#esCnt').innerHTML=esCntHTML(dr.value,ex&&ex.lim);$('#esMust').innerHTML=esMustHTML(ex&&ex.q,dr.value);$('#esSaved').textContent='고치는 중…'};
      dr.onchange=async()=>{const x=essays.find(e=>e.id===dr.dataset.esid);if(!x)return;try{await store.putE({...x,mine:dr.value})}catch(e){toast('고친 글을 저장하지 못했어요. 복사해 두세요.')}}}$('#esLim').oninput=e=>{esLim=e.target.value};
    const em=$('#esMy');if(em)em.oninput=e=>{esMy=e.target.value;$('#esMyLen').textContent=e.target.value.length+'자'};
    return;
  }
  if(useTab==='val'){
    const cur=vals.find(x=>x.id===vaSel);
    b.innerHTML=`<div class="use"><div class="panel">
      <div class="skipbox"><p><b>지원할 곳이 정해졌다면</b> 여기에 넣어 두세요. 면접 준비와 자소서가 그 곳의 핵심가치와 공고 요구에 맞춰져요.</p><p class="note">아직 정해지지 않았다면 건너뛰고 내 카드만으로 준비해도 돼요.</p><div class="row"><button class="btn plain sm" data-u="iv">면접 준비로 가기</button><button class="btn plain sm" data-u="essay">자소서로 가기</button></div></div>
      <div class="f2" style="gap:12px"><div><label for="vaOrg">지원하는 곳 <span class="note">(선택)</span></label><input id="vaOrg" value="${esc(vaOrg)}" placeholder="예: OO공사"></div>
      <div><label for="vaJob">직무 <span class="note">(선택)</span></label><input id="vaJob" value="${esc(vaJob)}" placeholder="예: 사무행정"></div></div>
      <label for="vaIn" style="margin-top:12px">채용 공고 · 미션 · 핵심가치 · 인재상</label>
      <textarea id="vaIn" style="min-height:220px" placeholder="채용 공고(직무 내용, 자격 요건, 우대 사항)와 기관 홈페이지의 미션·핵심가치·인재상을 한꺼번에 붙여 넣으세요. 둘 중 하나만 넣어도 돼요.&#10;예:&#10;[공고] 자격요건: 컴퓨터활용능력 우대 / 직무: 민원 응대, 문서 관리&#10;[핵심가치] 고객 중심, 혁신, 청렴, 협력&#10;[인재상] 소통하며 함께 성장하는 인재">${esc(vaIn)}</textarea>
      <p class="qline">${quals.length?`카드 보관함에 적어 둔 자격·어학·교육 ${quals.length}개(${esc(quals.slice(0,3).map(q=>q.name).join(', '))}${quals.length>3?' 외':''})도 공고 요구와 함께 맞춰 봐요.`:'자격·어학·교육은 선택이에요. 카드 보관함에 한 번 적어 두면 공고의 자격 요구와 맞춰 봐요.'} <a href="#cards" data-goq>${quals.length?'보관함에서 고치기':'보관함에서 적기'}</a></p>
      <button class="btn" data-vago style="margin-top:12px"${cards.length&&!useBusy?'':' disabled'}>지원 준비 분석하기</button>
      <p class="note">한 번에 두 가지를 해요. 공고 요구사항마다 보여 줄 카드와 부족한 경험을 알려 주고, 핵심가치마다 맞는 카드를 이어 지원동기 초안을 써요. 연결 문장은 버튼으로 카드의 조직적합도 칸에 넣을 수 있어요.</p>
      ${vals.length?`<h3 style="font-size:15px;margin-top:16px">준비한 곳 ${vals.length}곳</h3><ul class="eslist">${vals.map(x=>`<li class="${x.id===vaSel?'sel':''}"><button data-vasel="${esc(x.id)}" aria-pressed="${x.id===vaSel}">${esc([x.org,x.job].filter(Boolean).join(' · ')||x.txt.split('\n')[0].slice(0,30))}</button><button class="icon" data-vadel="${esc(x.id)}" aria-label="이 준비 기록 삭제">✕</button></li>`).join('')}</ul>`:''}
    </div>
    <div class="out">${seg}${noCards}${state}
      ${cur&&!useBusy?`<h2 class="qt">${esc([cur.org,cur.job].filter(Boolean).join(' · ')||'지원 준비')}</h2>${cur.rule?`<p style="margin:8px 0 0"><span class="rtag">규칙 분석</span><span class="note">${esc(cur.rule)} 붙여 넣은 글의 낱말로 핵심가치와 요구 문장을 찾아 카드와 맞춰 봤어요. 지원동기 초안은 AI를 쓸 수 있을 때 만들어요.</span></p>`:''}<p class="note" style="margin:8px 0 0">${tgt()&&tgt().id===cur.id?'면접 준비·자소서가 이 곳을 목표로 준비돼요.':`<button class="btn plain sm" data-tgtset="${esc(cur.id)}">이 곳을 목표로 면접·자소서 준비하기</button>`}</p>
        ${cur.rq?`<div class="seg" role="group" aria-label="지원 준비 결과" style="margin:12px 0 0"><button data-vaview="val" aria-pressed="${vaView==='val'}">핵심가치 · 지원동기${cur.r.values.length?` ${cur.r.values.length}`:''}</button><button data-vaview="req" aria-pressed="${vaView==='req'}">공고 요구 대조${cur.rq.reqs.length?` ${cur.rq.reqs.length}`:''}</button></div>`:''}
        ${cur.rq&&vaView==='req'?(cur.rq.fail?'<p class="note" style="margin-top:12px">공고 대조를 하지 못했어요. 다시 분석해 주세요.</p>':reqHTML(cur.rq)):(cur.r.fail?'<p class="note" style="margin-top:12px">핵심가치 연결을 하지 못했어요. 다시 분석해 주세요.</p>':valHTML(cur))}`
        :!useBusy?`<h2 style="font-size:20px;margin-top:16px">결과로 보여 드릴 것</h2><ol><li><b>공고 요구 대조</b>: 공고에서 요구사항(직업기초능력 · 직무수행능력 · 자격·우대)을 뽑고, 요구마다 보여 줄 카드와 근거를 충족 · 일부 충족 · 근거 없음으로 알려 줘요</li><li>카드 보관함에 적어 둔 자격·어학·교육이 있으면 공고의 자격 요구와 맞춰 봐요</li><li><b>핵심가치 연결</b>: 핵심가치·인재상마다 그 가치를 보여 주는 카드와 연결 문장을 찾아요. 근거가 없으면 억지로 잇지 않아요</li><li>연결된 경험으로 지원동기 초안을 써요</li><li>공고나 가치에 비해 부족한 경험을 알려 주고, 떠올려 볼 질문을 드려요</li></ol><p class="sample">지금 보관함에 꺼내 쓸 카드 ${cards.length}장이 있어요.</p>`:''}</div></div>`;
    $('#vaIn').oninput=e=>{vaIn=e.target.value};$('#vaOrg').oninput=e=>{vaOrg=e.target.value};$('#vaJob').oninput=e=>{vaJob=e.target.value};
    return;
  }
  if(useTab==='kpi'){
    const cur=kpis.find(x=>x.id===kpSel);
    const lab=x=>x.per||x.goals.split('\n')[0].slice(0,30);
    b.innerHTML=`<div class="use"><div class="panel">
      <label for="kpPer">평가 기간 <span class="note">(선택)</span></label><input id="kpPer" value="${esc(kpPer)}" placeholder="예: 2025년 상반기">
      <label for="kpIn" style="margin-top:12px">조직·팀의 KPI나 내 목표</label>
      <textarea id="kpIn" style="min-height:180px" placeholder="한 줄에 하나씩 적어 주세요. 실적을 알면 함께 적어요.&#10;예:&#10;민원 1건당 처리 시간 10분 → 8분 (실적 7분)&#10;증빙 오류율 30% 감소&#10;부서 간 협업 강화">${esc(kpIn)}</textarea>
      <button class="btn" data-kpgo style="margin-top:12px"${cards.length&&!useBusy?'':' disabled'}>KPI로 성과 분석하기</button>
      <p class="note">KPI마다 맞는 카드를 찾고, 목표를 얼마나 달성했는지와 내 기여 정도를 분석해요. 점수는 매기지 않고, 적힌 숫자로만 판단해요.</p>
      ${kpis.length?`<h3 style="font-size:15px;margin-top:16px">분석한 KPI ${kpis.length}개</h3><ul class="eslist">${kpis.map(x=>`<li class="${x.id===kpSel?'sel':''}"><button data-kpsel="${esc(x.id)}" aria-pressed="${x.id===kpSel}">${esc(lab(x))}</button><button class="icon" data-kpdel="${esc(x.id)}" aria-label="이 분석 삭제">✕</button></li>`).join('')}</ul>`:''}
    </div>
    <div class="out">${seg}${noCards}${state}
      ${cur&&!useBusy?`<h2 class="qt">${esc(cur.per?cur.per+' 성과 분석':'KPI 성과 분석')}</h2><p class="note" style="white-space:pre-wrap;margin:4px 0 0">${esc(cur.goals)}</p>${kpiHTML(cur.r)}`
        :!useBusy?`<h2 style="font-size:20px;margin-top:16px">결과로 보여 드릴 것</h2><ol><li>KPI·목표마다 연결되는 내 경험 카드를 찾아요</li><li>목표와 실적을 비교해 초과 달성 · 달성 · 부분 달성 · 미달 · 판단 어려움으로 알려 주고, 계산 근거를 보여 줘요</li><li>그 성과에 내가 직접 달성했는지, 주도적으로 · 일부 · 간접적으로 기여했는지 근거와 함께 보여 줘요</li><li>KPI 밖 추가 성과와 평가 면담 전에 챙길 자료를 알려 줘요</li><li>평가 면담·연봉협상에서 바로 쓸 한 장짜리 보고서를 만들어요</li></ol><p class="sample">지금 보관함에 꺼내 쓸 카드 ${cards.length}장이 있어요.</p>`:''}</div></div>`;
    $('#kpIn').oninput=e=>{kpIn=e.target.value};$('#kpPer').oninput=e=>{kpPer=e.target.value};
    return;
  }
  const u=USE[useTab];
  b.innerHTML=`<div class="use"><div class="panel"><label for="useIn">${esc(u.in)}</label><textarea id="useIn" style="min-height:220px"></textarea>
    <button class="btn" disabled style="margin-top:12px">${esc(u.btn)} (12/19 연결 예정)</button>
    <p class="note">이 기능은 다음 단계에서 연결돼요. 기관 정보는 공고나 직접 붙여 넣은 내용에서만 가져와요.</p></div>
    <div class="out"><h2 style="font-size:20px">결과로 보여 드릴 것</h2><ol>${u.out.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
    <p class="sample">지금 보관함에 꺼내 쓸 카드 ${cards.length}장이 있어요.</p></div></div>`;
}

/* ---------- 화면 전환 ---------- */
const VIEWS=['home','interview','cards','use','records','admin'];
function route(){
  let v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'home';if(v==='records'&&storeKind!=='server')v='home';if(v==='admin'&&!(storeKind==='server'&&myRole==='admin'))v='home';if(v==='admin'&&!admLoaded)admLoad();
  VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==v});
  if(v==='home')renderHome();
  $$('nav a').forEach(a=>{if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function render(){renderHome();renderCards();renderQuals();renderUse();renderIv();renderRecords()}
function setMode(m){mode=m;$$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));renderCards();renderUse()}

/* ---------- 이벤트 ---------- */
document.addEventListener('click',async e=>{
  const t=e.target.closest('button,a');if(!t)return;
  const d=t.dataset;
  if(d.rcfill&&NCS.some(x=>x.n===d.rcfill)){rcComps=[d.rcfill];rcKeep();renderRc()}
  if('rcopen' in d){rcOpen=true;const dd=$('#rcDet');if(dd&&location.hash==='#interview'){e.preventDefault();dd.open=true;dd.scrollIntoView({behavior:'smooth',block:'start'})}}
  if(d.rcsit){rcSit=d.rcsit;rcActs=rcActs.filter(a=>RCA[rcSit].includes(a));rcOpen=true;rcKeep();renderRc();return}
  if(d.rcact){rcActs=rcActs.includes(d.rcact)?rcActs.filter(a=>a!==d.rcact):[...rcActs,d.rcact];rcErr='';rcKeep();renderRc();return}
  if(d.rcn){rcComps=rcComps.includes(d.rcn)?rcComps.filter(a=>a!==d.rcn):[...rcComps,d.rcn];rcKeep();renderRc();return}
  if('rcgo' in d){rcGo();return}
  if('rcai' in d){rcAiGo();return}
  if(d.rcuse){const k=d.rcuse,q=k[0]==='b'?RCQ.find(x=>x.id===k.slice(1)):rcRes&&rcRes.qs[+k.slice(1)],ta=$('#ivStory');if(!q||!ta)return;
    const head=`[떠올린 질문] ${q.q}\n`;ta.value=ta.value.trim()?ta.value.trim()+'\n\n'+head:head;
    rcUsed.add(k);t.textContent='아래 칸에 넣었어요';ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);ta.scrollIntoView({block:'center'});return}
  if('new' in d){location.hash='interview';return}
  if(d.open){openCard(d.open);return}
  if('close' in d){dlg.close();return}
  if(d.edit){openForm(cards.find(x=>x.id===d.edit));return}
  if(d.core){coreId=d.core;dlg.close();useTab='iv';location.hash='#use';renderUse();setTimeout(()=>{const b=$('.corebox');if(b)b.scrollIntoView({block:'start'})},60);toast('핵심 카드로 골랐어요. 질문마다 이 카드로 준비해요.');return}
  if(d.coreoff!==undefined){coreId=null;renderUse();toast('핵심 카드를 풀었어요. 다시 앱이 질문에 맞는 카드를 골라요.');return}
  if(d.heartfill){const c=cards.find(x=>x.id===d.heartfill);if(!c)return;openForm(c);setTimeout(()=>{const h=$('#f-heart');if(h){h.scrollIntoView({block:'center'});h.focus()}},80);return}
  if(d.rfundo){$('#ffoot').innerHTML=`<span style="margin-right:auto">업적, 역량, 조직적합도, 대표 문장, 보완 팁을 AI가 정리하기 전 내용으로 되돌릴까요? 상황·행동·결과는 그대로예요.</span><button type="button" class="btn plain" data-edit="${esc(d.rfundo)}">취소</button><button type="button" class="btn" data-rfundook="${esc(d.rfundo)}">되돌리기</button>`;return}
  if(d.rfundook){const c=cards.find(x=>x.id===d.rfundook);if(c&&c.rfPrev){const o={...c,...c.rfPrev};delete o.rfPrev;rf={id:null,state:'',prev:null,err:''};await save(o);openForm(o)}return}
  if('rfok' in d){const id=rf.id;rf={id:null,state:'',prev:null,err:''};openCard(id);return}
  if('rfretry' in d){refreshCard(rf.id);return}
  if(d.del){const c=cards.find(x=>x.id===d.del);$('#dfoot').innerHTML=`<span style="margin-right:auto">'${esc(c.title)}' 카드를 지울까요? 되돌릴 수 없어요.</span><button class="btn plain" data-open="${esc(c.id)}">취소</button><button class="btn danger" data-delok="${esc(c.id)}">삭제</button>`;return}
  if(d.delok){try{await store.del(d.delok)}catch(err){setStatus('삭제하지 못했어요.')}dlg.close();return}
  if(d.dm){setMode(d.dm);openCard(dlg.querySelector('[data-edit]').dataset.edit);return}
  if(d.mode){setMode(d.mode);return}
  if('more' in d){$$('.more',dlg).forEach(x=>x.hidden=false);t.remove();return}
  if('calc' in d){ckOpen();return}
  if('calcx' in d){$('#calcBox').hidden=true;return}
  if('ckadd' in d){const r=ckCalc();if(!r)return;const box=$('#d-ach'),rows=$$('.r',box),last=rows[rows.length-1];
    if(rows.length===1&&!last.querySelector('input[type=text]').value.trim())last.remove();
    box.insertAdjacentHTML('beforeend',achRow({a:r.t.a,f:r.t.f,t:r.metric,e:r.est}));
    const m=$('#ckMsg');if(m)m.textContent='업적에 넣었어요. 아래 「저장」을 눌러야 카드에 반영돼요.';return}
  if('ckai' in d){ckAi(t);return}
  if(d.add){$('#d-'+d.add).insertAdjacentHTML('beforeend',{ach:achRow,comp:compRow,fit:fitRow}[d.add]());return}
  if('rm' in d){t.closest('.r').remove();return}
  if(t.closest('#f-att')){t.classList.toggle('on');t.setAttribute('aria-pressed',t.classList.contains('on'));return}
  if(d.u){useTab=d.u;renderUse();return}
  if(d.tgtset){tgtId=d.tgtset;LS.set('cc-tgt',tgtId);toast('면접·자소서 목표를 바꿨어요');renderUse();tgtMode();return}
  if(d.qdel){saveQs(qlist().filter(q=>q.id!==d.qdel));return}
  if(d.qswap){const q=qlist().find(x=>x.id===d.qswap);if(!q||!q.prep||!q.prep.picks[1])return;const p=q.prep.picks,np={...q.prep,picks:[p[1],p[0],...p.slice(2)],answer:'',follow:[],tip:'카드를 바꿨어요. 「다시 준비하기」를 누르면 이 카드로 짧은 답변을 새로 써요.'};await saveQs(qlist().map(x=>x.id===q.id?{...x,prep:np}:x));toast('2순위 카드로 바꿨어요.');return}
  if(d.qsel){if(!useBusy){useSel=d.qsel;useErr='';renderUse();toOut()}return}
  if('qprep' in d){prepQ();return}
  if('esgo' in d){esGo();return}
  if('qmore' in d){qMore=!qMore;renderUse();return}
  if(d.qedit){qEdit=d.qedit;useSel=d.qedit;renderUse();const n=$(`[data-q="${CSS.escape(d.qedit)}"]`);if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}return}
  if('flash' in d){flashOpen();return}
  if('homeflash' in d){location.hash='#use';useTab='iv';renderUse();flashOpen();return}
  if(d.homego){useTab=d.homego;location.hash='#use';renderUse();return}
  if(d.esredo){esRedo(d.esredo);return}
  if(d.esreset){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='한 번 더 누르면 고친 글 대신 AI 초안을 넣어요';return}
    const x=essays.find(e=>e.id===d.esreset);if(x){const {mine,...rest}=x;await store.putE(rest);toast('AI 초안을 다시 불러왔어요')}return}
  if('edgo' in d){edGo();return}
  if(d.esmode){esMode=d.esmode;renderUse();return}
  if('kpgo' in d){kpGo();return}
  if('vago' in d){vaGo();return}
  if('goq' in d){e.preventDefault();qOpen=true;location.hash='cards';renderQuals();setTimeout(()=>{const b=$('#qualsBox');if(b)b.scrollIntoView({behavior:'smooth',block:'start'});const n=$('#qn');if(n)n.focus()},50);return}
  if(d.qrm!=null&&'qrm' in d){const i=+d.qrm;store.putP(quals.filter((_,k)=>k!==i)).catch(()=>setStatus('지우지 못했어요.'));return}
  if('pracgo' in d){pracGo();return}
  if(d.pracfol){if(useSel){pracQ[useSel]=d.pracfol;pracA[useSel]='';renderUse();const ta=$('#pracA');if(ta){ta.focus();ta.scrollIntoView({behavior:'smooth',block:'center'})}}return}
  if('pracmain' in d){if(useSel){delete pracQ[useSel];renderUse()}return}
  if(d.pracview){if(useSel){pracView[useSel]=+d.pracview;renderUse()}return}
  if(d.vaview){vaView=d.vaview;renderUse();return}
  if(d.vasel){if(!useBusy){vaSel=d.vasel;const x=vals.find(v=>v.id===d.vasel);vaView=x&&!x.r.values.length&&x.rq&&x.rq.reqs.length?'req':'val';useErr='';renderUse();toOut()}return}
  if('vadd' in d){vaAdd(+d.vadd);return}
  if('vaddall' in d){vaAdd(null);return}
  if(d.vadel){
    if(!d.armed){d.armed='1';t.textContent='삭제?';t.setAttribute('aria-label','한 번 더 누르면 이 연결을 지워요');setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent='✕';t.setAttribute('aria-label','이 연결 삭제')}},3000);return}
    if(vaSel===d.vadel)vaSel=null;try{await store.delV(d.vadel)}catch(err){setStatus('지우지 못했어요.')}return}
  if(d.kpsel){if(!useBusy){kpSel=d.kpsel;useErr='';renderUse();toOut()}return}
  if(d.kpdel){
    if(!d.armed){d.armed='1';t.textContent='삭제?';t.setAttribute('aria-label','한 번 더 누르면 이 분석을 지워요');setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent='✕';t.setAttribute('aria-label','이 분석 삭제')}},3000);return}
    if(kpSel===d.kpdel)kpSel=null;try{await store.delK(d.kpdel)}catch(err){setStatus('지우지 못했어요.')}return}
  if(d.essel){if(!useBusy){esSel=d.essel;useErr='';renderUse();toOut()}return}
  if(d.esdel){
    if(!d.armed){d.armed='1';t.textContent='삭제?';t.setAttribute('aria-label','한 번 더 누르면 이 문항 분석을 지워요');setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent='✕';t.setAttribute('aria-label','이 문항 삭제')}},3000);return}
    if(esSel===d.esdel)esSel=null;try{await store.delE(d.esdel)}catch(err){setStatus('지우지 못했어요.')}return}
  if(d.admtab){admTab=d.admtab;adm.act=null;admEdit=null;if(admTab==='service')renderAdmin();else admLoad();return}
  if(d.admact){try{adm.act=await BE.admActivity(d.admact)}catch(x){adm.act=null;alert('이용 기록을 불러오지 못했어요.')}renderAdmin();return}
  if('admactclose' in d){adm.act=null;renderAdmin();return}
  if(d.admunlock){if(confirm(`${d.admunlock}님의 로그인 잠금을 풀까요?`)){try{await api('/admin/unlock',{method:'POST',body:JSON.stringify({username:d.admunlock})})}catch(x){alert('잠금을 풀지 못했어요.')}admLoad()}return}
  if(d.admdel){if(confirm(`${d.admdel}님의 계정과 모든 기록을 지울까요?\n되돌릴 수 없어요. 본인이 요청했을 때만 지워 주세요.`)){try{await BE.admDeleteUser(d.admdel)}catch(x){alert('지우지 못했어요.')}adm.act=null;admLoad()}return}
  if(d.admsec){admSec=d.admsec;admEdit=null;renderAdmin();return}
  if('admnew' in d){admEdit={i:-1,item:admSec==='questions'?admNewQ():{tab:'home',q:'',a:'',label:'',href:'',flag:''}};renderAdmin();$('#admForm').scrollIntoView({block:'center'});return}
  if(d.admedit){const i=+d.admedit;admEdit={i,item:svcItems(admSec)[i]};renderAdmin();$('#admForm').scrollIntoView({block:'center'});return}
  if('admcancel' in d){admEdit=null;renderAdmin();return}
  if(d.admrm){const i=+d.admrm,items=svcItems(admSec),x=items[i];if(confirm(`이 ${admSec==='questions'?'질문':'도움말'}을 지울까요?\n\n${x.q}\n\n저장하면 바로 사용자 화면에서 빠져요.`)){items.splice(i,1);admSave(items,'삭제: '+clip((x.id?x.id+' ':'')+x.q,60))}return}
  if(d.gate){if(d.gate==='guest'){useMem();closeGate()}else if(d.gate==='back')openGate('choose');else{gateMode=d.gate==='signup'?'signup':'login';openGate('form')}return}
  if('gateopen' in d){gateMode='login';openGate('form');return}
  if('logout' in d){try{await BE.logout()}catch(x){}useMem();toast('로그아웃했어요. 지금부터는 기록이 남지 않아요.');location.hash='#home';openGate('choose');return}
  if(d.recf){recF=d.recf;renderRecords();return}
  if(d.recdel){const i=d.recdel.indexOf(':');recDel(d.recdel.slice(0,i),d.recdel.slice(i+1));return}
  if(d.recopen){const i=d.recopen.indexOf(':');recOpen(d.recopen.slice(0,i),d.recopen.slice(i+1));return}
  if(d.rcsave){const q=RCQ.find(v=>v.id===d.rcsave);if(q){saved.some(x=>x.id===q.id)?store.delS(q.id):store.putS({id:q.id,q:q.q,sit:rcSit,acts:[...rcActs],at:Date.now()})}return}
  if(d.help){const box=$('#help-'+d.help),open=box.hidden;box.hidden=!open;t.setAttribute('aria-expanded',String(open));return}
  if(d.helpclose){$('#help-'+d.helpclose).hidden=true;const hb=$(`.helpbtn[data-help="${d.helpclose}"]`);hb.setAttribute('aria-expanded','false');hb.focus();return}
  if('copyall' in d){const out=t.closest('.out');if(!out)return;const txt=copyText(out),m=t.parentElement.querySelector('.note');
    let ok=true;try{await navigator.clipboard.writeText(txt)}catch(err){ok=false;const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy')}catch(e2){}ta.remove()}
    const n=txt.length,n2=txt.replace(/\s/g,'').length,ph=/\[[^\]\n]{0,30}\]/.test(txt.replace(/^\[[^\]\n]*\]$/gm,''));
    t.textContent=ok?'복사했어요':'복사하지 못했어요';if(ok)toast(`복사했어요 · 공백 포함 ${n}자 · 공백 제외 ${n2}자`,'copy-done');
    if(m)m.textContent=ok?`공백 포함 ${n}자 · 공백 제외 ${n2}자를 복사했어요. 지원서 칸에 붙여 넣으세요.${ph?' [ ] 표시가 있는 곳은 내 상황에 맞게 채운 뒤 내세요.':''}`:'브라우저가 복사를 막았어요. 아래 글의 「복사하기」를 하나씩 눌러 주세요.';
    setTimeout(()=>{if(t.isConnected)t.textContent='결과 복사하기'},3000);return}
  if('copy' in d){const a=t.closest('.esdraft')?.querySelector('.ans')||t.parentElement.querySelector('.ans');if(!a)return;const txt=a.tagName==='TEXTAREA'?a.value:a.textContent;
    try{await navigator.clipboard.writeText(txt);t.textContent='복사했어요';toast(`복사했어요 · 공백 포함 ${txt.length}자 · 공백 제외 ${txt.replace(/\s/g,'').length}자`,'copy-done')}
    catch(err){const r=document.createRange();r.selectNodeContents(a);const s=getSelection();s.removeAllRanges();s.addRange(r);t.textContent='선택됐어요. ⌘C(Ctrl+C)로 복사하세요'}
    setTimeout(()=>{t.textContent='복사하기'},2500);return}
  if('ivform' in d){openForm(ivToForm());return}
  if('ivgo' in d){ivStart();return}
  if('ivsend' in d){ivSend();return}
  if('ivfinish' in d){iv.qs=[];iv.done=true;iv.log.push({me:true,t:'이대로 카드를 만들게요.'});renderIv();return}
  if('ivsave' in d){openForm({...iv.card,title:iv.card.title||'새 경험 카드',memo:iv.memo||'',story:iv.story,qa:iv.rounds.flat(),_iv:true});return}
  if('ivretry' in d){ivAsk();return}
  if('ivreset' in d){iv=ivNew();renderIv();return}
});
document.addEventListener('change',e=>{
  const r=e.target.closest('[data-row="comp"]');
  if(r&&e.target===r.querySelector('select')){const subs=NCS.find(x=>x.n===e.target.value).s;r.querySelectorAll('select')[1].innerHTML=subs.map(x=>`<option>${esc(x)}</option>`).join('')}
});
['#fq','#fcomp','#farea','#fcon','#forg'].forEach(id=>$(id).addEventListener('input',renderCards));
window.addEventListener('hashchange',route);
/* 로그인 없이 쓰는 중에 카드가 있으면, 새로고침하거나 창을 닫기 전에 한 번 묻기 */
addEventListener('beforeunload',e=>{if(storeKind==='mem'&&cards.length){e.preventDefault();e.returnValue=''}});
/* 넓은 화면에서는 처음부터 펼쳐 두는 접기 상자 */
function deskOpen(){if(matchMedia('(max-width:860px)').matches)return;$$('details[data-deskopen]').forEach(d=>{if(!d.dataset.dk){d.dataset.dk=1;d.open=true}})}
/* 오른쪽 아래 TOP 버튼: 조금 내려가면 나타나고, 누르면 맨 위로 */
(()=>{const b=$('#toTop');if(!b)return;let tk=0;
  const upd=()=>{tk=0;b.hidden=scrollY<500};
  addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});
  addEventListener('hashchange',()=>setTimeout(upd,0));
  b.onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const h=document.querySelector('main section:not([hidden]) h1, main section:not([hidden]) h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}};
  upd()})();
route();
if(window.claude&&window.claude.use){storeKind='claude';useLocal();connect()}   // claude.ai: 지금처럼 claude.ai 계정 저장
else{useMem();if(AUTH){loadService();BE.me().then(j=>j.user?useServer(j.user,j.role):openGate()).catch(()=>openGate())}}   // 그 밖: 저장 안 함, 테스트 서버면 로그인 고르기
}
