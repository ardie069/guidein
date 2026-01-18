#!/usr/bin/env bash
set -euo pipefail

# Installer for systemd auto-heal on Ubuntu/Debian
# - Copies service and timer into /etc/systemd/system
# - Replaces EXEC_PATH_PLACEHOLDER with the current repo path
# - Enables and starts the timer

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SYSTEMD_DIR="/etc/systemd/system"
SERVICE_NAME="perjalanan-heal.service"
TIMER_NAME="perjalanan-heal.timer"

if [[ $EUID -ne 0 ]]; then
  echo "Please run as root (use sudo)."
  exit 1
fi

echo "Installing systemd unit and timer..."
cp -v "$REPO_DIR/systemd/$SERVICE_NAME" "$SYSTEMD_DIR/$SERVICE_NAME"
cp -v "$REPO_DIR/systemd/$TIMER_NAME" "$SYSTEMD_DIR/$TIMER_NAME"

# Replace placeholder path with actual repo path
sed -i "s|EXEC_PATH_PLACEHOLDER|$REPO_DIR|g" "$SYSTEMD_DIR/$SERVICE_NAME"

# Reload systemd and enable timer
systemctl daemon-reload
systemctl enable --now "$TIMER_NAME"

# Show status
systemctl status "$TIMER_NAME" --no-pager || true
systemctl list-timers | grep -E "perjalanan-heal|NEXT|LEFT|PASSED" || true

echo "Done. Auto-heal timer installed and started."
