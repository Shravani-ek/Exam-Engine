export const saveToLocal = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getFromLocal = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};
