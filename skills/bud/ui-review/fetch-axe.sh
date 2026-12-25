#!/usr/bin/env bash
# Downloads the pinned axe-core build to a temp directory, checks its hash, and
# prints the path of axe.min.js. Nothing is installed into the project.
# To upgrade: change VERSION, run this once, and replace SHA384 with the hash
# it reports after checking the release notes.
set -euo pipefail

VERSION=4.14.1
SHA384=xt1SFg49QaDwsyt0Xfs2XAyBtYPClXl3X2q5OOLeGAUmq9jZTYIMdztpF99WdhiH

dir=$(mktemp -d "${TMPDIR:-/tmp}/axe-core.XXXXXX")
cd "$dir"
tarball=$(npm pack "axe-core@$VERSION" --silent)
tar -xzf "$tarball" package/axe.min.js

actual=$(openssl dgst -sha384 -binary package/axe.min.js | openssl base64 -A)
if [ "$actual" != "$SHA384" ]; then
  echo "axe-core $VERSION hash mismatch: got $actual" >&2
  exit 1
fi
echo "$dir/package/axe.min.js"
