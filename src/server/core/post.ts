import { reddit } from '@devvit/web/server';

export const createPost = async () => {
  return await reddit.submitCustomPost({
    title: 'Cartridge 360 • Daily Game Disc',
  });
};
