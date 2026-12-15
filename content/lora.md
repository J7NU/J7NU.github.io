---
title: "LoRA와 QLoRA"
aliases: ["LoRA와 QLoRA", "LoRA", "로라", "QLoRA", "큐로라", "PEFT", "Parameter-Efficient Fine-Tuning", "양자화", "Quantization", "저랭크 분해"]
분야: ["딥러닝", "자연어처리"]
부제:
선수: ["[[전이 학습]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: TA
출처:
- TA: TA 기말 요약.md ③ W13 (PEFT, LoRA, QLoRA) · ⑤ Check-Up 13-C
- TA: TA 치트 시트.md 뒷면 ④
- TA: TA 기말 최종 정리본.md 2-16
- TA: Final Exam.md 11절 (12-09 보탬)
- TA: 강의자료 [Week 13] p.33-40
%%

## PEFT 가 필요한 까닭 (전체 파인튜닝의 메모리 부담)

## LoRA (저랭크 행렬 B · A 로 ΔW 학습)

## 학습 파라미터 수 (2dr 대 d²)

## 초기화와 합치기 (A 랜덤 · B = 0 · W + BA)

## 양자화 (W_q = round(W/S), 역양자화와 반올림 오차)

## QLoRA (4-bit NF4 · 이중 양자화 · 페이지드 옵티마이저)
