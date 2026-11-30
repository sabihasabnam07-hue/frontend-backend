import express from "express"
import product from "../models/user.models"

const router = express.Router()

router.post("/create",product)

export default router;