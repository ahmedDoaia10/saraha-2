import ur from "../../database/repo/user.repo.js"
import { authEnum, exceptions, myCompare, TokenTypeEnum } from "../index.js";
import { verifyToken } from "../security/jwt.js";
import { BadRequestException, NotFoundException } from "../utils/exceptions.js";

export const auth = ({ tokenType = TokenTypeEnum.ACCESS }) => {
  return async (req, res, next) => {
    let [prefix, token] = req.headers.authorization.split(" ");
    if (!token) {
      exceptions.BadRequestException("Token Not Provided");
    }

    switch (prefix) {
      case authEnum.basic:
        let data = Buffer.from(token, "base64").toString();
        console.log({ data });
        let [email, password] = data.split(":");
        let user = await ur.findOne({filter : {email} });
        if (!user) NotFoundException("user not found");

        let correctPassword = await myCompare({plainText: password,encrypted: user.password,});

        if (!correctPassword) NotFoundException("user not found");
        req.user = user;
        next();
        break;
      case authEnum.Bearer:
        let payload = verifyToken({
          token,
          tokenType,
        });
        req.user = await ur.findById({id:payload.sub});
        req.payload = payload;
        next();
        break;

      default:
        BadRequestException("Invalid auth method");
        break;
    }
  };
};
