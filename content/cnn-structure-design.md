---
title: "합성곱 신경망의 구조 설계"
aliases: ["합성곱 신경망의 구조 설계", "CNN 구조 설계", "특징 추출부와 분류부", "다채널 합성곱", "Multi-channel Convolution", "전역 평균 풀링", "Global Average Pooling", "GAP", "im2col"]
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
- DL: 4강_CNN기초.pdf p.37-42, 45-52
%%

## 특징 추출부와 분류부 (Conv-ReLU-Pool 블록을 쌓고 Flatten → FC 로 끝낸다)

## 다채널 합성곱 (입력 채널 = 커널 깊이, 출력 채널 = 커널 개수, 가중치 텐서 모양)

## 채널과 해상도의 맞교환 (해상도는 줄이고 채널은 늘린다, 채널 수 관례)

## 작은 커널을 깊게 쌓기 (3×3 두 개 = 5×5 수용 영역, VGG 의 교훈)

## 파라미터가 몰리는 곳과 전역 평균 풀링 (flatten → FC 전환부)

## 합성곱을 행렬곱으로 보기 (im2col 과 GPU)
