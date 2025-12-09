import axios from "axios";

export const fetchQuestions = async (amount) => {
  const res = await axios.get(
    `https://opentdb.com/api.php?amount=${amount}&type=multiple`
  );
  return res.data.results;
};
