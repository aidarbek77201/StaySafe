// This file is the Editor preview entry point for your component.
// Override or extend it when you need Editor-specific behavior or rendering
// (e.g. mock data, Editor-only interactions, or a different visual state).

import React from 'react';
import type { ComponentProps, FC } from 'react';
import {
  withDefaults,
  withFallbackPlaceholder,
} from '@wix/react-component-utils';
import Component from './stay-safe-antifraud-app';
import { defaultProps } from './stay-safe-antifraud-app.props';

const StaySafeAntifraudAppPreview: FC<ComponentProps<typeof Component>> = (props) => {
  return <Component {...props} />;
};

const StaySafeAntifraudAppPreviewWithFallback = withFallbackPlaceholder(StaySafeAntifraudAppPreview, {
  requiredDataFields: ['title'],
  rootClassName: 'stay-safe-antifraud-app',
});

export default withDefaults(
  StaySafeAntifraudAppPreviewWithFallback,
  defaultProps
);
