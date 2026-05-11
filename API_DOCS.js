/**
 * Spotify Backend API Documentation
 * Base URL: http://localhost:3000
 */

/**
 * AUTHENTICATION ENDPOINTS
 * Prefix: /api/auth
 */

// POST /api/auth/register
// Register new user
// Body: { username, email, password, role? }
// Response: { message, token }

// POST /api/auth/login
// Login user
// Body: { username/email, password }
// Response: { message, token }

// POST /api/auth/logout
// Logout user (clears token cookie)
// Response: { message }

/**
 * MUSIC ENDPOINTS
 * Prefix: /api/music
 */

// POST /api/music/create (Auth: Artist only)
// Upload new music
// Body: FormData { title, music (file) }
// Response: { message, music }

// GET /api/music/all (Auth: User/Artist)
// Get all music
// Response: { message, musics }

// GET /api/music/search (Auth: User/Artist)
// Search music by title/artist
// Query: ?query=xyz&artist=userId
// Response: { message, count, musics }

// GET /api/music/stream/:id (No Auth)
// Stream music (redirects to URI)
// Params: id (music ID)

// PUT /api/music/:id (Auth: Artist only)
// Update music
// Params: id (music ID)
// Body: { title }
// Response: { message, music }

// DELETE /api/music/:id (Auth: Artist only)
// Soft delete music
// Params: id (music ID)
// Response: { message, music }

/**
 * ALBUM ENDPOINTS
 * Prefix: /api/music
 */

// POST /api/music/album (Auth: Artist only)
// Create album
// Body: { title, musicIds: [] }
// Response: { message, album }

// GET /api/music/albums (Auth: User/Artist)
// Get all albums
// Response: { message, albums }

// GET /api/music/album/:id (Auth: User/Artist)
// Get album by ID
// Params: id (album ID)
// Response: { message, album }

// PUT /api/music/album/:id (Auth: Artist only)
// Update album
// Params: id (album ID)
// Body: { title, musicIds }
// Response: { message, album }

// DELETE /api/music/album/:id (Auth: Artist only)
// Soft delete album
// Params: id (album ID)
// Response: { message, album }

/**
 * PLAYLIST ENDPOINTS
 * Prefix: /api/playlist
 */

// POST /api/playlist/create (Auth: User/Artist)
// Create playlist
// Body: { name, description?, musicIds?, isPublic? }
// Response: { message, playlist }

// GET /api/playlist/all (Auth: User/Artist)
// Get playlists (own or public)
// Query: ?public=true
// Response: { message, count, playlists }

// GET /api/playlist/:id (Auth: User/Artist)
// Get playlist by ID
// Params: id (playlist ID)
// Response: { message, playlist }

// PUT /api/playlist/:id (Auth: Owner only)
// Update playlist
// Params: id (playlist ID)
// Body: { name, description, isPublic }
// Response: { message, playlist }

// DELETE /api/playlist/:id (Auth: Owner only)
// Soft delete playlist
// Params: id (playlist ID)
// Response: { message }

// POST /api/playlist/:id/music (Auth: Owner only)
// Add music to playlist
// Params: id (playlist ID)
// Body: { musicId }
// Response: { message, playlist }

// DELETE /api/playlist/:id/music/:musicId (Auth: Owner only)
// Remove music from playlist
// Params: id (playlist ID), musicId
// Response: { message, playlist }

/**
 * LIKE ENDPOINTS
 * Prefix: /api/like
 */

// POST /api/like/music/:id (Auth: User/Artist)
// Toggle like/unlike music
// Params: id (music ID)
// Response: { message, liked, like? }

// GET /api/like/my-likes (Auth: User/Artist)
// Get user's liked music
// Query: ?page=1&limit=20
// Response: { message, total, page, pages, likes }

// GET /api/like/music/:id (Optional Auth)
// Get music like count
// Params: id (music ID)
// Response: { message, musicId, likeCount, isLiked }

/**
 * USER ENDPOINTS
 * Prefix: /api/user
 */

// GET /api/user/profile/:id? (Auth: User/Artist)
// Get user profile (omit ID for own profile)
// Params: id? (user ID)
// Response: { message, user }

// PUT /api/user/profile (Auth: User/Artist)
// Update profile
// Body: { username?, email?, bio? }
// Response: { message, user }

// POST /api/user/avatar (Auth: User/Artist)
// Upload avatar
// Body: FormData { avatar (image file, max 5MB) }
// Response: { message, user }

// POST /api/user/follow/:id (Auth: User/Artist)
// Toggle follow/unfollow user
// Params: id (user ID to follow)
// Response: { message, following }

/**
 * HEALTH CHECK
 * Prefix: /
 */

// GET /health
// Check API health
// Response: { status, timestamp, uptime, environment }

/**
 * ERROR RESPONSES
 */

// 400 Bad Request - Validation error, invalid input
// 401 Unauthorized - Missing or invalid token
// 403 Forbidden - Insufficient permissions
// 404 Not Found - Resource doesn't exist
// 409 Conflict - Resource already exists
// 429 Too Many Requests - Rate limit exceeded
// 500 Internal Server Error - Server error

/**
 * AUTHENTICATION
 * 
 * Most endpoints require authentication via cookie token.
 * Token is set automatically on login/register.
 * 
 * Role-based access:
 * - user: Can view/listen to music, create playlists, like music
 * - artist: Can upload/update/delete music & albums, plus all user features
 */

/**
 * PAGINATION
 * 
 * Supported on list endpoints with query params:
 * - page: Page number (default: 1)
 * - limit: Items per page (default: 20)
 */

/**
 * RATE LIMITS
 * 
 * - General: 100 requests per 15 minutes
 * - Auth endpoints: 20 requests per 15 minutes
 * - Music/Playlist/Like: 50 requests per 15 minutes
 */
