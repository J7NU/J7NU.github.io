---
title: "LoRA와 QLoRA"
permalink: lora
aliases: ["LoRA와 QLoRA", "LoRA", "로라", "QLoRA", "큐로라", "PEFT", "Parameter-Efficient Fine-Tuning", "양자화", "Quantization", "저랭크 분해"]
분야: ["딥러닝", "자연어처리"]
부제:
선수: ["[[전이 학습]]"]
created:
draft: true
---

## PEFT 가 필요한 까닭 (전체 파인튜닝의 메모리 부담)

## LoRA (저랭크 행렬 B · A 로 ΔW 학습)

## 학습 파라미터 수 (2dr 대 d²)

## 초기화와 합치기 (A 랜덤 · B = 0 · W + BA)

## 양자화 (W_q = round(W/S), 역양자화와 반올림 오차)

## QLoRA (4-bit NF4 · 이중 양자화 · 페이지드 옵티마이저)
