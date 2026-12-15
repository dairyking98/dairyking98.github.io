#!/bin/bash
# Build the site into _site with the same Ruby as the deploy workflow, in a throwaway container.
cd "$(dirname "$0")" && mkdir -p ~/.cache/jekyll-bundle
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e BUNDLE_PATH=/bundle -e JEKYLL_ENV=production \
  -v "$PWD":/site -v ~/.cache/jekyll-bundle:/bundle -w /site ruby:3.3.5 \
  sh -c 'bundle install --quiet && bundle exec jekyll build'
# Preview only: serve the tool sites' previews under the same addresses as on the live site.
for d in Digitype Type-Elements typewriters-patents; do [ -d ~/projects/personal/subsites-preview/$d ] && ln -sfn ~/projects/personal/subsites-preview/$d _site/$d; done
