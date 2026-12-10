export const INITIAL_FREE_CREDITS = 50;

export const TOOL_CREDIT_COSTS = {
  'bg-remove': 2,
  resize: 1,
  compress: 1,
  filter: 1,
  convert: 1,
};

export const CREDIT_PACKAGES = {
  starter: { id: 'starter', name: 'Starter', amountInPaise: 9900, priceINR: 99, credits: 50 },
  pro: { id: 'pro', name: 'Pro', amountInPaise: 19900, priceINR: 199, credits: 150 },
  premium: { id: 'premium', name: 'Premium', amountInPaise: 49900, priceINR: 499, credits: 500 },
};
