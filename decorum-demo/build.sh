#!/usr/bin/env bash
# Rebuilds the Decorum demo from the real Dayshift source.
#
#   ./build.sh /path/to/dayshift-website [branch]     (branch defaults to origin/main)
#
# It only reads the Dayshift repo. It copies the committed code on that branch,
# lays the demo files in ./overlay on top, and writes the result to ../portfolio/demo.
set -euo pipefail
SRC=${1:?path to dayshift-website}; REF=${2:-origin/main}
HERE=$(cd "$(dirname "$0")" && pwd); OUT="$HERE/../portfolio/demo"; W=$(mktemp -d); trap 'rm -rf "$W"' EXIT

git -C "$SRC" archive "$REF" | tar -x -C "$W"
# Only what a client can see is kept. Internal docs, pricing notes and logs never reach the demo.
mv "$W/contracts" "$W/private"; mkdir "$W/contracts"
for f in service_agreement.md client_dashboard_guide.html invoice_template_{deposit,final_payment,recurring,installment}.html; do
  # Drop the tax ID line and swap real payment and phone details for made-up ones.
  sed -E -e '/^[[:space:]*]*EIN:/d' \
    -e 's/bmullecker@gmail\.com/pay@example.com/g' -e 's/\$dayshiftagency/$yourstudio/g' \
    -e 's/\(?570\)?[-. ]*573[-. ]*6459/(717) 555-0100/g' "$W/private/$f" > "$W/contracts/$f"
done
rm -rf "$W/private"
grep -rlE '573-6459|5736459' "$W/src" "$W/functions" | xargs -r sed -i -E -e 's/\(570\) 573-6459/(717) 555-0100/g' -e 's/(570-)?573-6459/717-555-0100/g' -e 's/5705736459/7175550100/g'
cp -r "$HERE/overlay/." "$W/"
cat $(ls "$W"/migrations/0*.sql | sort) > "$W/src/demo/schema.sql"

cd "$W"; npm ci --no-audit --no-fund >/dev/null 2>&1 || npm i --no-audit --no-fund >/dev/null
npm i --no-audit --no-fund sql.js@1.13.0 >/dev/null
npx vite build

# Stop if anything private slipped in.
if grep -rnoE '[^0-9][0-9]{2}-[0-9]{7}[^0-9]|bmullecker@gmail|dayshiftagency|573-6459|gemini_week_playbook|client_screening_checklist' dist | cut -c1-200 | grep .; then
  echo 'Private text found, so nothing was changed.' >&2; exit 1
fi
rm -rf "$OUT"; cp -r dist "$OUT"
echo "Demo rebuilt from $(git -C "$SRC" log -1 --format='%h, %s' "$REF")"
