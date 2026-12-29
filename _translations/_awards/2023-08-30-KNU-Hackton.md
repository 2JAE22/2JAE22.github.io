## 🏆 경북대학교 K-디지털 플랫폼 해커톤 우수상

수어를 쓰는 사람과 음성으로 말하는 사람이 한 화면에서 대화할 수 있도록 **Hand in Hand**를 개발했습니다. 팀은 2023년 경북대학교 K-디지털 플랫폼 해커톤에서 우수상을 받았습니다.

## 📌 문제

{% include figures.html folder="awards/2023-08-30-KNU-Hackton" files="Proportion_about.png" caption="대구·경북 지역의 청각장애인 비율" %}

대구·경북 지역에서 청각장애인이 관공서나 고객센터를 방문할 때 항상 수어 통역의 도움을 받기는 어렵습니다. 수어를 모르는 상대방에게 의사를 전달하는 것과 그 사람이 말한 내용을 확인하는 것 모두가 필요했습니다.

## 💡 양방향 대화

### 1. 수어를 문장으로

카메라 영상에서 손과 얼굴의 주요 지점을 찾아 시간에 따른 움직임을 추적합니다. 딥러닝 모델이 연속된 동작을 분석해 문장으로 보여 줍니다.

### 2. 음성을 문장으로

상대방이 말하면 음성 인식(STT)으로 변환한 글을 같은 화면에 표시합니다.

## 🛠️ 구현 방법

영상에서 추출한 관절과 얼굴의 위치를 시계열로 모델링하고 음성 인식 기능을 연결했습니다. 두 입력 방식을 번갈아 사용할 수 있게 웹에서 시제품을 구현했습니다.

## 🎬 시연과 결과

<div class="evidence">
  <video controls preload="none" playsinline src="/images/awards/2023-08-30-KNU-Hackton/video1.mp4" poster="/images/awards/2023-08-30-KNU-Hackton/poster1.png" aria-label="Hand in Hand 시연 1"></video>
  <video controls preload="none" playsinline src="/images/awards/2023-08-30-KNU-Hackton/video2.mp4" poster="/images/awards/2023-08-30-KNU-Hackton/poster2.png" aria-label="Hand in Hand 시연 2"></video>
</div>

실시간 수어 해석과 음성 인식을 한 서비스 안에서 시연했습니다. 기술 구현 가능성과 실제 의사소통 문제에 적용한 점을 인정받았습니다.

## 🌱 활용 가능성

민원 창구나 고객 응대처럼 짧은 대화를 수시로 나눠야 하는 곳에서 대화 내용을 글로 확인하고, 직장에서도 동료와의 소통을 도울 수 있도록 구상했습니다.

![경북대학교 해커톤 기념사진](/images/awards/2023-08-30-KNU-Hackton/2023_Hackton_photo.jpg)
