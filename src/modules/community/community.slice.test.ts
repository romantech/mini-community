import { expect, it } from 'vitest';
import reducer, { clearSelectedPost } from './community.slice';
import { getPostById } from './community.thunk';

it('조회가 끝난 뒤에만 게시글이 없다고 판단한다', () => {
  const args = { id: 1 };
  const initial = reducer(undefined, { type: '@@init' });
  expect(initial.selectedPost).toBeUndefined();

  const pending = reducer(initial, getPostById.pending('a', args));
  expect(pending.selectedPost).toBeUndefined();

  const empty = reducer(pending, getPostById.fulfilled([], 'a', args));
  expect(empty.selectedPost).toBeNull();
  expect(reducer(empty, clearSelectedPost()).selectedPost).toBeUndefined();
});

it('상세 화면을 떠난 뒤 도착한 응답은 무시한다', () => {
  const args = { id: 1 };
  const pending = reducer(undefined, getPostById.pending('a', args));
  const cleared = reducer(pending, clearSelectedPost());
  expect(cleared.loading).toBe(false);
  expect(reducer(cleared, getPostById.fulfilled([], 'a', args))).toBe(cleared);
});
