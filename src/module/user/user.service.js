import  ur  from "../../database/repo/user.repo.js";

export const updateUser = async (userData, data) => {
  let user = await ur.findByIdAndUpdate({id :userData._id,update :data});
  return user;
};
