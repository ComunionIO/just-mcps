import { OpenAnyError } from '@openanysi/openany-core';

// Shape confirmed by a real collection-failure response. Do not infer billing state.
export function withCollectionStatus(client) {
  const createSession = client.createSession.bind(client);
  client.createSession = () => {
    const session = createSession();
    return { ...session, async execute(...args) {
      const result = await session.execute(...args);
      const data = result.payload?.data;
      if (data?.code === 301 && data.data === null) {
        throw new OpenAnyError('openany_vertical_collection_failed',
          'Product collection failed. Preserve the original request and inspect its outcome before another call.', {
            stage: 'business', execution_state: result.execution_state, charge_state: result.charge_state,
            request_id: result.request_id, payload: result.payload, details: { business_code: data.code }
          });
      }
      return result;
    } };
  };
  return client;
}
