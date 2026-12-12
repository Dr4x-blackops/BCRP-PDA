
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const DiscordStrategy = require("passport-discord").Strategy;
require("dotenv").config();

const app = express();
app.set("trust proxy", 1);

app.use(cors({
    origin: "https://dr4x-blackops.github.io",
    credentials: true
}));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: true,
        sameSite: "none"
    }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
    done(null, user);
});

passport.deserializeUser((user, done) => {
    done(null, user);
});

passport.use(new DiscordStrategy({
    clientID: process.env.DISCORD_CLIENT_ID,
    clientSecret: process.env.DISCORD_CLIENT_SECRET,
    callbackURL: process.env.DISCORD_CALLBACK_URL,
    scope: ["identify"]
}, (accessToken, refreshToken, profile, done) => {
    done(null, {
        id: profile.id,
        username: profile.username,
        avatar: profile.avatar
    });
}));

app.get("/auth/discord", passport.authenticate("discord"));

app.get("/auth/discord/callback",
    passport.authenticate("discord", {
        failureRedirect: "/"
    }),
    (req, res) => {
        res.redirect("https://dr4x-blackops.github.io/BCRP-PDA/");
    }
);

app.get("/me", (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "No has iniciado sesión" });
    }

    res.json(req.user);
});

app.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);

        req.session.destroy(() => {
            res.redirect("https://dr4x-blackops.github.io/BCRP-PDA/");
        });
    });
});

app.get("/", (req, res) => {
    res.send("Servidor BCRP PDA funcionando");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`BCRP PDA funcionando en el puerto ${PORT}`);
});
