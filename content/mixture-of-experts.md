---
title: "전문가 혼합"
aliases: ["전문가 혼합", "Mixture of Experts", "MoE", "라우터", "Router", "게이팅 네트워크", "Gating Network", "희소 전문가 모델", "Sparse MoE"]
분야: ["딥러닝", "자연어처리"]
부제:
선수: ["[[트랜스포머]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: DL
출처:
- DL: 9강_트랜스포머2.pdf p.44-46
- DL: DL/NOTE/DL 기말 정리.md §12 MoE 와 MoA 구분 (L529)
%%

## 파라미터는 크게, 계산은 적게 (희소 연산의 아이디어)

## 트랜스포머의 FFN 층을 여러 전문가 네트워크로 쪼개기

## 라우터와 top-k 선택 (예: 8개 중 2개)

## 부하 균형 (load balancing)

## 메모리와 추론 비용 (조밀 모델과 비교)

## MoE 와 Mixture of Agents 의 구분 (모델 안 대 모델 밖)
