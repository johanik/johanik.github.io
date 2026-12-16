const icons={
mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
linkedin:'<rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none"/><path stroke="white" stroke-width="2.3" d="M7 10v8m0-12v1m4.5 3v8m0-4.5c0-4.5 6-4.5 6 0V18"/>',
download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'}
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">${icons[name]}</svg>`
const $=s=>document.querySelector(s)
const ids=['about','experience','education','projects','talks','awards']
let ko=new URLSearchParams(location.search).get('lang')==='ko'
function render(){
 const t=(en,kr)=>ko?kr:en
 document.documentElement.lang=t('en','ko')
 const labels=t(['About','Experience','Education','Projects','Talks','Awards'],['소개','경력','학력','프로젝트','발표','수상'])
 $('nav').innerHTML=ids.map((id,i)=>`<a href="#${id}">${labels[i]}</a>`).join('')
 $('#language').innerHTML=icon('globe')+t('한국어','EN')
 $('#identity').innerHTML=`<h1>${t('Hanik Cho','조한익')}</h1><div class="alt">${t('조한익','Hanik Cho')}</div><div class="role">AI Engineer</div>${t('SK Intellix','SK인텔릭스')}`
 $('.cv').textContent=t('Download CV','영문 CV 다운로드')
 document.querySelectorAll('[data-icon]').forEach(a=>a.innerHTML=icon(a.dataset.icon)+a.textContent)
 const entry=(name,date,sub,body='')=>`<div class="entry"><div class="row"><h3>${name}</h3><time>${date}</time></div><div class="sub">${sub}</div>${body?'<p>'+body+'</p>':''}</div>`
 const intellix=[
 [t('Humanoid teleoperation with PICO VR','PICO VR 기반 휴머노이드 원격 제어'),'PICO 4 Ultra · EgoPoser · Booster T2',
 t('I used headset and controller motion to estimate upper-body poses and map them to a Booster T2. On the physical robot, the system generated joint targets at 46–57 Hz and switched between pose tracking and walking.','헤드셋과 양손 컨트롤러의 움직임으로 상체 자세를 추정해 Booster T2의 관절에 매핑했습니다. 실기에서 초당 약 46~57회 관절 목표를 생성하고 자세 추종과 보행 간 전환을 확인했습니다.')],
 [t('Reactive grasping and placement','반응형 파지 및 배치 제어'),'Isaac Lab · PhysX · OSQP',
 t('I tested whether a simulated Booster T2 could adjust its grasp when an object moved. It picked up and placed both a cube and a mug after two position changes per object.','Isaac Lab에서 물체가 이동하면 Booster T2가 파지 경로를 다시 계산하도록 구현했습니다. 큐브와 머그컵의 위치를 각각 두 번 바꾼 후에도 집어서 옮기는 동작을 확인했습니다.')],
 [t('RGB-D perception and autonomous approach','RGB-D 물체 인식과 자율 접근 보행'),'ROS 2 · FoundationPose · TensorRT',
 t('I combined depth-based segmentation with 6-DoF pose tracking so a humanoid could locate a box, walk toward it and stop in front of it. The tracker ran at 5.2 Hz.','깊이 영상에서 바닥을 제거해 상자를 분리하고 6자유도 자세를 추적했습니다. 로봇이 상자 앞으로 걸어가 멈추는 동작을 검증했고, 추적 속도는 5.2Hz였습니다.')],
 [t('Robotics AI agents for SafeHome','SafeHome 로보틱스 AI 에이전트'),'Amazon Bedrock AgentCore · MCP · AWS IoT Core',
 t('I built a prototype that interprets camera images alongside natural language requests. Separate agents assess the scene, plan a task and send commands to the robot. I co-presented the work at AWS Summit Seoul 2026.','카메라 영상과 자연어 요청을 함께 해석하는 프로토타입을 개발했습니다. 상황 판단, 작업 계획, 로봇 명령 실행을 에이전트별로 나누고 AWS Summit Seoul 2026에서 공동 발표했습니다.')],
 [t('On-device vision for indoor robots','실내 자율주행 로봇의 온디바이스 비전'),'YOLOv7 · DEIM DETR · Qualcomm · Rockchip',
 t('I compared obstacle detectors on the same dataset and tested missed detections during indoor driving. For a 2.2B vision-language model, I ran the vision encoder on the NPU and the language decoder on the CPU or GPU.','같은 데이터로 장애물 검출 모델을 비교하고 실주행 중 신발과 가구 다리 등을 놓치는 사례를 분석했습니다. 2.2B 비전 언어 모델의 영상 인코더는 NPU에서, 언어 디코더는 CPU 또는 GPU에서 실행했습니다.')],
 [t('Multi-camera image stitching','다중 카메라 영상 정렬과 합성'),'UDIS++ · ONNX · Qualcomm QNN',
 t('I aligned the upper and lower camera views of a mobile robot and implemented pixel-wise blending on Android using a quantized model.','이동 로봇의 상하단 카메라 영상을 정렬하고 양자화한 모델이 예측한 픽셀별 가중치로 두 영상을 합성하는 기능을 Android에서 구현했습니다.')],
 ]
 const magic=[
 [t('Customer churn prediction','고객 이탈 요인 분석 및 예측'),'SK Magic · '+t('Predictive modeling','예측 모델링'),
 t('I analyzed factors associated with customer churn and built a model to predict which customers were likely to leave.','고객 이탈과 관련된 요인을 분석하고 이탈 가능성을 예측하는 AI 모델을 개발했습니다.')],
 [t('Automated table extraction from PDFs','PDF 표를 엑셀로 변환하는 업무 자동화'),'SK Magic · OCR · Python',
 t('I built an OCR module that reads tables embedded as images in PDFs and exports them to Excel, reducing the need to retype data by hand.','PDF에 이미지로 삽입된 표를 OCR로 읽어 엑셀 파일로 자동 변환하는 모듈을 개발했습니다. 표의 내용을 일일이 옮겨 적는 작업을 줄였습니다.')],
 [t('Detecting unencrypted personal data','비암호화 개인정보 검출 및 적재'),'SK Magic · MySQL · Python · Modin',
 t('I automated checks for unencrypted personal data in database records. Processing records in batches reduced memory use when handling large tables.','데이터베이스에서 암호화되지 않은 개인정보를 찾아 결과를 적재하는 작업을 자동화했습니다. 대용량 테이블을 나누어 처리해 메모리 부족 문제를 해결했습니다.')]
 ]
 const research=[
 [t('Maritime datasets for autonomous navigation','자율운항을 위한 해상환경 학습 데이터셋 구축 및 검증'),t('Defense Acquisition Program Administration · 2023','방위사업청 · 2023'),
 t('I helped build and validate a training dataset representing maritime environments for autonomous navigation research.','자율운항 연구에 사용할 해상환경 학습 데이터를 구축하고 검증하는 산학 과제에 참여했습니다.')],
 [t('Vibration-based fault diagnosis','진동 데이터 기반 설비 고장 진단'),'LS Cable & System · 1D CNN · SupCon',
 t('In my graduate research, I compared training methods for classifying machinery faults. On balanced vibration data sampled at 10,240 Hz, supervised contrastive pretraining improved accuracy from 93.47% to 94.72%.','석사 연구로 회전기계의 진동 신호를 분석해 고장을 분류했습니다. 10,240Hz로 수집한 균형 데이터에서 지도 대조 사전학습을 적용해 정확도를 93.47%에서 94.72%로 높였습니다.')]
 ]
 const competitions=[
 [t('Dental caries classification with synthetic images','합성 구강 이미지를 활용한 충치 분류'),t('Seoul National University Dental Hospital','서울대치과병원')+' · 2023 · ResNet152',
 t('I led a two-person team comparing vision transformers and ResNet models. We weighted the loss by class to address the imbalance between images with and without cavities. Our final model achieved an F1 score of 0.9866.','2인 팀의 팀장으로 ViT와 ResNet을 비교했습니다. 충치 유무에 따른 이미지 수의 차이를 고려해 손실 함수에 클래스별 가중치를 적용했고, 최종 모델의 F1 점수는 0.9866이었습니다.')],
 [t('Face image generation from 3D ultrasound','3D 초음파 기반 아기 얼굴 이미지 생성'),'SKT FLY AI · 2023 · StyleGAN2-ADA',
 t('I led the team in comparing generative models and refining the training data. FID fell from 77.45 to 36.81 across dataset versions. This score measures image quality and does not establish resemblance after birth.','팀장으로 생성 모델을 비교하고 학습 이미지의 구성을 조정했습니다. 데이터 구성 변경 후 FID가 77.45에서 36.81로 낮아졌습니다. 이 지표는 생성 품질을 평가하며 출생 후 얼굴과의 유사도를 검증하지는 않습니다.')]
 ]
 const groups=[
 ['industry',t('In-house Projects','사내 프로젝트'),t('In-house','사내'),[...intellix.map(([title,tech,body])=>[title,'SK Intellix · '+tech,body]),...magic]],
 ['research',t('Industry–University Research','산학 공동연구'),t('Research','산학'),research],
 ['competitions',t('Competitions','경진대회'),t('Competitions','경진대회'),competitions]
 ]
 const projectHTML='<div class="jump">'+groups.map(([id,,label,items])=>`<a href="#${id}">${label} <b>${items.length}</b></a>`).join('')+'</div>'+
 groups.map(([id,title,,items])=>`<div class="group" id="${id}"><h3>${title}</h3>${items.map(([name,tech,body])=>`<details><summary><div><h4>${name}</h4><small>${tech}</small></div></summary><p>${body}</p></details>`).join('')}</div>`).join('')
 const talks=[
 ['2026.05',t('Building a Robotics AI Agent with Amazon Bedrock AgentCore','Amazon Bedrock AgentCore 기반 Robotics AI Agent 개발'),'AWS Summit Seoul · '+t('Co-presenter','공동 발표')],
 ['2025.11','Enhancing VLM-Based Open-Vocabulary Object Detection via Text–Image Prototype Fusion for Indoor Robotics',t('IEIE Fall Conference','대한전자공학회 추계학술대회')],
 ['2023.08','A Robust Method for Vibration-based Fault Detection Using Window Filters',t('ICICIC · Japan','ICICIC · 일본')],
 ['2023.02',t('Mahalanobis Distance for Equipment Anomaly Detection Across Operating Conditions','다양한 운영 환경에서 마할라노비스 거리 기반 설비 이상 진단'),'CDE Conference'],
 ['2022.11',t('Equipment Fault Diagnosis Using Mahalanobis Distance','마할라노비스 거리를 이용한 설비 고장 진단'),t('KIIE Fall Conference','대한산업공학회 추계학술대회')]
 ]
 const content=[
 t('<p>I’m an AI engineer on the AI Platform team at <strong>SK Intellix</strong>. I build vision systems that help robots recognize objects, navigate indoor spaces and respond to people.</p><p>My current work focuses on humanoid control, from tracking a person’s movements in VR to adapting a grasp when an object moves. I also work on running vision-language models on embedded hardware.</p>','<p><strong>SK인텔릭스</strong> AI플랫폼팀에서 로봇이 물체를 인식하고 실내를 이동하며 사람의 요청에 따라 행동할 수 있도록 비전 시스템을 개발하는 AI 엔지니어 조한익입니다.</p><p>최근에는 VR로 사람의 움직임을 추적해 휴머노이드를 제어하고, 물체가 움직이면 로봇이 잡는 위치를 조정하는 기술을 연구합니다. 임베디드 환경에서 비전 언어 모델을 실행하는 작업도 함께 진행합니다.</p>')+
 '<div class="interests">'+t(['Robot Vision','Humanoid Robotics','On-device AI','AI Agents'],['로봇 비전','휴머노이드 로봇','온디바이스 AI','AI 에이전트']).map(x=>'<span>'+x+'</span>').join('')+'</div>',
 entry(t('SK Intellix','SK인텔릭스'),t('Jul 2024 – Present','2024.07 – 현재'),t('Manager · AI Platform Team','AI플랫폼팀 · 매니저'),t('I compare object detectors on indoor driving tests and optimize inference for Qualcomm and Rockchip processors. My team also builds AI agents that translate requests into robot actions.','임베디드 프로세서에서 동작하는 객체 검출 모델을 학습하고 배포합니다. RGB-D 인식 결과를 로봇 제어에 연결하고 자연어 요청에 따라 로봇을 움직이는 AI 에이전트를 개발합니다.')),
 entry(t('Kyung Hee University','경희대학교'),t('Mar 2022 – Feb 2024','2022.03 – 2024.02'),t('M.S. in Big Data Analytics','빅데이터응용학 석사'))+
 entry(t('Kangwon National University','강원대학교'),t('Mar 2015 – Feb 2022','2015.03 – 2022.02'),t('B.S. in Mathematics','수학 학사')),
 projectHTML,
 talks.map(([date,title,venue])=>`<article><h3>${title}</h3><small>${venue} · ${date}</small></article>`).join(''),
 entry(t('Healthcare AI Competition · Honorable Mention','헬스케어 AI 경진대회 · 입선'),'2023.12',t('Seoul National University Dental Hospital · Team Lead','서울대치과병원 · 팀장'),t('Our dental caries classifier achieved an F1 score of 0.9866 and placed fifth among 109 teams.','충치 이미지 분류 모델로 F1 점수 0.9866을 기록해 109팀 중 5위에 올랐습니다.'))+
 entry(t('SKT FLY AI · Top Excellence Award','SKT FLY AI · 최우수상'),'2023.09',t('SK Telecom · Team Lead','SK텔레콤 · 팀장'),t('We compared generative models for a 3D ultrasound project and evaluated image quality using FID and PPL.','3D 초음파 이미지 기반 얼굴 생성 프로젝트에서 생성 모델을 비교하고 FID와 PPL로 이미지 품질을 평가했습니다.'))
 ]
 const opened=Array.from(document.querySelectorAll('details'),d=>d.open)
 $('main').innerHTML=ids.map((id,i)=>`<section id="${id}"><h2>${i===0?t('About Me','소개'):labels[i]}</h2>${content[i]}</section>`).join('')
 document.querySelectorAll('details').forEach((d,i)=>d.open=!!opened[i])
 highlight()
}
function highlight(){
 const active=window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?'awards':ids.filter(id=>$('#'+id).getBoundingClientRect().top<145).pop()||'about'
 document.querySelectorAll('nav a').forEach(a=>{const on=a.hash==='#'+active;a.classList.toggle('current',on);a.setAttribute('aria-current',on?'location':'false')})
}
$('#language').onclick=()=>{
 const atTop=scrollY<5,section=$('.current').hash,offset=$(section).getBoundingClientRect().top
 ko=!ko
 render()
 if(atTop) scrollTo({top:0,behavior:'instant'})
 else scrollBy({top:$(section).getBoundingClientRect().top-offset,behavior:'instant'})
}
document.addEventListener('click',event=>{if(event.target.closest('a[href="#about"]')){event.preventDefault();history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)}})
addEventListener('scroll',highlight,{passive:true})
render()




