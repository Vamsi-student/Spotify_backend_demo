const Joi = require('joi');

const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(100).required(),
    role: Joi.string().valid('user', 'artist').default('user')
});

const loginSchema = Joi.object({
    username: Joi.string().when('email', {
        is: Joi.exist(),
        then: Joi.optional(),
        otherwise: Joi.required()
    }),
    email: Joi.string().email().when('username', {
        is: Joi.exist(),
        then: Joi.optional(),
        otherwise: Joi.required()
    }),
    password: Joi.string().required()
});

const musicSchema = Joi.object({
    title: Joi.string().min(1).max(100).required()
});

const albumSchema = Joi.object({
    title: Joi.string().min(1).max(100).required(),
    musicIds: Joi.array().items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/)).min(1).required()
});

function validateRegister(req, res, next) {
    const { error } = registerSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
}

function validateLogin(req, res, next) {
    const { error } = loginSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
}

function validateMusic(req, res, next) {
    const { error } = musicSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
}

function validateAlbum(req, res, next) {
    const { error } = albumSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
}

module.exports = { validateRegister, validateLogin, validateMusic, validateAlbum };
