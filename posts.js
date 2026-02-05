export const getPostsByUser = async (userId) => {
  const peticion = await fetch(`http://localhost:3000/posts?userId=${userId}`);
  return await peticion.json();
};
