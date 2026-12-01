const A={"P0": "/P0.jpg", "P1": "/P1.jpg", "P2": "/P2.jpg", "P3": "/P3.jpg", "P4": "/P4.jpg", "P5": "/P5.jpg", "P6": "/P6.jpg", "P7": "/P7.jpg", "P8": "/P8.jpg", "P9": "/P9.jpg", "P10": "/P10.jpg", "P11": "/P11.jpg", "P12": "/P12.jpg", "P13": "/P13.jpg", "P14": "/P14.jpg", "P15": "/P15.jpg", "P16": "/P16.jpg", "P17": "/P17.jpg", "P18": "/P18.jpg", "P19": "/P19.jpg", "P20": "/P20.jpg", "P21": "/P21.jpg", "P22": "/P22.jpg", "H0": "/H0.jpg", "H1": "/H1.jpg", "H2": "/H2.jpg", "H3": "/H3.jpg", "H4": "/H4.jpg", "H5": "/H5.jpg", "H6": "/H6.jpg", "H7": "/H7.jpg", "F0": "/F0.jpg", "F1": "/F1.jpg", "F2": "/F2.jpg", "F3": "/F3.jpg", "F4": "/F4.jpg", "F6": "/F6.jpg", "F7": "/F7.jpg", "F8": "/F8.jpg", "F9": "/F9.jpg", "F10": "/F10.jpg", "F12": "/F12.jpg", "F13": "/F13.jpg", "F14": "/F14.jpg", "F15": "/F15.jpg", "F16": "/F16.jpg", "F17": "/F17.jpg", "F18": "/F18.jpg", "F20": "/F20.jpg", "F22": "/F22.jpg", "F24": "/F24.jpg", "F25": "/F25.jpg", "F26": "/F26.jpg", "F27": "/F27.jpg", "F28": "/F28.jpg", "F29": "/F29.jpg", "F30": "/F30.jpg", "F31": "/F31.jpg", "G0": "/G0.jpg", "G1": "/G1.jpg", "G2": "/G2.jpg", "G3": "/G3.jpg", "G4": "/G4.jpg", "G5": "/G5.jpg", "G6": "/G6.jpg", "G7": "/G7.jpg", "kim": "/kim.jpg", "young": "/young.jpg", "yeo": "/yeo.jpg", "na": "/na.jpg", "logo": "/logo.png", "mark": "/mark.png"};
/* ================= DATA ================= */
// k:'m' = 연혁에만 표시되는 단체 이정표. p = 포스터, f = 공연 사진
const SCH24='2024 송파구 학교로 찾아가는 오케스트라';
const SCH26='학교로 찾아가는 오케스트라';
const E=[
{d:'2018-09-01',t:'K-필하모닉오케스트라 창단',k:'m'},
{d:'2019-07-17',t:'아이비와 류정필의 Feel & Good 갈라 콘서트',v:'광주문화예술회관',c:'아이비, 류정필'},
{d:'2019-07-31',tm:'20:00',t:'뮤직 하모니',v:'경주예술의전당 화랑홀',c:'지휘 김영준 · 아이비, 송가인, 박지혜, 안갑성',p:'P0'},
{d:'2019-09-18',tm:'19:00',t:'구미공단 50주년 기념 음악의 밤',v:'구미문화예술회관 대공연장',c:'김동규, 강혜정, 하석배, 박지혜, 김만수, 앙상블클라비어',p:'P18'},
{d:'2019-10-18',t:'K-필하모닉오케스트라와 함께하는 〈최백호의 어텀 브리즈〉',v:'세종문화예술회관',c:'최백호'},
{d:'2019-12-31',tm:'21:00',t:'아듀 2019 K-필하모닉오케스트라와 함께하는 제야음악회',v:'안동문화예술의전당 웅부홀',c:'지휘 김영준 · 김동규, 김소현, 서의철, 박소현, 이윤경, 임희성, 안동시립합창단',p:'P19'},
{d:'2021-06-28',t:'크로아티아 문화 행사 ‘천년의 발자취’',v:'국립중앙도서관 (서초구)',c:'사회 권상희 · 소프라노 정시영, 테너 김중일'},
{d:'2021-11-17',t:'장애인 문화가 있는 날',v:'지타워컨벤션',c:'김중일, 정시영'},
{d:'2022-03-01',dm:1,t:'2022년 문예회관과 함께하는 방방곡곡 문화공감 민간예술단체 우수공연 프로그램 선정 — 〈K-필하모닉오케스트라의 슬기로운 음악생활〉',k:'m'},
{d:'2022-04-01',t:'K-필하모닉오케스트라의 슬기로운 음악생활 — 포천',v:'포천문화재단 반월아트홀',c:'홍경민, 고성현, 신현선, 박지혜'},
{d:'2022-04-21',t:'국회의사당 크로아티아 행사',v:'국회의사당',c:'신현선, 장동일'},
{d:'2022-06-02',t:'개명 축하의 밤',v:'강서대학교 성서관 대강당'},
{d:'2022-07-21',t:'케이필하모닉오케스트라의 슬기로운 음악생활 — 태안',v:'태안문화예술회관',c:'홍경민, 고성현, 신현선, 박지혜'},
{d:'2022-10-01',t:'케이필하모닉오케스트라의 슬기로운 음악생활 — 안산',v:'안산문화예술회관',c:'사회 권상희 · 홍경민, 고성현, 신현선, 박지혜',f:['F0']},
{d:'2022-10-14',tm:'18:30',t:'케이필하모닉오케스트라와 함께하는 다진 가족 음악회',v:'㈜다진 사옥',c:'사회 권상희 · 지휘 지수한 · 손가슬, 신현선, 한경석, 김중일',o:'주최 ㈜다진 · 주관 케이필하모닉오케스트라',p:'P1'},
{d:'2022-10-21',tm:'18:30',t:'2022 평택 세계문화주간 — 크로아티아 문화주간',v:'평택 배다리도서관 잔디광장',c:'여가영, 피아니스트 미아 엘레조비치, 정시영, 장동일',p:'P3'},
{d:'2022-10-29',tm:'17:00',t:'케이필하모닉오케스트라의 슬기로운 음악생활 — 천안',v:'천안예술의전당 대공연장',c:'사회 권상희 · 지휘 지수한 · 홍경민, 신현선, 박지혜, 오유석, 김민지',p:'P2'},
{d:'2022-11-22',t:'제3회 태안예술가곡제',v:'태안문화예술회관',c:'사회 권상희 · 박미자, 임청화, 김순영, 신현선, 이정원, 신동원, 고성현, 김동섭, 이응광'},
{d:'2023-02-02',tm:'19:30',t:'2023 신춘음악회 — 태안의 새봄! 새로운 태안!',v:'태안군 문화예술회관 대공연장',c:'사회 권상희 · 지휘 김영준 · 박강성, 오정해, 유지나',p:'P7',f:['F4','F9','F14','F15','F6','F7','F8','F10','F12','F13','F16']},
{d:'2023-03-17',tm:'19:30',t:'천안예술의전당 신춘음악회 — 뉴 호프 스프링 콘서트',v:'천안예술의전당 대공연장',c:'사회 권상희 · 지휘 김영준 · 케빈오, 조윤경(첼로댁), 유병엽',p:'P4',f:['F1','F2','F3']},
{d:'2023-04-20',tm:'19:00',t:'장애인의 날 기념공연 — 케이필하모닉오케스트라의 어울림 메아리',v:'용인 포은아트홀',c:'지휘 김영준 · 박수정, 신현선, 조윤경(첼로댁), 박혜민, 윤승환, 오유석, 황태경, 시현정',p:'P5',f:['F26','F28','F29','F30','F31','F27']},
{d:'2023-06-01',t:'코리아헤럴드 창간 70주년 〈케이필하모닉 연주회〉',v:'',c:'라클라쎄, 박수정, 신현선, 김은정, 김태연'},
{d:'2023-11-02',tm:'19:30',t:'제4회 태안가곡제 — 돌아온 안흥진성',v:'태안군문화예술회관 대공연장',c:'사회 전광렬 · 지휘 지수한 · 특별출연 바리톤 박수길 · 테너 한윤석, 바리톤 이응광, 베이스 손혜수, 소프라노 임청화, 서선영, 한경미, 소리꾼 이봉근',o:'주최 태안군 · 주관 케이필하모닉오케스트라',p:'P6'},
{d:'2024-01-30',t:'태안 2024 신년음악회',v:'태안문화예술회관',c:'사회 권상희 · 장사익, 송소희, 안세권'},
{d:'2024-05-02',t:'연암대학교 개교 50주년 기념식',v:'연암대학교'},
{d:'2024-05-04',dd:'2024.05.04 (토) 13:30 / 15:30',t:'청와대 어린이세상 — 청와대 가족음악회',v:'청와대 헬기장',c:'사회 오유석 · 소프라노 정시영, 바리톤 이승왕 · 특별출연 장애인 어울림예술단체',p:'P11',f:['F20','F17','F22','F18']},
{d:'2024-06-03',t:SCH24+' — 아주중학교',v:'아주중학교 대강당'},
{d:'2024-06-07',t:SCH24+' — 방이중학교',v:'방이중학교 대강당'},
{d:'2024-06-11',t:SCH24+' — 영파여자고등학교',v:'영파여고 대강당'},
{d:'2024-06-17',tm:'11:00',t:SCH24+' — 위례솔중학교',v:'위례솔중학교 대강당',c:'지휘 강한결 · 협연 임지수',p:'P8'},
{d:'2024-06-27',t:'천안 케이필하모닉스트링 연주회 〈음중미담〉',v:'천안',c:'라클라쎄, 케이필하모닉스트링'},
{d:'2024-06-28',t:'서울 케이필하모닉스트링 연주회',v:'숭실대학교 문화관'},
{d:'2024-09-17',t:'청와대 연주회',v:'청와대'},
{d:'2024-10-05',tm:'17:00',t:'천안예술의전당 개관 12주년 기념공연 Ⅱ — 케이필하모닉오케스트라',v:'천안예술의전당 대공연장',c:'진행 권상희 · 지휘 백윤학 · 소프라노 서선영, 베이스바리톤 길병민, 테너 하만택, 예단 김의석과 국악앙상블',o:'주최 천안문화재단 · 천안예술의전당',p:'P12'},
{d:'2024-10-11',tm:'19:30',t:'케이필하모닉오케스트라와 함께하는 다진 가을 음악회',v:'평택 서부문화예술회관 대공연장',c:'지휘 최선용 · 박형준, 김경희, 고아라, 오정해, 라클라쎄',o:'주최 ㈜다진 · 주관 케이필하모닉오케스트라',p:'P13'},
{d:'2024-10-12',tm:'19:30',t:'2024 청와대 뮤직 페스티벌 — K-필하모닉오케스트라',v:'청와대 헬기장',c:'지휘 박해원 · 테너 박평준, 테너 김중일, 소프라노 정시영, 소프라노 이은희, 래퍼 청',p:'P10'},
{d:'2024-10-31',tm:'19:30',t:'제5회 태안예술가곡제 — 태안에서 온 가을편지!',v:'태안군 문화예술회관 대공연장',c:'박인희와 함께',o:'주최 태안군 · 주관 케이필하모닉오케스트라',p:'P9'},
{d:'2025-01-25',t:'K필 앙상블 (피아노 5중주)',v:'신라호텔'},
{d:'2025-03-19',t:'K필 앙상블 (현악 4중주)',v:'파크하얏트'},
{d:'2025-04-22',tm:'19:00',t:'아름다운 세 남자의 봄 음악회',v:'청와대 본관',c:'소리꾼 김준수, 성악가 길병민, 래퍼 청',p:'P15'},
{d:'2025-05-10',t:'청와대 연주회',v:'청와대 야외무대'},
{d:'2025-09-06',tm:'15:00',t:'천안예술의전당 개관 13주년 기념공연 — 세 남자 이야기 with 케이필하모닉오케스트라',v:'천안예술의전당 대공연장',c:'진행 권상희 · 지휘 백윤학 · 테너 김민석, 바리톤 김기훈, 클래식 색소폰 브랜든 최',p:'P16'},
{d:'2025-11-26',e:'2025-11-29',dl:'2025.11.26–27, 29',t:'도란도란 클래식 — 모차르트편',v:'영등포아트홀',c:'우리 아이 첫 클래식',o:'주최 영등포문화재단',p:'P14',f:['H7','H0','H3','H5','H4','H1','H2','H6','F25']},
{d:'2025-11-27',tm:'19:30',t:'제6회 태안예술가곡제 — 태안에서 온 가을편지! PART.Ⅱ',v:'태안군문화예술회관 대공연장',o:'주최 태안군 · 주관 케이필하모닉오케스트라',p:'P20'},
{d:'2026-02-21',t:'겨울방학 어린이 클래식 여행 — 모차르트',v:'송파문화재단',f:['F24']},
{d:'2026-06-09',t:SCH26+' — 오륜초등학교',v:'오륜초등학교'},
{d:'2026-06-11',t:SCH26+' — 송전초등학교',v:'송전초등학교'},
{d:'2026-06-16',t:SCH26+' — 잠실초등학교',v:'잠실초등학교'},
{d:'2026-06-18',t:SCH26+' — 세륜초등학교',v:'세륜초등학교'},
{d:'2026-06-23',t:SCH26+' — 거원중학교',v:'거원중학교'},
{d:'2026-06-25',t:SCH26+' — 송파초등학교',v:'송파초등학교'},
{d:'2026-10-22',tm:'19:00',t:'영웅음악회 — 클래식 & 뮤지컬 갈라 콘서트',v:'CTS아트홀 (서울 동작구)',c:'지휘 김영준 · 사회 권상희 · 박혜민, 김중일, 이승왕',o:'동작문화재단',p:'P17'},
{d:'2026-10-30',tm:'19:30',t:'천안예술의전당 가을음악회 — 씨네마 콘서트 with K-필하모닉오케스트라',v:'천안예술의전당',c:'하모니시스트 박종성, 소프라노 최정원, 뮤지컬 배우 김바울',o:'천안문화재단',p:'P22',f:['G5','G0','G1','G6','G2','G4','G7','G3']},
{d:'2026-11-05',e:'2026-11-07',dl:'2026.11.05–07',tx:'2026.11.05 (목) – 11.06 (금) 10:30 / 11.07 (토) 15:00',t:'도란도란 클래식 — 베토벤',v:'영등포아트홀',c:'우리 아이 첫 클래식',o:'주최 영등포문화재단 · 협력 서울어텀페스타',p:'P21'}
];
E.forEach((x,i)=>x.id=i);
// 공연 주소: /performance/날짜/ (같은 날짜가 있으면 -2, -3)
const SL={};E.forEach(x=>{let s=x.d,n=2;while(SL[s])s=x.d+'-'+(n++);SL[s]=x;x.s=s});
const PERF=E.filter(x=>x.k!=='m');
const TODAY=new Date();TODAY.setHours(0,0,0,0);
const dt=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const isLive=x=>dt(x.e||x.d)>=TODAY;
const DOW='일월화수목금토';
const fd=x=>x.dl||x.d.replace(/-/g,'.');
const fdl=x=>{if(x.tx)return x.tx;const D=dt(x.d);return (x.dl||x.d.replace(/-/g,'.')+` (${DOW[D.getDay()]})`)+(x.tm?' '+x.tm:'')};
const LIVE=PERF.filter(isLive).sort((a,b)=>dt(a.d)-dt(b.d));
const PAST=PERF.filter(x=>!isLive(x)).sort((a,b)=>dt(b.d)-dt(a.d)||b.id-a.id);
const ALL=[...LIVE,...PAST];
const PHOTOS=[];PAST.concat(LIVE).forEach(x=>(x.f||[]).forEach(k=>PHOTOS.push({k,x})));

const PEOPLE=[
{r:'대표 겸 단장',en:'CEO and General Manager',n:'김지향',img:'kim',b:['독일 베를린국립대학교 Diplom (의상 디자인 전공)','독일 Maskenbildner Meister Diplom (특수분장 전공)','라무지카 대표 역임','웨스턴심포니오케스트라 단장 역임','국내 음악회 기획 및 정기 연주회 개최','(현) 케이필하모닉오케스트라 단장']},
{r:'지휘자',en:'Conductor',n:'김영준',img:'young',b:['한국예술종합학교 지휘과 예술사 · 예술전문사','차이코프스키 음악원 오케스트라 지휘 전문연주자과정','과천시립아카데미오케스트라 · 과천시립교향악단 부지휘자','(현) 케이필하모닉오케스트라 지휘자']},
{r:'음악감독',en:'Music Director',n:'여가영',img:'yeo',b:['독일 베를린 국립음악대학교 “Hanns Eisler”(HfM) 교육학 & 연주학 Diplom 및 최고연주자과정 Konzertexamen 수석 졸업','비엔나 국제 콩쿨 입상 및 특별상 수상','서울시향, 부산시향, 성산, 포항시향, 광주시향, 코리안심포니 협연','Russian Phil, Berliner Sinfonie(BSO), Berliner Symphoniker 협연','독일 베를린 국영방송(SFB) 선정 ‘미래의 음악가’ 연주 및 녹음','서베를린 국립예술대학교(UdK), 동베를린 국립음대(HfM “Hanns Eisler”) 강사 역임','(현) 한세대 겸임교수, 협성대 · 나사렛대 외래교수','(현) 케이필하모닉오케스트라 음악감독']},
{r:'악장',en:'Concertmaster',n:'나승준',img:'na',b:['예원학교, 서울예고, 연세대학교 학사','드레스덴 국립음대 Master','뷔르츠부르크 국립음대 Meisterklasse','자브뤼켄 국립음대 실내악 Konzertexamen 졸업','이태리 Padova 국제 콩쿨, Don Vincenzo Vitti 국제 콩쿨, Barletta 국제 콩쿨 1위','독일 Frühlingsakademie 국제 현악 콩쿨 1위','파리 TIM International Music Tournament 현악사중주 부문 입상','(현) K-필하모닉오케스트라 악장','(현) 계원예고, 부산예중, 부산예고 출강']},
{r:'국장',en:'Executive Director',n:'김지현',img:'',b:[]},
{r:'PD',en:'Producer',n:'안성균',img:'',b:[]},
{r:'기획팀 팀장',en:'Planning Team Lead',n:'이지선',img:'',b:['공연 기획 · 운영','공연 및 협업 문의 담당']}
];
const PRESS=[
{d:'2026.10.12',s:'브릿지경제',t:'천안예술의전당, 영화·뮤지컬 명곡으로 채우는 가을 음악회',u:'https://www.viva100.com/article/20261012500315',img:'G0'},
{d:'2026.10.12',s:'충청타임즈',t:'천안문화재단, 오는 30일 ‘씨네마 콘서트 with K-필하모닉오케스트라’',u:'http://www.cctimes.kr/news/articleView.html?idxno=931566',img:'G5'},
{d:'2026.10.12',s:'충청매일',t:'영화 속 감동, 오케스트라 선율로 다시 만난다…천안의 가을밤 물들일 ‘씨네마 콘서트’',u:'https://www.ccdn.co.kr/news/articleView.html?idxno=1104065',img:'G7'},
{d:'2026.10.12',s:'쿠키뉴스',t:'천안예당, 30일 ‘씨네마콘서트 with K-필하모닉’',u:'https://www.kukinews.com/article/view/kuk202610120055',img:'G1'},
{d:'2026.10.12',s:'충남일보',t:'천안문화재단, 오는 30일 ‘씨네마 콘서트 with K-필하모닉오케스트라’',u:'http://www.chungnamilbo.co.kr/news/articleView.html?idxno=913980',img:'G0'},
{d:'2026.10.12',s:'내외일보',t:'천안문화재단, 오는 30일 ‘씨네마 콘서트 with K-필하모닉오케스트라’',u:'https://www.naewoeilbo.com/news/articleView.html?idxno=2429473',img:'G5'},
{d:'2026.10.12',s:'중부시사신문',t:'천안문화재단, 오는 30일 ‘씨네마 콘서트 with K-필하모닉오케스트라’',u:'https://www.gninews.co.kr/news/article.html?no=870437',img:'G7'},
{d:'2026.10.12',s:'충남신문',t:'천안문화재단, 오는 30일 ‘씨네마 콘서트 with K-필하모닉오케스트라’',u:'http://www.ccsimin.com/293240',img:'G1'},
{d:'2026.10.12',s:'국제뉴스',t:'동작문화재단, ‘영웅 음악회’ 개최…청년·주민에 희망 메시지 전달',u:'https://www.gukjenews.com/news/articleView.html?idxno=3718860',img:'P17'},
{d:'2026.10.12',s:'동작뉴스',t:'동작문화재단, ‘영웅 음악회’ 개최…일상의 영웅에게 전하는 희망과 응원',u:'http://www.dongjaknews.com/34317',img:'P17'},
{d:'2026.05.27',s:'서울신문',t:'더 많은 송파 학교에 오케스트라가 찾아갑니다',u:'https://go.seoul.co.kr/news/newsView.php?id=20260527021004',img:'P8'},
{d:'2025.07',s:'K-Classic News',t:'천안예술의전당, 개관 13주년 특별공연 ‘세 남자 이야기’',u:'https://www.kclassicnews.com/news/article.html?no=189493',img:'P16'},
{d:'2025.07',s:'내외일보',t:'천안예술의전당, 개관 13주년 특별공연 ‘세 남자 이야기’',u:'https://www.naewoeilbo.com/news/articleView.html?idxno=2149035',img:'P16'},
{d:'2024.10',s:'충청뉴스',t:'태안에서 온 가을편지.... 제5회 태안예술가곡제 31일 개최',u:'https://www.ccnnews.co.kr/news/articleView.html?idxno=350241',img:'P9'},
{d:'2024.10',s:'내 손안에 서울',t:'주말 밤, 갈 곳 걱정 뚝! 청와대 무료 공연부터 근처 가볼 만한 곳까지',u:'https://mediahub.seoul.go.kr/archives/2012416',img:'P10'},
{d:'2024.09.05',s:'대전일보',t:'[문화나들이] 천안예술의전당, 케이필하모닉오케스트라',u:'https://www.daejonilbo.com/news/articleView.html?idxno=2154023',img:'P12'},
{d:'2024.05',s:'브레이크뉴스',t:'[문화인물 탐구] K-필하모닉 오케스트라(KPO) 단장 김지향',u:'https://www.breaknews.com/1030745',img:'F9'},
{d:'2022.09.21',s:'경기종합뉴스',t:'(재)안산문화재단, 10월 첫 번째 “케이필하모닉오케스트라” 기획공연',u:'http://www.ggoverallnews.co.kr/news/articleView.html?idxno=23062',img:'F0'},
{d:'2019.12',s:'NSP통신',t:'안동문화예술의전당, ‘아듀 2019 제야 음악회’ 개최',u:'http://www.nspna.com/news/?mode=view&newsid=402253',img:'P19'},
{d:'2019.12',s:'안동인터넷신문',t:'K-필하모닉오케스트라, 아듀 2019 제야 음악회!',u:'http://www.andonginews.com/news/articleView.html?idxno=3550',img:'P19'}
];
// 공지사항: {d:'2026.11.12',t:'제목',u:'(선택) 링크'} 형식으로 추가
const NOTICE=[];
// 공연 영상: id = 유튜브 주소의 v= 뒤 값
const VIDEOS=[
{id:'kgt1NdiDvS4',d:'2025.11.27',t:'제6회 태안예술가곡제',v:'태안군문화예술회관'},
{id:'s9TawhtY_QI',d:'2025.11.27',t:'도란도란 클래식 — 모차르트편',v:'영등포아트홀'},
{id:'QAukRsZ7pfw',d:'2025.09.06',t:'세 남자 이야기 with 케이필하모닉오케스트라 — 하이라이트',v:'천안예술의전당'},
{id:'pogYVypIoEk',d:'2024.10.31',t:'제5회 태안예술가곡제 — 태안에서 온 가을편지!',v:'태안군문화예술회관'},
{id:'MqNGkrh1U04',d:'2024.10.05',t:'천안예술의전당 개관 12주년 기념공연 Ⅱ — 스케치',v:'천안예술의전당'},
{id:'SueR_yd6qVg',d:'2024.10.05',t:'천안예술의전당 개관 12주년 기념공연 Ⅱ — 공연 1부',v:'천안예술의전당'},
{id:'klZjPtrQuDE',d:'2024.10.05',t:'천안예술의전당 개관 12주년 기념공연 Ⅱ — 공연 2부',v:'천안예술의전당'},
{id:'4-jm0Dr4NDc',d:'2023.02.02',t:'2023 신춘음악회 — 꽃타령 (유지나)',v:'태안군문화예술회관'},
{id:'uvpy8YX0L3Y',d:'2023.02.02',t:'2023 신춘음악회 — 골목길 (박강성)',v:'태안군문화예술회관'},
{id:'wONYgz9gKAI',d:'2023.02.02',t:'2023 신춘음악회 — 모나리자 (박강성)',v:'태안군문화예술회관'},
{id:'2AmJArC7NvY',d:'2023.02.02',t:'2023 신춘음악회 — 장난감 병정 (박강성)',v:'태안군문화예술회관'},
{id:'izFyCuS6ghc',d:'2019.07.31',t:'뮤직 하모니 — 단장의 미아리 고개 (송가인)',v:'경주예술의전당 화랑홀'},
{id:'YWZ-Ia3V5yU',d:'2019.07.31',t:'한수원과 함께하는 문화가 있는 날',v:'경주예술의전당 화랑홀',ext:1}
];
const INQ_MAIL='leejisun99@naver.com';
// 메인 화면 배경 영상: mp4 파일 경로(예: 'main.mp4')를 넣으면 첫 화면이 영상으로 바뀝니다. 비워 두면 사진이 나옵니다.
const HERO_VIDEO='';

/* ================= HELPERS ================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s||'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const NPC=['','b','c'];
function poster(x){
  return x.p?`<img loading="lazy" src="${A[x.p]}" alt="${esc(x.t)} 포스터">`
   :`<div class="np ${NPC[x.id%3]}"><span class="y">${x.d.slice(0,4)}</span><span class="t">${esc(x.t.length>44?x.t.slice(0,43)+'…':x.t)}</span><span class="k">K-PHILHARMONIC ORCHESTRA</span></div>`;
}
function card(x,i,plain){
  return `<a class="card ${plain===true?'':'rv'}" style="--d:${(i%5)*.06}s" href="/performance-${x.s}">
    <div class="im">${poster(x)}<span class="st ${isLive(x)?'live':''}">${isLive(x)?'예정':'종료'}</span></div>
    <div class="d">${fd(x)}</div><div class="t">${esc(x.t)}</div><div class="v">${esc(x.v||'')}</div></a>`;
}
const GC0={'오케스트라 소개':['#111c44','#ffc83a'],'공연':['#4a22f4','#ff6b5e'],'소식과 정보':['#c8323a','#ffc83a'],'후원':['#0e7c7b','#ffc83a'],'공연 문의':['#1b1b22','#4a22f4']};
const head=(crumb,h,lead)=>{const c=['#0f1d4a','#2f7df6'];return `<div class="phb" style="--c:${c[0]};--c2:${c[1]}"><div class="wrap ph"><div class="crumb">${crumb}</div><h1>${h}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div></div>`};
const car=(inner,cls='')=>`<div class="carw rv ${cls}"><button class="ar l" data-car="-1" aria-label="이전">‹</button><div class="car">${inner}</div><button class="ar r" data-car="1" aria-label="다음">›</button></div>`;

/* ================= PAGES ================= */
const hid=f=>E.find(f).id;
const HERO=[{k:'G5',id:hid(x=>x.d==='2026-10-30')},{k:'F4',id:hid(x=>x.p==='P7')},{k:'F26',id:hid(x=>x.p==='P5')},{k:'F24',id:hid(x=>x.d==='2026-02-21')}];
function pgHome(){
  const liveHtml=LIVE.length?car(LIVE.map((x,i)=>card(x,i,true)).join(''))
   :`<div class="empty rv"><b>다음 공연을 준비하고 있습니다</b>새로운 공연 일정이 확정되면 이곳에서 가장 먼저 안내해 드립니다.<br><a class="pill dark" style="margin-top:18px" href="/contact">공연 · 초청 문의</a></div>`;
  return `<section class="hero" id="hero">
    ${HERO.map((s,i)=>`<div class="sl ${i?'':'on'}">${!i&&HERO_VIDEO?`<video src="${HERO_VIDEO}" poster="${A[s.k]}" autoplay muted loop playsinline></video>`:`<img src="${A[s.k]}" alt="${esc(E[s.id].t)} 공연 사진">`}</div>`).join('')}
    <div class="cap"><div class="wrap" id="hcap"></div></div>
    <div class="dots">${HERO.map((s,i)=>`<button aria-label="슬라이드 ${i+1}" class="${i?'':'on'}"></button>`).join('')}</div>
  </section>
  <section class="blk"><div class="wrap">
    <div class="sh rv"><div><h2>예정된 공연</h2><p>곧 만날 수 있는 케이필하모닉오케스트라의 무대</p></div><a class="more" href="/upcoming">전체 보기 →</a></div>
    ${liveHtml}
  </div></section>
  <section class="blk navy"><div class="wrap">
    <div class="sh rv"><div><h2>지난 공연</h2><p>케이필하모닉오케스트라가 걸어온 무대</p></div><a class="more" href="/past">전체 보기 →</a></div>
    ${car(PAST.filter(x=>x.p).slice(0,15).map((x,i)=>card(x,i,true)).join(''))}
  </div></section>
  <section class="blk"><div class="wrap">
    <div class="sh rv"><div><h2>공연 사진</h2><p>무대 위의 순간들</p></div><a class="more" href="/gallery">전체 보기 →</a></div>
    ${car(PHOTOS.map((p,i)=>`<figure data-lb="${i}"><img loading="lazy" src="${A[p.k]}" alt="${esc(p.x.t)}"></figure>`).join(''),'sq')}
  </div></section>
  <section class="blk violet"><div class="wrap">
    <div class="sh rv"><div><h2>공연 영상</h2><p>영상으로 만나는 케이필하모닉오케스트라</p></div><a class="more" href="/videos">전체 보기 →</a></div>
    <div class="vgrid">${VIDEOS.slice(0,4).map((v,i)=>`<a class="vc rv" style="--d:${i*.06}s" data-vid="${i}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><div class="im"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.t)} 공연 영상" onerror="this.remove()"></div><div class="d">${v.d}</div><div class="t">${esc(v.t)}</div><div class="v">${esc(v.v||'')}</div></a>`).join('')}</div>
  </div></section>
  <section class="blk cream"><div class="wrap about">
    <div class="rv"><h1 class="big">케이필하모닉오케스트라<small>K-필하모닉오케스트라 · K-Philharmonic Orchestra</small></h1>
      <p class="sub1">지역사회와 호흡하며 음악으로 세상에 온기를 전하는 오케스트라</p>
      <p>2018년 창단한 케이필하모닉오케스트라(K-필하모닉오케스트라)는 클래식 음악의 높은 문턱을 낮추고, 누구나 일상 속에서 문화적 감동을 누릴 수 있도록 앞장서는 전문 예술 단체입니다. 국내외 무대에서 실력을 인정받은 전문 연주자들이 오페라와 교향곡부터 크로스오버, 대중음악 협업까지 폭넓은 무대를 선보입니다.</p>
      <p>천안예술의전당, 청와대, 경주예술의전당, 영등포아트홀 등 전국의 공연장과 지역 축제에서 연주해 왔으며, 태안예술가곡제를 주관해 한국 가곡의 활성화에 힘쓰고 있습니다. 학교로 찾아가는 오케스트라와 장애인의 날 기념공연 등 문화 나눔 무대로 지역사회와 함께합니다.</p>
      <div style="margin-top:22px"><a class="pill dark" href="/about">오케스트라 소개</a></div></div>
    <div class="ph2 rv" style="--d:.12s;aspect-ratio:3/2"><img loading="lazy" src="${A.G5}" alt="케이필하모닉오케스트라"></div>
  </div></section>
  <section class="blk"><div class="wrap"><div class="band rv"><div><h2>음악으로 꿈꾸는 아름다운 세상,<br>후원으로 함께해 주세요</h2><p>여러분의 후원은 더 많은 관객에게 클래식을 전하는 힘이 됩니다.</p></div><a class="pill white" href="/support">후원회 가입 안내 →</a></div></div></section>`;
}
function pgAbout(){
  return head('오케스트라 소개','오케스트라 소개','케이필하모닉오케스트라 · K-필하모닉오케스트라 · K-Philharmonic Orchestra')+
  `<section class="blk" style="padding-top:20px"><div class="wrap about">
    <div class="rv"><p class="big">지역사회와 호흡하며 음악으로 세상에 온기를 전하는 <em>K-필하모닉 오케스트라</em></p>
    <p>K-필하모닉 오케스트라는 클래식 음악의 높은 문턱을 낮추고, 누구나 일상 속에서 문화적 감동을 누릴 수 있도록 앞장서는 전문 예술 단체입니다. 정통 클래식의 깊이 있는 예술성을 바탕으로 세대와 계층을 아우르는 대중적이고 친근한 프로그램을 기획하며, 전국의 문화 소외지역과 학교, 지역 축제를 찾아가는 활발한 연주 활동을 펼치고 있습니다.</p>
    <p>특히 최고의 기량을 갖춘 연주자들과 완성도 높은 편곡을 통해 단순한 음악 감상을 넘어선 치유와 화합의 장을 만들어갑니다. 음악을 통한 선한 영향력으로 지역 주민과 청년들에게 희망의 메시지를 전하며, 대한민국 클래식 대중화의 새로운 지평을 열어가는 오케스트라입니다.</p>
    <p class="big b2">압도적인 앙상블과 깊은 울림으로 감동을 디자인하는 <em>K-필하모닉 오케스트라</em></p>
    <p>K-필하모닉 오케스트라는 국내외 유수의 무대에서 활약하며 탄탄한 실력을 인정받은 전문 연주자들로 구성된 오케스트라입니다. 오페라, 교향곡부터 크로스오버와 대중음악 협업에 이르기까지 장르를 넘나드는 폭넓은 레퍼토리를 소화하며 독창적이고 세련된 무대를 선보이고 있습니다.</p>
    <p>정교한 하모니와 다채로운 스토리텔링이 있는 기획력을 바탕으로 관객과 깊이 교감하며, 매 공연마다 찬사와 감동을 이끌어내고 있습니다. 끊임없는 도전과 예술적 완성도를 향한 열정으로 클래식 음악의 진정한 가치를 전달하는 대한민국 대표 오케스트라입니다.</p></div>
    <div class="ph2 rv" style="--d:.15s"><img src="${A.G4}" alt="케이필하모닉오케스트라 연주 모습"></div>
  </div>
  </section>
  <section class="blk soft"><div class="wrap"><div class="sh rv"><h2>공연 사진</h2></div>
    <div class="pc rv" id="pc"><div class="trk">${[...PC,...PC].map(k=>{const i=PHOTOS.findIndex(p=>p.k===k);return `<figure data-lb="${i}"><img src="${A[k]}" alt="${esc(PHOTOS[i].x.t)}"></figure>`}).join('')}</div></div>
  </div></section>`;
}
const PC=['G5','F4','F26','G1','F0'];let pcT=null;
function photoCar(){const el=$('#pc');if(!el)return;const t=$('.trk',el);let i=0;
  pcT=setInterval(()=>{const f=t.children[0],step=f.offsetWidth+parseFloat(getComputedStyle(t).columnGap||16);i++;
    t.style.transition='transform .9s cubic-bezier(.2,.7,.1,1)';t.style.transform=`translateX(${-i*step}px)`;
    if(i>=PC.length)setTimeout(()=>{i=0;t.style.transition='none';t.style.transform='translateX(0)'},950)},3000)}
function pgHistory(){
  const ys={};E.forEach(x=>(ys[x.d.slice(0,4)]=ys[x.d.slice(0,4)]||[]).push(x));
  const years=Object.keys(ys).sort((a,b)=>b-a);
  return head('공연','단체 연혁','2018년 창단부터 오늘까지, 케이필하모닉오케스트라가 걸어온 길입니다.')+
  `<section class="blk" style="padding-top:10px"><div class="wrap">
   <div class="tabs rv">${years.map(y=>`<button class="pill" data-jump="y${y}">${y}</button>`).join('')}</div>
   ${years.map(y=>`<div class="yr rv" id="y${y}"><h3>${y}</h3><ul>${ys[y].sort((a,b)=>dt(b.d)-dt(a.d)||b.id-a.id).map(x=>{
     const md=x.dm?x.d.slice(0,7).replace('-','.'):fd(x);
     const body=`<b>${esc(x.t)}</b>${x.v?`<span>${esc(x.v)}</span>`:''}`;
     return `<li><time>${md}</time><div>${x.k==='m'?body:`<a href="/performance-${x.s}">${body}</a>`}</div></li>`}).join('')}</ul></div>`).join('')}
  </div></section>`;
}
function pgOrg(){
  const [kim,young,yeo,na,jh,pd,lee]=PEOPLE;
  const nd=(p,c='')=>`<a class="node ${c}" href="/members"><small>${p.r}</small><b>${p.n}</b></a>`;
  return head('오케스트라 소개','조직도','케이필하모닉오케스트라의 조직 구성입니다.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap">
    <div class="org rv">${nd(kim,'lead')}<div class="stem"></div>
      <div class="row" style="width:min(100%,1080px)">
        <div class="col">${nd(young)}</div><div class="col">${nd(yeo)}</div><div class="col">${nd(na)}<div class="stem"></div><div class="node" style="border-style:dashed"><small>Orchestra</small><b>단원</b></div></div>
        <div class="col">${nd(jh)}<div class="stem"></div><div class="row r2"><div class="col">${nd(lee)}</div><div class="col">${nd(pd)}</div></div></div>
      </div></div>
  </div></section>`;
}
function pgMembers(){
  return head('오케스트라 소개','단원소개','케이필하모닉오케스트라를 이끄는 사람들을 소개합니다.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap"><div class="people">
    ${PEOPLE.map((p,i)=>`<article class="person rv" style="--d:${i*.07}s"><div class="im">${p.img?`<img loading="lazy" src="${A[p.img]}" alt="${p.r} ${p.n}">`:`<div class="ini">${p.n[0]}</div>`}</div>
      <div class="ro">${p.r}</div><h4>${p.n}<small>${p.en}</small></h4><ul>${p.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></article>`).join('')}
  </div><div class="empty rv" style="margin-top:clamp(36px,5vw,64px)"><b>파트별 단원 소개는 준비 중입니다</b>단원 명단이 정리되는 대로 업데이트하겠습니다.</div></div></section>`;
}
function pgLocation(){
  const ad='서울특별시 서대문구 연희동 206-3',q=encodeURIComponent(ad);
  return head('오케스트라 소개','오시는 길')+
  `<section class="blk" style="padding-top:20px"><div class="wrap">
    <div class="map rv"><iframe loading="lazy" title="지도" src="https://maps.google.com/maps?q=${q}&z=16&hl=ko&output=embed"></iframe></div>
    <div class="ct" style="margin-top:clamp(26px,3vw,44px)">
      <dl class="info rv">
        <div><dt>주소</dt><dd>${ad}</dd></div>
        <div><dt>전화</dt><dd><a href="tel:0269255826">02-6925-5826</a></dd></div>
        <div><dt>팩스</dt><dd>02-2043-6409</dd></div>
        <div><dt>이메일</dt><dd><a href="mailto:kphilorchestra@gmail.com">kphilorchestra@gmail.com</a></dd></div>
      </dl>
      <div class="rv" style="--d:.1s"><p style="color:var(--ink2)">지도 앱에서 길찾기를 이용하시면 편리합니다.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
          <a class="pill dark" target="_blank" rel="noopener" href="https://map.naver.com/p/search/${q}">네이버 지도</a>
          <a class="pill line" target="_blank" rel="noopener" href="https://map.kakao.com/?q=${q}">카카오맵</a>
          <a class="pill line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">구글 지도</a></div></div>
    </div>
  </div></section>`;
}
const PER=20;
function pgPast(page){
  page=Math.max(1,parseInt(page)||1);
  const pages=Math.max(1,Math.ceil(PAST.length/PER));page=Math.min(page,pages);
  const items=PAST.slice((page-1)*PER,page*PER);const pg=n=>n<=1?'/past':`/past-${n}`;
  return head('공연','지난 공연','케이필하모닉오케스트라가 걸어온 무대입니다. 포스터를 누르면 상세 정보를 볼 수 있습니다.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap">
    <div class="grid5 fix">${items.map(card).join('')}</div>
    ${pages>1?`<nav class="pager" aria-label="페이지">${page<=1?'<span class="dis" aria-hidden="true">‹</span>':`<a href="${pg(page-1)}" aria-label="이전 페이지">‹</a>`}${Array.from({length:pages},(_,i)=>i+1===page?`<span class="on" aria-current="page">${i+1}</span>`:`<a href="${pg(i+1)}">${i+1}</a>`).join('')}${page>=pages?'<span class="dis" aria-hidden="true">›</span>':`<a href="${pg(page+1)}" aria-label="다음 페이지">›</a>`}</nav>`:''}
  </div></section>`;
}
function pgUpcoming(){
  return head('공연','예정된 공연','곧 만날 수 있는 케이필하모닉오케스트라의 무대입니다.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap">
    ${LIVE.length?`<div class="grid5 fix">${LIVE.map(card).join('')}</div>`:`<div class="empty rv"><b>현재 예정된 공연이 없습니다</b>새로운 공연 일정이 확정되면 안내해 드리겠습니다.<br><a class="pill dark" style="margin-top:18px" href="/past">지난 공연 보기</a></div>`}
  </div></section>`;
}
function pgDetail(id){
  const x=SL[id];if(!x||x.k==='m')return pg404();
  const i=ALL.indexOf(x),pv=ALL[i+1],nx=ALL[i-1];
  const row=(k,v)=>v?`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`:'';
  const ph=(x.f||[]).map(k=>{const n=PHOTOS.findIndex(p=>p.k===k);return `<figure data-lb="${n}"><img loading="lazy" src="${A[k]}" alt="${esc(x.t)}"></figure>`}).join('');
  return `<div class="wrap ph" style="padding-bottom:0;padding-top:28px"><div class="crumb">공연 / <a href="${isLive(x)?'/upcoming':'/past'}">${isLive(x)?'예정된 공연':'지난 공연'}</a></div></div>
  <section class="blk" style="padding-top:16px"><div class="wrap detail">
    <div class="po rv">${poster(x)}</div>
    <div class="rv" style="--d:.1s"><span class="pill ${isLive(x)?'accent':'line'}" style="height:34px;font-size:13px;padding:0 14px;cursor:default">${isLive(x)?'예정된 공연':'지난 공연'}</span>
      <h1 style="margin-top:14px">${esc(x.t)}</h1>
      <dl class="dl">${row('일시',fdl(x))}${row('장소',x.v)}${row('출연',x.c)}${row('주최·주관',x.o)}${row('연주','케이필하모닉오케스트라')}</dl>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:26px">
        ${pv?`<a class="pill line" href="/performance-${pv.s}">← 이전 공연</a>`:''}${nx?`<a class="pill line" href="/performance-${nx.s}">다음 공연 →</a>`:''}<a class="pill dark" href="${isLive(x)?'/upcoming':'/past'}">목록</a></div>
    </div></div>
    ${ph?`<div class="wrap" style="margin-top:clamp(40px,6vw,80px)"><div class="sh rv"><h2>공연 사진</h2></div><div class="gal rv">${ph}</div></div>`:''}
  </section>`;
}
function pgGallery(sel){
  const groups=[...new Set(PHOTOS.map(p=>p.x.id))].map(id=>E[id]);
  const g=groups.find(x=>x.s===sel);
  if(!g)return head('소식과 정보','공연 사진','공연을 누르면 해당 공연의 사진을 모두 볼 수 있습니다.')+
  `<section class="blk" style="padding-top:10px"><div class="wrap"><div class="vgrid">
    ${groups.map((x,i)=>`<a class="vc ab rv" style="--d:${(i%4)*.06}s" href="/gallery-${x.s}"><div class="im"><img loading="lazy" src="${A[x.f[0]]}" alt="${esc(x.t)} 공연 사진"><span class="cnt">사진 ${x.f.length}장</span></div><div class="d">${fd(x)}</div><div class="t">${esc(x.t)}</div><div class="v">${esc(x.v||'')}</div></a>`).join('')}
  </div></div></section>`;
  const list=PHOTOS.map((p,i)=>({...p,i})).filter(p=>p.x.id==g.id);
  return head('소식과 정보 / 공연 사진',esc(g.t),fd(g)+(g.v?' · '+esc(g.v):''))+
  `<section class="blk" style="padding-top:6px"><div class="wrap">
    <div class="rv" style="margin-bottom:20px"><a class="pill line" href="/gallery">← 공연 사진 목록</a></div>
    <div class="gal">${list.map((p,n)=>`<figure class="rv" style="--d:${(n%4)*.05}s" data-lb="${p.i}"><img loading="lazy" src="${A[p.k]}" alt="${esc(p.x.t)}"></figure>`).join('')}</div>
  </div></section>`;
}
const thumb=(k,al)=>k&&A[k]?`<img loading="lazy" src="${A[k]}" alt="${esc(al)}">`:`<img class="mk" src="${A.mark}" alt="케이필하모닉오케스트라 로고">`;
function pgPress(){
  return head('소식과 정보','보도기사','언론에 소개된 케이필하모닉오케스트라의 소식입니다. 기사를 누르면 원문으로 연결됩니다.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap" style="max-width:1100px">
    <div class="tot rv">Total ${PRESS.length}</div>
    <div class="list rv">${PRESS.map(p=>`<a href="${p.u}" target="_blank" rel="noopener"><span class="th">${thumb(p.img,p.s+' 기사 관련 사진')}</span><h3>[${esc(p.s)}] ${esc(p.t)}</h3><time>${p.d}</time></a>`).join('')}</div>
  </div></section>`;
}
function pgNotice(){
  return head('소식과 정보','공지사항')+
  `<section class="blk" style="padding-top:20px"><div class="wrap" style="max-width:1100px">
    <div class="tot rv">Total ${NOTICE.length}</div>
    ${NOTICE.length?`<div class="list nt rv">${NOTICE.map(n=>n.u?`<a href="${n.u}" target="_blank" rel="noopener"><h3>${esc(n.t)}</h3><time>${n.d}</time></a>`:`<div class="it"><h3>${esc(n.t)}</h3><time>${n.d}</time></div>`).join('')}</div>`
     :`<div class="empty rv"><b>등록된 공지사항이 없습니다</b>새로운 소식이 있으면 이곳에 안내해 드리겠습니다.</div>`}
  </div></section>`;
}
function pgVideos(){
  return head('소식과 정보','공연 영상','케이필하모닉오케스트라의 무대를 영상으로 만나보세요.')+
  `<section class="blk" style="padding-top:20px"><div class="wrap">
    <div class="vgrid">${VIDEOS.map((v,i)=>`<a class="vc rv" style="--d:${(i%4)*.06}s" data-vid="${i}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><div class="im"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.t)} 공연 영상" onerror="this.remove()"></div><div class="d">${v.d}</div><div class="t">${esc(v.t)}</div><div class="v">${esc(v.v||'')}</div></a>`).join('')}</div>
  </div></section>`;
}
function pgSupport(){
  return head('후원','후원 안내','케이필하모닉오케스트라는 공연마다 사회적 약자를 위한 좌석을 마련하고, 학교와 지역으로 찾아가 클래식을 나눕니다. 여러분의 후원이 그 무대를 이어 갑니다.')+
  `<section class="blk" style="padding-top:10px"><div class="wrap">
    <div class="sup">
      <article class="rv"><div class="n">01</div><h3>개인 후원</h3><p>정기 또는 일시 후원으로 오케스트라의 연주 활동과 신인 연주자 발굴을 응원해 주세요.</p></article>
      <article class="rv" style="--d:.1s"><div class="n">02</div><h3>기업 · 단체 후원</h3><p>기업의 사회공헌 활동과 연계한 공연 협찬, 임직원·고객 초청 음악회 등 맞춤형 파트너십을 제안해 드립니다.</p></article>
      <article class="rv" style="--d:.2s"><div class="n">03</div><h3>나눔 공연 후원</h3><p>학교로 찾아가는 오케스트라, 장애인의 날 기념공연 등 문화 나눔 무대를 함께 만들어 주세요.</p></article>
    </div>
    <div class="band rv" style="margin-top:clamp(30px,4vw,56px)"><div><h2>후원 문의</h2><p>후원 방법과 절차는 아래 연락처로 문의해 주시면 자세히 안내해 드립니다.<br>TEL 02-6925-5826 · kphilorchestra@gmail.com</p></div><a class="pill white" href="/contact">후원 문의하기 →</a></div>
  </div></section>`;
}
function pgContact(){
  return head('공연 문의','공연 문의')+
  `<section class="blk" style="padding-top:10px"><div class="wrap"><form class="frm rv" id="cf" novalidate>
    <ul style="margin:6px 0 10px 20px;font-weight:500"><li>문의 내용 작성해 주시면 확인 후 답변드립니다.</li></ul>
    <div class="g2">
      <div><label for="c1">성함<em>*</em></label><input id="c1" name="성함" required autocomplete="name"></div>
      <div><label for="c2">핸드폰 번호<em>*</em></label><input id="c2" name="핸드폰 번호" required type="tel" autocomplete="tel" inputmode="tel"></div>
      <div><label for="c3">공연 희망 날짜</label><input id="c3" name="공연 희망 날짜" type="date"></div>
      <div><label for="c4">기관(회사)명</label><input id="c4" name="기관(회사)명" autocomplete="organization"></div>
    </div>
    <label for="c5">문의 내용</label><textarea id="c5" name="문의 내용"></textarea>
    <label for="c6">이메일</label><input id="c6" name="이메일" type="email" placeholder="Email Address" autocomplete="email">
    <label class="ag"><input type="checkbox" id="c7"> 개인정보 수집 및 이용에 동의합니다. <button type="button" id="pvb">내용보기</button></label>
    <div class="pv" id="pv">수집 항목: 성함, 핸드폰 번호, 이메일, 기관(회사)명, 공연 희망 날짜, 문의 내용<br>수집 목적: 공연 문의 확인 및 답변<br>보유 기간: 문의 처리 완료 후 1년 (요청 시 즉시 삭제)<br>동의를 거부할 수 있으며, 거부 시 문의 접수가 제한됩니다.</div>
    <div class="msg" id="cmsg" role="status"></div>
    <div class="act"><button class="pill dark" type="submit" style="height:56px;padding:0 34px;font-size:16px">등록하기</button></div>
  </form></div></section>`;
}

/* ================= ROUTER ================= */
const SITE='https://kphilharmonicorchestra.com';
const U=p=>{p=String(p||'').replace(/^\/+|\/+$/g,'');return p?'/'+p.replace(/\//g,'-'):'/'};
function pg404(){return head('안내','페이지를 찾을 수 없습니다','주소가 바뀌었거나 없는 페이지입니다.')+`<section class="blk" style="padding-top:20px"><div class="wrap"><div class="empty"><b>찾으시는 페이지가 없습니다</b>아래 버튼으로 첫 화면이나 공연 목록으로 이동해 주세요.<br><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="pill dark" href="/">홈으로</a><a class="pill line" href="/past">지난 공연</a></div></div></div></section>`}
function curRoute(){let p=window.__ROUTE!=null?String(window.__ROUTE):decodeURIComponent(location.pathname).replace(/(index)?\.html$/,'').replace(/^\/+|\/+$/g,'');const m=p.match(/^(performance|gallery|past)-(.+)$/);return m?m[1]+'/'+m[2]:p}
const app=$('#app');let heroT=null;
function parse(){return curRoute().split('/').filter(Boolean)}
const PAGES={home:()=>pgHome(),about:()=>pgAbout(),org:()=>pgOrg(),members:()=>pgMembers(),location:()=>pgLocation(),history:()=>pgHistory(),upcoming:()=>pgUpcoming(),
  past:r=>pgPast(r[1]),performance:r=>pgDetail(r[1]),gallery:r=>pgGallery(r[1]),press:()=>pgPress(),notice:()=>pgNotice(),videos:()=>pgVideos(),support:()=>pgSupport(),contact:()=>pgContact(),'404':()=>pg404()};
function render(){
  const r=parse(),k=r[0]||'home';
  clearInterval(heroT);clearInterval(pcT);
  if(app.dataset.pre!==r.join('/')){app.innerHTML=`<div class="page">${(PAGES[k]||pg404)(r)}</div>`;try{document.title=window.__meta().title}catch(e){}}
  $('#fab').classList.toggle('show',k!=='home');
  const G={about:'about',org:'about',members:'about',location:'about',history:'perf',upcoming:'perf',past:'perf',performance:'perf',press:'news',notice:'news',gallery:'news',videos:'news',support:'support',contact:'contact'};
  $$('.quick [data-q]').forEach(a=>a.classList.toggle('on',a.dataset.q===G[k]));
  observe();if(k==='home')hero();if(k==='about')photoCar();
}
function back(){try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){history.back();return}}catch(e){}location.href='/'}
// 미리 만든 페이지(정적 HTML)를 만들 때 쓰는 정보
const cut=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t};
const NM='케이필하모닉오케스트라 (K-필하모닉오케스트라)';
window.__routes=()=>{const out=['','about','org','members','location','history','upcoming','past','gallery','press','notice','videos','support','contact'];
  for(let p=2;p<=Math.ceil(PAST.length/PER);p++)out.push('past/'+p);
  PERF.forEach(x=>out.push('performance/'+x.s));
  [...new Set(PHOTOS.map(p=>p.x.s))].forEach(s=>out.push('gallery/'+s));return out};
window.__html=()=>{const r=parse(),k=r[0]||'home';return `<div class="page">${(PAGES[k]||pg404)(r)}</div>`};
window.__meta=()=>{const r=parse(),k=r[0]||'home',img=SITE+'/G5.jpg';
  const T=t=>t+' | '+NM;
  const D={
    about:['오케스트라 소개','케이필하모닉오케스트라(K-필하모닉오케스트라) 소개. 2018년 창단, 지역사회와 호흡하며 음악으로 세상에 온기를 전하는 전문 오케스트라입니다. 오페라·교향곡부터 크로스오버까지 폭넓은 무대를 선보입니다.'],
    org:['조직도','케이필하모닉오케스트라 조직도. 대표 겸 단장 김지향, 지휘자 김영준, 음악감독 여가영, 악장 나승준, 국장 김지현, 기획팀 팀장 이지선, PD 안성균.'],
    members:['단원소개','케이필하모닉오케스트라 단원소개. 김지향 단장, 김영준 지휘자, 여가영 음악감독, 나승준 악장 등 주요 구성원의 약력을 소개합니다.'],
    location:['오시는 길','케이필하모닉오케스트라 오시는 길. 서울특별시 서대문구 연희동 206-3, 전화 02-6925-5826, 이메일 kphilorchestra@gmail.com.'],
    history:['단체 연혁','2018년 창단부터 현재까지 케이필하모닉오케스트라(K-필하모닉오케스트라)의 공연 연혁. 태안예술가곡제, 천안예술의전당, 청와대 공연 등.'],
    upcoming:['예정된 공연','케이필하모닉오케스트라(K-필하모닉오케스트라)의 예정된 공연 일정을 안내합니다.'],
    past:['지난 공연'+(r[1]>1?' '+r[1]+'페이지':''),'케이필하모닉오케스트라(K-필하모닉오케스트라)가 걸어온 지난 공연. 공연 포스터와 일시, 장소를 한눈에 볼 수 있습니다.'],
    gallery:['공연 사진','케이필하모닉오케스트라(K-필하모닉오케스트라)의 공연 사진. 공연별로 무대 위의 순간들을 모았습니다.'],
    press:['보도기사','언론에 소개된 케이필하모닉오케스트라(K-필하모닉오케스트라)의 보도기사 모음입니다.'],
    notice:['공지사항','케이필하모닉오케스트라(K-필하모닉오케스트라) 공지사항.'],
    videos:['공연 영상','케이필하모닉오케스트라(K-필하모닉오케스트라) 공연 영상. 태안예술가곡제, 천안예술의전당 개관 기념공연, 도란도란 클래식 등.'],
    support:['후원 안내','케이필하모닉오케스트라 후원 안내. 개인 후원, 기업·단체 후원, 나눔 공연 후원으로 더 많은 관객에게 클래식을 전합니다.'],
    contact:['공연 문의','케이필하모닉오케스트라(K-필하모닉오케스트라) 공연 초청·섭외 문의. 기업 행사, 지역 축제, 학교 공연 등 문의를 남겨 주세요.'],
    '404':['페이지를 찾을 수 없습니다','요청하신 페이지를 찾을 수 없습니다.']};
  if(k==='home')return {title:'케이필하모닉오케스트라 (K-필하모닉오케스트라) | K-Philharmonic Orchestra 공식 홈페이지',desc:'케이필하모닉오케스트라(K-필하모닉오케스트라, K-Philharmonic Orchestra) 공식 홈페이지. 2018년 창단, 지역사회와 호흡하며 음악으로 세상에 온기를 전하는 전문 오케스트라의 공연 일정, 지난 공연, 공연 사진·영상, 공연 문의를 안내합니다.',img,type:'website'};
  if(k==='performance'){const x=SL[r[1]];if(x){const pi=x.p?SITE+A[x.p]:img;
    const ld={'@context':'https://schema.org','@type':'MusicEvent',name:x.t,startDate:x.d+(x.tm?'T'+x.tm+':00+09:00':''),endDate:x.e||x.d,eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',
      location:{'@type':'Place',name:x.v||'대한민국',address:{'@type':'PostalAddress',name:x.v||'',addressCountry:'KR'}},image:[pi],url:SITE+U('performance/'+x.s),
      performer:{'@type':'MusicGroup',name:'케이필하모닉오케스트라',alternateName:'K-필하모닉오케스트라',url:SITE+'/'},organizer:{'@type':'Organization',name:'케이필하모닉오케스트라',url:SITE+'/'},description:cut([x.c,x.o].filter(Boolean).join(' · ')||x.t,300)};
    return {title:T(x.t),desc:cut(`${x.t} — ${fdl(x)}${x.v?', '+x.v:''}.${x.c?' 출연 '+x.c+'.':''} 연주 케이필하모닉오케스트라(K-필하모닉오케스트라).`,155),img:pi,type:'article',ld}}}
  if(k==='gallery'&&r[1]){const x=SL[r[1]];if(x){const n=(x.f||[]).length;return {title:T(x.t+' 공연 사진'),desc:cut(`${x.t} 공연 사진 ${n}장. ${fd(x)}${x.v?', '+x.v:''}. 케이필하모닉오케스트라(K-필하모닉오케스트라).`,155),img:SITE+A[x.f[0]],type:'article'}}}
  const d=D[k]||D['404'];return {title:T(d[0]),desc:d[1],img,type:'website'}};
document.addEventListener('click',e=>{
  const j=e.target.closest('[data-jump]');if(j){e.preventDefault();const t=document.getElementById(j.dataset.jump);if(t)window.scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:'smooth'});return}
  const c=e.target.closest('[data-car]');if(c){const el=c.parentNode.querySelector('.car');el.scrollBy({left:+c.dataset.car*el.clientWidth*.82,behavior:'smooth'});return}
  const f=e.target.closest('[data-lb]');if(f){openLb(+f.dataset.lb);return}
  const v=e.target.closest('[data-vid]');if(v){if(VIDEOS[+v.dataset.vid]&&VIDEOS[+v.dataset.vid].ext)return;e.preventDefault();openVid(+v.dataset.vid);return}
  if(e.target.id==='pvb'){$('#pv').classList.toggle('on')}
});
$('#fab').onclick=back;
document.addEventListener('submit',async e=>{if(e.target.id!=='cf')return;e.preventDefault();
  const m=$('#cmsg'),say=(c,t)=>{m.className='msg '+c;m.textContent=t};
  if(!$('#c1').value.trim()||!$('#c2').value.trim()){say('er','성함과 핸드폰 번호는 필수 입력 항목입니다.');return}
  if(!$('#c7').checked){say('er','개인정보 수집 및 이용에 동의해 주세요.');return}
  const data={_subject:`[홈페이지 공연 문의] ${$('#c1').value} ${$('#c4').value?'('+$('#c4').value+')':''}`,_template:'table',_captcha:'false'};
  $$('#cf [name]').forEach(i=>data[i.name]=i.value||'-');
  const btn=$('#cf button[type=submit]');btn.disabled=true;btn.textContent='보내는 중…';
  try{
    const r=await fetch('https://formsubmit.co/ajax/'+INQ_MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;
    say('ok','문의가 정상적으로 등록되었습니다. 확인 후 답변드리겠습니다.');e.target.reset();
  }catch(_){
    const b=Object.entries(data).filter(([k])=>k[0]!=='_').map(([k,v])=>k+': '+v).join('\n');
    say('er','자동 전송에 실패했습니다. 메일 앱으로 연결합니다.');
    location.href=`mailto:${INQ_MAIL}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(b)}`;
  }
  btn.disabled=false;btn.textContent='등록하기';
});

/* menu */
const menu=$('#menu');
function openMenu(){menu.classList.add('open');document.body.classList.add('lock');$$('#menu li a').forEach((a,i)=>a.style.transitionDelay=(.15+i*.04)+'s')}
function closeMenu(){menu.classList.remove('open');document.body.classList.remove('lock')}
$('#mbtn').onclick=openMenu;$('#mclose').onclick=closeMenu;
addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();closeLb();closeVid()}if($('#lb').classList.contains('open')){if(e.key==='ArrowRight')stepLb(1);if(e.key==='ArrowLeft')stepLb(-1)}});

/* hero */
function hero(){
  const sl=$$('#hero .sl'),dots=$$('#hero .dots button'),cap=$('#hcap');let i=0;
  const show=n=>{i=(n+HERO.length)%HERO.length;const s=HERO[i];
    sl.forEach((e,k)=>e.classList.toggle('on',k===i));
    dots.forEach((e,k)=>{e.classList.remove('on');if(k===i){void e.offsetWidth;e.classList.add('on')}});
    cap.innerHTML=`<div class="txt"><p class="ht">${esc(E[s.id].t).replace(/K-필/g,'K\u2011필')}</p></div><div class="txt"><div class="cta"><a class="pill white" href="/performance-${E[s.id].s}">자세히 보기</a></div></div>`};
  dots.forEach((d,k)=>d.onclick=()=>{show(k);clearInterval(heroT);heroT=setInterval(()=>show(i+1),6000)});
  show(0);heroT=setInterval(()=>show(i+1),6000);
  let sx=null;const h=$('#hero');h.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  h.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){show(i+(dx<0?1:-1));clearInterval(heroT);heroT=setInterval(()=>show(i+1),6000)}sx=null});
}

/* reveal + counters */
let io;
function observe(){
  if(io)io.disconnect();
  if(!('IntersectionObserver' in window)){$$('.rv').forEach(e=>e.classList.add('in'));return}
  io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');io.unobserve(en.target);
    $$('[data-n]',en.target).forEach(count)}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
  $$('.rv').forEach(e=>io.observe(e));
}
function count(el){const to=+el.dataset.n;if(to>1900){return}const t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}

/* lightbox */
const lb=$('#lb');let li=0;
function openLb(i){li=i;const p=PHOTOS[i];if(!p)return;$('img',lb).src=A[p.k];$('p',lb).textContent=`${fd(p.x)} · ${p.x.t}`;lb.classList.add('open')}
function closeLb(){lb.classList.remove('open')}
function stepLb(d){openLb((li+d+PHOTOS.length)%PHOTOS.length)}
$('.x',lb).onclick=closeLb;$('.pv',lb).onclick=()=>stepLb(-1);$('.nx',lb).onclick=()=>stepLb(1);
lb.onclick=e=>{if(e.target===lb)closeLb()};

const SOCIAL={instagram:'',facebook:'',youtube:'',mail:''}; // 주소를 넣으면 상단 아이콘에 연결됩니다 (mail은 메일 주소)
$$('[data-soc]').forEach(a=>{const u=SOCIAL[a.dataset.soc];if(u){a.href=(a.dataset.soc==='mail'&&!/^mailto:/.test(u)?'mailto:':'')+u;if(a.dataset.soc!=='mail'){a.target='_blank';a.rel='noopener'}}else a.addEventListener('click',e=>e.preventDefault())});
/* video modal */
const vm=$('#vm');
function openVid(i){const v=VIDEOS[i];if(!v)return;
  $('.fr',vm).innerHTML=`<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  $('p',vm).innerHTML=`${v.d} · ${esc(v.t)} <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube에서 보기 ↗</a>`;vm.classList.add('open')}
function closeVid(){vm.classList.remove('open');$('.fr',vm).innerHTML=''}
$('.x',vm).onclick=closeVid;vm.onclick=e=>{if(e.target===vm)closeVid()};
/* chrome */
const nav=$('#nav'),tt=$('#totop');
addEventListener('scroll',()=>{nav.classList.toggle('stuck',nav.getBoundingClientRect().top<=0&&scrollY>10);tt.classList.toggle('show',scrollY>700)},{passive:true});
tt.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
$('#yy').textContent=new Date().getFullYear();


/* loader: 처음 방문할 때만 */
(function(){
  if(/^#\/./.test(location.hash)){const p=location.hash.slice(2).split('/').filter(Boolean);
    if((p[0]==='performance'||p[0]==='gallery')&&/^\d+$/.test(p[1]||'')&&E[+p[1]])p[1]=E[+p[1]].s;
    location.replace(U(p.join('/')));return}
  if(location.pathname.length>1&&/\/$|\/index\.html$/.test(location.pathname)){location.replace(U(curRoute())+location.search);return}
  const L=$('#loader'),first=document.documentElement.classList.contains('ld');
  render();
  if(!first){if(L)L.remove();return}
  const lt=$('#lt');let n=0;
  ['K-PHILHARMONIC','ORCHESTRA'].forEach(w=>{const r=document.createElement('div');r.className='lr';
    [...w].forEach(ch=>{const s=document.createElement('span');s.textContent=ch;s.style.animationDelay=(.25+n++*.045)+'s';r.appendChild(s)});lt.appendChild(r)});
  const end=()=>{L.classList.add('done');document.documentElement.classList.remove('ld');try{sessionStorage.setItem('kp','1')}catch(e){}setTimeout(()=>L.remove(),1200)};
  setTimeout(end,matchMedia('(prefers-reduced-motion:reduce)').matches?300:2300);
})();
