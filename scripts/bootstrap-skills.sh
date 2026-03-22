#!/bin/bash
set -e

SKILLS_DIR=".opencode/skills"
RECOMMENDED_SKILLS=(
	"obra/superpowers"
	"supercent-io/skills-template"
	"wshobson/agents"
	"anthropics/skills"
	"pbakaus/impeccable"
)

echo "Bootstrapping OpenCode skills..."

mkdir -p "$SKILLS_DIR"

for skill in "${RECOMMENDED_SKILLS[@]}"; do
	repo="${skill%%:*}"
	name=$(basename "$repo")
	target_dir="$SKILLS_DIR/$name"
	
	if [ -d "$target_dir" ]; then
		echo "Skipping $name (already installed)"
		continue
	fi
	
	echo "Installing $skill..."
	git clone "https://github.com/$repo.git" "$target_dir"
done

echo "Done! Restart OpenCode to load the skills."
