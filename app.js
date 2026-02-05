import { getUsers, getUserById, getPostsByUser } from "./users.js";
import { createPost, createComment } from "./posts.js";
import { updatePost } from "./put.js";
import { patchPost } from "./patch.js";
import { deletePost } from "./delete.js";

const main = async () => {
  try {
    const usuarios = await getUsers();
    console.log("Usuarios:", usuarios);

    const usuario = await getUserById(3);
    console.log("Usuario con ID 3:", usuario);

    const postsUsuario = await getPostsByUser(3);
    console.log("Posts del usuario 3:", postsUsuario);

    const nuevoPost = await createPost({
      userId: 1,
      title: "Post desde app.js",
      body: "Este post lo hice probando la función createPost."
    });
    console.log("Post creado:", nuevoPost);

    const nuevoComentario = await createComment({
      postId: 1,
      name: "Comentario desde app.js",
      body: "Este comentario lo hice probando la función createComment."
    });
    console.log("Comentario creado:", nuevoComentario);

    const postActualizado = await updatePost(2, {
      id: 2,
      userId: 2,
      title: "Post actualizado con PUT",
      body: "Reemplacé todo el contenido de este post."
    });
    console.log("Post actualizado:", postActualizado);

    const postParcial = await patchPost(2, { title: "Título cambiado con PATCH" });
    console.log("Post modificado parcialmente:", postParcial);

    const eliminado = await deletePost(4);
    console.log("Post eliminado:", eliminado);

    const postsGenerales = await fetch("http://localhost:3000/posts")
      .then(res => res.json());
    console.log("Posts actuales:", postsGenerales);

  } catch (error) {
    console.error("Ocurrió un error:", error.message);
  }
};


main();
//