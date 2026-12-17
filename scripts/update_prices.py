#!/usr/bin/env python3
"""Keep prices.js (IOCL PP 1350YG, Haridwar, Rs per MT) up to date.

Reads the IOCL price-list PDFs that Plastemart publishes, takes the Haridwar
column of the 1350YG row, and appends any price list newer than the last entry
in prices.js. Run by GitHub Actions; nothing here needs a password.

Safety checks (a value is only recorded if all pass):
  * the number lies between 1,00,000 and 2,50,000
  * it differs from the previous entry by 15% or less
  * the same parser reproduces what is already recorded for dates we already
    have (a layout change makes the run fail instead of writing a wrong price)
"""
import datetime as dt
import io
import re
import sys
from urllib.parse import urljoin

import pdfplumber
import requests

PAGE = "https://www.plastemart.com/polymer-pricelist/pp-iocl/4/33"
PRICES_JS = "prices.js"
LOOKBACK_DAYS = 14
MIN_PRICE, MAX_PRICE, MAX_JUMP = 100000, 250000, 0.15
HEADERS = {
    "User-Agent": ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                   "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"),
    "Accept": "text/html,application/pdf,*/*",
}
HEADER_TEXT = (
    "/* IOCL PP 1350YG at Haridwar, basic price in Rs per MT, GST extra.\n"
    "   One line per price list, oldest first: [\"year-month-day\", price],\n"
    "   To update a hosted copy of the site, replace only this file. */\n"
)
DATE_RE = re.compile(r"\b(\d{2})-(\d{2})-(\d{4})\b")
NUM_RE = re.compile(r"^\d{1,3}(?:,\d{3})*(?:\.\d+)?$|^\d+(?:\.\d+)?$")


def log(*a):
    print(*a, flush=True)


# ---------------------------------------------------------------- prices.js
def read_series(path=PRICES_JS):
    text = open(path, encoding="utf-8").read()
    rows = re.findall(r'\[\s*"(\d{4}-\d{2}-\d{2})"\s*,\s*(\d+)\s*\]', text)
    series = [(d, int(p)) for d, p in rows]
    if not series:
        raise SystemExit("prices.js has no rows; refusing to continue")
    if series != sorted(series, key=lambda r: r[0]):
        raise SystemExit("prices.js is not in date order; refusing to continue")
    return series


def write_series(series, path=PRICES_JS):
    body = "".join('["%s",%d],\n' % (d, p) for d, p in series)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(HEADER_TEXT + "var PP = [\n" + body + "];\n")


# --------------------------------------------------------------- PDF parsing
def page_lines(page):
    words = page.extract_words(x_tolerance=2, y_tolerance=2)
    words.sort(key=lambda w: (w["top"], w["x0"]))
    lines = []
    for w in words:
        if lines and abs(lines[-1]["top"] - w["top"]) <= 3:
            lines[-1]["words"].append(w)
        else:
            lines.append({"top": w["top"], "words": [w]})
    for ln in lines:
        ln["words"].sort(key=lambda w: w["x0"])
        ln["text"] = " ".join(w["text"] for w in ln["words"])
    return lines


def number(text):
    t = text.strip()
    if not NUM_RE.match(t):
        return None
    return float(t.replace(",", ""))


def xc(w):
    return (w["x0"] + w["x1"]) / 2.0


def parse_pdf(data):
    """Return {iso_date: price} for every Haridwar / 1350YG pair found."""
    found = {}
    with pdfplumber.open(io.BytesIO(data)) as pdf:
        for page in pdf.pages:
            lines = page_lines(page)
            for i, ln in enumerate(lines):
                hw = [w for w in ln["words"] if re.fullmatch(r"haridwar", w["text"], re.I)]
                if not hw:
                    continue
                hw = hw[0]
                # grade row: first 1350YG line below the Haridwar header
                row = None
                for j in range(i + 1, min(i + 60, len(lines))):
                    if re.search(r"\b1350\s?YG\b", lines[j]["text"], re.I):
                        row = lines[j]
                        break
                if row is None:
                    continue
                nums = [(xc(w), number(w["text"])) for w in row["words"]]
                nums = [(x, v) for x, v in nums if v is not None and v >= 10000]
                if not nums:
                    continue
                price = min(nums, key=lambda n: abs(n[0] - xc(hw)))[1]
                # cross-check: if Haridwar is the first city on its header line,
                # its figure must be the first figure on the grade row
                first_on_line = min(ln["words"], key=lambda w: w["x0"])
                if first_on_line is hw and abs(nums[0][1] - price) > 0.5:
                    raise ValueError("column check failed: nearest=%s first=%s"
                                     % (price, nums[0][1]))
                # effective date: nearest date line above the header
                date = None
                for k in range(i, -1, -1):
                    m = DATE_RE.search(lines[k]["text"])
                    if m:
                        d, mo, y = m.groups()
                        date = "%s-%s-%s" % (y, mo, d)
                        break
                if date is None:
                    raise ValueError("no date printed above the Haridwar header")
                dt.date.fromisoformat(date)  # validates
                if date in found and abs(found[date] - price) > 0.5:
                    raise ValueError("two different Haridwar figures for %s" % date)
                found[date] = price
    return {d: int(round(p)) for d, p in found.items()}


# ----------------------------------------------------------------- the page
def candidate_pdfs(html):
    out = {}
    for href in re.findall(r'href=["\']([^"\']+\.pdf)["\']', html, re.I):
        if "IOCL" not in href.upper() or "/pricelist/" not in href.lower():
            continue
        url = urljoin(PAGE, href.replace(" ", "%20"))
        m = DATE_RE.search(url)
        if not m:
            continue
        d, mo, y = m.groups()
        try:
            out[url] = dt.date(int(y), int(mo), int(d))
        except ValueError:
            continue
    return out


def main():
    series = read_series()
    known = dict(series)
    last_date = dt.date.fromisoformat(series[-1][0])
    log("Last recorded: %s = %d" % (series[-1][0], series[-1][1]))

    r = requests.get(PAGE, headers=HEADERS, timeout=60)
    r.raise_for_status()
    cands = candidate_pdfs(r.text)
    log("IOCL PDFs linked on the page: %d" % len(cands))
    if not cands:
        raise SystemExit("No IOCL price-list PDFs found on the page; layout changed?")

    cutoff = last_date - dt.timedelta(days=LOOKBACK_DAYS)
    todo = sorted((d, u) for u, d in cands.items() if d >= cutoff)
    results, errors, fresh_errors = {}, [], []
    for d, url in todo:
        try:
            pr = requests.get(url, headers=HEADERS, timeout=90)
            pr.raise_for_status()
            if not pr.content.startswith(b"%PDF"):
                raise ValueError("not a PDF")
            got = parse_pdf(pr.content)
            if not got:
                raise ValueError("no Haridwar / 1350YG figure found")
            log("  %s -> %s" % (url.rsplit("/", 1)[-1], got))
            for k, v in got.items():
                if k in results and results[k] != v:
                    raise ValueError("conflicting figures for %s" % k)
                results[k] = v
        except Exception as e:  # keep going so one bad file does not hide the rest
            errors.append("%s: %s" % (url, e))
            if d > last_date:  # a failure on a list newer than our last entry must be seen
                fresh_errors.append("%s: %s" % (url, e))
            log("  FAILED %s: %s" % (url, e))

    # consistency: dates we already hold must come out the same
    for k, v in results.items():
        if k in known and known[k] != v:
            log("PARSER CHECK FAILED: %s recorded %d but the PDF now gives %d" % (k, known[k], v))
            return 1
    checked = [k for k in results if k in known]
    log("Parser matched %d already-recorded date(s): %s" % (len(checked), checked))

    new = sorted((k, v) for k, v in results.items() if k > series[-1][0] and k not in known)
    if not new:
        log("No new IOCL price list since %s; price stays %d." % series[-1][0:2])
        return 1 if (fresh_errors or (errors and not checked)) else 0

    accepted, rejected, prev = [], [], series[-1][1]
    for k, v in new:
        if not (MIN_PRICE <= v <= MAX_PRICE):
            rejected.append("%s: %d outside %d-%d" % (k, v, MIN_PRICE, MAX_PRICE))
            break
        if abs(v - prev) / float(prev) > MAX_JUMP:
            rejected.append("%s: %d differs from %d by more than %d%%" % (k, v, prev, MAX_JUMP * 100))
            break
        accepted.append((k, v))
        prev = v
    if accepted:
        write_series(series + accepted)
        for k, v in accepted:
            log("RECORDED %s = %d" % (k, v))
    for e in rejected + fresh_errors:
        log("NOT RECORDED / ERROR: " + e)
    return 1 if (rejected or fresh_errors) else 0


if __name__ == "__main__":
    sys.exit(main())
