# Changelog

# [0.5.0](https://github.com/use-retoo/borda/compare/v0.4.0...v0.5.0) (2026-12-23)

### Bug Fixes

* **overlay:** animate spotlight via viewport rAF and modularize utils ([ec741a1](https://github.com/use-retoo/borda/commit/ec741a18d6f68bd3d90380ed6539cc65f31bd674))
* **scroll:** sync CSS easing curves, seed frame, and group options ([1a10453](https://github.com/use-retoo/borda/commit/1a10453d5a743c0e1477cd32222b5f567518c07f))
* **tooltip:** stabilize off-screen flip, exit state, and layout utils ([5d6cec8](https://github.com/use-retoo/borda/commit/5d6cec8613a11ac53cda299c59dd000d321ed322))
* **tour:** extract transition hook and sync scroll, overlay, and glide ([885218f](https://github.com/use-retoo/borda/commit/885218fe0aed2b5fecbaab71d501f0500fa815c1))

### Features

* **styles:** expose animation and tooltip layout custom properties ([3d2362d](https://github.com/use-retoo/borda/commit/3d2362dfc941d8db5193978b398ca03ab1d74835))

# [0.4.0](https://github.com/use-retoo/borda/compare/v0.2.1...v0.4.0) (2026-12-09)

### Bug Fixes

* **build:** guard Svelte init_operations for SSR imports ([0f2c455](https://github.com/use-retoo/borda/commit/0f2c455767e9a6e241b3847218ce46832f6523eb))
* **overlay:** sync spotlight transitions, prevent scrollbars, and snap anchoring switches ([c2d6b55](https://github.com/use-retoo/borda/commit/c2d6b5509ce528d6cb311d2b1ddb86d0b8fae960))
* **playground:** restore borda styles import and svelte config in dev ([fcf36d3](https://github.com/use-retoo/borda/commit/fcf36d389c53a1823afb7b85f528743081f5fddc))
* **scroll:** improve rAF scroll timing, race guard, and user interrupt handling ([815cc37](https://github.com/use-retoo/borda/commit/815cc3743d1f7ece837bd8ee77e06a089d3ee3c4))
* **tooltip:** smooth glide transitions, single-pass arrow layout, and step sync ([d6dd5e9](https://github.com/use-retoo/borda/commit/d6dd5e9e6fdd2b7987922e41bf0578da5dd35176))

### Features

* **animation:** respect prefers-reduced-motion and support per-phase flags ([5cdc92a](https://github.com/use-retoo/borda/commit/5cdc92a4348c7610da18c0fe3445c78848560864))
* **custom-element:** make element registration and lookup SSR-safe ([c14121c](https://github.com/use-retoo/borda/commit/c14121c2692eb42676ae7fb615369aeae8af6bf7))

# [0.3.0](https://github.com/use-retoo/borda/compare/v0.2.1...v0.3.0) (2026-12-09)

### Bug Fixes

* **overlay:** sync spotlight transitions, prevent scrollbars, and snap anchoring switches ([c2d6b55](https://github.com/use-retoo/borda/commit/c2d6b5509ce528d6cb311d2b1ddb86d0b8fae960))
* **playground:** restore borda styles import and svelte config in dev ([fcf36d3](https://github.com/use-retoo/borda/commit/fcf36d389c53a1823afb7b85f528743081f5fddc))
* **scroll:** improve rAF scroll timing, race guard, and user interrupt handling ([815cc37](https://github.com/use-retoo/borda/commit/815cc3743d1f7ece837bd8ee77e06a089d3ee3c4))
* **tooltip:** smooth glide transitions, single-pass arrow layout, and step sync ([d6dd5e9](https://github.com/use-retoo/borda/commit/d6dd5e9e6fdd2b7987922e41bf0578da5dd35176))

### Features

* **animation:** respect prefers-reduced-motion and support per-phase flags ([5cdc92a](https://github.com/use-retoo/borda/commit/5cdc92a4348c7610da18c0fe3445c78848560864))

## [0.2.1](https://github.com/use-retoo/borda/compare/v0.2.0...v0.2.1) (2026-08-05)

### Bug Fixes

* **lint:** add explicit @typescript-eslint/parser dependency ([da1cf6f](https://github.com/use-retoo/borda/commit/da1cf6f123e17ccb2dd7db232647507ae6eb9169))
* **tooltip:** prevent exit animation flash before the initial scroll ([cf3fa92](https://github.com/use-retoo/borda/commit/cf3fa92c0abee11e20f46b862a834f3eae1dcdad))

# [0.2.0](https://github.com/use-retoo/borda/compare/v0.1.4...v0.2.0) (2026-07-20)


### Bug Fixes

* **tooltip:** re-evaluate placement after the scroll-to-step settles ([bb693e1](https://github.com/use-retoo/borda/commit/bb693e174f6e4d36a0d1b4aee28eb5b069803a49))


### Features

* **tooltip:** add swipe navigation between tour steps ([eb63ef5](https://github.com/use-retoo/borda/commit/eb63ef516c79cc5e7414e1febe64adea440da77b))

## [0.1.4](https://github.com/use-retoo/borda/compare/v0.1.3...v0.1.4) (2026-06-23)


### Bug Fixes

* **tooltip:** recompute placement on show so flip uses the on-screen target ([7da9297](https://github.com/use-retoo/borda/commit/7da929707efc17f83f123b92021e030e332fe46e))
* **tooltip:** swap step content on exit animation end to stop flicker ([1974bff](https://github.com/use-retoo/borda/commit/1974bffdba968aeaead14a0742af3b97592e0b81))

## [0.1.3](https://github.com/use-retoo/borda/compare/v0.1.2...v0.1.3) (2026-06-22)


### Bug Fixes

* **tour:** anchor tooltip and overlay to the target during scroll ([cac1fcc](https://github.com/use-retoo/borda/commit/cac1fccd153a9d884559b1a3f98af6ad7f4ef88c))

## [0.1.2](https://github.com/use-retoo/borda/compare/v0.1.1...v0.1.2) (2026-06-22)

## [0.1.1](https://github.com/use-retoo/borda/compare/v0.1.0...v0.1.1) (2026-06-21)


### Bug Fixes

* **tooltip:** keep outgoing step visible until fade-out completes ([4114797](https://github.com/use-retoo/borda/commit/4114797f6a53e7cb212bb1d5f26f2d92b17d5112))
* **tooltip:** keep outgoing step's content and config until fade-out completes ([f691901](https://github.com/use-retoo/borda/commit/f6919015fa55bfc1be4d384981f0c3918b8b4c73))
* **tooltip:** recompute position when tooltip content resizes ([fab43f6](https://github.com/use-retoo/borda/commit/fab43f6c9e24cf358b7e74e1a18f497eb153d4cc))

# [0.1.0](https://github.com/use-retoo/borda/compare/v0.0.2...v0.1.0) (2026-06-21)


### Bug Fixes

* **tooltip:** cap tooltip width per size instead of stretching to viewport ([dc4ae24](https://github.com/use-retoo/borda/commit/dc4ae241ee2cf69881a6da61cd57532a0294bdaa))


### Features

* **controller:** close tour with an error when a step target fails to resolve ([6dcc2ef](https://github.com/use-retoo/borda/commit/6dcc2ef05c473c27efacea2f2a34b4cefe52df13))

## [0.0.2](https://github.com/use-retoo/borda/compare/v0.0.1...v0.0.2) (2026-06-21)

### Bug Fixes

- **tooltip:** expose padding as css custom property ([1fdb113](https://github.com/use-retoo/borda/commit/1fdb113a15e77344d594312e2fe55d5953e68c08))

## 0.0.1 (2026-06-21)
