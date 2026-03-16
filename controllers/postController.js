const { Connection } = require("mysql2");
let posts = require("../data/posts.js");
const connection = require("../database/db.js");

function index(req, res) {
  const postsSQL = `SELECT * FROM blog.posts`;
  connection.query(postsSQL, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "Database query failed" });

    res.json({
      success: true,
      results: results,
    });
  });
  // let updatedPosts = posts.map(imgPathCrafter);
  // const keyword = req.query.search;

  // if (keyword) {
  //   const normalizedKeyword = keyword.toLowerCase().trim();
  //   updatedPosts = updatedPosts.filter((post) => {
  //     const normalizedTitle = post.title.toLowerCase().trim();
  //     return (
  //       normalizedTitle.includes(normalizedKeyword) ||
  //       post.tags.some((tag) => {
  //         return tag.toLowerCase().trim().includes(normalizedKeyword);
  //       })
  //     );
  //   });
  // }

  // res.json({
  //   results: updatedPosts,
  //   message: "Lista dei post",
  //   success: true,
  // });
}

function show(req, res) {
  const { id } = req.params;
  const postSQL = `SELECT * FROM blog.posts WHERE id = ?`;
  connection.query(postSQL, [id], (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "Database query failed" });

    const post = results[0];
    res.json({ success: true, results: post });
  });

  //   const postId = req.params.id;
  //   const searchedPost = posts.find((post) => post.id === parseInt(postId));

  //   if (!searchedPost) {
  //     return res.status(404).json({
  //       message: `Post ${postId} non trovato`,
  //       success: false,
  //     });
  //   }

  //   res.json({
  //     results: imgPathCrafter(searchedPost),
  //     message: `Ecco il post ${postId}`,
  //     success: true,
  //   });
}

function store(req, res) {
  const newPost = {
    id: posts[posts.length - 1].id + 1,
    title: req.body.title,
    content: req.body.content,
    image: req.body.image,
  };
  console.log(newPost);
  posts.push(newPost);

  res.status(201).json({
    results: posts,
    success: true,
  });
}

function update(req, res) {
  const postId = req.params.id;

  const modifiedPost = posts.find((post) => {
    return post.id === parseInt(postId);
  });

  if (req.body.title) {
    modifiedPost.title = req.body.title;
  }
  if (req.body.content) {
    modifiedPost.content = req.body.content;
  }
  if (req.body.image) {
    modifiedPost.image = req.body.image;
  }
  if (req.body.tags) {
    modifiedPost.tags = req.body.tags;
  }

  console.log(modifiedPost);

  res.json({
    results: posts,
    success: true,
  });
}

function destroy(req, res) {
  const { id } = req.params;

  const postSQL = `DELETE FROM blog.posts WHERE id = ?`;
  connection.query(postSQL, [id], (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "Database query failed" });

    res.status(204).send();
  });

  // if (postId > posts[posts.length - 1].id + 1) {
  //   return res.status(404).json({
  //     message: `Post ${postId} non trovato`,
  //     success: false,
  //   });
  // }

  // const filteredPosts = posts.filter((post) => {
  //   return post.id !== postId;
  // });

  // console.log(filteredPosts);
  // res.json({
  //   results: filteredPosts,
  //   success: true,
  // });
}

function imgPathCrafter(post) {
  return { ...post, image: "http://localhost:3000/" + post.image };
}

module.exports = { index, show, store, update, destroy };
