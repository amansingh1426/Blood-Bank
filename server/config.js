module.exports = function config(env) {
  const secret = env.JWT_SECRET?.trim();
  if (!secret || secret.length < 32) throw new Error('Set JWT_SECRET to at least 32 random characters');
  if (env.DEMO_PASSWORD && (env.NODE_ENV === 'production' || env.DEMO_PASSWORD.length < 12)) {
    throw new Error('Demo accounts require development mode and a password of 12+ characters');
  }
  return { JWT_SECRET: secret, demoPassword: env.DEMO_PASSWORD };
};
