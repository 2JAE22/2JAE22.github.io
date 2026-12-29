---
title: 네이버 부스트캠프 AI Tech 7기
title_en: NAVER Boostcamp AI Tech 7
description: 컴퓨터 비전 트랙에서 스케치 분류, 쓰레기 탐지, 영수증 OCR, 손뼈 분할을 실험했습니다.
description_en: Four computer vision projects covering sketch classification, waste detection, receipt OCR and hand bone segmentation.
category: { ko: 컴퓨터 비전, en: Computer vision }
year: 2025
order: 12
---
{% include locale.html %}
{% assign folder = '/images/projects/Naver_boostcamp' %}
{% if lang == 'ko' %}
## 스케치 분류

2024년 8월부터 2025년 2월까지 팀 프로젝트 네 개에 참여했습니다. 첫 과제에서는 ImageNet-Sketch의 중복 그림과 구분하기 어려운 라벨을 정리했습니다. 이미 변형이 많은 스케치에서는 강한 회전이나 잘라내기보다 중복 제거와 약한 블러가 더 효과적이었습니다. WandB로 실험을 추적했고 최고 정확도는 약 92%였습니다.
{% else %}
## Sketch classification

From August 2024 to February 2025, I worked on four team projects. In the first, I cleaned duplicate sketches and ambiguous labels in ImageNet-Sketch. Removing duplicates and applying light blur worked better than aggressive rotations and cutouts on the already distorted drawings. I tracked experiments in WandB. Accuracy reached about 92%.
{% endif %}

[GitHub](https://github.com/2JAE22/level1-imageclassification-cv-02)

{% include gallery.html folder=folder files='Sketch_data_1.png,Sketch_data_2.png,Sketch_Method_1.png,Sketch_Result_1.png' label='ImageNet-Sketch' %}

{% if lang == 'ko' %}
## 쓰레기 객체 탐지

1024 × 1024 이미지에서 쓰레기 10종을 탐지했습니다. 물체의 크기와 위치, 클래스 분포를 살펴보고 YOLOv11, Cascade R-CNN, DINO의 예측 상자를 결합했습니다. 공개 평가 0.6714, 비공개 평가 0.6558을 기록했습니다.
{% else %}
## Waste detection

We identified ten categories of waste in 1024 × 1024 images. After examining box sizes, positions and class distributions, we combined boxes from YOLOv11, Cascade R-CNN and DINO. Our scores were 0.6714 on the public test set and 0.6558 on the private set.
{% endif %}

[GitHub](https://github.com/2JAE22/objectdetection-cv-02) · [{{ t.report }}](/images/projects/Naver_boostcamp/TrashDetection_WrapupReport.pdf)

![{{ page.title }}](/images/projects/Naver_boostcamp/Trash_overview_1.png)

{% include gallery.html folder=folder files='Trash_result_1.png,Trash_result_2.png,Trash_result_3.png,Trash_result_4.png' label='YOLO · DINO' %}

{% if lang == 'ko' %}
## 다국어 영수증 OCR

일본어, 중국어, 태국어, 베트남어 영수증의 방향과 라벨 오류를 고치고 Streamlit으로 데이터 분포를 비교했습니다. ICDAR와 CORD를 더하고 원근 변환과 노이즈를 시험했습니다. 단일 모델의 최고 F1은 0.7366이었고 예측을 투표로 결합하자 공개 0.8100, 비공개 0.8078을 기록했습니다.
{% else %}
## Multilingual receipt OCR

I corrected orientation and label errors in Japanese, Chinese, Thai and Vietnamese receipts and built a Streamlit dashboard for inspecting the data. We added ICDAR and CORD samples, then tested perspective and noise augmentation. Hard voting improved F1 from a best single-model score of 0.7366 to 0.8100 public and 0.8078 private.
{% endif %}

[GitHub](https://github.com/2JAE22/datacentric-cv-02) · [{{ t.report }}](/images/projects/Naver_boostcamp/DataCentricOCR_WrapupReport.pdf)

{% include gallery.html folder=folder files='DataCentric_Example1.jpg,DataCentric_Example2.jpg' label='OCR' %}

{% if lang == 'ko' %}
## 손뼈 영상 분할

손 X선 이미지에서 뼈의 영역을 찾는 과제였습니다. 전처리 과정을 정리하고 CNN과 Transformer 인코더를 비교했습니다. 실험에서 U-Net이 안정적이었고 고해상도 입력, 어텐션 디코더와 소프트 앙상블을 함께 적용해 Dice 0.9751을 얻었습니다.
{% else %}
## Hand bone segmentation

I refactored preprocessing and compared CNN and Transformer encoders for segmenting bones in hand X-rays. U-Net was stable in our tests. Combining high-resolution inputs, attention in the decoder and a soft ensemble yielded a Dice score of 0.9751.
{% endif %}

[GitHub](https://github.com/2JAE22/semanticsegmentation-cv-16-lv3) · [{{ t.report }}](/images/projects/Naver_boostcamp/HandBone_Image%20Segmentation_WrapupReport.pdf) · [{{ t.demo }} (GIF, 52 MB)](/images/projects/Naver_boostcamp/Handbone_Example.gif)

![Dice](/images/projects/Naver_boostcamp/HandBone_Result_1.png)

{% include gallery.html folder=folder files='Commemorative_Photos1.jpg,Commemorative_Photos2.jpg' label='Boostcamp AI Tech' %}
