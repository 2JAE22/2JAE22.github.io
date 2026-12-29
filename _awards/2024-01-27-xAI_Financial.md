---
title: "Korea National Open University Data Analysis Competition"
title_ko: "한국방송통신대학교 데이터 분석 경진대회"
description: "I built a tool to show how each feature contributed to a loan approval prediction."
description_ko: "대출 승인 예측에 각 변수가 얼마나 영향을 미쳤는지 보여 주는 분석 도구를 만들었습니다."
prize: "Excellence Award"
prize_ko: "우수상"
layout: award
start_date: 2023-12-20
end_date: 2024-01-27
featured_image: "/images/awards/2024-01-27-xAI_Financial/xAI.png"
published: true
---
## 🏆 Excellence Award(2nd)
### 2024 Korea National Open University Data Analysis Competition

<br/>

## 📌 Problem Statement
Traditional credit loan screening models often achieve reasonable predictive performance,but they suffer from a critical limitation: **lack of interpretability**.  
In real-world financial decision-making, a model must not only predict approval or rejection, but also **clearly explain *why* such a decision was made** in order to ensure trust, fairness, and regulatory compliance.

This project addresses the question:  
<div style="background-color: #f8f9fa; border-left: 5px solid #007bff; padding: 15px; border-radius: 4px;">
  <strong>Which factors does an AI model actually consider important when evaluating credit loan applications?</strong><br>
</div>


<br/>

## 💡 Proposed Solution
<div style="
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
  margin: 24px 0;
">

  <!-- Left image -->
  <div style="text-align: center;">
    <div style="
      height: 260px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      background: #fff;
    ">
      <img src="/images/awards/2024-01-27-xAI_Financial/xAI.png"
           alt="Global SHAP Analysis"
           style="
             width: 100%;
             height: 100%;
             object-fit: contain;
           ">
    </div>
    <p style="
      margin-top: 8px;
      font-size: 0.9rem;
      color: #555;
    ">
      Global SHAP feature importance for credit loan screening.
    </p>
  </div>

  <!-- Right image -->
  <div style="text-align: center;">
    <div style="
      height: 260px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      background: #fff;
    ">
      <img src="/images/awards/2024-01-27-xAI_Financial/xAI2.png"
           alt="Local SHAP Explanation"
           style="
             width: 100%;
             height: 100%;
             object-fit: contain;
           ">
    </div>
    <p style="
      margin-top: 8px;
      font-size: 0.9rem;
      color: #555;
    ">
      Local SHAP explanation for an individual loan rejection case.
    </p>
  </div>

</div>


We propose an **Explainable AI (xAI)-driven loan screening framework** that combines:
- A high-performance machine learning model for credit approval prediction, and
- Post-hoc explainability techniques to interpret and validate the model’s decisions.

By integrating **SHAP (SHapley Additive exPlanations)** [1] into the pipeline, the system provides both **global feature importance** and **individual-level decision explanations**, enabling transparent and reliable credit screening .
The formal SHAP equation is as follows:


{% include shap.html %}

Here, N is the set of all M features. S is a subset that excludes feature i. The formula compares the model output with and without feature i to calculate its contribution, φᵢ.

This formula defines a fair way to **distribute the model output among features**
by averaging each feature’s marginal contribution over all possible feature subsets.

Using SHAP, we can quantitatively explain how much each variable contributes to a
specific prediction.




<br/>

## 🛠️ Technical Overview
- **Dataset**:  
  - 600 samples × 19 financial and demographic features  
  - Features include age, income, credit history, employment status, loan amount, and loan term
- **Model**:  
  - XGBoost classifier for loan approval prediction
- **Explainability**:  
  - SHAP used instead of simple feature importance to capture non-linear feature interactions
  - Global SHAP analysis to identify dominant decision factors
  - Local SHAP analysis to explain individual rejection/approval cases
- **Model Refinement**:  
  - Identified low-impact features via SHAP
  - Removed the bottom 6 least-informative features
- **Deployment**:  
  - Implemented a FastAPI-based inference server
  - Supports new applicant data input and returns:
    - Approval/rejection decision
    - Visual explanation of contributing factors

<br/>

## 🎬 Results and Achievements
<div style="display:flex; justify-content:center; margin:16px 0;">
  <video controls preload="metadata"
         src="/images/awards/2024-01-27-xAI_Financial/xAI2.mp4"
         poster="/images/awards/2024-01-27-xAI_Financial/xAI.png"
         style="width:80%; max-width:900px; border:1px solid #ddd; border-radius:10px;">
  </video>
</div>

- **Model Performance Improvement**:
  - Accuracy before feature removal: **82.11%**
  - Accuracy after SHAP-based feature pruning: **84.55%**
  - **2.44 percentage points higher accuracy**
- **Interpretability Gains**:
  - Clearly identified key drivers of loan decisions (e.g., age, credit history, income stability)
  - Enabled case-level explanations for rejected applicants
- **Practical Impact**:
  - Demonstrated that xAI can be used to design **efficient, transparent, and trustworthy loan screening systems**
  - Showed the feasibility of reducing feature complexity while improving performance
- **Outcome**:
  - Submitted as a financial data analysis competition project
  - Successfully implemented an end-to-end explainable loan screening pipeline


## Commemorative Photo
![Commemorative Photo](/images/awards/2024-01-27-xAI_Financial/xAI3_photo.png)
<br>


---

## 📚 References
[1] S. Lundberg and S.-I. Lee,  
*A Unified Approach to Interpreting Model Predictions*,  
arXiv:1705.07874, 2017.  
https://arxiv.org/abs/1705.07874
