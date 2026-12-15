---
title: "ReLU 계열 활성화 함수"
permalink: relu-activation
aliases: ["ReLU 계열 활성화 함수", "ReLU", "렐루", "Rectified Linear Unit", "Dying ReLU", "LeakyReLU", "Leaky ReLU", "GELU"]
분야: ["딥러닝"]
부제:
선수: ["[[다층 퍼셉트론]]", "[[기울기 소실과 폭발]]"]
created:
draft: true
---

## ReLU: max(0, z) 의 정의와 장점 (계산이 단순하고 희소하게 켜진다)

## 포화하는 시그모이드 · tanh 와 기울기 1 인 ReLU (시그모이드 기울기 최대 0.25 → 기울기 소실 완화)

## Dying ReLU: 입력이 계속 음수면 뉴런이 죽는다

## LeakyReLU: 음수 구간에 작은 기울기 주기

## GELU: 확률적으로 통과시키는 부드러운 곡선 (BERT · GPT 의 표준)

## 활성화 함수 고르기 (은닉층 기본값 · 출력층은 손실과 짝)
