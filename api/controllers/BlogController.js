module.exports = {
  // GET /blog
  list: async function (req, res) {
    const posts = await Post.find().sort('createdAt DESC');
    return res.view('pages/blog', { posts });
  },

  // GET /blog/:id
  show: async function (req, res) {
    if (isNaN(Number(req.params.id))) {
      return res.notFound();
    }

    const post = await Post.findOne({ id: req.params.id });
    if (!post) {
      return res.notFound();
    }

    return res.view('pages/blog-post', { post });
  },

  // GET /new-post
  form: function (req, res) {
    return res.view('pages/new-post');
  },

  // POST /new-post
  create: async function (req, res) {
    const { title, summary, content } = req.body;

    if (!title || !content) {
      return res.badRequest('Title and content are required.');
    }

    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // .fetch() tells Sails to return the newly created record (including its new id)
    const newPost = await Post.create({
      title: title.trim(),
      date,
      summary: summary ? summary.trim() : '',
      content: content.trim(),
    }).fetch();

    return res.redirect('/blog/' + newPost.id);
  },

  // GET /edit-posts
  editlist: async function (req, res) {
    const posts = await Post.find().sort('createdAt DESC');
    return res.view('pages/edit-posts', { posts });
  },

  // POST /edit-posts/:id
  update: async function (req, res) {

    // checks for correct ID format, A NUMBERRR
    if (isNaN(Number(req.params.id))) {
      return res.notFound();
    }

    const { title, summary, content } = req.body;
    if (!title || !content) {
      return res.badRequest('Title and content are required.');
    }

    const updatedPost = await Post.updateOne({ id: req.params.id }).set({
      title: title.trim(),
      summary: summary ? summary.trim() : '',
      content: content.trim(),
    });

    if (!updatedPost) {
      return res.notFound();
    }

    return res.redirect('/blog/' + updatedPost.id);
  },

  // POST /delete-post/:id
  destroy: async function (req, res) {
    // checking again for correct ID format
    if (isNaN(Number(req.params.id))) {
      return res.notFound();
    }

    const deletedPost = await Post.destroyOne({ id: req.params.id });
    if (!deletedPost) {
      return res.notFound();
    }

    return res.redirect('/edit-posts');
  },
};