  import Url from "../models/urlModel.js";
  import shortid from "shortid";
  import { log } from "../../../logging-middleware/index.js";


  export const shortenUrl = async (req, res) => {
    try {
      const { originalUrl } = req.body;
      const user = req.user; 
      const shortId = shortid.generate();

      const newUrl = new Url({
        originalUrl,
        shortId,
        ownerEmail: user.email,
        ownerName: user.name,
      });

      await newUrl.save();

      log("backend", "info", "controller", `URL shortened by ${user.email}`);

      res.json({
        message: "Short URL created successfully",
        shortUrl: `${process.env.BASE_URL}/${shortId}`,
      });
    } catch (err) {
      log("backend", "error", "controller", `Error shortening URL: ${err.message}`);
      res.status(500).json({ error: "Server error" });
    }
  };


  export const getMyUrls = async (req, res) => {
    try {
      const user = req.user;
      const urls = await Url.find({ ownerEmail: user.email });

      log("backend", "info", "controller", `Fetched URLs for ${user.email}`);

      res.json(urls);
    } catch (err) {
      log("backend", "error", "controller", `Error fetching URLs: ${err.message}`);
      res.status(500).json({ error: "Server error" });
    }
  };


  export const redirectUrl = async (req, res) => {
    try {
      const { shortId } = req.params;
      const url = await Url.findOne({ shortId });

      if (!url) {
        log("backend", "warn", "controller", `ShortId not found: ${shortId}`);
        return res.status(404).json({ error: "URL not found" });
      }

      url.clicks += 1;
      await url.save();

      log("backend", "info", "controller", `Redirected shortId: ${shortId}`);

      res.redirect(url.originalUrl);
    } catch (err) {
      log("backend", "error", "controller", `Redirect error: ${err.message}`);
      res.status(500).json({ error: "Server error" });
    }
  };
