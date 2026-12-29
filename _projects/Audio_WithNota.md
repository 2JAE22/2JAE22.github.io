---
title: 오디오 언어 모델 경량화
title_en: Compressing an audio language model
description: 음성 인식과 오디오 캡셔닝 모델의 메모리 사용량과 응답 시간을 줄인 부스트캠프 프로젝트입니다.
description_en: A Boostcamp project to cut memory use and latency in speech recognition and audio captioning.
category: { ko: 멀티모달 AI, en: Multimodal AI }
year: 2025
order: 11
code_url: https://github.com/boostcampaitech7/level4-cv-finalproject-hackathon-cv-16-lv3
report: /images/projects/Audio_WithNota/Audio_Report.pdf
---
{% assign folder = '/images/projects/Audio_WithNota' %}
{% if page.lang == 'ko' %}
## 작은 GPU에서 소리를 이해하려면

음성, 음악, 환경음을 처리하는 [SALMONN](https://github.com/bytedance/SALMONN)을 바탕으로 메모리 6GB를 목표로 실험했습니다. Nota가 제공한 3B 모델을 기준으로 음성 인식과 오디오 설명 성능, 메모리, 지연 시간을 함께 비교했습니다.

![오디오 모델 구성도](/images/projects/Audio_WithNota/Audio_Overview_2.png)

## 구조와 실험

Whisper의 여러 버전을 비교하고 오디오 특징을 추출하는 BEATs와 연결했습니다. QLoRA, 전문가 혼합 모델, 지식 증류, 오디오 증강을 실험한 뒤 Whisper-large-v3 turbo와 Llama 3.2 1B에 QLoRA를 적용한 구성을 골랐습니다.
{% else %}
## Understanding audio on a smaller GPU

We started with [SALMONN](https://github.com/bytedance/SALMONN), a model for speech, music and environmental sounds. Our target was a 6 GB memory budget. We tracked speech recognition, audio captioning, memory use and latency against a 3B baseline from Nota.

![Audio model architecture](/images/projects/Audio_WithNota/Audio_Overview_2.png)

## Architecture and experiments

We compared Whisper encoders alongside BEATs audio features. After testing QLoRA, a mixture of experts, distillation and audio augmentation, we selected Whisper-large-v3 turbo and a QLoRA-tuned Llama 3.2 1B.
{% endif %}

{% include gallery.html folder=folder files='Audio_Method_1.png,Audio_Method_2.png,Audio_Method_3.png' label=page.title %}

{% if page.lang == 'ko' %}
두 단계에 각각 약 106만 개와 115만 개의 학습 샘플을 사용했습니다. 서버에서 측정한 최종 모델은 기준 모델보다 메모리 사용량이 **55%**, 지연 시간이 **23%** 줄었습니다.
{% else %}
The two training stages used approximately 1.06 million and 1.15 million samples. In server tests, the final model used **55% less memory** and reduced latency by **23%** versus the baseline.
{% endif %}

{% include gallery.html folder=folder files='Audio_Experiment_1.png,Audio_Experiment_2.png,Audio_Experiment_3.png,Audio_Experiment_4.png' label=page.title %}

![{{ page.title }}](/images/projects/Audio_WithNota/Audio_demo.gif)
