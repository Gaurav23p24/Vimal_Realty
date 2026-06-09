import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().default(4000),
  FRONTEND_URL: Joi.string().uri().required(),
});
