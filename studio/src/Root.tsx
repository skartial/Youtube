import React from 'react';
import {Composition} from 'remotion';
import {DollarShort, durationFor, Props} from './DollarShort';
import latte from '../episodes/latte.json';
import iphone from '../episodes/iphone.json';
import spotify from '../episodes/spotify.json';
import movie from '../episodes/movie.json';
import {FoodStory, storyDuration, StoryProps} from './FoodStory';
import cocacola from '../episodes/stories/cocacola.json';

const episodes: Record<string, Props> = {latte, iphone, spotify, movie} as any;
const stories: Record<string, StoryProps> = {cocacola} as any;

export const Root: React.FC = () => (
  <>
    {Object.entries(episodes).map(([id, p]) => (
      <React.Fragment key={id}>
        <Composition id={`short-${id}`} component={DollarShort} width={1080} height={1920} fps={30} durationInFrames={durationFor(p)} defaultProps={p} />
        <Composition id={`wide-${id}`} component={DollarShort} width={1920} height={1080} fps={30} durationInFrames={durationFor(p)} defaultProps={p} />
      </React.Fragment>
    ))}
    {Object.entries(stories).map(([id, p]) => (
      <Composition key={id} id={`story-${id}`} component={FoodStory} width={1080} height={1920} fps={30} durationInFrames={storyDuration(p)} defaultProps={p} />
    ))}
  </>
);
