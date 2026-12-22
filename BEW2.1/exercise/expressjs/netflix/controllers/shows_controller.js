const Show = require("../models/Shows");

exports.addNewShow = async (req, res) => {
  const newShow = new Show(req.body);
  await newShow.save();
  res.json(newShow);
};

exports.updateShow = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findById(showId);

  const { title, creator, premiere_year, end_year, seasons, genre, rating } =
    req.body;

  if (title !== undefined) show.title = title;
  if (creator !== undefined) show.creator = creator;
  if (premiere_year !== undefined) show.premiere_year = premiere_year;
  if (end_year !== undefined) show.end_year = end_year;
  if (seasons !== undefined) show.seasons = seasons;
  if (genre !== undefined) show.genre = genre;
  if (rating !== undefined) show.rating = rating;

  await show.save();
  res.json(show);
};

exports.deleteShow = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findByIdAndDelete(showId);
  const existingShows = await Show.find(); //add this
  const response = {
    message: "Show deleted",
    show,
    existingShows: existingShows,
  };
  res.json(response);
};

exports.showAllTvShows = async (req, res) => {
  const allShow = await Show.find(); // Request data
  res.json(allShow); // Get data and show
};

exports.getShowsByGenre = async (req, res) => {
  const genre = req.query.genre; //request the genre in query
  const shows = await Show.find({ genre: genre });
  res.json(shows); //Response using shows function
};

exports.getShowByMinimumRating = async (req, res) => {
  const minRating = req.query.rating;
  const shows = await Show.find({ rating: { $gte: minRating } });
  res.json(shows);
  // res.json(await Show.find ({ rating: { $gte: req.query.rating }}))
};

exports.getShowByMinPremiereYear = async (req, res) => {
  const minYear = req.query.premiere_year;
  const show = await Show.find({ premiere_year: { $gte: minYear } });
  res.json(shows);
};

exports.getShowsById = async (req, res) => {
  res.json(await Show.findById(req.params.id));
};

exports.getShows = async (req, res) => {
  const { genre, rating, premiere_year } = req.query;

  const requestQuery = {};
  if (genre !== undefined) requestQuery.genre = genre;
  if (rating !== undefined) requestQuery.rating = { $gte: rating };
  if (premiere_year !== undefined)
    requestQuery.premiere_year = { $gte: premiere_year };

  const shows = await Show.find(requestQuery);
  res.json(shows);
};

// !!!!!lte version!!!!!!!
exports.getShows = async (req, res) => {
  const {
    genre,
    rating,
    premiere_year,
    rating_symbol = 1,
    premiere_year_symbol = 1,
  } = req.query;

  const requestQuery = {};
  if (genre !== undefined) requestQuery.genre = genre;
  if (rating !== undefined) {
    if (rating_symbol == 1) requestQuery.rating = { $gte: rating };
    else {
      requestQuery.rating = { $lte: rating };
    }
  }
  if (premiere_year !== undefined) {
    if(premiere_year_symbol == 1)  
      requestQuery.premiere_year = { $gte: premiere_year };
    else{
      requestQuery.premiere_year = { $lte: premiere_year };
    }
    
  }

  const shows = await Show.find(requestQuery);
  res.json(shows);
};

// Now that you can delete, you also formed your response object
// Can you add 1 more thing to the response object
// add the new set of data after deletion
