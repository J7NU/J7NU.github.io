---
title: "데이터 증강"
aliases: ["데이터 증강", "Data Augmentation", "Mixup", "CutMix", "Cutout", "RandAugment", "AutoAugment"]
분야: ["딥러닝", "머신러닝"]
부제:
선수: ["[[정규화 방법]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 3강_학습최적화규제.pdf p.68
- DL: 4강_CNN기초.pdf p.71-72, 77
- DL: 5강_CNN심화와응용.pdf p.53-54, 59
- DL: 10강_생성모델기초.pdf p.5
%%

## 왜 증강하는가 (데이터로 규제하기, 변형에 흔들리지 않는 특징 배우기)

## 기본 변형 (좌우 반전 · 크롭 · 회전 · 색 변형 · 노이즈)

## 증강은 학습 데이터에만 적용한다 (검증 · 테스트에는 정규화만)

## 혼합과 삭제 계열 (Mixup · CutMix · Cutout)

## 자동 증강 (AutoAugment · RandAugment)

## 생성 모델로 하는 증강 (GAN 으로 희소 클래스 보강)
