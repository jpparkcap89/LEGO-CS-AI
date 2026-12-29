/**
 * 레고 CS·AI 탐구실 백엔드 (Google Apps Script)
 * 시트 구성: 명단 / 탐구노트 / 돌아보기 / 스탬프
 * 배포: 웹 앱, 실행 계정=나, 액세스=모든 사용자(익명 포함)
 * 관리자 비밀번호: 프로젝트 설정 > 스크립트 속성 ADMIN_PW 에 저장 (코드에 쓰지 않음)
 * 학생 비밀번호: 스크립트 속성 CLASS_CODE 에 저장 (코드에 쓰지 않음). 바꾸면 이전 입장은 모두 풀림
 */
const SHEETS = {
  roster: '명단',
  notes: '탐구노트',
  reviews: '돌아보기',
  stamps: '스탬프',
};
const HEADERS = {
  '명단': ['학년', '반', '번호', '이름', '모둠'],
  '탐구노트': ['시각', '학년', '반', '모둠', '차시', '질문', '예측', '탐구결과', '설명', '저장키'],
  '돌아보기': ['시각', '학년', '반', '번호', '이름', '모둠', '차시', '내말로설명', '조건을바꾸면', '다음에하고싶은것', '저장키'],
  '스탬프': ['시각', '학년', '반', '번호', '이름', '차시', '종류'],
};

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(HEADERS[name]);
    sh.setFrozenRows(1);
  }
  return sh;
}

let CB_='';
function json_(obj) {
  const text=JSON.stringify(obj);
  if(CB_)return ContentService.createTextOutput(CB_+'('+text+')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON);
}

function rows_(name) {
  const values = sheet_(name).getDataRange().getValues();
  if (values.length < 2) return [];
  const head = values[0];
  return values.slice(1).filter(r => r.join('') !== '').map(r => {
    const o = {};
    head.forEach((h, i) => { o[h] = r[i]; });
    return o;
  });
}

const GUIDE_FOLDER = '1fC5YxK16aAZi2ya8zPDIhUoy36iWMza8';

/** 학생 비밀번호로 만든 입장 토큰. 비밀번호가 없으면 빈 문자열(모두 잠금) */
function classToken_() {
  const props = PropertiesService.getScriptProperties();
  const code = String(props.getProperty('CLASS_CODE') || '').trim();
  if (!code) return '';
  let secret = props.getProperty('TOKEN_SECRET');
  if (!secret) {
    secret = Utilities.getUuid() + Utilities.getUuid();
    props.setProperty('TOKEN_SECRET', secret);
  }
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(code, secret)).replace(/=+$/, '');
}
function allowed_(token) {
  const t = classToken_();
  return !!t && token === t;
}

/** 한 장짜리 설명서 그림(예: 5-2-full.png)이 있는 차시 목록. 5분 동안 기억 */
function fullGuides_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('fullGuides');
  if (hit) return JSON.parse(hit);
  const list = [];
  try {
    const files = DriveApp.getFolderById(GUIDE_FOLDER).getFiles();
    while (files.hasNext()) {
      const m = files.next().getName().match(/^([56]-[1-4])-full\.png$/);
      if (m && list.indexOf(m[1]) < 0) list.push(m[1]);
    }
    cache.put('fullGuides', JSON.stringify(list), 300);
  } catch (err) {}
  return list;
}

/** 학생 비밀번호 확인. 마구 넣어 보는 것을 막으려고 틀린 횟수를 셈 */
function login_(password) {
  const token = classToken_();
  if (!token) return { ok: false, error: 'notset' };
  const cache = CacheService.getScriptCache();
  const recent = Number(cache.get('loginFail10m') || 0), long = Number(cache.get('loginFail6h') || 0);
  if (recent >= 60 || long >= 200) return { ok: false, error: 'wait' };
  const code = String(PropertiesService.getScriptProperties().getProperty('CLASS_CODE')).trim();
  if (String(password || '').trim() !== code) {
    cache.put('loginFail10m', String(recent + 1), 600);
    cache.put('loginFail6h', String(long + 1), 21600);
    return { ok: false, error: 'wrong' };
  }
  return { ok: true, token: token, full: fullGuides_() };
}

function doGet(e) {
  CB_=(e.parameter.callback||'').replace(/[^A-Za-z0-9_]/g,'');
  const action = (e.parameter.action || '');
  try {
    if (action === 'gate') return json_({ ok: true });
    if (!allowed_(e.parameter.t)) return json_({ ok: false, error: 'login' });
    if (action === 'img') {
      const f = e.parameter.f || '';
      if (!/^[56]-[1-4]-(page-[1-3]|full)\.png$/.test(f)) {
        return json_({ ok: false, error: 'invalid filename' });
      }
      const folder = DriveApp.getFolderById(GUIDE_FOLDER);
      const files = folder.getFilesByName(f);
      if (!files.hasNext()) return json_({ ok: false, error: 'image not found' });
      const bytes = files.next().getBlob().getBytes();
      return json_({ ok: true, data: 'data:image/png;base64,' + Utilities.base64Encode(bytes) });
    }
    if (action === 'roster') {
      // 명단: 학년/반으로 거른 이름 목록만 반환
      const g = e.parameter.grade, c = e.parameter.cls;
      const list = rows_(SHEETS.roster)
        .filter(r => String(r['학년']) === String(g) && String(r['반']) === String(c))
        .map(r => ({ no: r['번호'], name: r['이름'], team: r['모둠'] }));
      return json_({ ok: true, roster: list });
    }
    if (action === 'gallery') {
      const g = e.parameter.grade, c = e.parameter.cls;
      const list = rows_(SHEETS.notes)
        .filter(r => String(r['학년']) === String(g) && String(r['반']) === String(c))
        .map(r => ({ team: r['모둠'], lesson: r['차시'], q: r['질문'], pred: r['예측'], res: r['탐구결과'], exp: r['설명'] }));
      return json_({ ok: true, notes: list });
    }
    return json_({ ok: false, error: 'unknown action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  // 비밀번호 확인은 잠금 없이 처리(한 반이 동시에 입장해도 기다리지 않게)
  try {
    const first = JSON.parse(e.postData.contents || '{}');
    if (first.action === 'login') return json_(login_(first.password));
    if (first.action !== 'admin' && !allowed_(first.t)) return json_({ ok: false, error: 'login' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action;

    if (action === 'admin') {
      const pw = PropertiesService.getScriptProperties().getProperty('ADMIN_PW');
      if (!pw || body.password !== pw) return json_({ ok: false, error: '비밀번호를 확인해 주세요' });
      const g = body.grade, c = body.cls;
      const inClass = r => String(r['학년']) === String(g) && String(r['반']) === String(c);
      return json_({
        ok: true,
        roster: rows_(SHEETS.roster).filter(inClass),
        notes: rows_(SHEETS.notes).filter(inClass),
        reviews: rows_(SHEETS.reviews).filter(inClass),
        stamps: rows_(SHEETS.stamps).filter(inClass),
      });
    }

    if (action === 'saveNote' || action === 'saveReview') {
      const name = action === 'saveNote' ? SHEETS.notes : SHEETS.reviews;
      const sh = sheet_(name);
      // 중복 저장 방지: 같은 저장키가 있으면 건너뜀
      const existing = rows_(name).some(r => r['저장키'] === body.key);
      if (!existing) {
        if (action === 'saveNote') {
          sh.appendRow([new Date(), body.grade, body.cls, body.team, body.lesson,
            body.q || '', body.pred || '', body.res || '', body.exp || '', body.key || '']);
        } else {
          sh.appendRow([new Date(), body.grade, body.cls, body.no, body.name, body.team, body.lesson,
            body.one || '', body.whatif || '', body.next || '', body.key || '']);
        }
      }
      return json_({ ok: true, duplicated: existing });
    }

    if (action === 'stamp') {
      const sh = sheet_(SHEETS.stamps);
      const exists = rows_(SHEETS.stamps).some(r =>
        String(r['학년']) === String(body.grade) && String(r['반']) === String(body.cls) &&
        String(r['번호']) === String(body.no) && String(r['차시']) === String(body.lesson) &&
        r['종류'] === (body.kind || '개인'));
      if (!exists) {
        sh.appendRow([new Date(), body.grade, body.cls, body.no, body.name, body.lesson, body.kind || '개인']);
      }
      return json_({ ok: true, duplicated: exists });
    }

    return json_({ ok: false, error: 'unknown action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** 처음 한 번 실행: 시트 4개와 머리글을 만듭니다. */
function setup() {
  Object.keys(HEADERS).forEach(sheet_);
}

function formatSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const widths = {
    '명단': [70, 70, 70, 130, 70],
    '탐구노트': [150, 70, 70, 70, 70, 320, 320, 360, 320, 180],
    '돌아보기': [150, 70, 70, 70, 130, 70, 70, 360, 320, 320, 180],
    '스탬프': [150, 70, 70, 70, 130, 70, 110]
  };
  Object.keys(widths).forEach(name => {
    const sh = ss.getSheetByName(name);
    if (!sh) return;
    const cols = widths[name].length;
    widths[name].forEach((w, i) => sh.setColumnWidth(i + 1, w));
    const head = sh.getRange(1, 1, 1, cols);
    head.setBackground('#3B63F6').setFontColor('#FFFFFF').setFontWeight('bold')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.setRowHeight(1, 32);
    sh.setFrozenRows(1);
    const rows = Math.max(sh.getMaxRows(), 200);
    sh.getRange(2, 1, rows - 1, cols)
      .setVerticalAlignment('middle').setWrap(true);
    sh.getRange(1, 1, rows, cols)
      .setBorder(true, true, true, true, true, true, '#D9E2F3', SpreadsheetApp.BorderStyle.SOLID);
    // 짧은 값 열은 가운데 정렬
    sh.getRange(2, 1, rows - 1, cols).setHorizontalAlignment('left');
    [2,3,4,5,6,7].forEach(c => { if (c <= cols) sh.getRange(2, c, rows - 1, 1).setHorizontalAlignment('center'); });
  });
}

function authorizeDrive() {
  DriveApp.getFolderById(GUIDE_FOLDER).getName();
}
