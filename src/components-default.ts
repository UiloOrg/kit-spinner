import type { Props as USpinnerProps } from './USpinner.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USpinner?: UiloComponentDefault<USpinnerProps, object, object>;
  }
}
