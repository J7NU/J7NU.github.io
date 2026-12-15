---
title: "합성곱의 변형"
aliases: ["합성곱의 변형", "1×1 합성곱", "1x1 합성곱", "1x1 Convolution", "Pointwise Convolution", "깊이별 분리 합성곱", "Depthwise Separable Convolution", "그룹 합성곱", "Grouped Convolution", "팽창 합성곱", "Dilated Convolution", "Atrous Convolution", "전치 합성곱", "Transposed Convolution", "1D 합성곱", "3D 합성곱"]
분야: ["딥러닝"]
부제:
선수: ["[[합성곱 신경망]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 4강_CNN기초.pdf p.15, 51, 53
- DL: 5강_CNN심화와응용.pdf p.8, 19, 46
- DL: 10강_생성모델기초.pdf p.45
%%

## 1×1 합성곱: 공간은 그대로 두고 채널만 섞는 값싼 채널 믹서 (병목 구조)

## 깊이별 분리 합성곱 (Depthwise Separable, MobileNet)

## 그룹 합성곱 (채널을 나눠 병렬로 처리)

## 팽창 합성곱 (Dilated · Atrous: 커널에 간격을 두어 수용 영역만 키운다)

## 전치 합성곱: 학습으로 해상도를 키우는 업샘플링

## 1D · 2D · 3D 합성곱 (격자 위의 지역 패턴이면 CNN)
