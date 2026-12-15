---
title: "문맥 창과 효율적 어텐션"
aliases: ["문맥 창과 효율적 어텐션", "문맥 창", "Context Window", "컨텍스트 윈도우", "효율적 어텐션", "Efficient Attention", "희소 어텐션", "Sparse Attention", "선형 어텐션", "Linear Attention", "상태 공간 모델", "State Space Model", "SSM", "Mamba", "맘바"]
분야: ["딥러닝", "자연어처리"]
부제:
선수: ["[[어텐션]]", "[[트랜스포머]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 8강_트랜스포머1.pdf p.4-5, 11, 29-30
- DL: 9강_트랜스포머2.pdf p.39, 64
%%

## 어텐션 점수 행렬은 왜 n × n 인가 (연산과 메모리 O(n²·d))

## RNN 과 비교: 병렬성과 O(n²) 비용을 맞바꾼다

## 문맥 창 (Context Window): 수백 토큰에서 수십만 토큰까지

## 효율적 변형: 희소 어텐션 · 선형 어텐션 (Longformer · Performer)

## 상태 공간 모델과 Mamba: 선형 O(n) 대안
