import { Router } from 'express';
import * as UsersController from '../controllers/users.controller';

const router = Router();

router.get('/', UsersController.index);
router.get('/:id', UsersController.show);
router.post('/', UsersController.create);
router.put('/:id', UsersController.update);
router.delete('/:id', UsersController.destroy);

export default router;
