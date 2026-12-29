![제안한 오디오 언어 모델의 전체 구조](/images/projects/Audio_WithNota/Audio_Overview_2.png)

[코드](https://github.com/boostcampaitech7/level4-cv-finalproject-hackathon-cv-16-lv3/tree/main) · [보고서](/images/projects/Audio_WithNota/Audio_Report.pdf)

## 목표

음성과 주변 소리를 이해하는 오디오 언어 모델을 모바일 GPU에서도 쓸 수 있는 크기로 줄이는 프로젝트입니다. 음성 인식(ASR)과 오디오 캡셔닝(AAC) 성능을 유지하면서 메모리 사용량과 응답 시간을 줄이는 것을 목표로 했습니다.

설계할 때 정한 목표는 음성 인식 지연 시간 약 0.05초, 메모리 약 6GB, 첫 토큰까지 약 1초, 이후 토큰당 약 0.1초였습니다. 오디오 캡셔닝은 별도 기준이 없어 기존 성능과 비교했습니다.

## 방법

[SALMONN](https://github.com/bytedance/SALMONN)을 기준 모델로 삼아 구성 요소를 교체하고 각 요소가 성능과 자원 사용량에 미치는 영향을 확인했습니다.

{% include figures.html folder="projects/Audio_WithNota" files="Audio_Method_1.png|Audio_Method_2.png|Audio_Method_3.png" caption="모델 경량화 방법" %}

### 1. QLoRA

기본 모델의 가중치를 양자화한 뒤 저랭크 어댑터를 학습해 GPU 메모리 사용량을 줄였습니다.

### 2. 전문가 혼합 모델

입력마다 일부 전문가만 활성화해 추론할 때 사용되는 매개변수 수를 줄이는 구조를 실험했습니다.

### 3. 지식 증류

DeepSeek-R1을 교사 모델로 사용해 더 작은 학생 모델에 추론 능력을 전달했습니다.

### 4. 오디오 데이터 증강

잡음을 더하거나 음량을 조절해 다양한 녹음 환경에 대응하도록 했습니다.

## 결과

### 1. 인코더와 디코더

{% include figures.html folder="projects/Audio_WithNota" files="Audio_Experiment_1.png|Audio_Experiment_2.png" caption="인코더와 디코더 실험" %}

Whisper-large-v3 turbo는 large-v2와 비슷한 지연 시간과 메모리 사용량으로 음성 인식 성능을 약 30% 개선했습니다. BEATs를 제거하면 지연 시간은 줄었지만 음성 인식 성능도 크게 떨어졌습니다. EAT는 결과가 불안정해 제외하고 BEATs를 유지했습니다. 일부 모델은 추론 시간 제약으로 전체 평가를 마치지 못했습니다.

### 2. 언어 모델과 최종 구성

{% include figures.html folder="projects/Audio_WithNota" files="Audio_Experiment_3.png|Audio_Experiment_4.png" caption="언어 모델과 최종 성능 비교" %}

QLoRA를 적용한 실험에서 메모리 사용량이 약 절반으로 줄었습니다. 최종적으로 Whisper, BEATs, QLoRA를 적용한 LLaMA 3.2 1B를 조합했습니다. 1단계에는 약 106만 개, 2단계에는 약 115만 개의 표본을 사용했습니다.

서버에서 NOTA가 제공한 SALMONN 3B와 비교했을 때 메모리 사용량은 **55%**, 지연 시간은 **23%** 감소했습니다. 같은 실험에서 ASR 지표는 16% 감소하고 AAC 지표는 27% 증가했습니다.

## 시연

![오디오 언어 모델 시연](/images/projects/Audio_WithNota/Audio_demo.gif)
