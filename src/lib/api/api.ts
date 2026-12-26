import { BASE_URL, IMG_URL } from '@/constant';
import { TodoItem, Todos, UpdateTodoParams } from '@/types/todos';

const ITEMS_URL = `${BASE_URL}/items`;

export const getTodos = async (): Promise<Todos> => {
  const response = await fetch(`${ITEMS_URL}?page=1&pageSize=100`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('할 일을 불러오지 못했어요.');
  }
  return response.json();
};

export const addTodo = async (name: string) => {
  const response = await fetch(ITEMS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new Error('할 일을 추가하지 못했어요.');
  }
  return response.json();
};

export const getDetailTodo = async (
  itemId: number,
): Promise<TodoItem | null> => {
  const response = await fetch(`${ITEMS_URL}/${itemId}`, { cache: 'no-store' });

  // 존재하지 않는 Todo
  if (response.status === 404) {
    return null;
  }

  // 그 외 서버 오류
  if (!response.ok) {
    throw new Error('할 일을 불러오지 못했어요.');
  }

  return response.json();
};

export const deleteTodo = async (itemId: number) => {
  const response = await fetch(`${ITEMS_URL}/${itemId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('할 일을 삭제하지 못했어요.');
  }
};

export const editTodo = async (
  itemId: number,
  updatedTodo: UpdateTodoParams,
) => {
  const response = await fetch(`${ITEMS_URL}/${itemId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedTodo),
  });

  if (!response.ok) {
    throw new Error('할 일을 수정하지 못했어요.');
  }

  return response.json();
};

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${IMG_URL}/images/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) throw new Error('이미지를 업로드하지 못했어요.');

  return response.json();
};
