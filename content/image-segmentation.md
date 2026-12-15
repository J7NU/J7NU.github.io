---
title: "영상 분할"
aliases: ["영상 분할", "이미지 분할", "Image Segmentation", "Segmentation", "의미론적 분할", "Semantic Segmentation", "인스턴스 분할", "Instance Segmentation", "파놉틱 분할", "Panoptic Segmentation", "FCN", "완전 합성곱 신경망", "U-Net", "Mask R-CNN", "DeepLab"]
분야: ["딥러닝"]
부제:
선수: ["[[합성곱 신경망]]", "[[객체 탐지]]", "[[합성곱의 변형]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 5강_CNN심화와응용.pdf p.43-49
- DL: 4강_CNN기초.pdf p.36, 53
- DL: 13강_언어비전모델과월드모델.pdf p.16
%%

## 분할이란 (모든 픽셀에 클래스를 붙인다)와 의미론적 · 인스턴스 분할

## FCN: 분류 망의 마지막 FC 를 합성곱으로 바꿔 픽셀별 예측 지도 만들기

## 업샘플링 (줄어든 해상도를 되돌리기)

## U-Net: 인코더 · 디코더와 skip connection

## 인스턴스 분할: Mask R-CNN (탐지 + 마스크 예측)

## 파놉틱 분할 (배경 Stuff 와 사물 Things 를 함께)

## 분할 모델 고르기 (U-Net · DeepLab · Mask R-CNN)
