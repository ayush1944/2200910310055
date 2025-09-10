import express from "express";
import { shortenUrl, getMyUrls, redirectUrl } from "../controller/urlController.js";
import { verifyGoogleToken } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/shorten", verifyGoogleToken, shortenUrl);
router.get("/my-urls", verifyGoogleToken, getMyUrls);


router.get("/test", (req, res) => {
  res.json({ message: "Logging test successful " });
});

router.get("/:shortId", redirectUrl);

export default router;
