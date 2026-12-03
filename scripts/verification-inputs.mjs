import Ajv2020 from 'ajv/dist/2020.js';

const ajv = new Ajv2020({ strict: false, allErrors: true, allowUnionTypes: true });
const validators = new WeakMap();

export function assertValidToolInput(schema, input) {
  let validate = validators.get(schema);
  if (!validate) { validate = ajv.compile(schema); validators.set(schema, validate); }
  if (validate(input)) return;
  const error = new Error('Verification input does not match the current tool schema.');
  Object.assign(error, {
    code: 'verification_invalid_input', execution_state: 'not_started', charge_state: 'not_charged',
    details: structuredClone(validate.errors)
  });
  throw error;
}

function pointer(value, path) {
  for (const part of path.split('/').slice(1)) {
    const key = part.replaceAll('~1', '/').replaceAll('~0', '~');
    if (value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) return undefined;
    value = value[key];
  }
  return value;
}

function responseData(responses, name) {
  const response = responses instanceof Map ? responses.get(name) : responses?.[name];
  if (!response || response.error) return undefined;
  const data = response.payload?.data;
  if (typeof data?.code === 'number' && ![0, 200].includes(data.code)) return undefined;
  if ([data, data?.output, data?.data].some(x => x?.found === false || x?.success === false)) return undefined;
  return data;
}

function records(data) {
  const paths = ['', '/organic_results', '/items', '/results', '/data', '/data/items',
    '/data/itemsArray', '/output/data', '/output/data/items'];
  return paths.flatMap(path => {
    const value = path ? pointer(data, path) : data;
    return Array.isArray(value) ? value.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [];
  });
}

/** Numeric JSON values must be safe integers; preserve exact string IDs. */
function numericId(value) {
  if (typeof value === 'number') return Number.isSafeInteger(value) && value > 0 ? String(value) : null;
  return typeof value === 'string' && /^[1-9]\d*$/.test(value) ? value : null;
}

/** Derive only from actual responses. A missing dependency never falls back to a fixture ID. */
export function deriveFollowupInput(slug, tool, template, responses) {
  const input = structuredClone(template);
  const missing = source => ({ handled: true, input: null, reason: 'missing_verified_identifier', source });
  const found = source => ({ handled: true, input, source });

  if (slug === 'app-review-research-mcp' && tool === 'get_app_store_reviews') {
    const data = responseData(responses, 'search_apps');
    for (const row of records(data)) {
      let appleUrl;
      try {
        const candidate = new URL(row.link ?? row.url);
        if (candidate.hostname === 'apps.apple.com') appleUrl = candidate;
      } catch {}
      const explicitId = numericId(row.trackId ?? row.appId ?? row.app_id);
      const linkedId = appleUrl?.pathname.match(/\/id(\d+)(?:\/|$)/)?.[1];
      const id = explicitId ?? (linkedId && numericId(row.id) === linkedId ? linkedId : null);
      if (!id || (linkedId && id !== linkedId)) continue;
      const country = appleUrl?.pathname.match(/^\/([a-z]{2})\//i)?.[1]?.toLowerCase()
        ?? data?.search_parameters?.country?.toLowerCase();
      if (country && input.country && input.country.toLowerCase() !== country) continue;
      input.app_id = id;
      if (country) input.country = country;
      return found('search_apps');
    }
    return missing('search_apps');
  }

  if (slug === 'wechat-article-research-mcp' && tool === 'list_account_articles') {
    const article = responseData(responses, 'get_article');
    for (const path of ['/data/content/user_name', '/content/user_name', '/data/content/username']) {
      const username = pointer(article, path);
      if (typeof username === 'string' && username.trim()) {
        input.username = username;
        return found('get_article' + path);
      }
    }
    for (const row of records(responseData(responses, 'search_public_content'))) {
      const username = row.username ?? row.user_name ?? row.wxid;
      if (typeof username === 'string' && /^gh_\S+$/.test(username)) {
        input.username = username;
        return found('search_public_content');
      }
    }
    return missing('get_article/search_public_content');
  }

  if (slug === 'google-maps-business-research-mcp' && tool === 'get_business_info') {
    // Keep the one-task array required by this tool; reject malformed templates before dispatch.
    if (!Array.isArray(input.request) || input.request.length !== 1 || !input.request[0]) {
      const error = new Error('Google business verification requires a one-element request array.');
      Object.assign(error, { code: 'verification_invalid_input', execution_state: 'not_started', charge_state: 'not_charged' });
      throw error;
    }
    for (const row of records(responseData(responses, 'search_businesses'))) {
      const cid = numericId(row.cid);
      const place = typeof row.place_id === 'string' && row.place_id.trim() ? row.place_id : null;
      if (!cid && !place) continue;
      input.request[0].keyword = cid ? `cid:${cid}` : `place_id:${place}`;
      return found('search_businesses');
    }
    return missing('search_businesses');
  }

  if (slug === 'taobao-product-research-mcp' && ['get_product', 'get_product_reviews'].includes(tool)) {
    for (const row of records(responseData(responses, 'search_products'))) {
      const id = numericId(row.item_id ?? row.itemId ?? row.num_iid ?? row.numIid);
      if (id) { input.item_id = id; return found('search_products'); }
    }
    return missing('search_products');
  }

  if (slug === 'instagram-content-research-mcp' && tool === 'get_post_comments') {
    for (const row of records(responseData(responses, 'list_reels'))) {
      const media = row.media ?? row;
      for (const link of [media.url, media.permalink]) {
        try {
          const url = new URL(link);
          if (url.protocol === 'https:' && /^(www\.)?instagram\.com$/.test(url.hostname)
              && /^\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) {
            input.url = url.href; return found('list_reels');
          }
        } catch {}
      }
      if (typeof media.code === 'string' && /^[A-Za-z0-9_-]+$/.test(media.code)) {
        input.url = `https://www.instagram.com/reel/${media.code}/`;
        return found('list_reels');
      }
    }
    return missing('list_reels');
  }
  return { handled: false, input };
}

/** Classify a business outcome separately from HTTP/MCP receipt and charging state. */
export function classifyBusinessResult(value, { isError = false, api = '', resultHints = {} } = {}) {
  if (isError || value.error) return 'failed';
  const data = value.payload?.data;
  if (api.startsWith('justoneapi_') && typeof data?.code === 'number' && data.code !== 0) return 'business_error';
  if (api === 'dataforseo_post_v3_business_data_google_my_business_info_live' && Array.isArray(data?.tasks) && data.tasks.length) {
    if (data.status_code !== 20000 || data.tasks.some(x => ![20000, 40102].includes(x.status_code))) return 'business_error';
    if (data.tasks.every(x => x.status_code === 40102)) return 'empty';
  }
  const items = resultHints.itemsPath ? pointer(value.payload, resultHints.itemsPath) : undefined;
  if (Array.isArray(items)) return items.length ? 'nonempty_sample' : 'empty';
  if (resultHints.foundPath && pointer(value.payload, resultHints.foundPath) === false) return 'empty';
  for (const item of [data, data?.output, data?.data]) {
    if (item?.success === false) return 'business_error';
    if (item?.found === false) return 'empty';
  }
  return 'response_received';
}
