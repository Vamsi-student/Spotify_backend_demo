const express = require('express');
const cookies = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const app = express();
const cors = require('cors');

const authRoutes = require('./routes/Auth.routes');
const musicRoutes = require('./routes/music.routes');
const playlistRoutes = require('./routes/playlist.routes');
const likeRoutes = require('./routes/like.routes');
const userRoutes = require('./routes/user.routes');
const healthRoutes = require('./routes/health.routes');
const { generalLimiter } = require('./middlewares/rateLimiter.middleware');
const { sanitizeInput } = require('./middlewares/sanitize.middleware');
const { errorHandler, notFoundHandler } = require('./middlewares/error.middleware');

app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cors());
app.use(cookies());
app.use(generalLimiter);
app.use(sanitizeInput);

app.use('/api/auth', authRoutes); 
app.use('/api/music', musicRoutes);
app.use('/api/playlist', playlistRoutes);
app.use('/api/like', likeRoutes);
app.use('/api/user', userRoutes);
app.use(healthRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;