---
title: "RAG"
aliases: ["RAG", "검색 증강 생성", "Retrieval-Augmented Generation", "리트리버", "Retriever", "Top-k 검색", "코사인 유사도", "Cosine Similarity", "문장 임베딩", "Sentence Embedding", "Sentence-BERT", "의미 검색", "Semantic Search"]
분야: ["자연어처리", "딥러닝"]
부제:
선수: ["[[GPT]]", "[[BERT]]", "[[단어 임베딩]]", "[[전이 학습]]"]
created:
draft: true
---

%%
뼈대만 만든 글. 내용을 다 채우면 draft: true 줄을 지우고 created 를 적는다.
과목: TA · DL
출처:
- TA: TA/강의자료/[Week 13]_-_TA_-_Transfer_Learning_for_TA_-_revised.pdf p.43 (RAG 흐름) · p.44 (코사인 유사도 손계산) · p.45 (RAG 대 파인튜닝 · 손익분기)
- TA: TA/강의자료/Week_13_-_Transfer_Learning_-_Handout.pdf p.5~6 (5절 RAG or fine-tuning? · 손계산) · p.7 연습 5 · p.8 답 5
- TA: TA/강의자료/[Week 03] - TA - Text_Representation.pdf p.18 (TF-IDF 벡터 + 코사인 유사도 = 검색의 기초, 희소 표현의 한계)
- TA: TA/NOTE/Final Exam.md 11절 (RAG 정의 · 범위 밖 표시) · 「사전학습 모델과 전이 학습 (Week 12 ~ 13)」 절 4번 (가중치에 갇힌 지식을 보완)
- TA: _전사/TA/TA-13주차-1.md 02:10:09 ('I skipped the RAG ... the final exam will be until LoRa')
- DL: 9강_트랜스포머2.pdf p.19-20, 52-53, 56, 61-63
- DL: 13강_언어비전모델과월드모델.pdf p.14, 39
%%

## RAG 가 필요한 까닭 (가중치에 갇힌 지식과 환각)

## RAG 한 바퀴 (질문 · 검색기 · Top-k 문단 · LLM)

## 문장 임베딩 ([CLS] 벡터 · 평균 풀링 · Sentence-BERT)

## 문서를 청크로 나눠 벡터로 저장하기 (청크 · 임베딩 · 벡터 저장소)

## 코사인 유사도로 Top-k 고르기 (q = [3, 4] 와 문서 셋 손계산)

## 검색 품질이 답의 한계 (희소 검색 · 밀집 검색 · 하이브리드)

## RAG 와 파인튜닝 (지식은 컨텍스트에, 행동은 가중치에)

## 비용 손익분기점 손계산 (N* = F / c)
