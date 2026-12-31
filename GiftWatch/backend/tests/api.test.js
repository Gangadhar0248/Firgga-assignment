const request = require('supertest');
const app = require('../server');

describe('GiftWatch API', () => {
  test('health endpoint responds successfully', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.objectContaining({ success: true, status: 'ok' }));
  });

  test('unknown routes return 404', async () => {
    const response = await request(app).get('/api/unknown');
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  test('invalid gift card ID returns 400', async () => {
    const response = await request(app).get('/api/gift-cards/not-an-id');
    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid gift card ID');
  });
});
