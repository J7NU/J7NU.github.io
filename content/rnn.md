---
title: "순환 신경망"
aliases: ["순환 신경망", "RNN", "Recurrent Neural Network", "BPTT"]
분야: ["딥러닝", "자연어처리"]
부제:
선수: ["[[오차 역전파]]", "[[다층 퍼셉트론]]", "[[언어 모델]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: TA · DL
출처:
- TA: TA 기말 요약.md ③ W10 · ④ 공식 · ⑤ Sheet 10
- TA: 강의자료 Week_10_-_TA_-_Deep_Learning_in_TA.pdf p.4-31
- TA: TA_Summary_Weeks_2-13 p.10
- DL: 6강_순환신경망1.pdf p.4-41 (제목만)
- DL: 기말/DL 기말 요약.md §7강 장기의존성 · 양방향 · 다층
- DL: DL/NOTE/DL 기말 정리.md §1, §4
- DL (추가 절): 6강_순환신경망1.pdf p.57-60
%%

## 왜 RNN 인가 (가변 길이와 순서)

## 은닉 상태 갱신식과 가중치 공유

## 파라미터 수 세기

## 입출력 다섯 꼴 (one-to-one · one-to-many · many-to-one · many-to-many · 정렬된 many-to-many)

## 시간축 펼치기와 BPTT (truncated 포함)

## 장기 의존성

## 양방향 RNN 과 다층 RNN

## RNN 언어 모델 (softmax 손실 · 온도)

## 슬라이딩 윈도우로 시계열을 지도학습 문제로 바꾸기
