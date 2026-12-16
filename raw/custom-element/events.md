# DOM Events

> Listen to borda:mount and borda:unmount events on the custom element via addEventListener.

The custom element dispatches two events on the DOM element itself. Both bubble and cross shadow DOM boundaries (`composed: true`).

## borda:mount

Fires after `.mount()` completes. The `BordaInstance` is available in `event.detail` — use it to subscribe to tour and widget events via `instance.api.events`:

```ts
import { BordaEvent } from '@retoo/borda';

el.addEventListener('borda:mount', (event) => {
  const instance = event.detail;

  instance.api.events.on(BordaEvent.ON_TOUR_FINISH, () => {
    console.log('Onboarding completed');
  });
});
```

## borda:unmount

Fires after `.unmount()` completes or when the element is removed from the DOM. No detail payload:

```ts
el.addEventListener('borda:unmount', () => {
  console.log('Widget unmounted');
});
```

## Event summary

<table>
<thead>
  <tr>
    <th>
      Event
    </th>
    
    <th>
      Fires when
    </th>
    
    <th>
      <code>
        event.detail
      </code>
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        borda:mount
      </code>
    </td>
    
    <td>
      Widget is mounted via the element
    </td>
    
    <td>
      <code>
        BordaInstance
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        borda:unmount
      </code>
    </td>
    
    <td>
      Widget is unmounted or element is removed from DOM
    </td>
    
    <td>
      —
    </td>
  </tr>
</tbody>
</table>
