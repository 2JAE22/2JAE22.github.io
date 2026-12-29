![네이버 부스트캠프 AI Tech](/images/projects/Naver_boostcamp/naverai_2.png)

## 프로젝트 개요

네이버 부스트캠프 AI Tech 7기 컴퓨터 비전 트랙에서 네 가지 팀 프로젝트를 진행했습니다. 데이터 분석과 전처리부터 모델 비교, 실험 관리와 결과 시각화까지 제가 맡은 일을 정리했습니다.

---

### 1. 스케치 이미지 분류

[코드](https://github.com/2JAE22/level1-imageclassification-cv-02)

ImageNet-Sketch에서 모델이 처음 보는 그림도 정확하게 분류하도록 데이터의 중복과 모호한 라벨을 조사했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Sketch_data_1.png|Sketch_data_2.png" caption="스케치 데이터의 구성과 분포" %}

**데이터 분석과 정제**　클래스별 이미지 수와 불균형, 물체의 위치와 배경을 살펴보니 원본을 뒤집거나 회전한 그림이 반복됐습니다. 특정 클래스에 몰린 중복 그림과 야구공 아이콘과 야구선수처럼 구분이 모호한 표본을 정리했습니다. 이 실험에서는 합성 데이터를 늘리는 것보다 잘못된 표본을 제거하는 편이 효과적이었습니다.

**전처리와 증강**　이미 많이 반영된 좌우 반전과 회전을 줄였습니다. Albumentations의 ShiftScaleRotate에 경계를 순환시키는 방식을 적용했고, GaussianBlur로 반복되는 선에 과적합하는 현상을 줄였습니다. CoarseDropout이나 GridShuffle을 강하게 적용할 때는 성능이 하락했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Sketch_Method_1.png" caption="스케치 전처리와 증강 실험" %}

**단일 채널 입력**　회색조 그림을 세 채널에 복사하는 방식과 사전 학습한 첫 합성곱 층을 한 채널에 맞게 바꾸는 방식을 비교했습니다. 데이터셋의 평균과 표준편차를 구해 정규화했습니다. Weights & Biases로 실험을 추적하고 Sweeps로 하이퍼파라미터를 탐색하며 CNN과 ViT를 비교했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Sketch_Result_1.png" caption="스케치 분류 결과" %}

분류 정확도는 최대 **약 0.92**였습니다. 이번 데이터에서는 모델 구조를 바꿀 때보다 중복과 모호한 샘플을 정리했을 때 개선 폭이 컸습니다.

---

### 2. 쓰레기 객체 탐지

[코드](https://github.com/2JAE22/objectdetection-cv-02) · [보고서](/images/projects/Naver_boostcamp/TrashDetection_WrapupReport.pdf)

1024×1024 사진에 함께 찍힌 쓰레기를 찾아 열 가지 종류로 구분하는 과제였습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Trash_overview_1.png" caption="쓰레기 탐지 과제" %}

**데이터 탐색**　물체를 둘러싼 사각형의 크기와 위치, 종류별 빈도, 색상 분포를 분석했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Trash_EDA_1_1.png|Trash_EDA_1_2.png|Trash_EDA_1_3.png" caption="객체 경계 상자 분석" %}
{% include figures.html folder="projects/Naver_boostcamp" files="Trash_EDA_2_1.png|Trash_EDA_2_2.png|Trash_EDA_2_3.png" caption="종류별 표본 분석" %}
{% include figures.html folder="projects/Naver_boostcamp" files="Trash_EDA_3_1.png|Trash_EDA_3_2.png" caption="색상 분포 분석" %}

**담당한 실험**　YOLOv11의 여러 크기를 비교해 한 단계로 물체를 찾는 탐지기의 성능을 확인했습니다. 물체 크기의 차이를 반영하기 위해 Mosaic, MixUp, RandomCrop을 적용했습니다. 팀의 Cascade R-CNN 및 DINO 결과와 YOLO 예측을 합칠 때는 WBF와 Soft-NMS로 중복된 상자를 정리했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Trash_result_1.png|Trash_result_2.png|Trash_result_3.png|Trash_result_4.png" caption="탐지 결과와 실험 비교" %}

최종 점수는 공개 평가 **0.6714**, 비공개 평가 **0.6558**이었습니다.

---

### 3. 다국어 영수증 OCR

[코드](https://github.com/2JAE22/datacentric-cv-02) · [보고서](/images/projects/Naver_boostcamp/DataCentricOCR_WrapupReport.pdf)

중국어, 일본어, 태국어, 베트남어 영수증에서 글자 영역을 찾았습니다. 모델 구조는 고정하고 데이터 전처리와 증강 방식을 비교했습니다.

**담당한 작업**　이미지 방향과 정답 라벨의 오류를 직접 수정했습니다. 팀이 데이터 분포와 증강 효과를 확인하도록 Streamlit 대시보드를 만들었습니다. ICDAR와 CORD 데이터도 추가하고 원근 변환, 가우시안 잡음, 소금·후추 잡음 등을 조합했습니다.

<div class="table-wrap" tabindex="0" role="region" aria-label="영수증 글자 인식 성능 비교" markdown="1">

| 실험 | 정밀도 | 재현율 | DetEval F1 |
| --- | --- | --- | --- |
| 이동·가우시안 잡음·선 추가 | 0.7734 | 0.7032 | 0.7366 |
| 이동·복합 잡음·선 추가 | 0.5503 | 0.5088 | 0.5288 |
| 90도 회전 | 0.6855 | 0.6681 | 0.6767 |

</div>

단일 모델의 최고 F1은 0.7366이었습니다. 겹침 비율과 투표 기준을 조절한 하드 보팅 앙상블로 공개 평가 **0.8100**, 비공개 평가 **0.8078**을 기록했습니다.

---

### 4. 손뼈 영역 분할

[코드](https://github.com/2JAE22/semanticsegmentation-cv-16-lv3) · [보고서](/images/projects/Naver_boostcamp/HandBone_Image%20Segmentation_WrapupReport.pdf)

엑스레이 영상에서 뼈 영역을 픽셀 단위로 구분하고 Dice 점수로 평가했습니다. Streamlit 앱에서 분할 결과를 단계별로 확인할 수 있도록 했습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="Handbone_Example.gif" caption="손뼈 분할 결과 확인 화면" %}

데이터 폴더 구조를 정리하고 전처리와 증강 과정을 손봤습니다. 트랜스포머와 합성곱 기반 인코더를 비교하면서 가중치 초기화 오류와 디코더 호환 문제도 해결했습니다. 이 데이터에서는 U-Net이 DeepLabV3+와 U-Net++보다 안정적이었습니다.

{% include figures.html folder="projects/Naver_boostcamp" files="HandBone_Result_1.png" caption="손뼈 영역 분할 성능" %}

WandB Sweeps로 입력 해상도와 학습 횟수를 조정했습니다. 고해상도 입력, 어텐션을 적용한 디코더, 소프트 앙상블을 함께 사용했을 때 테스트 Dice 점수 **0.9751**을 얻었습니다.

### 📸 기념사진

{% include figures.html folder="projects/Naver_boostcamp" files="Commemorative_Photos1.jpg|Commemorative_Photos2.jpg" caption="부스트캠프 팀 기념사진" %}
