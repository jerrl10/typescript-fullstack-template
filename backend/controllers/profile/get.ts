import _ from "lodash";
import { Router } from "express";
import { users, collections as _collections } from "@/repositories";

const router = Router();

router.get("/profile/:name", async (req, res) => {
  const user = await users.getBy("name", req.params.name);
  if (!user) {
    return res.error(404);
  }

  let collections = await _collections.getAll({
    userId: user.id
  });
  
  if (user.id != req.user?.id) {
    // Hide private collections unless viewing
    // your own profile.
    collections = collections.filter(item => item.type != "PRIVATE"); 
  }

  res.json({
    user: _.pick(user, [
      "id",
      "createdAt",
      "name"
    ]),
    collections
  });
});

export default router;
