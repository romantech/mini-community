import React from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { KR_BACK_TO_LIST } from 'lib/constants';
import community from 'modules/community/community.slice';
import routes from 'routes/routes';
import siteUrl from 'routes/siteUrl';

afterEach(() => vi.restoreAllMocks());

it('StrictMode에서 목록의 글을 열면 상세 조회 결과가 표시된다', async () => {
  const user = userEvent.setup();
  const store = configureStore({ reducer: { community } });
  const router = createMemoryRouter(routes(), {
    initialEntries: [siteUrl.community.list],
  });
  const post: Post = {
    id: 1,
    categoryId: 1,
    categoryName: '테크',
    title: '테스트 게시글',
    content: '본문',
    writtenAt: new Date().toISOString(),
    writerNickName: '작성자',
    writerProfileUrl: null,
    imageUrl: null,
    viewCount: 0,
    likeCount: 0,
    commentCount: 0,
  };
  vi.spyOn(axios, 'get').mockImplementation(async url => {
    if (url === '/categories') return { data: [] };
    if (url === '/posts?id=1')
      return { data: [{ ...post, content: '상세 본문' }] };
    return { data: [post] };
  });
  vi.spyOn(axios, 'patch').mockResolvedValue({
    data: { ...post, viewCount: 1 },
  });

  render(
    <React.StrictMode>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </React.StrictMode>,
  );

  await user.click(await screen.findByRole('link', { name: post.title }));
  expect(await screen.findByText('상세 본문')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: KR_BACK_TO_LIST }));
  await screen.findByRole('link', { name: post.title });
  expect(store.getState().community.selectedPost).toBeUndefined();
});
