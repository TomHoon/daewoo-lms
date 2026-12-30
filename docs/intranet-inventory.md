# 인트라넷 페이지 조사 및 구현 현황

운영 주소: `http://woorihrd.co.kr/_admin/`  
조사: Playwright 읽기 전용. 실제 사용자 데이터는 저장하지 않았다.

## 조사 범위

- 확인한 메인·메뉴 화면: 42개. 대시보드 1개와 아래 업무 화면 40개, 메일링 화면 1개(빈 화면).
- 조회만으로 안전하다고 확신할 수 없는 관리 경로는 탐색에서 제외: 주소DB업데이트, 음력DB업데이트, 최적화 및 세션삭제, DB백업, PHP정보확인, 언인스톨.
- 상세/수정처럼 내부 링크로 연결되는 화면은 별도 조사와 구현이 필요하다.

## 페이지 목록

| 대분류 | 페이지 | 운영 경로 | 신규 경로 | 유형 | 구현 | 검증 |
|---|---|---|---|---|---|---|
| 메인 | 인트라넷 대시보드 | `/_admin/` | `/intranet` | 대시보드 | 기존 화면 | 경로 확인 |
| 게시판 | 인트라넷 공지사항 | `/_admin/jbbs.php?ej_code=i_notice` | `/intranet/work/board-notice` | board | 기본 구현 | 경로 확인 |
| 게시판 | 인트라넷 자료실 | `/_admin/jbbs.php?ej_code=i_pds` | `/intranet/work/board-files` | board | 기본 구현 | 경로 확인 |
| 환경설정 | 기본설정 | `/_admin/config.php` | `/intranet/work/config` | settings | 기본 구현 | 경로 확인 |
| 환경설정 | 접근권한설정 | `/_admin/config_access.php` | `/intranet/work/config-access` | settings | 기본 구현 | 경로 확인 |
| 환경설정 | 레벨명설정 | `/_admin/config_levelname.php` | `/intranet/work/config-levelname` | settings | 기본 구현 | 경로 확인 |
| 회원관리 | 회원목록 | `/_admin/member.php` | `/intranet/work/member` | profile | 기본 구현 | 경로 확인 |
| 회원관리 | 회원등록 | `/_admin/member_add.php` | `/intranet/work/member-add` | form | 기본 구현 | 경로 확인 |
| 회원관리 | 탈퇴회원목록 | `/_admin/member_quit.php` | `/intranet/work/member-quit` | profile | 기본 구현 | 경로 확인 |
| 회원관리 | 근태관리 | `/_admin/diligence.php` | `/intranet/work/diligence` | activity | 기본 구현 | 경로 확인 |
| 회원관리 | 포인트내역 | `/_admin/member_point.php` | `/intranet/work/member-point` | activity | 기본 구현 | 경로 확인 |
| 회원관리 | 회원생일 | `/_admin/member_birthday.php` | `/intranet/work/member-birthday` | profile | 기본 구현 | 경로 확인 |
| 디자인관리 | 기본설정 | `/_admin/design.php` | `/intranet/work/design` | settings | 기본 구현 | 경로 확인 |
| 디자인관리 | 메뉴설정 | `/_admin/design_menu.php` | `/intranet/work/design-menu` | hierarchy | 기본 구현 | 경로 확인 |
| 디자인관리 | 메뉴등록 | `/_admin/design_menu_add.php` | `/intranet/work/design-menu-add` | form | 기본 구현 | 경로 확인 |
| 디자인관리 | 메뉴정렬 | `/_admin/design_menu_sort.php` | `/intranet/work/design-menu-sort` | sort | 기본 구현 | 경로 확인 |
| 디자인관리 | 운영대장설정 | `/_admin/op_menu.php` | `/intranet/work/op-menu` | hierarchy | 기본 구현 | 경로 확인 |
| 디자인관리 | 운영대장등록 | `/_admin/op_menu_add.php` | `/intranet/work/op-menu-add` | form | 기본 구현 | 경로 확인 |
| 디자인관리 | 운영대장링크등록 | `/_admin/op_link_add.php` | `/intranet/work/op-link-add` | form | 기본 구현 | 경로 확인 |
| 디자인관리 | 운영대장정렬 | `/_admin/op_menu_sort.php` | `/intranet/work/op-menu-sort` | sort | 기본 구현 | 경로 확인 |
| 디자인관리 | 페이지목록 | `/_admin/page.php` | `/intranet/work/page` | list | 기본 구현 | 경로 확인 |
| 디자인관리 | 페이지등록 | `/_admin/page_add.php` | `/intranet/work/page-add` | form | 기본 구현 | 경로 확인 |
| 연혁/시설 | 연혁목록 | `/_admin/history.php` | `/intranet/work/history` | timeline | 기본 구현 | 경로 확인 |
| 연혁/시설 | 연혁등록 | `/_admin/history_add.php` | `/intranet/work/history-add` | form | 기본 구현 | 경로 확인 |
| 연혁/시설 | 시설목록 | `/_admin/facility.php` | `/intranet/work/facility` | gallery | 기본 구현 | 경로 확인 |
| 연혁/시설 | 시설등록 | `/_admin/facility_add.php` | `/intranet/work/facility-add` | form | 기본 구현 | 경로 확인 |
| 게시판관리 | 게시판목록 | `/_admin/jboard.php` | `/intranet/work/jboard` | list | 기본 구현 | 경로 확인 |
| 게시판관리 | 게시판등록 | `/_admin/jboard_add.php` | `/intranet/work/jboard-add` | form | 기본 구현 | 경로 확인 |
| 배너관리 | 배너목록 | `/_admin/banner.php` | `/intranet/work/banner` | gallery | 기본 구현 | 경로 확인 |
| 배너관리 | 배너등록 | `/_admin/banner_add.php` | `/intranet/work/banner-add` | form | 기본 구현 | 경로 확인 |
| 배너관리 | 배너순서변경 | `/_admin/banner_sort.php` | `/intranet/work/banner-sort` | sort | 기본 구현 | 경로 확인 |
| 팝업관리 | 팝업목록 | `/_admin/popup.php` | `/intranet/work/popup` | gallery | 기본 구현 | 경로 확인 |
| 팝업관리 | 팝업등록 | `/_admin/popup_add.php` | `/intranet/work/popup-add` | form | 기본 구현 | 경로 확인 |
| 로그관리 | 전체로그 | `/_admin/jlog.php` | `/intranet/work/jlog` | dashboard | 기본 구현 | 경로 확인 |
| 로그관리 | 연도별 | `/_admin/jlog_year.php` | `/intranet/work/jlog-year` | statistics | 기본 구현 | 경로 확인 |
| 로그관리 | 월별 | `/_admin/jlog_month.php` | `/intranet/work/jlog-month` | statistics | 기본 구현 | 경로 확인 |
| 로그관리 | 일별 | `/_admin/jlog_day.php` | `/intranet/work/jlog-day` | statistics | 기본 구현 | 경로 확인 |
| 로그관리 | 시간대별 | `/_admin/jlog_hour.php` | `/intranet/work/jlog-hour` | statistics | 기본 구현 | 경로 확인 |
| 로그관리 | 상세로그정보 | `/_admin/jlog_referrer.php` | `/intranet/work/jlog-referrer` | statistics | 기본 구현 | 경로 확인 |
| 기타관리 | SMS발송목록 | `/_admin/sms_list.php` | `/intranet/work/sms-list` | 메시지 목록 | Mock 발송 기록 | 경로 확인 |
| 디자인관리 | 웹FTP | `/_admin/webftp.php` | `/intranet/work/webftp` | files | Mock 파일함 | 경로 확인 |

## 구현 구조

- 게시판 2개는 글 목록·상세·작성 화면으로 구성한다. 인트라넷 대시보드의 최근 글은 같은 Mock 데이터를 읽는다.
- 등록 10개는 운영 화면에서 확인한 입력 이름과 라벨을 기준으로 섹션형 폼을 구성한다. 회원·메뉴·페이지·연혁·시설·게시판·배너·팝업 등록 결과는 각 목록에 반영된다.
- 설정 4개는 설정 분류 메뉴와 필드별 입력·토글을 사용한다. 접근권한설정은 메뉴별 허용 스위치를 제공한다.
- 로그 6개는 공통 가상 접속 기록 360건을 조건에 따라 집계한다. 차트와 비율은 같은 집계 결과를 사용한다.
- 나머지 화면은 회원 프로필, 시설·배너 갤러리, 연혁 타임라인, 계층 메뉴, 순서 편집, 대량 데이터 표 등으로 나누었다.
- `src/config/intranetSchema.json`과 `src/config/intranetFields.json`에 확인된 정적 필드명과 표 헤더를 기록했다. 운영 데이터 기반 선택 옵션과 실제 사용자 정보는 복제하지 않았다.

## 검증 및 남은 작업

- Playwright: 신규 경로 40개 × 4개 해상도에서 페이지 가로 넘침 없음, 게시판→대시보드·회원등록→목록·출퇴근→근태 연계 확인, 브라우저 오류 없음. Mock 웹FTP의 폴더 생성·파일 업로드·새로고침 유지도 확인했다.
- 기본 구현은 운영 기능 전체와 동일하지 않다. 내부 상세·수정 링크, 조건부 입력, 운영 권한 규칙, 실제 파일 저장·발송 동작은 추가 확인이 필요하다.
- `member_edit.php?uid=…` 링크를 확인했다. 로컬에서는 회원 상세에서 등록 폼을 수정 모드로 연다.
- 회원메일링(`member_mailling.php`)은 접근 시 제목과 본문이 없는 빈 화면으로 확인되어 구현하지 않았다.
- 주소DB업데이트, 음력DB업데이트, 최적화 및 세션삭제, DB백업, PHP정보확인, 언인스톨은 운영 환경에서 조회만으로 안전하다고 확신할 수 없어 탐색하지 않았다.
