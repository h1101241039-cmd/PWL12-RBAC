import express from 'express';
import 'dotenv/config';
import path from 'path';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';
import permissionRoutes from './routers/permissionRoutes';
import { simulateAuth } from './middleware/rbacMiddleware';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dir, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Simulasi login untuk demo
app.use(simulateAuth);

app.get('/', (req, res) => res.redirect('/users'));
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`👤 Admin  → http://localhost:${PORT}?user_id=1`);
  console.log(`✏️  Editor → http://localhost:${PORT}?user_id=2`);
  console.log(`👁️  Viewer → http://localhost:${PORT}?user_id=3`);
});