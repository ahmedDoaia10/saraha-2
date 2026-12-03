import { Router } from "express";
import { response, TokenTypeEnum, validation , auth } from "../../common/index.js";
import * as as from "./auth.service.js";
import { loginSchema, signupSchema } from "./auth.validation.js";

export const authController = Router();


authController.post("/signup", validation(signupSchema), async (req, res, next) => {
  let user = await as.signup(req.validate);

  response({
    res,
    data: user,
    message: "User Created",
    status: 201,
  });
});



authController.post("/login", validation(loginSchema), async (req, res, next) => {
  let user = await as.login(req.validate);
  response({
    res,
    data: user,
    message: "User Logged In",
  });
});



authController.post("/rotate-token", auth({ tokenType: TokenTypeEnum.REFRESH }),(req, res, next) => {
    let tokens = as.rotateToken(req.user, req.payload);
    response({
      res,
      data: tokens,
      message: "Token Rotated",
    });
  },
);



authController.post("/loginWithGmail", async (req, res, next) => {
  let {tokens , status} = await as.loginWithGmail(req.body);
  response({
    res,data : tokens, status, message: status == 200 ? "User Logged in" : "User Created"
  });
});



