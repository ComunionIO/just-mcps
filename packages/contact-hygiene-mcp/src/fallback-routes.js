export function createRoutes(config = {}) {
  return Object.fromEntries(Object.entries(config).map(([name, route]) => {
    if (name !== 'verify_email' || route.adapter !== 'email') throw Error('Unknown email fallback route');
    return [name, { ...route,
      input: (args, budget) => ({ email: args.email, max_cost_usd: budget }),
      output: (payload, args) => {
        const output = payload?.data?.output;
        if (!output || typeof output.found !== 'boolean') throw Error('Missing verification outcome');
        if (output.found) {
          const record = output.data;
          if (!record || typeof record.email !== 'string' || record.email.toLowerCase() !== args.email.toLowerCase() || typeof record.status !== 'string') throw Error('Mismatched email verification result');
        }
        return payload;
      }
    }];
  }));
}
