import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import http from 'k6/http';
import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';

export const getProductsDuration = new Trend('get_products', true);
export const RateContentOK = new Rate('content_OK');

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.25'],
    get_products: ['p(90)<6800']
  },
  stages: [
    { duration: '15s', target: 7 },
    { duration: '15s', target: 10 },
    { duration: '15s', target: 14 },
    { duration: '15s', target: 21 },
    { duration: '15s', target: 28 },
    { duration: '15s', target: 35 },
    { duration: '15s', target: 42 },
    { duration: '15s', target: 49 },
    { duration: '15s', target: 56 },
    { duration: '15s', target: 63 },
    { duration: '15s', target: 70 },
    { duration: '15s', target: 77 },
    { duration: '15s', target: 84 },
    { duration: '15s', target: 92 }
  ]
};

export function handleSummary(data) {
  return {
    './src/output/index.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true })
  };
}

export default function () {
  const baseUrl = 'https://dummyjson.com/products';

  const params = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const OK = 200;

  const res = http.get(`${baseUrl}`, params);

  getProductsDuration.add(res.timings.duration);

  RateContentOK.add(res.status === OK);

  check(res, {
    'GET Products - Status 200': () => res.status === OK
  });
}