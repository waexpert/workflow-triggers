import jwt from 'jsonwebtoken';
import User from '@/models/user.js';
import Role from '@/models/role.js';
import createAuthTokenByUserId from '@/helpers/create-auth-token-by-user-id.js';
import { renderError } from '@/helpers/renderer.js';

export default async (request, response) => {
  const { token: ssoToken } = request.body;

  if (!ssoToken) {
    return renderError(response, [{ general: ['SSO token is required.'] }]);
  }

  let payload;
  try {
    payload = jwt.verify(ssoToken, process.env.SSO_SECRET);
  } catch {
    return renderError(response, [{ general: ['Invalid or expired SSO token.'] }], 401);
  }

  const { email, name } = payload;

  let user = await User.query().findOne({ email: email.toLowerCase() });

  if (!user) {
    const role = await Role.query().findOne({ name: 'User' }).throwIfNotFound();
    user = await User.query().insertAndFetch({
      fullName: name || email.split('@')[0],
      email: email.toLowerCase(),
      roleId: role.id,
    });
  }

  const token = await createAuthTokenByUserId(user.id);

  return response.status(200).json({ data: { token } });
};
