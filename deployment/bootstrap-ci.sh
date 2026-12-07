#!/bin/sh
set -eu
if [ "$(id -u)" -ne 0 ] || [ "$#" -ne 1 ]; then
    echo 'Usage: run as root with the path to the CI public SSH key.' >&2
    exit 1
fi
script_directory=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
if ! id bakur-deploy > /dev/null 2>&1; then
    useradd --create-home --shell /bin/sh --user-group bakur-deploy
fi
install -d -m 755 /usr/local/libexec
install -m 755 "$script_directory/receive-release.sh" /usr/local/libexec/bakur-receive-release
install -d -o bakur-deploy -g bakur-deploy -m 755 /srv/bakur.dev/releases
install -d -o bakur-deploy -g bakur-deploy -m 700 /srv/bakur.dev/incoming
chown bakur-deploy:bakur-deploy /srv/bakur.dev
chown root:root /home/bakur-deploy
chmod 755 /home/bakur-deploy
install -d -o root -g root -m 755 /home/bakur-deploy/.ssh
public_key=$(cat "$1")
case "$public_key" in
    'ssh-ed25519 '*) ;;
    *) echo 'Expected an Ed25519 public key.' >&2; exit 1 ;;
esac
printf 'restrict,command="/usr/local/libexec/bakur-receive-release" %s\n' "$public_key" > /home/bakur-deploy/.ssh/authorized_keys
chown root:root /home/bakur-deploy/.ssh/authorized_keys
chmod 644 /home/bakur-deploy/.ssh/authorized_keys
