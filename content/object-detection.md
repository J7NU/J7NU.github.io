---
title: "객체 탐지"
aliases: ["객체 탐지", "Object Detection", "물체 탐지", "경계 상자", "Bounding Box", "IoU", "Intersection over Union", "mAP", "mean Average Precision", "R-CNN", "Faster R-CNN", "YOLO", "SSD", "비최대 억제", "NMS", "Non-Max Suppression", "앵커", "Anchor", "DETR"]
분야: ["딥러닝"]
부제:
선수: ["[[합성곱 신경망]]", "[[혼동 행렬과 분류 평가 지표]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 5강_CNN심화와응용.pdf p.32-41 (p.34 mAP 슬라이드는 이미지라 글 미추출)
- DL: 1강_딥러닝개관과개발환경.pdf p.36
%%

## 분류에서 탐지로 (종류 + 위치)와 탐지가 어려운 이유 (객체 수 · 크기 · 겹침)

## 탐지의 출력: 경계 상자 · 클래스 · 신뢰도

## IoU 와 mAP (성능 지표)

## 2단계 탐지기: R-CNN → Fast R-CNN → Faster R-CNN (RPN)

## 1단계 탐지기: YOLO · SSD (한 번의 forward 로 실시간 탐지)

## 앵커와 비최대 억제 (NMS)

## DETR: 트랜스포머로 하는 탐지와 탐지기 고르기 (속도 대 정확도)
