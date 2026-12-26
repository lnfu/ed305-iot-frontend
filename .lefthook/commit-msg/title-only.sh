#!/bin/sh
types='feat|fix|chore|docs|refactor|test|ci|build|perf|style|revert'
message=$(grep -v '^#' "$1" | sed '/^[[:space:]]*$/d')

if [ "$(printf '%s\n' "$message" | wc -l)" -ne 1 ] ||
  ! printf '%s\n' "$message" | grep -qE "^($types)(\([a-z0-9-]+\))?!?: .+"; then
  echo 'Use one line only: "<type>: <title>"' >&2
  exit 1
fi
