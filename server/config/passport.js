const passport = require("passport");

const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

const User = require("../models").user;

module.exports = (passport) => {
  let opts = {};
  opts.jwtFromRequest = ExtractJwt.fromAuthHeaderWithScheme("JWT");
  opts.secretOrKey = process.env.PASSPORT_SECRET;
  passport.use(
    new JwtStrategy(opts, async (jwt_payload, done) => {
      try {
        console.log("JWT payload:", jwt_payload);

        const user = await User.findOne({ _id: jwt_payload._id }); // ❗ await

        if (!user) return done(null, false); //找不到user 驗證失敗 回傳401 unauthroization

        return done(null, user); //找到user 則req.user = user
      } catch (err) {
        return done(err, false); //程式/db錯誤
      }
    })
  );
};
