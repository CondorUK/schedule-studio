"""Repository privacy and public-release hygiene tests."""

from __future__ import annotations

import os
import re
import subprocess
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]

FORBIDDEN_TRACKED_EXACT = {"GEMINI.md"}
FORBIDDEN_TRACKED_PREFIXES = ("docs/superpowers/", ".agents/")

SKIP_SCAN_PATHS = {
    "tests/test_repo_hygiene.py",
    "custom_components/schedule_studio/frontend/schedule-studio-card.js",
    "frontend/package-lock.json",
}
BINARY_EXTENSIONS = {".png", ".jpg", ".jpeg", ".gif", ".ico", ".webp", ".woff", ".woff2"}

HYGIENE_RULES: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("local-path", re.compile(r"(?<![\w])/(?:home|Users|mnt)/[A-Za-z0-9._-]+")),
    (
        "private-ip",
        re.compile(
            r"(?<![\d.])(?:192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
            r"|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(?![\d.])"
        ),
    ),
    (
        "personal-email",
        re.compile(
            r"\b[\w.+-]+@(?:gmail|outlook|hotmail|yahoo|icloud)\.com\b",
            re.IGNORECASE,
        ),
    ),
    (
        "internal-workflow-jargon",
        re.compile(
            r"\b(?:ponytail|superpowers)\b|conversation://|For agentic workers",
            re.IGNORECASE,
        ),
    ),
)


def _tracked_files() -> list[str]:
    """Return paths tracked by git relative to the repository root."""
    result = subprocess.run(
        ["git", "ls-files", "-z"],
        cwd=REPO_ROOT,
        check=True,
        capture_output=True,
        text=True,
    )
    return [path for path in result.stdout.split("\0") if path]


def find_hygiene_violations(rel_path: str, content: str) -> list[str]:
    """Scan file text for personal system paths, private IPs, emails, or internal jargon."""
    violations: list[str] = []
    for lineno, line in enumerate(content.splitlines(), start=1):
        for rule_name, pattern in HYGIENE_RULES:
            for match in pattern.finditer(line):
                violations.append(f"{rel_path}:{lineno}: {rule_name} ({match.group(0)})")
    return violations


def test_forbidden_tracked_paths() -> None:
    """Ensure local agent configuration and scratch directories are never tracked."""
    forbidden = [
        path
        for path in _tracked_files()
        if path in FORBIDDEN_TRACKED_EXACT
        or any(path.startswith(prefix) for prefix in FORBIDDEN_TRACKED_PREFIXES)
    ]
    assert forbidden == [], f"Forbidden tracked paths found: {forbidden}"


def test_tracked_files_contain_no_pii_or_internal_jargon() -> None:
    """Ensure tracked text files contain no local paths, private IPs, personal emails, or internal jargon."""
    violations: list[str] = []
    for rel_path in _tracked_files():
        if rel_path in SKIP_SCAN_PATHS:
            continue
        file_path = REPO_ROOT / rel_path
        if file_path.suffix.lower() in BINARY_EXTENSIONS or not file_path.is_file():
            continue
        content = file_path.read_text(encoding="utf-8", errors="ignore")
        violations.extend(find_hygiene_violations(rel_path, content))

    assert violations == [], "Repository hygiene violations:\n" + "\n".join(violations)


def test_hygiene_scanner_catches_synthetic_violations_and_allows_safe_strings() -> None:
    """Verify the scanner catches every forbidden pattern and ignores safe text."""
    bad_sample = "\n".join(
        [
            "path=/home/alice/dev",
            "mount=/mnt/homeassistant/config",
            "host=192.168.1.42",
            "contact=user@gmail.com",
            "see conversation://1234 and ponytail notes",
        ]
    )
    hits = find_hygiene_violations("sample.txt", bad_sample)
    assert len(hits) == 6

    safe_sample = "\n".join(
        [
            '"node": "^8.16.0 || ^10.6.0 || >=11.0.0"',
            "CondorUK <84040932+CondorUK@users.noreply.github.com>",
            "http://localhost:8124",
            "TZ=${TZ:-UTC}",
        ]
    )
    assert find_hygiene_violations("safe.txt", safe_sample) == []


def test_deploy_script_requires_target_and_blocks_ha_root(tmp_path: Path) -> None:
    """Verify deploy_to_ha.sh requires an explicit target and enforces path/canary safety guards."""
    script = REPO_ROOT / "scripts" / "deploy_to_ha.sh"
    base_env = {k: v for k, v in os.environ.items() if k != "SCHEDULE_STUDIO_HA_TARGET"}

    # Missing argument and unset env var must fail cleanly with usage instructions
    no_target = subprocess.run(
        ["bash", str(script)],
        cwd=REPO_ROOT,
        env=base_env,
        capture_output=True,
        text=True,
        check=False,
    )
    assert no_target.returncode != 0
    assert "Usage:" in no_target.stderr

    # Path not ending in /custom_components/schedule_studio must be rejected
    bad_suffix = subprocess.run(
        ["bash", str(script), str(tmp_path)],
        cwd=REPO_ROOT,
        env=base_env,
        capture_output=True,
        text=True,
        check=False,
    )
    assert bad_suffix.returncode != 0

    # Target passed via env var containing an HA config root canary must be rejected
    canary_target = tmp_path / "custom_components" / "schedule_studio"
    canary_target.mkdir(parents=True)
    (canary_target / "configuration.yaml").write_text("default_config:\n", encoding="utf-8")

    env_with_canary = {**base_env, "SCHEDULE_STUDIO_HA_TARGET": str(canary_target)}
    canary_run = subprocess.run(
        ["bash", str(script)],
        cwd=REPO_ROOT,
        env=env_with_canary,
        capture_output=True,
        text=True,
        check=False,
    )
    assert canary_run.returncode != 0
    assert "HA config root" in canary_run.stderr
