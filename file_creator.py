#!/usr/bin/env python3
"""
file_creator.py

Creates the complete folder structure and all required empty files for the
click-the-moving-chappal project as defined in the layout.
"""

from pathlib import Path


def create_structure() -> None:
    """Create all directories and empty files for the project."""
    base = Path("click-the-moving-chappal")

    # Directories to create
    directories = [
        base / "css",
        base / "js",
        base / "assets",
        base / "assets" / "images",
        base / "assets" / "textures",
        base / "assets" / "fonts",
        base / "data",
    ]

    # Files to create (empty)
    files = [
        base / "index.html",
        # CSS
        base / "css" / "main.css",
        base / "css" / "chappal.css",
        base / "css" / "ui.css",
        base / "css" / "animations.css",
        # JS
        base / "js" / "main.js",
        base / "js" / "state.js",
        base / "js" / "gameLoop.js",
        base / "js" / "chappal.js",
        base / "js" / "ghostManager.js",
        base / "js" / "trapManager.js",
        base / "js" / "flashbangManager.js",
        base / "js" / "replaySystem.js",
        base / "js" / "tauntSystem.js",
        base / "js" / "audioManager.js",
        base / "js" / "utils.js",
        # Assets - image placeholders
        base / "assets" / "images" / "chappal.png",        # placeholder
        base / "assets" / "images" / "ghost.png",          # extra, can be used
        # Textures
        base / "assets" / "textures" / "hostel-floor.jpg", # optional
        # Data
        base / "data" / "taunts.json",
        base / "data" / "roasts.json",
        base / "data" / "config.json",
        # Root
        base / "README.md",
    ]

    # Create directories (with parents, ignore if already exist)
    for directory in directories:
        directory.mkdir(parents=True, exist_ok=True)
        print(f"Created directory: {directory}")

    # Create empty files (ignore if already exist)
    for file_path in files:
        file_path.touch(exist_ok=True)
        print(f"Created empty file: {file_path}")


if __name__ == "__main__":
    create_structure()