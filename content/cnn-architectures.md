---
title: "CNN 아키텍처 계보"
aliases: ["CNN 아키텍처 계보", "대표 CNN 아키텍처", "LeNet", "LeNet-5", "AlexNet", "알렉스넷", "VGG", "GoogLeNet", "Inception", "인셉션", "ImageNet", "ILSVRC", "DenseNet", "ResNeXt", "EfficientNet", "MobileNet"]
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
- DL: 5강_CNN심화와응용.pdf p.4-12, 20
- DL: 4강_CNN기초.pdf p.16, 41, 43, 50
- DL: 1강_딥러닝개관과개발환경.pdf p.19-20
%%

## ImageNet(ILSVRC) 과 아키텍처의 진화 (깊어질수록 오류율이 줄었다)

## LeNet-5 (1998): Conv → Pool → FC 의 기본 골격

## AlexNet (2012): ReLU · 드롭아웃 · GPU

## VGG

## GoogLeNet / Inception: 여러 크기 필터를 병렬로 쓰고 1×1 로 채널을 줄인다

## ResNet 이후의 확장 (DenseNet · ResNeXt · EfficientNet · MobileNet)

## 상황별로 아키텍처 고르기 (기준선 · 높은 정확도 · 모바일과 실시간)
