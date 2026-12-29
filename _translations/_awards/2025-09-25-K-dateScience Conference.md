[논문 PDF](/paper/KCI_Journal_2025_SuperSmall_R1/PDF_KCI_Journal_SuperSmallR1.pdf) · [학술지 게재본](https://doi.org/10.9708/jksci.2025.30.12.051)

## 🏆 K-데이터사이언스 콘퍼런스 우수미래연구상

2025년 콘퍼런스에서 작은 언어 모델의 수학 추론 능력을 높이는 연구 **SuperSmall-R1**을 포스터로 발표했습니다.

## 📌 연구 질문

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_problem_1.png" caption="소형 모델의 수학 추론 문제" %}

큰 모델을 운용하거나 지도 미세조정용 풀이 데이터를 모으기 어려운 경우가 많습니다. 매개변수가 15억 개인 언어 모델을 지도 미세조정 없이 강화학습만으로 개선할 수 있는지 실험했습니다.

## 💡 학습 방법

### 1. 쉬운 문제부터 차례로 학습하기

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_method_1.png" caption="커리큘럼 학습 과정" %}

학습 초기에 모델이 보상을 얻을 수 있도록 쉬운 문제를 먼저 제시하고 점차 난도를 올렸습니다.

### 2. KL 제약을 제거한 ZeroGRPO

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_method_2.png" caption="ZeroGRPO 정책 최적화 방식" %}

기준 모델과의 차이를 제한하는 KL 규제 항을 GRPO에서 제거해 다양한 풀이를 탐색할 수 있도록 했습니다.

### 3. 정답, 출력 형식과 풀이 길이에 따른 보상

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_method_3.png" caption="보상 함수 설계" %}

정답과 형식을 확인하고 풀이가 지나치게 길어지면 보상을 조금 줄였습니다.

## 🛠️ 실험 설정

- 기본 모델　DeepSeek-R1-Distill-Qwen-1.5B
- 학습 방법　ZeroGRPO, 난도별 커리큘럼, 정답과 형식에 따른 보상
- 평가　다양한 분야와 난도를 포함하는 MATH-500

## 🎬 결과

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_result_1.png|kds_result_2.png|kds_result_3.png" caption="MATH-500 성능 비교" %}

동일 조건에서 기존 GRPO와 페널티를 적용한 변형 모델을 비교했습니다. 실험에서 MATH-500 정확도가 기본 모델의 최대 **3.7배**에 이르렀습니다. 작은 모델에서 KL 제약을 없애고 난도를 조절했을 때 학습이 안정되는 것을 확인했습니다.

이 연구는 콘퍼런스 연구 지원 대상에 선정됐으며 포스터로 발표했습니다.

## 📄 관련 논문

이재건, 최장훈. [SuperSmall-R1: A Lightweight Reinforcement Learning Model for Mathematical Reasoning](https://doi.org/10.9708/jksci.2025.30.12.051). 한국컴퓨터정보학회논문지 30권 12호, 2025년.

## 기념사진

{% include figures.html folder="awards/2025-09-25-K-dateScience%20Conference" files="kds_commemorate_1.jpg|kds_commemorate_2.jpg|kds_commemorate_3.jpg" caption="콘퍼런스 발표 및 수상 기념사진" %}
