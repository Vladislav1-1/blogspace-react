import { slugify, parseMarkdown, truncateText } from '../blogUtils';

describe('Blog Utility Functions', () => {
  
  test('slugify: корректно превращает заголовок в URL', () => {
    expect(slugify('Hello React World')).toBe('hello-react-world');
  });

  test('parseMarkdown: заменяет двойные звездочки на жирный текст', () => {
    const input = 'Это **важный** текст';
    expect(parseMarkdown(input)).toBe('Это <strong>важный</strong> текст');
  });

  test('truncateText: обрезает длинную строку', () => {
    expect(truncateText('Очень длинный текст поста', 10)).toBe('Очень длин...');
  });
});