const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ENGLISH_NAME = /^[A-Za-z_.-]+$/; // 영문, ., _, -만 가능

// 이미지 파일 형식, 용량, 파일명 검증
export const validateImage = (file: File): string | null => {
  if (!file.type.startsWith('image/')) {
    return '이미지 파일만 첨부할 수 있어요.';
  }

  if (file.size > MAX_SIZE) {
    return '5MB 이하의 파일만 첨부할 수 있어요.';
  }

  if (!ENGLISH_NAME.test(file.name)) {
    return '파일 이름은 영어로만 작성해주세요.';
  }

  return null;
};
