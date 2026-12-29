## 🏆 한국방송통신대학교 데이터 분석 경진대회 우수상

## 📌 문제

대출 승인 여부를 예측하는 모델의 정확도가 높아도 개별 신청 건의 결과를 설명하기는 어렵습니다. 어떤 변수가 승인 또는 거절 예측에 얼마나 기여했는지 확인할 수 있는 분석 도구를 만들었습니다.

## 💡 예측 결과 해석하기

{% include figures.html folder="awards/2024-01-27-xAI_Financial" files="xAI.png|xAI2.png" caption="대출 예측과 SHAP 해석 화면" %}

XGBoost로 대출 승인 여부를 예측하고, **SHAP**으로 전체 데이터에서 중요한 변수와 한 신청 건에 영향을 준 변수를 구분해 살펴봤습니다.

{% include shap.html %}

전체 변수 집합을 N, 변수 수를 M이라고 할 때 S는 변수 i를 제외한 부분집합입니다. S에 i를 추가하기 전과 후의 예측값 차이를 여러 조합에서 구하고 가중평균한 값이 변수 i의 기여도 φᵢ입니다.

## 🛠️ 분석 방법

- 나이, 소득, 신용 이력, 고용 상태, 대출액, 대출 기간 등 19개 변수가 담긴 600건의 자료를 사용했습니다.
- 전체 SHAP 값의 분포로 주요 변수를 찾고 개별 신청 건의 예측에 각 변수가 어떤 방향으로 영향을 줬는지 확인했습니다.
- 기여도가 낮은 변수를 제외하고 같은 방식으로 다시 평가했습니다.

## 🎬 결과

<video controls preload="none" playsinline src="/images/awards/2024-01-27-xAI_Financial/xAI2.mp4" aria-label="대출 예측 결과 설명 시연"></video>

이 실험에서 정확도는 변수 제거 전 82.11%에서 제거 후 84.55%로 **2.44%포인트** 올랐습니다. 개별 신청 건에서는 나이, 신용 이력, 소득 안정성 등이 모델의 예측에 미친 영향을 확인할 수 있었습니다.

## 기념사진

![데이터 분석 경진대회 기념사진](/images/awards/2024-01-27-xAI_Financial/xAI3_photo.png)

## 📚 참고 문헌

S. Lundberg and S.-I. Lee, [A Unified Approach to Interpreting Model Predictions](https://arxiv.org/abs/1705.07874), 2017.
