const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { addFeedback, getAllFeedback } = require("../controllers/feedbackController");

router.post("/", auth, role("student"), addFeedback);
router.get("/", auth, role("admin"), getAllFeedback);

module.exports = router;
