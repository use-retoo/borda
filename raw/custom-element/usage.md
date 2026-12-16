# Usage

> Use borda-tour-widget in HTML — mount via DOM element, pass config, and manage instances.

Add the element to HTML and call `.mount()` with a `BordaConfig`:

```html [page.html]
<borda-tour-widget></borda-tour-widget>
```

```ts [app.ts]
import { ComponentPlacement } from '@retoo/borda';

const el = document.querySelector('borda-tour-widget');

const instance = await el.mount({
  steps: [
    {
      target: '#sidebar',
      title: 'Navigation',
      description: 'Browse sections here.',
      placement: ComponentPlacement.MIDDLE_END,
    },
  ],
});
```

The method returns a `Promise<BordaInstance>` — the same instance object you get when mounting through `borda.mount()`, with full access to the tour controller, config, visibility, skip, scroll, and animation APIs.

## Updating config

If the widget is already mounted, a repeated call to `.mount()` will not create a new instance. Instead, it updates the existing config through `setConfig()`, keeping the current widget state intact:

```ts
// First call — mounts the widget
await el.mount({ steps: initialSteps });

// Second call — updates the config without remounting
await el.mount({ steps: updatedSteps });
```

For partial updates, use the instance directly:

```ts
const instance = await el.mount({ steps });

instance.config.mergeConfig({ size: ComponentSize.LG });
```

## Instance access

The element exposes `instance` and `borda` properties:

```ts
el.instance;
el.borda;
```

Both are `null` before `.mount()` is called.

## Unmounting

```ts
await el.unmount();
```

Removes the widget from the element and resets `instance` and `borda` to `null`. Also fires automatically when the element is removed from the DOM.

## Programmatic creation

```ts
const el = document.createElement('borda-tour-widget');

document.body.appendChild(el);

const instance = await el.mount({
  steps: [
    {
      target: '#sidebar',
      title: 'Navigation',
      description: 'Browse sections here.',
      placement: ComponentPlacement.MIDDLE_END,
    },
  ],
});
```
