"""Shared pytest fixtures for Schedule Studio tests."""

from __future__ import annotations

import pytest


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Enable loading custom_components/schedule_studio in all tests."""
    return None
