import React from 'react';
import { render, screen } from '@testing-library/react';
import PostCard from '../PostCard';

const mockPost = {
  id: 1,
  title: 'Test Blog Post',
  content: 'Content of the test post',
  author: { name: 'Admin', avatar: 'avatar.jpg', job: 'Editor' },
  tags: ['react', 'test'],
  comment: { user: 'User', text: 'Nice' },
  date: '2026-04-10'
};

describe('PostCard Component', () => {
  test('отображает заголовок и автора поста', () => {
    render(<PostCard post={mockPost} />);
    
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  test('отображает список тегов', () => {
    render(<PostCard post={mockPost} />);
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('#test')).toBeInTheDocument();
  });
});