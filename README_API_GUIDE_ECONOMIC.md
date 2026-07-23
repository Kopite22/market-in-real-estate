# 경제지표 시계열 차트 API 사용 가이드

## 📊 지원하는 코드

| 이름 | 통계표 코드 | 아이템 코드 | 주기 |
|------|------|------|------|
| GDP | 200Y101 | 10101 | A(연간) |
| ESI | 513Y001 | E2000 | M(월간) |


## 📊 지원하는 데이터 주기

| 주기 | 포맷 | 예시 | 설명 |
|------|------|------|------|
| 연간(Y) | YYYY | `2015`, `2024` | 연도 |
| 반기(S) | YYYYS[1-2] | `2015S1`, `2024S2` | 상반기(S1), 하반기(S2) |
| 분기(Q) | YYYYQ[1-4] | `2015Q1`, `2024Q4` | 1~4분기 |
| 월간(M) | YYYYMM | `201501`, `202412` | 월 |


## 🔍 전체 데이터 조회

**startDate 또는 endDate에 다음 값을 입력하면 전체 데이터를 조회합니다:**
- `null` (파라미터 생략)
- 빈 문자열 (`""`)
- `"0"`, `"00"`, `"0000"`, `"00000000"` 등 0으로만 구성된 문자열

**예시:**
```bash
# 전체 데이터 조회 (startDate = 0)
GET /api/v1/economic/chart?indicator=200Y101&item=10101&startDate=0&endDate=0

# 전체 데이터 조회 (파라미터 생략)
GET /api/v1/economic/chart?indicator=200Y101&item=10101

# 전체 데이터 조회 (빈값)
GET /api/v1/economic/chart?indicator=200Y101&item=10101&startDate=&endDate=
```

---

## API 엔드포인트

### 1. 경제지표 시계열 차트 조회 (GET) - 범용

**URL:** `GET /api/v1/economic/chart`

**Query Parameters:**
- `indicator` (optional, default: "200Y101"): 통계표 코드
- `item` (optional, default: "10101"): 아이템 코드
- `startDate` (required): 시작 시점
- `endDate` (required): 종료 시점
- `apiKey` (optional): API 인증키

**사용 예시:**

```bash
# GDP 연간 데이터 (2015 ~ 2024)
curl -X GET "http://localhost:8080/api/v1/economic/chart?startDate=2015&endDate=2024"

# 경제심리지수 월간 데이터 (202301 ~ 202412)
curl -X GET "http://localhost:8080/api/v1/economic/chart?indicator=512Y001&item=99901&startDate=202301&endDate=202412"


# 전체 데이터 조회 (startDate=0, endDate=0)
curl -X GET "http://localhost:8080/api/v1/economic/chart?indicator=200Y101&item=10101&startDate=0&endDate=0"

# 전체 데이터 조회 (파라미터 생략)
curl -X GET "http://localhost:8080/api/v1/economic/chart?indicator=200Y101&item=10101"

```

**GDP 데이터 조회 응답 예시:**
```json
{
  "success": true,
  "message": "1975년~2024년 GDP 분기 데이터 조회 성공",
  "count": 2,
  "searchParams": {
    "indicator": "200Y101",
    "item": "10101",
    "endDate": "2024",
    "startDate": "1975"
  },
  "param": {
    "statCode": "200Y101",
    "statName": "2.1.1.1. 주요지표(연간지표)",
    "itemCode": "10101",
    "itemName": "국내총생산(명목, 원화표시)",
    "cycle": "A",
    "unitName": "십억원",
    "series": [
      {
        "time": "1975",
        "value": 10709
      },
      {
        "time": "1976",
        "value": 14699.6
      }
    ]
  }
}

```

**ESI 데이터 조회 응답 예시:**
```json

{
  "success": true,
  "message": "2003년 1월~2024년 12월 경제심리지수 월간 데이터 조회 성공",
  "count": 2,
  "searchParams": {
    "indicator": "513Y001",
    "item": "E2000",
    "startMonth": 1,
    "endDate": "202412",
    "startYear": 2003,
    "endMonth": 12,
    "endYear": 2024,
    "startDate": "200301"
  },
  "param": {
    "statCode": "513Y001",
    "statName": "6.3. 경제심리지수",
    "itemCode": "E2000",
    "itemName": "경제심리지수(순환변동치)",
    "cycle": "M",
    "unitName": null,
    "series": [
      {
        "time": "200301",
        "value": 96
      },
      {
        "time": "200302",
        "value": 96
      }
    ]
  }
}
```

---

### 2. 경제지표 시계열 차트 조회 (POST)

**URL:** `POST /api/v1/economic/chart`

**Request Body:**
```json
{
  "indicator": "200Y101",
  "item": "10101",
  "startDate": "2020Q1",
  "endDate": "2024Q4"
}
```


---

### 3. GDP 데이터 간편 조회

**URL:** `GET /api/v1/economic/gdp/chart`

**Query Parameters:**
- `startDate` (required): 시작 연도
- `endDate` (required): 종료 연도
- `indicator` (optional, default: "200Y101"): 통계표 코드
- `item` (optional, default: "10101"): 아이템 코드

**사용 예시:**
```bash
# 2020년~2024년 GDP 데이터
curl -X GET "http://localhost:8080/api/v1/economic/gdp/chart?startDate=2020&endDate=2024"

# 특정 GDP 지표
curl -X GET "http://localhost:8080/api/v1/economic/gdp/chart?startDate=2020&endDate=2024&indicator=200Y102&item=10102"
```
---

### 4. 경제심리지수 데이터 간편 조회

**URL:** `GET /api/v1/economic/sentiment/chart`

**Query Parameters:**
- `startYear` (required): 시작 연도
- `startMonth` (required): 시작 월
- `endYear` (required): 종료 연도
- `endMonth` (required): 종료 월
- `indicator` (required): 통계표 코드
- `item` (required): 아이템 코드

**사용 예시:**
```bash
# 2023년 1월 ~ 2024년 12월 경제심리지수
curl -X GET "http://localhost:8080/api/v1/economic/sentiment/chart?startYear=2003&startMonth=1&endYear=2024&endMonth=12&indicator=513Y001&item=E2000"
```

---