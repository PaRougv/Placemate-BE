import Question from '../models/question.model.js'
import User from '../models/user.model.js'

export const addQuestion = async (req, res) => {
  try {
    const { title, leetcodeUrl, difficulty, topics, category } = req.body;

    if (!title || !leetcodeUrl || !difficulty || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, url, difficulty and category required"
      });
    }

    const exists = await Question.findOne({
      $or: [{ title }, { leetcodeUrl }]
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Question already exists"
      });
    }

    const question = await Question.create({
      title,
      leetcodeUrl,
      difficulty,
      topics: topics || [],
      category
    });

    res.status(201).json({
      success: true,
      data: question
    });

  } catch (err) {
    console.error("Add question error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

export const getQuestions = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category ? { category } : {};

    const questions = await Question.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: questions
    });

  } catch (err) {
    console.error("Fetch questions error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const toggleSolved = async (req, res) => {
  try {
    const userId = req.user.id;   
    const { questionId } = req.body;

    if (!questionId) {
      return res.status(400).json({
        success: false,
        message: "Question ID required",
      });
    }

    const user = await User.findById(userId);
    const question = await Question.findById(questionId);

    if (!user || !question) {
      return res.status(404).json({
        success: false,
        message: "User or Question not found",
      });
    }

    const alreadySolved = user.solvedQuestions.includes(questionId);

    /* ========= REMOVE ========= */
    if (alreadySolved) {
      user.solvedQuestions.pull(questionId);

      if (question.difficulty === "easy") user.easySolved--;
      if (question.difficulty === "medium") user.mediumSolved--;
      if (question.difficulty === "hard") user.hardSolved--;
    }

    /* ========= ADD ========= */
    else {
      user.solvedQuestions.push(questionId);

      if (question.difficulty === "easy") user.easySolved++;
      if (question.difficulty === "medium") user.mediumSolved++;
      if (question.difficulty === "hard") user.hardSolved++;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: alreadySolved
        ? "Question removed from solved"
        : "Question marked as solved",
      solvedQuestions: user.solvedQuestions,
      stats: {
        easy: user.easySolved,
        medium: user.mediumSolved,
        hard: user.hardSolved,
      },
    });
  } catch (error) {
    console.error("Toggle solved error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};