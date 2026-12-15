---
title: "임베딩 층과 어휘집"
permalink: embedding-layer
aliases: ["임베딩 층과 어휘집", "임베딩 층", "Embedding Layer", "nn.Embedding", "조회 테이블", "Lookup Table", "어휘집", "Vocabulary", "미등록어", "특수 토큰", "Special Tokens"]
분야: ["자연어처리", "딥러닝"]
부제:
선수: ["[[단어 임베딩]]", "[[텍스트 전처리]]"]
created:
draft: true
---

## 텍스트에서 텐서까지 네 단계 (토큰화 → 정수 인덱스 → 벡터화 → 패딩)

## 어휘집과 정수 인코딩 (빈도 상위 N 개만 남기기)

## 특수 토큰 (PAD · UNK · SOS · EOS)과 미등록어 처리

## 임베딩 층: V × d 조회 테이블이고 역전파로 함께 학습되는 가중치

## 사전학습 임베딩 불러오기 (고정해서 쓰기 · 함께 미세조정)

## 패딩과 패딩 마스크
