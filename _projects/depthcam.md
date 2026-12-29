---
published: false
permalink: /projects/depthcam/
title: DepthCam
title_ko: DepthCam
description: Place text behind a tree or darken a distant background using depth estimated from one photo.
description_ko: 한 장의 사진에서 앞뒤를 구분해 나무 뒤로 글자를 보내거나 배경만 어둡게 만드는 앱입니다.
featured_image: /images/work/river-depth.png
category:
  ko: Android · 데스크톱
  en: Android · Desktop
year: 2026
order: 4
---
{% include depth-example.html %}

{% if page.lang == 'ko' %}
## 홈페이지 배경사진으로 해 본 실험

제 홈페이지의 강변 배경사진을 DepthCam으로 분석했습니다. 다리와 하늘은 짙은 파란색으로, 눈앞의 산책로는 노란색과 빨간색으로 나타났습니다. 경계선을 움직이면 같은 지점이 어떻게 표현됐는지 알 수 있습니다.

## 카메라에서 편집기까지

Android에서는 Camera2로 받은 화면을 작은 크기로 줄여 Depth Anything V2 Small에 넣습니다. ONNX Runtime으로 기기에서 추론하고, 사진을 찍으면 더 큰 해상도로 다시 계산합니다. PC에서는 Java로 같은 모델을 실행하고 브라우저에서 결과를 편집합니다.

글자보다 가까운 픽셀은 원래 사진을 보이게 해 글자가 물체 뒤로 들어간 것처럼 만듭니다. 깊이 지도는 사진 안의 상대적인 거리만 보여 줍니다. 머리카락처럼 가는 물체나 반사면에서는 경계가 어긋날 수 있습니다.
{% else %}
## A test with my homepage photo

This is the riverside photo at the top of my homepage. When I ran it through DepthCam, the bridge and sky turned dark blue, while the nearby path appeared in yellow and red. Drag the divider to compare the same spot in both views.

## From camera to editor

On Android, I downsample Camera2 frames and run Depth Anything V2 Small on the device with ONNX Runtime. After capture, the app runs a higher-resolution pass. The desktop version uses Java for inference and a browser for editing.

Where a pixel is closer than the text, I keep the original photo visible. This lets an object hide part of the lettering. The map shows relative depth within one photo. Fine hair and reflections can confuse the boundaries.
{% endif %}
