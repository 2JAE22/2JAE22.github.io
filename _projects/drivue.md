---
permalink: /projects/drivue/
title: 이차 뭐지?
title_en: DRIVUE
description: 사진 속에서 궁금한 차를 고르고 차종과 세대별 차이를 비교하는 앱을 개발했습니다.
description_en: An app prototype for picking a car out of a photo and comparing different model generations.
category: { ko: Android 앱 시제품, en: Android prototype }
year: 2026
order: 6
---
{% if page.lang == 'ko' %}
## 한 장에 차가 여러 대라면

사진 속에서 가장 크게 찍힌 차가 항상 궁금한 차는 아닙니다. 그래서 차량을 찾는 단계와 차종을 알아내는 단계를 분리했습니다. 여러 대가 잡히면 사진 위에서 원하는 차를 고르고, 놓친 차는 손으로 영역을 그려 지정합니다.

## 사진에서 세대별 비교까지

기기에서 사진을 처리하고 후보 차종을 보여 줍니다. 사용자가 차종을 고르면 세대별로 외관과 제원을 비교할 수 있습니다. 일부 모델에는 3D로 차체를 돌리고 같은 각도에서 색상을 비교하는 화면도 만들었습니다.

현재 개발용 시제품입니다. 사진과 차량 자료의 이용 범위를 검토하고 있어 앱 파일은 배포하지 않습니다.
{% else %}
## When there’s more than one car

The largest car in a photo isn’t always the one I’m curious about. I separated vehicle detection from model identification. If the app finds several cars, I can pick one on the photo. If it misses a car, I can draw the region myself.

## From a photo to model generations

The app processes the photo on the device and suggests possible models. Selecting one opens a comparison of body styles and specifications across generations. For selected models, I built a 3D view that keeps the camera angle fixed while I try different paint colors.

This is a development prototype. The app is not available for download while I review usage rights for the photos and vehicle data.
{% endif %}
