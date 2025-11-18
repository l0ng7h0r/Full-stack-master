let users = [
    {
        id: 1,
        name: "Bounluang",
        age: 20
    },
    {
        id: 2,
        name: "John",
        age: 30
    },
    {
        id: 3,
        name: "John Doe",
        age: 30
    },
    {
        id: 4,
        name: "John The ripper",
        age: 30
    },
    {
        id: 5,
        name: "John son",
        age: 30
    },
]

const getAllUsers = (req, res) => {
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    })
}

const getUserById = (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }
    res.status(200).json({
        success: true,
        data: user
    })
}

module.exports = {
    getAllUsers,
    getUserById
}