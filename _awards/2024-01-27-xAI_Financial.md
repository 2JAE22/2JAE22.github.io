---
title: 한국방송통신대학교 데이터 분석 경진대회
title_en: Korea National Open University Data Analysis Competition
description: 대출 승인 예측에 각 변수가 얼마나 영향을 미쳤는지 보여 주는 분석 도구를 만들었습니다.
description_en: I built a tool to show how each feature contributed to a loan approval prediction.
prize: { ko: 우수상, en: Excellence Award }
---
{% include locale.html %}
{% assign folder = '/images/awards/2024-01-27-xAI_Financial' %}
{% if lang == 'ko' %}
## 모델이 판단한 이유 설명하기

금융·인구통계 변수 19개가 담긴 600개 표본으로 XGBoost 분류기를 학습했습니다. [SHAP](https://arxiv.org/abs/1705.07874)을 이용해 데이터 전체에서 중요한 변수와 특정 예측에 영향을 준 변수를 따로 살펴봤습니다.

각 변수를 다른 변수 조합에 추가할 때 모델 출력이 얼마나 바뀌는지 비교해 기여도를 구합니다. FastAPI로 입력값을 받아 예측과 기여도를 함께 보여 주도록 구현했습니다.
{% else %}
## Explaining a prediction

I trained an XGBoost classifier on 600 observations with 19 financial and demographic features. [SHAP](https://arxiv.org/abs/1705.07874) helped me distinguish features that mattered across the dataset from those that influenced a specific prediction.

The method measures how much a feature changes the model output when added to different combinations of other features. I built a FastAPI endpoint that returns a prediction alongside its explanation.
{% endif %}

{% include gallery.html folder=folder files='xAI.png,xAI2.png' label='SHAP' %}

{% if lang == 'ko' %}
이 실험에서 기여도가 낮은 변수 여섯 개를 제외하자 정확도가 **82.11%에서 84.55%**로 올랐습니다.
{% else %}
Removing the six least influential features raised accuracy from **82.11% to 84.55%** in this experiment.
{% endif %}

<video controls preload="none" playsinline aria-label="{{ t.demo }}" src="{{ folder }}/xAI2.mp4" poster="{{ folder }}/xAI.png"></video>

![{{ page.title }}]({{ folder }}/xAI3_photo.png)
