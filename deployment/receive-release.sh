#!/bin/sh
set -efu
umask 022

site_root=/srv/bakur.dev
maximum_archive_bytes=26214400
original_command=${SSH_ORIGINAL_COMMAND:-}
set -- $original_command
if [ "$#" -eq 1 ] && [ "$1" = status ]; then
    readlink -f "$site_root/current"
    exit 0
fi
if [ "$#" -ne 2 ] || [ "$1" != deploy ]; then
    echo 'Only deploy <run>-<attempt>-<commit> and status are allowed.' >&2
    exit 1
fi
release_id=$2
if ! printf '%s\n' "$release_id" | grep -Eq '^[0-9]{1,16}-[0-9]{1,6}-[0-9a-f]{40}$'; then
    echo 'Invalid release identifier.' >&2
    exit 1
fi
commit_sha=${release_id##*-}
release_path=$site_root/releases/$release_id
if [ -e "$release_path" ]; then
    echo 'Release already exists; retry with a new run attempt.' >&2
    exit 1
fi

archive_path=$(mktemp "$site_root/incoming/archive.XXXXXX")
manifest_path=$(mktemp "$site_root/incoming/manifest.XXXXXX")
types_path=$(mktemp "$site_root/incoming/types.XXXXXX")
trap 'rm -f "$archive_path" "$manifest_path" "$types_path"' EXIT HUP INT TERM
head -c $((maximum_archive_bytes + 1)) > "$archive_path"
if [ "$(stat -c %s "$archive_path")" -gt "$maximum_archive_bytes" ]; then
    echo 'Archive exceeds 25 MiB.' >&2
    exit 1
fi
tar -tzf "$archive_path" > "$manifest_path"
if grep -Eq '(^/|(^|/)\.\.(/|$))' "$manifest_path"; then
    echo 'Archive contains an unsafe path.' >&2
    exit 1
fi
tar -tvzf "$archive_path" > "$types_path"
if grep -Ev '^[d-]' "$types_path" > /dev/null; then
    echo 'Only regular files and directories are allowed.' >&2
    exit 1
fi

mkdir "$release_path"
tar --no-same-owner --no-same-permissions -xzf "$archive_path" -C "$release_path"
test -s "$release_path/index.html"
test -s "$release_path/yuri-bakurov-resume.pdf"
test -s "$release_path/resume-preview/page-1.jpg"
test -d "$release_path/assets"
find "$release_path" -type d -exec chmod 755 {} +
find "$release_path" -type f -exec chmod 644 {} +
printf '{"commit":"%s","release":"%s"}\n' "$commit_sha" "$release_id" > "$release_path/release.json"

previous_path=$(readlink -f "$site_root/current")
case "$previous_path" in
    "$site_root"/releases/*) ;;
    *) echo 'Unexpected current release target.' >&2; exit 1 ;;
esac
ln -s "$release_path" "$site_root/.current-$release_id"
mv -Tf "$site_root/.current-$release_id" "$site_root/current"

if health_payload=$(curl --fail --silent --show-error --max-time 15 --retry 3 --retry-all-errors --retry-delay 1 "https://bakur.dev/release.json?release=$release_id") \
    && printf '%s\n' "$health_payload" | grep -F "\"commit\":\"$commit_sha\"" > /dev/null; then
    ln -s "$previous_path" "$site_root/.previous-$release_id"
    mv -Tf "$site_root/.previous-$release_id" "$site_root/previous"
    printf 'Deployed %s to https://bakur.dev\n' "$release_id"
else
    ln -s "$previous_path" "$site_root/.rollback-$release_id"
    mv -Tf "$site_root/.rollback-$release_id" "$site_root/current"
    echo 'Release verification failed; restored previous release.' >&2
    exit 1
fi
