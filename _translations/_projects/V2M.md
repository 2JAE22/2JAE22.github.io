![영상 설명과 배경음악 생성 구조](/images/projects/V2M/ASK_Video.png)

[논문 PDF](/paper/ASK_2025_Video-to-Music/PDF_ASK_Video-to-Music.pdf) · [전체 시연 페이지](/ko/projects/CV/Video-to-BackgroundMusic/)

## 초록

영상의 장면과 분위기를 설명하는 문장을 자동으로 만들고, 이 문장을 바탕으로 배경음악을 생성하는 시스템을 개발했습니다.

## 연구 배경

영상 속 상황과 분위기를 파악하는 모델을 음악 생성 모델과 연결하기 위해 두 모델이 공통으로 이해하는 문장을 중간 단계로 사용했습니다. 장면 설명과 음악 생성을 분리해 각각 바꾸고 평가할 수 있습니다.

## 방법

VideoLLaMA3가 화면의 내용과 감정을 설명하는 문장을 만듭니다. YuE가 이 문장을 바탕으로 음악을 생성하면 원본 영상과 합칩니다.

### 결과

왼쪽의 원본 영상과 오른쪽의 결과 영상을 비교해 보세요. 전체 시연 페이지에는 일곱 가지 예시가 있습니다.

<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;text-align:center;margin:20px auto 8px"><b>원본</b><b>결과</b></div>
<!-- Video grid -->
  <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:16px;">

    <!-- Row 1 -->
    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video1.mp4" type="video/mp4">
    </video>

    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video2.mp4" type="video/mp4">
    </video>

    <!-- Row 2 -->
    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video3.mp4" type="video/mp4">
    </video>

    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video4.mp4" type="video/mp4">
    </video>

  </div>
