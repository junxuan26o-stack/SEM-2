const books = [
  {
    id: "b1",
    title: "Book One",
    description: "Description of book one",
    authorId: "a1",
  },
  {
    id: "b2",
    title: "Book Two",
    description: "Description of book two",
    authorId: "a2",
  },
];

const reviews = [
  { id: "r1", text: "Amazing book!", bookId: "b1" },
  { id: "r2", text: "A great read.", bookId: "b2" },
];

const authors = [
  { id: "a1", name: "Alex Reader" },
  { id: "a2", name: "Jamie Writer" },
];

function listResource(resource) {
  return (req, res) => {
    res.json(resource);
  };
}

function getResourceById(resource) {
  return (req, res) => {
    const item = resource.find((entry) => entry.id === req.params.id);

    if (!item) {
      return res.status(404).json({ error: "Resource not found" });
    }

    return res.json(item);
  };
}

exports.listBooks = listResource(books);
exports.getBook = getResourceById(books);
exports.listReviews = listResource(reviews);
exports.getReview = getResourceById(reviews);
exports.listAuthors = listResource(authors);
exports.getAuthor = getResourceById(authors);