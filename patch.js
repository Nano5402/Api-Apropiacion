export const patchPost = async (id, partialData) => {
  const peticion = await fetch(`http://localhost:3000/posts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partialData),
  });
  return await peticion.json();
};
