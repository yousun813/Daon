# DB 스키마

PRD 8장 데이터 모델을 Supabase(PostgreSQL)로 옮긴 스키마 설명입니다. 실제 정의는 `supabase/migrations/`가 원본입니다.

## 규칙

- 앱 도메인 타입(`types/domain.ts`)은 camelCase, DB 컬럼은 snake_case입니다. 변환은 `lib/data/` 안에서만 합니다.
- 모든 테이블: `id uuid primary key default gen_random_uuid()`, `created_at`/`updated_at timestamptz not null default now()`와 갱신 트리거.
- enum 값은 `lib/enums.ts`와 같은 값으로 `text` + `check` 제약을 둡니다.
- 이미지 컬럼에는 Storage 공개 버킷의 상대 경로만 저장합니다.
- 테이블 이름은 `site_content`, `category`, `work`, `process_step`, `faq`, `inquiry`입니다.

## 필드 대응표 (PRD 8장 = 도메인 타입 = 컬럼)

`id`, `createdAt`(`created_at`), `updatedAt`(`updated_at`)는 모든 테이블에 공통이라 생략합니다.

### site_content (`SiteContent`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| key | key | text not null unique |
| page | page | text not null, check (`home`/`about`/`works`/`process`/`faq`/`contact`/`footer`/`privacy`), check (`key` 접두사 = `page`) |
| value | value | text not null |

### category (`Category`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| slug | slug | text not null unique |
| name | name | text not null |
| description | description | text not null |
| size | size | text not null |
| material | material | text not null |
| minQuantity | min_quantity | text not null |
| imageUrl | image_url | text null |
| isPublished | is_published | boolean not null default false |
| sortOrder | sort_order | integer not null default 0 |

### work (`Work`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| slug | slug | text not null, unique (`category_id`, `slug`) |
| categoryId | category_id | uuid not null references `category(id)` |
| title | title | text not null |
| description | description | text not null |
| images | images | text[] not null default '{}' |
| material | material | text not null |
| size | size | text not null |
| productionPeriod | production_period | text not null |
| audience | audience | text not null, check (`b2c`/`b2b`/`both`) |
| isFeatured | is_featured | boolean not null default false |
| isPublished | is_published | boolean not null default false |
| sortOrder | sort_order | integer not null default 0 |

### process_step (`ProcessStep`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| sortOrder | sort_order | integer not null |
| title | title | text not null |
| description | description | text not null |
| preparation | preparation | text not null |
| duration | duration | text not null |

### faq (`Faq`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| sortOrder | sort_order | integer not null |
| question | question | text not null |
| answer | answer | text not null |

### inquiry (`Inquiry`)

| 도메인 필드 | 컬럼 | 타입 / 제약 |
| --- | --- | --- |
| customerType | customer_type | text not null, check (`personal`/`business`) |
| name | name | text not null |
| phone | phone | text null, check (`phone`, `email` 중 하나는 필수) |
| email | email | text null |
| companyName | company_name | text null (기업 문의는 필수, 앱에서 검증) |
| department | department | text null |
| categoryId | category_id | uuid null references `category(id)` on delete set null |
| desiredSize | desired_size | text null |
| quantity | quantity | text null |
| budget | budget | text null |
| purpose | purpose | text null, check (`promo`/`exhibition`/`goods`/`etc`) |
| inquiryType | inquiry_type | text not null, check (`custom_order`/`quote`/`consult`/`etc`) |
| message | message | text not null |
| desiredDate | desired_date | date null |
| workId | work_id | uuid null references `work(id)` **on delete set null** |
| workTitleSnapshot | work_title_snapshot | text null |
| privacyConsentAt | privacy_consent_at | timestamptz not null |
| ipHash | ip_hash | text null (보관기간 경과 후 삭제), index (`ip_hash`, `created_at`) |
| clientToken | client_token | uuid not null **unique** |
| emailStatus | email_status | text not null default 'pending', check (`pending`/`sent`/`failed`) |
| emailError | email_error | text null |
| status | status | text not null default 'new', check (`new`/`in_progress`/`done`) |
| adminMemo | admin_memo | text null |

## 8장에서 확정한 세부 사항

- `budget`은 8장에 `string / number`로 적혀 있으나, 문의 폼에서 한 줄 자유 입력을 받으므로 `text`로 정합니다.
- `quantity`는 8장의 숫자와 달리 "예: 1개, 100개" 같은 자유 입력이라 `text`로 정합니다.
- 연락처와 이메일은 폼에서 한 칸으로 받으므로 `phone`, `email`은 각각 null을 허용합니다.
- `department`(부서·직함), `category_id`(제작 분야), `desired_size`(희망 크기)는 Task 007 폼에 맞춰 추가했습니다.
- 참고 사진은 아직 저장하지 않으므로 컬럼이 없습니다.
- `category` 삭제 시 소속 작품 처리 방식은 8장에 없습니다. 기본값(삭제 거부)으로 두고 Task 017에서 결정합니다.

## RLS

정책은 PRD 7-2를 따르며 `supabase/migrations/`에 있습니다. 아래 "접근 권한"을 참고합니다.

## 생성 타입과 도메인 타입 비교

`types/database.ts`는 `npx supabase gen types typescript --local --schema public`으로 생성합니다(직접 고치지 않습니다). 스키마를 바꾸면 다시 생성합니다.

이미지 컬럼(`category.image_url`, `work.images`)은 공개 버킷 `images` 안의 상대 경로이며, `lib/data/image.ts`의 `getImageUrl()`이 공개 URL로 바꿉니다.

모든 테이블에서 컬럼 이름은 snake_case이고, `createdAt`/`updatedAt`은 양쪽 모두 `string`입니다. null 허용 여부는 도메인 타입과 같습니다. 아래는 `lib/data/`에서 변환할 때(Task 010, 012) 좁혀야 하는 차이입니다.

| 테이블 | 생성 타입 | 도메인 타입 | 비고 |
| --- | --- | --- | --- |
| `site_content` | `key: string`, `page: string` | `` `${ContentPage}.${string}` ``, `ContentPage` | check 제약은 타입에 반영되지 않음 |
| `category` | 차이 없음 | - | `image_url`은 양쪽 모두 `string \| null` |
| `work` | `audience: string` | `Audience` | `images`는 양쪽 모두 `string[]` |
| `process_step` | 차이 없음 | - | |
| `faq` | 차이 없음 | - | |
| `inquiry` | `customer_type`, `purpose`, `inquiry_type`, `email_status`, `status`가 `string` | `CustomerType`, `Purpose`, `InquiryType`, `EmailStatus`, `InquiryStatus` | `desired_date`는 `YYYY-MM-DD`, `privacy_consent_at`은 ISO 8601 문자열 |

## 접근 권한

| 테이블 | 공개 키(`anon`) | 서버 비밀 키(`service_role`) |
| --- | --- | --- |
| `site_content`, `process_step`, `faq` | 조회 | 전체 |
| `category` | 노출(`is_published`) 행 조회 | 전체 |
| `work` | 작품과 소속 카테고리가 모두 노출인 행 조회 | 전체 |
| `inquiry` | 권한 없음 | 전체 |

관리자(`authenticated`) 권한과 정책은 Task 015에서 추가합니다.
