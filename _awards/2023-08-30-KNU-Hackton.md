---
title: 경북대학교 K-디지털 플랫폼 해커톤
title_en: KNU K-Digital Platform Hackathon
description: 수어와 음성으로 주고받는 대화를 글자로 보여 주는 웹 서비스 ‘Hand in Hand’를 만들었습니다.
description_en: We built Hand in Hand, a web prototype that transcribes both signs and speech into text.
prize: { ko: 우수상, en: Excellence Award }
---
{% include locale.html %}
{% assign folder = '/images/awards/2023-08-30-KNU-Hackton' %}
{% if lang == 'ko' %}
## 수어와 음성을 한 화면에

수어를 쓰는 사람과 수어를 모르는 사람이 공공기관 창구에서 마주한다면 어떻게 대화할 수 있을까요? 저희 팀은 한쪽이 수어로 질문하고 다른 쪽은 말로 답할 수 있는 웹 시제품을 만들었습니다.

카메라 영상에서 손과 얼굴의 주요 지점을 추출하고 시간에 따른 움직임을 모델에 입력해 수어를 문장으로 변환했습니다. 반대 방향의 음성은 음성 인식 모델로 받아쓰고 같은 화면에 글자로 표시했습니다.
{% else %}
## Signs and speech on one screen

How could a signing visitor speak with a clerk who does not know sign language? Our team built a web prototype that lets one person ask a question in sign language and the other respond by speaking.

We extracted hand and facial keypoints from video and modeled their motion over time to interpret signs as text. Speech recognition transcribed the reply on the same screen.
{% endif %}

![{{ page.title }}]({{ folder }}/Proportion_about.png)

## {{ t.demo }}

<div class="clips">
  {% for i in (1..2) %}
  <video controls preload="none" playsinline aria-label="{{ t.demo }} {{ i }}" src="{{ folder }}/video{{ i }}.mp4" poster="{{ folder }}/poster{{ i }}.png"></video>
  {% endfor %}
</div>

![{{ page.title }}]({{ folder }}/2023_Hackton_photo.jpg)
