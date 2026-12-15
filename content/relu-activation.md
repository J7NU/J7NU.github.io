---
title: "ReLU 계열 활성화 함수"
aliases: ["ReLU 계열 활성화 함수", "ReLU", "렐루", "Rectified Linear Unit", "Dying ReLU", "LeakyReLU", "Leaky ReLU", "GELU"]
분야: ["딥러닝"]
부제:
선수: ["[[다층 퍼셉트론]]", "[[기울기 소실과 폭발]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 2강_신경망의기초.pdf p.30-39
- DL: 4강_CNN기초.pdf p.38
%%

## ReLU: max(0, z) 의 정의와 장점 (계산이 단순하고 희소하게 켜진다)

## 포화하는 시그모이드 · tanh 와 기울기 1 인 ReLU (시그모이드 기울기 최대 0.25 → 기울기 소실 완화)

## Dying ReLU: 입력이 계속 음수면 뉴런이 죽는다

## LeakyReLU: 음수 구간에 작은 기울기 주기

## GELU: 확률적으로 통과시키는 부드러운 곡선 (BERT · GPT 의 표준)

## 활성화 함수 고르기 (은닉층 기본값 · 출력층은 손실과 짝)
