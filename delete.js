export const deletePost = async (id) => {
  const peticion = await fetch(`http://localhost:3000/posts/${id}`, {
    method: "DELETE",
  });
  return await peticion.json();
};
