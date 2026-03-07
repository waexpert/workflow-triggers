import { useMutation } from '@tanstack/react-query';

import api from 'helpers/api';

export default function useSSOExchange() {
  return useMutation({
    mutationFn: async ({ token }) => {
      const { data } = await api.post('/v1/sso/exchange', { token });
      return data;
    },
  });
}
