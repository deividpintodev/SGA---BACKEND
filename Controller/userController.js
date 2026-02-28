export default class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  create = async (req, res, next) => {
    try {
      const {login, password, admin} = req.body;
      const newUser = await this.userService.createUser(login, password, admin);
      res.status(201).json(newUser);
    } catch (err) {
      next(err);
    }
  }

  login = async (req, res, next) => {
    try {
      const {login, password } = req.body;
      const result = await this.userService.login(login, password);
      res.status(200).json(result);
    } catch (err) {
      next(err)
    }
  }
}