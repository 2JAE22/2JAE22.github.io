---
title: 제5회 대구 빅데이터 분석 경진대회
title_en: 5th Daegu Big Data Analysis Competition
description: 매출 추세에 비해 금융 지원을 받기 어려운 업종을 찾기 위해 카드 매출을 예측했습니다.
description_en: We forecast card sales to identify sectors where access to credit might lag behind business growth.
prize: { ko: 금융 부문 수상, en: Finance division award }
---
{% assign folder = '/images/awards/2023-09-26-DaeguBigDate_financial' %}
{% if page.lang == 'ko' %}
## 업종별로 매출을 예측한 이유

신용점수와 담보만으로 파악하기 어려운 업종의 흐름을 카드 매출로 살펴봤습니다. 2020년 1월부터 2021년 7월까지 KB국민카드 자료를 업종별로 묶고 영업일, 결제 건수, 재방문 건수와 매출의 관계를 확인했습니다.
{% else %}
## Why forecast sales by sector?

We studied card sales for patterns that credit scores and collateral might miss. We grouped KB Kookmin Card data from January 2020 to July 2021 by sector and compared sales with operating days, transaction counts and repeat visits.
{% endif %}

{% include gallery.html folder=folder files='EDA1.png,EDA2.png' label=page.title %}

{% if page.lang == 'ko' %}
## 모델별 예측 오차

이동평균, 지수평활, ARMA, ARIMA, LSTM의 평균절대오차를 비교했습니다. 업종별 시계열이 짧은 이번 데이터에서는 ARIMA가 가장 안정적이었습니다. 예측값과 변동성을 신용 평가에 보조 지표로 활용하는 방안을 제안했습니다.
{% else %}
## Comparing forecast errors

We compared moving averages, exponential smoothing, ARMA, ARIMA and LSTM using mean absolute error. ARIMA was the most consistent on these short sector-level series. We proposed using forecasts and volatility as supplementary signals in credit analysis.
{% endif %}

{% include gallery.html folder=folder files='Result1.png,Result2.png,Result3.png,Result4.png,Result5.png,Result6.png' label=page.title %}
