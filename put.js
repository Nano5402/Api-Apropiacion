export const updatePost = async (id, postData) => {
  const peticion = await fetch(`http://localhost:3000/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  });
  return await peticion.json();
};
