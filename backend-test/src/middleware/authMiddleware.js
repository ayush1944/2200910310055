import { OAuth2Client } from "google-auth-library";
import { log } from "../../../logging-middleware/index.js"; 

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const verifyGoogleToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    req.user = {
      email: payload.email,
      name: payload.name,
    };

    log("backend", "info", "middleware", `Verified Google user: ${payload.email}`);

    next();
  } catch (err) {
    log("backend", "error", "middleware", "Google token verification failed");
    return res.status(401).json({ error: "Invalid token" });
  }
};