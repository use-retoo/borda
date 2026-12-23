# Styles

> Customize the tour appearance with CSS custom properties (variables).

Visual appearance is fully customizable through CSS custom properties defined on the `.rb` root element. Override any variable in your own stylesheet to change colors, sizes, spacing, and animations — no need to touch the library source or add extra build steps.

## Container

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-container-animation-in-duration
      </code>
    </td>
    
    <td>
      <code>
        260ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-container-animation-out-duration
      </code>
    </td>
    
    <td>
      <code>
        220ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-container-animation-easing
      </code>
    </td>
    
    <td>
      <code>
        cubic-bezier(0.25, 0.1, 0.25, 1)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-container-z-index
      </code>
    </td>
    
    <td>
      <code>
        10
      </code>
    </td>
  </tr>
</tbody>
</table>

## Tour overlay

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-overlay-background
      </code>
    </td>
    
    <td>
      <code>
        rgba(0, 0, 0, 0.45)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-overlay-z-index
      </code>
    </td>
    
    <td>
      <code>
        1000
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-overlay-animation-duration
      </code>
    </td>
    
    <td>
      <code>
        220ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-overlay-animation-easing
      </code>
    </td>
    
    <td>
      <code>
        cubic-bezier(0.25, 0.1, 0.25, 1)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-overlay-transition-duration
      </code>
    </td>
    
    <td>
      <code>
        400ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-overlay-transition-easing
      </code>
    </td>
    
    <td>
      <code>
        cubic-bezier(0.45, 0, 0.55, 1)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Tour tooltip

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-background
      </code>
    </td>
    
    <td>
      <code>
        rgb(255, 255, 255)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-border
      </code>
    </td>
    
    <td>
      <code>
        1px solid rgba(17, 17, 17, 0.06)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-border-radius
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-shadow
      </code>
    </td>
    
    <td>
      <code>
        0 4px 16px rgba(0, 0, 0, 0.08)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-viewport-offset
      </code>
    </td>
    
    <td>
      <code>
        32px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-z-index
      </code>
    </td>
    
    <td>
      <code>
        1010
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-xs
      </code>
    </td>
    
    <td>
      <code>
        280px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-sm
      </code>
    </td>
    
    <td>
      <code>
        320px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-md
      </code>
    </td>
    
    <td>
      <code>
        380px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-lg
      </code>
    </td>
    
    <td>
      <code>
        440px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-xl
      </code>
    </td>
    
    <td>
      <code>
        500px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-max-width-xxl
      </code>
    </td>
    
    <td>
      <code>
        560px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-xs
      </code>
    </td>
    
    <td>
      <code>
        240px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-sm
      </code>
    </td>
    
    <td>
      <code>
        280px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-md
      </code>
    </td>
    
    <td>
      <code>
        340px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-lg
      </code>
    </td>
    
    <td>
      <code>
        400px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-xl
      </code>
    </td>
    
    <td>
      <code>
        460px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-min-width-xxl
      </code>
    </td>
    
    <td>
      <code>
        520px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-xs
      </code>
    </td>
    
    <td>
      <code>
        10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-sm
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-md
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-lg
      </code>
    </td>
    
    <td>
      <code>
        20px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-xl
      </code>
    </td>
    
    <td>
      <code>
        24px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-padding-xxl
      </code>
    </td>
    
    <td>
      <code>
        28px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-xs
      </code>
    </td>
    
    <td>
      <code>
        10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-sm
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-md
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-lg
      </code>
    </td>
    
    <td>
      <code>
        20px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-xl
      </code>
    </td>
    
    <td>
      <code>
        24px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-gap-xxl
      </code>
    </td>
    
    <td>
      <code>
        28px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-header-gap
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-close-offset-top
      </code>
    </td>
    
    <td>
      <code>
        -2px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-close-offset-right
      </code>
    </td>
    
    <td>
      <code>
        -4px
      </code>
    </td>
  </tr>
</tbody>
</table>

### Arrow

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-arrow-size
      </code>
    </td>
    
    <td>
      <code>
        10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-arrow-inset
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-arrow-offset
      </code>
    </td>
    
    <td>
      <code>
        50%
      </code>
    </td>
  </tr>
</tbody>
</table>

### Title

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.96)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-weight
      </code>
    </td>
    
    <td>
      <code>
        600
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-line-height
      </code>
    </td>
    
    <td>
      <code>
        1.35
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-xs
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-sm
      </code>
    </td>
    
    <td>
      <code>
        15px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-md
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-lg
      </code>
    </td>
    
    <td>
      <code>
        18px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-xl
      </code>
    </td>
    
    <td>
      <code>
        20px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-title-font-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        22px
      </code>
    </td>
  </tr>
</tbody>
</table>

### Description

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.62)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-line-height
      </code>
    </td>
    
    <td>
      <code>
        1.5
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-xs
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-sm
      </code>
    </td>
    
    <td>
      <code>
        13px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-md
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-lg
      </code>
    </td>
    
    <td>
      <code>
        15px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-xl
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-description-font-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        17px
      </code>
    </td>
  </tr>
</tbody>
</table>

### Animation

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-animation-duration
      </code>
    </td>
    
    <td>
      <code>
        220ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-animation-easing
      </code>
    </td>
    
    <td>
      <code>
        cubic-bezier(0.22, 0.61, 0.36, 1)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-animation-scale
      </code>
    </td>
    
    <td>
      <code>
        0.96
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-animation-slide-offset
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-glide-duration
      </code>
    </td>
    
    <td>
      <code>
        400ms
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-tooltip-glide-easing
      </code>
    </td>
    
    <td>
      <code>
        cubic-bezier(0.45, 0, 0.55, 1)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Tour progress

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-progress-dot-size
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-dot-gap
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-dot-border-radius
      </code>
    </td>
    
    <td>
      <code>
        50%
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-dot-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.18)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-dot-color-active
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.9)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-text-font-size
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-text-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.55)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-line-height
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-line-border-radius
      </code>
    </td>
    
    <td>
      <code>
        4px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-line-track-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.08)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-progress-line-progress-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.9)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Tour buttons

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-buttons-gap
      </code>
    </td>
    
    <td>
      <code>
        8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-buttons-padding-top
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
</tbody>
</table>

## Tour skip

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-tour-skip-gap
      </code>
    </td>
    
    <td>
      <code>
        8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-size
      </code>
    </td>
    
    <td>
      <code>
        15px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-background
      </code>
    </td>
    
    <td>
      <code>
        rgb(255, 255, 255)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-border
      </code>
    </td>
    
    <td>
      <code>
        1px solid rgba(17, 17, 17, 0.3)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-border-radius
      </code>
    </td>
    
    <td>
      <code>
        4px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-check-color
      </code>
    </td>
    
    <td>
      <code>
        rgb(255, 255, 255)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-input-accent
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.9)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-label-font-size
      </code>
    </td>
    
    <td>
      <code>
        13px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-label-line-height
      </code>
    </td>
    
    <td>
      <code>
        1.4
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-label-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.62)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-tour-skip-label-color-hover
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.9)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Button (shared)

Shared variables for button sizing and appearance across all button types.

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-button-size-xs
      </code>
    </td>
    
    <td>
      <code>
        30px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-size-sm
      </code>
    </td>
    
    <td>
      <code>
        34px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-size-md
      </code>
    </td>
    
    <td>
      <code>
        38px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-size-lg
      </code>
    </td>
    
    <td>
      <code>
        42px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-size-xl
      </code>
    </td>
    
    <td>
      <code>
        46px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        50px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-xs
      </code>
    </td>
    
    <td>
      <code>
        11px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-sm
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-md
      </code>
    </td>
    
    <td>
      <code>
        13px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-lg
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-xl
      </code>
    </td>
    
    <td>
      <code>
        15px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-font-weight
      </code>
    </td>
    
    <td>
      <code>
        500
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-letter-spacing
      </code>
    </td>
    
    <td>
      <code>
        0.01em
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-xs
      </code>
    </td>
    
    <td>
      <code>
        0px 8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-sm
      </code>
    </td>
    
    <td>
      <code>
        0px 10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-md
      </code>
    </td>
    
    <td>
      <code>
        0px 14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-lg
      </code>
    </td>
    
    <td>
      <code>
        0px 18px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-xl
      </code>
    </td>
    
    <td>
      <code>
        0px 22px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-padding-xxl
      </code>
    </td>
    
    <td>
      <code>
        0px 26px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-xs
      </code>
    </td>
    
    <td>
      <code>
        4px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-sm
      </code>
    </td>
    
    <td>
      <code>
        6px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-md
      </code>
    </td>
    
    <td>
      <code>
        8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-lg
      </code>
    </td>
    
    <td>
      <code>
        10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-xl
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-gap-xxl
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-color
      </code>
    </td>
    
    <td>
      <code>
        rgb(255, 255, 255)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-background
      </code>
    </td>
    
    <td>
      <code>
        rgb(17, 17, 17)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-background-hover
      </code>
    </td>
    
    <td>
      <code>
        rgb(38, 38, 38)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-border
      </code>
    </td>
    
    <td>
      <code>
        1px solid transparent
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-border-radius
      </code>
    </td>
    
    <td>
      <code>
        8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-transition
      </code>
    </td>
    
    <td>
      <code>
        all 0.18s ease
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-focus-outline
      </code>
    </td>
    
    <td>
      <code>
        2px solid rgba(17, 17, 17, 0.35)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-focus-outline-offset
      </code>
    </td>
    
    <td>
      <code>
        2px
      </code>
    </td>
  </tr>
</tbody>
</table>

### Outlined variant

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-button-outlined-color
      </code>
    </td>
    
    <td>
      <code>
        rgb(17, 17, 17)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-outlined-background
      </code>
    </td>
    
    <td>
      <code>
        transparent
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-outlined-background-hover
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.06)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-outlined-border
      </code>
    </td>
    
    <td>
      <code>
        1px solid rgba(17, 17, 17, 0.16)
      </code>
    </td>
  </tr>
</tbody>
</table>

### Ghost variant

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-button-ghost-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.72)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-ghost-background
      </code>
    </td>
    
    <td>
      <code>
        transparent
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-ghost-background-hover
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.06)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-ghost-border
      </code>
    </td>
    
    <td>
      <code>
        1px solid transparent
      </code>
    </td>
  </tr>
</tbody>
</table>

### Text variant

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-button-text-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.72)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-button-text-color-hover
      </code>
    </td>
    
    <td>
      <code>
        rgb(17, 17, 17)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Close button

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-close-button-size-xs
      </code>
    </td>
    
    <td>
      <code>
        22px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-size-sm
      </code>
    </td>
    
    <td>
      <code>
        26px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-size-md
      </code>
    </td>
    
    <td>
      <code>
        28px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-size-lg
      </code>
    </td>
    
    <td>
      <code>
        32px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-size-xl
      </code>
    </td>
    
    <td>
      <code>
        36px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        38px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-xs
      </code>
    </td>
    
    <td>
      <code>
        12px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-sm
      </code>
    </td>
    
    <td>
      <code>
        14px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-md
      </code>
    </td>
    
    <td>
      <code>
        16px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-lg
      </code>
    </td>
    
    <td>
      <code>
        18px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-xl
      </code>
    </td>
    
    <td>
      <code>
        20px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-icon-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        22px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-color
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.6)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-color-hover
      </code>
    </td>
    
    <td>
      <code>
        rgb(17, 17, 17)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-background
      </code>
    </td>
    
    <td>
      <code>
        transparent
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-background-hover
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.06)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-background-pressed
      </code>
    </td>
    
    <td>
      <code>
        rgba(17, 17, 17, 0.1)
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-border-radius
      </code>
    </td>
    
    <td>
      <code>
        8px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-transition
      </code>
    </td>
    
    <td>
      <code>
        all 0.18s ease
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-close-button-z-index
      </code>
    </td>
    
    <td>
      <code>
        20
      </code>
    </td>
  </tr>
</tbody>
</table>

## Image

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-image-width
      </code>
    </td>
    
    <td>
      <code>
        100%
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-image-height
      </code>
    </td>
    
    <td>
      <code>
        auto
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-image-border-radius
      </code>
    </td>
    
    <td>
      <code>
        10px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-image-object-fit
      </code>
    </td>
    
    <td>
      <code>
        cover
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-image-object-position
      </code>
    </td>
    
    <td>
      <code>
        center
      </code>
    </td>
  </tr>
</tbody>
</table>

## Icons

<table>
<thead>
  <tr>
    <th>
      Variable
    </th>
    
    <th>
      Default
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        --rb-icon-size-xs
      </code>
    </td>
    
    <td>
      <code>
        22px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-size-sm
      </code>
    </td>
    
    <td>
      <code>
        24px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-size-md
      </code>
    </td>
    
    <td>
      <code>
        28px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-size-lg
      </code>
    </td>
    
    <td>
      <code>
        32px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-size-xl
      </code>
    </td>
    
    <td>
      <code>
        36px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-size-xxl
      </code>
    </td>
    
    <td>
      <code>
        40px
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        --rb-icon-color
      </code>
    </td>
    
    <td>
      <code>
        rgb(255, 255, 255)
      </code>
    </td>
  </tr>
</tbody>
</table>

## Full reference

All CSS custom properties with their default values:

```css
.rb {
  /* Container */
  --rb-container-animation-in-duration: 260ms;
  --rb-container-animation-out-duration: 220ms;
  --rb-container-animation-easing: cubic-bezier(0.25, 0.1, 0.25, 1);
  --rb-container-z-index: 10;

  /* Button (shared) */
  --rb-button-size-xs: 30px;
  --rb-button-size-sm: 34px;
  --rb-button-size-md: 38px;
  --rb-button-size-lg: 42px;
  --rb-button-size-xl: 46px;
  --rb-button-size-xxl: 50px;
  --rb-button-font-size-xs: 11px;
  --rb-button-font-size-sm: 12px;
  --rb-button-font-size-md: 13px;
  --rb-button-font-size-lg: 14px;
  --rb-button-font-size-xl: 15px;
  --rb-button-font-size-xxl: 16px;
  --rb-button-font-weight: 500;
  --rb-button-letter-spacing: 0.01em;
  --rb-button-padding-xs: 0px 8px;
  --rb-button-padding-sm: 0px 10px;
  --rb-button-padding-md: 0px 14px;
  --rb-button-padding-lg: 0px 18px;
  --rb-button-padding-xl: 0px 22px;
  --rb-button-padding-xxl: 0px 26px;
  --rb-button-gap-xs: 4px;
  --rb-button-gap-sm: 6px;
  --rb-button-gap-md: 8px;
  --rb-button-gap-lg: 10px;
  --rb-button-gap-xl: 12px;
  --rb-button-gap-xxl: 14px;
  --rb-button-color: rgb(255, 255, 255);
  --rb-button-background: rgb(17, 17, 17);
  --rb-button-background-hover: rgb(38, 38, 38);
  --rb-button-border: 1px solid transparent;
  --rb-button-border-radius: 8px;
  --rb-button-transition: all 0.18s ease;
  --rb-button-focus-outline: 2px solid rgba(17, 17, 17, 0.35);
  --rb-button-focus-outline-offset: 2px;
  --rb-button-outlined-color: rgb(17, 17, 17);
  --rb-button-outlined-background: transparent;
  --rb-button-outlined-background-hover: rgba(17, 17, 17, 0.06);
  --rb-button-outlined-border: 1px solid rgba(17, 17, 17, 0.16);
  --rb-button-ghost-color: rgba(17, 17, 17, 0.72);
  --rb-button-ghost-background: transparent;
  --rb-button-ghost-background-hover: rgba(17, 17, 17, 0.06);
  --rb-button-ghost-border: 1px solid transparent;
  --rb-button-text-color: rgba(17, 17, 17, 0.72);
  --rb-button-text-color-hover: rgb(17, 17, 17);

  /* Close button */
  --rb-close-button-size-xs: 22px;
  --rb-close-button-size-sm: 26px;
  --rb-close-button-size-md: 28px;
  --rb-close-button-size-lg: 32px;
  --rb-close-button-size-xl: 36px;
  --rb-close-button-size-xxl: 38px;
  --rb-close-button-icon-size-xs: 12px;
  --rb-close-button-icon-size-sm: 14px;
  --rb-close-button-icon-size-md: 16px;
  --rb-close-button-icon-size-lg: 18px;
  --rb-close-button-icon-size-xl: 20px;
  --rb-close-button-icon-size-xxl: 22px;
  --rb-close-button-color: rgba(17, 17, 17, 0.6);
  --rb-close-button-color-hover: rgb(17, 17, 17);
  --rb-close-button-background: transparent;
  --rb-close-button-background-hover: rgba(17, 17, 17, 0.06);
  --rb-close-button-background-pressed: rgba(17, 17, 17, 0.1);
  --rb-close-button-border-radius: 8px;
  --rb-close-button-transition: all 0.18s ease;
  --rb-close-button-z-index: 20;

  /* Icons */
  --rb-icon-size-xs: 22px;
  --rb-icon-size-sm: 24px;
  --rb-icon-size-md: 28px;
  --rb-icon-size-lg: 32px;
  --rb-icon-size-xl: 36px;
  --rb-icon-size-xxl: 40px;
  --rb-icon-color: rgb(255, 255, 255);

  /* Tour overlay */
  --rb-tour-overlay-background: rgba(0, 0, 0, 0.45);
  --rb-tour-overlay-z-index: 1000;
  --rb-tour-overlay-animation-duration: 220ms;
  --rb-tour-overlay-animation-easing: cubic-bezier(0.25, 0.1, 0.25, 1);
  --rb-tour-overlay-transition-duration: 400ms;
  --rb-tour-overlay-transition-easing: cubic-bezier(0.45, 0, 0.55, 1);

  /* Tour progress */
  --rb-tour-progress-dot-size: 6px;
  --rb-tour-progress-dot-gap: 6px;
  --rb-tour-progress-dot-border-radius: 50%;
  --rb-tour-progress-dot-color: rgba(17, 17, 17, 0.18);
  --rb-tour-progress-dot-color-active: rgba(17, 17, 17, 0.9);
  --rb-tour-progress-text-font-size: 12px;
  --rb-tour-progress-text-color: rgba(17, 17, 17, 0.55);
  --rb-tour-progress-line-height: 6px;
  --rb-tour-progress-line-border-radius: 4px;
  --rb-tour-progress-line-track-color: rgba(17, 17, 17, 0.08);
  --rb-tour-progress-line-progress-color: rgba(17, 17, 17, 0.9);

  /* Tour buttons */
  --rb-tour-buttons-gap: 8px;
  --rb-tour-buttons-padding-top: 6px;

  /* Tour skip */
  --rb-tour-skip-gap: 8px;
  --rb-tour-skip-input-size: 15px;
  --rb-tour-skip-input-background: rgb(255, 255, 255);
  --rb-tour-skip-input-border: 1px solid rgba(17, 17, 17, 0.3);
  --rb-tour-skip-input-border-radius: 4px;
  --rb-tour-skip-input-check-color: rgb(255, 255, 255);
  --rb-tour-skip-input-accent: rgba(17, 17, 17, 0.9);
  --rb-tour-skip-label-font-size: 13px;
  --rb-tour-skip-label-line-height: 1.4;
  --rb-tour-skip-label-color: rgba(17, 17, 17, 0.62);
  --rb-tour-skip-label-color-hover: rgba(17, 17, 17, 0.9);

  /* Tour tooltip */
  --rb-tour-tooltip-arrow-size: 10px;
  --rb-tour-tooltip-arrow-inset: 16px;
  --rb-tour-tooltip-arrow-offset: 50%;
  --rb-tour-tooltip-gap-xs: 10px;
  --rb-tour-tooltip-gap-sm: 12px;
  --rb-tour-tooltip-gap-md: 16px;
  --rb-tour-tooltip-gap-lg: 20px;
  --rb-tour-tooltip-gap-xl: 24px;
  --rb-tour-tooltip-gap-xxl: 28px;
  --rb-tour-tooltip-header-gap: 12px;
  --rb-tour-tooltip-min-width-xs: 240px;
  --rb-tour-tooltip-min-width-sm: 280px;
  --rb-tour-tooltip-min-width-md: 340px;
  --rb-tour-tooltip-min-width-lg: 400px;
  --rb-tour-tooltip-min-width-xl: 460px;
  --rb-tour-tooltip-min-width-xxl: 520px;
  --rb-tour-tooltip-max-width-xs: 280px;
  --rb-tour-tooltip-max-width-sm: 320px;
  --rb-tour-tooltip-max-width-md: 380px;
  --rb-tour-tooltip-max-width-lg: 440px;
  --rb-tour-tooltip-max-width-xl: 500px;
  --rb-tour-tooltip-max-width-xxl: 560px;
  --rb-tour-tooltip-padding-xs: 10px;
  --rb-tour-tooltip-padding-sm: 12px;
  --rb-tour-tooltip-padding-md: 16px;
  --rb-tour-tooltip-padding-lg: 20px;
  --rb-tour-tooltip-padding-xl: 24px;
  --rb-tour-tooltip-padding-xxl: 28px;
  --rb-tour-tooltip-close-offset-top: -2px;
  --rb-tour-tooltip-close-offset-right: -4px;
  --rb-tour-tooltip-background: rgb(255, 255, 255);
  --rb-tour-tooltip-border: 1px solid rgba(17, 17, 17, 0.06);
  --rb-tour-tooltip-border-radius: 14px;
  --rb-tour-tooltip-title-font-size-xs: 14px;
  --rb-tour-tooltip-title-font-size-sm: 15px;
  --rb-tour-tooltip-title-font-size-md: 16px;
  --rb-tour-tooltip-title-font-size-lg: 18px;
  --rb-tour-tooltip-title-font-size-xl: 20px;
  --rb-tour-tooltip-title-font-size-xxl: 22px;
  --rb-tour-tooltip-title-font-weight: 600;
  --rb-tour-tooltip-title-line-height: 1.35;
  --rb-tour-tooltip-title-color: rgba(17, 17, 17, 0.96);
  --rb-tour-tooltip-description-font-size-xs: 12px;
  --rb-tour-tooltip-description-font-size-sm: 13px;
  --rb-tour-tooltip-description-font-size-md: 14px;
  --rb-tour-tooltip-description-font-size-lg: 15px;
  --rb-tour-tooltip-description-font-size-xl: 16px;
  --rb-tour-tooltip-description-font-size-xxl: 17px;
  --rb-tour-tooltip-description-line-height: 1.5;
  --rb-tour-tooltip-description-color: rgba(17, 17, 17, 0.62);
  --rb-tour-tooltip-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  --rb-tour-tooltip-viewport-offset: 32px;
  --rb-tour-tooltip-z-index: 1010;
  --rb-tour-tooltip-animation-duration: 220ms;
  --rb-tour-tooltip-animation-easing: cubic-bezier(0.22, 0.61, 0.36, 1);
  --rb-tour-tooltip-animation-scale: 0.96;
  --rb-tour-tooltip-animation-slide-offset: 6px;
  --rb-tour-tooltip-glide-duration: 400ms;
  --rb-tour-tooltip-glide-easing: cubic-bezier(0.45, 0, 0.55, 1);

  /* Image */
  --rb-image-width: 100%;
  --rb-image-height: auto;
  --rb-image-border-radius: 10px;
  --rb-image-object-fit: cover;
  --rb-image-object-position: center;
}
```
