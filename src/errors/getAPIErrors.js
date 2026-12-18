const getApiErrorMessage = (data) => {
  const error =
    data?.Error ?? "The movie service returned an unexpected response.";

  if (/limit/i.test(error)) {
    return "The OMDb API request limit has been reached. Please try again later.";
  }

  if (/invalid api key/i.test(error)) {
    return "OMDb rejected the API key. Check VITE_OMDB_API_KEY in your .env.local file.";
  }

  if (error === "Too many results.") {
    return "Too many results. Please refine your search.";
  }

  if (/not found/i.test(error)) {
    return "Movie not found.";
  }

  return error;
};

export default getApiErrorMessage;
