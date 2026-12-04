// POST - Create User
router.post("/", async (req, res, next) => {
    try {
        const {
            name,
            email,
            phone,
            age
        } = req.body;

        const user = await User.create({
            name,
            email,
            phone,
            age
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        next(error);
    }
});