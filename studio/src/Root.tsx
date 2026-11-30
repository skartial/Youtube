import React from 'react';
import {Composition} from 'remotion';
import {DollarShort, dollarSchema} from './DollarShort';
import latte from '../episodes/latte.json';

export const Root: React.FC = () => (
  <Composition
    id="DollarShort"
    component={DollarShort}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={90 + (latte.slices.length * 45 + 75) + 120}
    defaultProps={latte as any}
  />
);
