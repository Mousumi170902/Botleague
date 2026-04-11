export const saveUser = (user) => {
  localStorage.setItem("botleague_user", JSON.stringify(user));
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("botleague_user"));
};