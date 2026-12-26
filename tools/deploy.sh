#!/bin/bash
# Builds the site and puts it live on the VPS. Run by /usr/local/bin/deploy web, after it has
# fetched main; see docs/deploy.md.
#
# The running site is a copy in releases/, so it keeps working during the build and stays as it is
# when the build fails.
set -euo pipefail
cd "$(dirname "$0")/.."

service=sanderenjoyce-web
health_url=http://127.0.0.1:3000/inloggen
release="releases/$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"

activate() {
	# A new link moved over the old one, so there is always one
	ln -sfn "$(basename "$1")" releases/next
	mv -Tf releases/next releases/current
	sudo systemctl restart "$service"
}

is_up() {
	for _ in $(seq 20); do
		curl -fs -o /dev/null --max-time 5 "$health_url" && return 0
		sleep 1
	done
	return 1
}

npm ci --no-audit --no-fund
npm run build

mkdir -p releases
cp -r .next/standalone "$release"
cp -r .next/static "$release/.next/static"
cp -r public "$release/public"

previous=$(readlink releases/current || true)
activate "$release"

if ! is_up; then
	echo "the new release doesn't answer, see: journalctl -u $service" >&2
	if [ -n "$previous" ]; then
		activate "releases/$previous"
		echo "went back to $previous" >&2
	fi
	rm -rf "$release"
	exit 1
fi

# Keep this release and the previous one
for old in releases/2*; do
	case "$(basename "$old")" in
		"$(basename "$release")" | "$previous") ;;
		*) rm -rf "$old" ;;
	esac
done
