---
title: K-데이터사이언스 컨퍼런스
title_en: K-Data Science Conference
description: 작은 언어 모델에 쉬운 문제부터 가르치는 수학 추론 연구 SuperSmall-R1을 발표했습니다.
description_en: I presented SuperSmall-R1, a study of how a compact language model learns to solve increasingly difficult math problems.
prize: { ko: 우수미래연구상, en: Future Research Award }
---
{% include locale.html %}
{% assign folder = '/images/awards/2025-09-25-K-dateScience%20Conference' %}
{% if lang == 'ko' %}
## 작은 모델은 어떤 문제부터 풀어야 할까?

처음부터 어려운 문제를 내면 모델이 답을 거의 맞히지 못해 보상을 받기 어렵습니다. 그래서 15억 개의 매개변수를 가진 DeepSeek-R1-Distill-Qwen 모델에 쉬운 문제부터 풀게 하고 난이도를 단계적으로 높였습니다.
{% else %}
## Which problems should a small model solve first?

A model that starts with hard questions rarely gets an answer right, leaving little reward to learn from. I started a 1.5B-parameter DeepSeek-R1-Distill-Qwen model on easier questions and increased the difficulty in stages.
{% endif %}

{% include gallery.html folder=folder files='kds_problem_1.png,kds_method_1.png,kds_method_2.png,kds_method_3.png' label='SuperSmall-R1' %}

{% if lang == 'ko' %}
## 학습 방법과 결과

추가 지도 미세조정 없이 강화학습을 진행했습니다. 기존 정책과의 거리를 제한하는 KL 항을 없애고 정답과 형식에 보상을 주는 방식으로 실험했습니다. Math-500에서 기본 모델, 일반 GRPO, 페널티를 준 GRPO와 비교했습니다.

[한국컴퓨터정보학회논문지에 실린 논문](https://doi.org/10.9708/jksci.2025.30.12.051) · [PDF](/paper/KCI_Journal_2025_SuperSmall_R1/PDF_KCI_Journal_SuperSmallR1.pdf)
{% else %}
## Training and evaluation

I trained with reinforcement learning without an additional supervised fine-tuning stage. I removed the KL constraint on changes to the policy and tested rewards for correct answers and formatting. On Math-500, I compared this approach with the base model, standard GRPO and a penalty-based variant.

[Published article in JKSCI](https://doi.org/10.9708/jksci.2025.30.12.051) · [PDF](/paper/KCI_Journal_2025_SuperSmall_R1/PDF_KCI_Journal_SuperSmallR1.pdf)
{% endif %}

{% include gallery.html folder=folder files='kds_result_1.png,kds_result_2.png,kds_result_3.png' label='Math-500' %}

{% include gallery.html folder=folder files='kds_commemorate_1.jpg,kds_commemorate_2.jpg,kds_commemorate_3.jpg' label=page.title %}
