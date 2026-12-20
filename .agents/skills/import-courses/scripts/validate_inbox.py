#!/usr/bin/env python3
"""
Guitar Trainer 課程交接目錄（course-inbox/ready/）快速驗證腳本。
僅使用 Python 標準函式庫，供匯入前檢查 JSON 結構、拍號、琴格與重複 ID。
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

SUPPORTED_TIME_SIGNATURES = {"2/2", "2/4", "3/4", "4/4", "3/8", "6/8", "9/8", "12/8"}
SUPPORTED_TPQ = {4, 12}
MAX_FRET = 22


def find_project_root(start: Path) -> Path:
    """從目前路徑往上尋找包含 COURSE_CONVERTER.md 的專案根目錄。"""
    for candidate in [start, *start.parents]:
        if (candidate / "COURSE_CONVERTER.md").exists():
            return candidate
    return Path.cwd()


def load_imported_ids(ag_imported_path: Path) -> set[str]:
    """讀取 ag-imported.json 中已匯入的課程 ID。"""
    if not ag_imported_path.exists():
        return set()
    data = json.loads(ag_imported_path.read_text(encoding="utf-8"))
    return {item["id"] for item in data.get("imported", []) if isinstance(item, dict) and "id" in item}


def load_classical_ids(classical_js_path: Path) -> set[str]:
    """從 courses-classical.js 快速擷取頂層課程鍵名。"""
    if not classical_js_path.exists():
        return set()
    text = classical_js_path.read_text(encoding="utf-8")
    return set(re.findall(r'^  "([^"]+)": \{', text, flags=re.MULTILINE))


def extract_courses(payload: object) -> list[dict]:
    """相容單一課程物件、{ courses: [...] } 或 { courses: { id: {...} } } 批次格式。"""
    if isinstance(payload, list):
        return [c for c in payload if isinstance(c, dict)]
    if isinstance(payload, dict):
        courses = payload.get("courses")
        if isinstance(courses, list):
            return [c for c in courses if isinstance(c, dict)]
        if isinstance(courses, dict):
            return [c for c in courses.values() if isinstance(c, dict)]
        if "id" in payload:
            return [payload]
    return []


def validate_course(course: dict, existing_ids: set[str]) -> list[str]:
    """檢查單一課程欄位與基本邊界，回傳錯誤訊息清單。"""
    errors: list[str] = []
    cid = course.get("id", "<missing-id>")

    for field in ("id", "book", "title", "events"):
        if field not in course:
            errors.append(f"[{cid}] 缺少必填欄位：{field}")

    if cid in existing_ids:
        errors.append(f"[{cid}] 課程 ID 已存在於正式庫或 ag-imported.json")

    ts = course.get("timeSignature", "4/4")
    if ts not in SUPPORTED_TIME_SIGNATURES:
        errors.append(f"[{cid}] 不支援的拍號：{ts}")

    tpq = course.get("ticksPerQuarter", 4)
    if tpq not in SUPPORTED_TPQ:
        errors.append(f"[{cid}] 不支援的 ticksPerQuarter：{tpq}")

    events = course.get("events", [])
    if not isinstance(events, list) or len(events) == 0:
        errors.append(f"[{cid}] events 必須為非空陣列")
        return errors

    for idx, ev in enumerate(events):
        if not isinstance(ev, dict):
            errors.append(f"[{cid}] events[{idx}] 格式錯誤")
            continue
        fret = ev.get("fret")
        if isinstance(fret, int) and not (0 <= fret <= MAX_FRET):
            errors.append(f"[{cid}] events[{idx}] fret={fret} 超出 0–{MAX_FRET} 範圍")
        voice = ev.get("voice")
        if voice is not None and voice not in (1, 2, 3, 4):
            errors.append(f"[{cid}] events[{idx}] voice={voice} 超出 1–4 範圍")
        arp = ev.get("arpeggio")
        if arp is not None:
            if not isinstance(arp, dict):
                errors.append(f"[{cid}] events[{idx}] arpeggio 必須為物件")
            else:
                direction = arp.get("direction", "up")
                if direction not in ("up", "down"):
                    errors.append(f"[{cid}] events[{idx}] arpeggio.direction 不合法：{direction}")
                if "arrow" in arp and not isinstance(arp["arrow"], bool):
                    errors.append(f"[{cid}] events[{idx}] arpeggio.arrow 必須為布林值")
                if "groupId" in arp and (not isinstance(arp["groupId"], str) or not arp["groupId"].strip()):
                    errors.append(f"[{cid}] events[{idx}] arpeggio.groupId 必須為非空字串")

    return errors


def main() -> int:
    root = find_project_root(Path(__file__).resolve())
    ready_dir = root / "course-inbox" / "ready"
    ag_imported_path = root / "course-inbox" / "ag-imported.json"
    classical_js_path = root / "courses-classical.js"

    if not ready_dir.exists():
        print(f"找不到目錄：{ready_dir}")
        return 1

    json_files = sorted(ready_dir.glob("*.json"))
    if not json_files:
        print("course-inbox/ready/ 目前沒有待匯入的 JSON 檔案。")
        return 0

    existing_ids = load_imported_ids(ag_imported_path) | load_classical_ids(classical_js_path)
    total_courses = 0
    all_errors: list[str] = []

    for jf in json_files:
        try:
            payload = json.loads(jf.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            all_errors.append(f"{jf.name}: JSON 解析失敗 ({exc})")
            continue

        courses = extract_courses(payload)
        if not courses:
            all_errors.append(f"{jf.name}: 未偵測到有效課程物件")
            continue

        print(f"檢查 {jf.name}（共 {len(courses)} 課）...")
        seen_in_batch: set[str] = set()
        for course in courses:
            total_courses += 1
            errs = validate_course(course, existing_ids | seen_in_batch)
            all_errors.extend(f"{jf.name} -> {e}" for e in errs)
            if "id" in course:
                seen_in_batch.add(course["id"])

    if all_errors:
        print("\n❌ 驗證發現以下問題：")
        for err in all_errors:
            print(f"  - {err}")
        return 1

    print(f"\n✅ 驗證通過！共 {len(json_files)} 個檔案、{total_courses} 課可準備匯入。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
