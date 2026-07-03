const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// ========================
// Home route
// ========================
app.get("/", (req, res) => {
    res.send("Gem Trades backend is running 🚀");
});

// ========================
// Step 1: Login redirect to Deriv
// ========================
app.get("/login", (req, res) => {
    const appId = "33IYqVohrPQRZNRNkAy5Z";
    const redirectUri = "https://gem-trades-backend.onrender.com/auth/callback";

    const authUrl =
        `https://oauth.deriv.com/oauth2/authorize?response_type=code&client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri)}`;

    res.redirect(authUrl);
});

// ========================
// Step 2: Callback from Deriv
// ========================
app.get("/auth/callback", (req, res) => {
    const code = req.query.code;

    if (!code) {
        return res.send("❌ No authorization code received from Deriv");
    }

    res.send(`
        <h1>Login Successful 🎉</h1>
        <p>You have been redirected back from Deriv.</p>
        <p><b>Authorization Code:</b></p>
        <code>${code}</code>
        <br><br>
        <p>Next step: exchange this code for an access token.</p>
    `);
});

// ========================
// Start server
// ========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});