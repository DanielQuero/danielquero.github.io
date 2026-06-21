# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.9.0] - 2026-06-21
### Changed
- Migrated remaining 10 class-based Vue components to modern Vue 3 `<script setup lang="ts">` Composition API.
- Standardized translations with native `useI18n()` hooks and reactive computed properties.
### Removed
- Uninstalled legacy packages: `vue-facing-decorator` and `reflect-metadata`.
