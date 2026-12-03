import { z } from "zod";

export const loginSchema = z.strictObject({
  email: z.email(),
  password: z.string(),
});



export const signupSchema = loginSchema.extend({
  email:z.email(),
  userName: z.string().min(5),
  confirmPassword: z.string(),
  phone: z.e164(),
  gender: z.int(),
}).superRefine(({password, confirmPassword , userName, email}, ctx )=>{
  if(password != confirmPassword){
    ctx.addIssue({
      code : "custom",
      path : ["confirmPassword" , "password"],
      message : "Confirm Password don't match Password",
    })
  }

  if(!userName.includes(" ")){
    ctx.addIssue({
      code : "custom",
      path : ["userName"],
      message : "Username must include a space",
    })
  }


  if(!email.includes("@gmail.com")){
    ctx.addIssue({
      code : "custom",
      path : ["email"],
      message : "Email must include @gmail.com",
    })
  }
  
})
